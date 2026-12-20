import Phaser from 'phaser';
import { audioManager } from './audio';
import { gameState } from './gameState';
import { openInfoModal } from './infoModal';
import { persistSaveData } from './platform';
import { BootScene } from './scenes/BootScene';
import { DivisionPlayScene } from './scenes/DivisionPlayScene';
import { MapScene } from './scenes/MapScene';
import { PlayScene } from './scenes/PlayScene';
import { ShopScene } from './scenes/ShopScene';
import { TitleScene } from './scenes/TitleScene';
import { openTreasureVault } from './treasureVaultModal';
import { getRenderDpr, getTextResolution } from './uiHelpers';

function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const renderer = game.renderer as unknown as {
    renderNodes?: {
      getNode?: (name: string) => {
        _hwRepeatPatched?: boolean;
        _renderOptions?: { wrapFrame: boolean };
        frame?: {
          u0: number;
          v0: number;
          u1: number;
          v1: number;
          source?: { glTexture?: { wrapS: number; wrapT: number } };
        };
        uvMatrix?: { quad: number[] };
        run: (ctx: unknown, go: { isCropped?: boolean }, el: unknown) => void;
      };
    };
  };
  const nodes = renderer?.renderNodes;
  const submitter = nodes?.getNode?.('SubmitterTileSprite');
  const texturer = nodes?.getNode?.('TexturerTileSprite');
  if (!submitter || !texturer || texturer._hwRepeatPatched) return;
  texturer._hwRepeatPatched = true;
  const origRun = texturer.run;
  texturer.run = function (ctx: unknown, go: { isCropped?: boolean }, el: unknown) {
    origRun.call(this, ctx, go, el);
    const f = this.frame;
    const glTex = f?.source?.glTexture;
    const hwRepeat =
      !go.isCropped &&
      glTex?.wrapS === Phaser.Textures.WrapMode.REPEAT &&
      glTex?.wrapT === Phaser.Textures.WrapMode.REPEAT &&
      f?.u0 === 0 &&
      f?.v0 === 1 &&
      f?.u1 === 1 &&
      f?.v1 === 0;
    if (submitter._renderOptions) {
      submitter._renderOptions.wrapFrame = !hwRepeat;
    }
    if (hwRepeat && f && this.uvMatrix) {
      const q = this.uvMatrix.quad;
      q[1] = 1 - q[1];
      q[3] = 1 - q[3];
      q[5] = 1 - q[5];
      q[7] = 1 - q[7];
    }
  };
}

function patchPhaserTextResolution(): void {
  const factoryProto = Phaser.GameObjects.GameObjectFactory.prototype as unknown as {
    _hiDpiTextPatched?: boolean;
    text: (
      x: number,
      y: number,
      text: string | string[],
      style?: Phaser.Types.GameObjects.Text.TextStyle
    ) => Phaser.GameObjects.Text;
  };
  if (!factoryProto._hiDpiTextPatched) {
    factoryProto._hiDpiTextPatched = true;
    const origFactoryText = factoryProto.text;
    factoryProto.text = function (x, y, text, style) {
      const mergedStyle =
        style && style.resolution !== undefined
          ? style
          : { ...(style ?? {}), resolution: getTextResolution() };
      return origFactoryText.call(this, x, y, text, mergedStyle);
    };
  }

  const creatorProto = Phaser.GameObjects.GameObjectCreator.prototype as unknown as {
    _hiDpiTextPatched?: boolean;
    text: (
      config: Phaser.Types.GameObjects.Text.TextConfig,
      addToScene?: boolean
    ) => Phaser.GameObjects.Text;
  };
  if (!creatorProto._hiDpiTextPatched) {
    creatorProto._hiDpiTextPatched = true;
    const origCreatorText = creatorProto.text;
    creatorProto.text = function (config, addToScene) {
      const style = config?.style;
      if (config && (!style || style.resolution === undefined)) {
        return origCreatorText.call(
          this,
          {
            ...config,
            style: { ...(style ?? {}), resolution: getTextResolution() },
          },
          addToScene
        );
      }
      return origCreatorText.call(this, config, addToScene);
    };
  }
}

function updateContainerTextResolutions(
  objects: Phaser.GameObjects.GameObject[],
  targetRes: number
): void {
  for (const obj of objects) {
    if (obj instanceof Phaser.GameObjects.Text) {
      if (obj.style.resolution !== targetRes) {
        obj.setResolution(targetRes);
      }
    } else if (obj instanceof Phaser.GameObjects.Container) {
      updateContainerTextResolutions(obj.list, targetRes);
    }
  }
}

function syncSceneTextResolutions(game: Phaser.Game): void {
  const targetRes = getTextResolution();
  for (const scene of game.scene.scenes) {
    const list = scene.sys?.displayList?.list;
    if (list) {
      updateContainerTextResolutions(list, targetRes);
    }
  }
}

interface HiDpiWebGLRenderer {
  type: number;
  canvas: HTMLCanvasElement;
  width: number;
  height: number;
  _hiDpiPatched?: boolean;
  _hiDpiScale?: number;
  _hiDpiLogicalWidth?: number;
  _hiDpiLogicalHeight?: number;
  baseDrawingContext?: {
    useCanvas?: boolean;
    width: number;
    height: number;
  };
  resize: (width?: number, height?: number) => unknown;
  setProjectionMatrix: (width: number, height: number, flipY?: boolean) => unknown;
  setProjectionMatrixFromDrawingContext: (drawingContext: {
    useCanvas?: boolean;
    width: number;
    height: number;
  }) => unknown;
}

function enableHiDpiRendering(game: Phaser.Game): void {
  if (game.renderer.type !== Phaser.WEBGL) return;
  const renderer = game.renderer as unknown as HiDpiWebGLRenderer;
  if (renderer._hiDpiPatched) return;
  renderer._hiDpiPatched = true;

  // Patch DrawingContext.prototype.setScissorBox so canvas-backed cameras map
  // logical CSS coordinates to the physical HiDPI framebuffer.
  if (renderer.baseDrawingContext) {
    const dcProto = Object.getPrototypeOf(renderer.baseDrawingContext) as {
      _hiDpiScissorPatched?: boolean;
      setScissorBox: (x: number, y: number, width: number, height: number) => void;
    } | null;
    if (dcProto && !dcProto._hiDpiScissorPatched) {
      dcProto._hiDpiScissorPatched = true;
      const origSetScissorBox = dcProto.setScissorBox;
      dcProto.setScissorBox = function (
        this: { useCanvas?: boolean; renderer?: { _hiDpiScale?: number } },
        x: number,
        y: number,
        width: number,
        height: number
      ) {
        const dpr = this.useCanvas ? (this.renderer?._hiDpiScale ?? 1) : 1;
        if (dpr !== 1) {
          const sx = Math.round(x * dpr);
          const sy = Math.round(y * dpr);
          const sw = Math.round(width * dpr);
          const sh = Math.round(height * dpr);
          return origSetScissorBox.call(this, sx, sy, sw, sh);
        }
        return origSetScissorBox.call(this, x, y, width, height);
      };
    }
  }

  const origSetProj = renderer.setProjectionMatrixFromDrawingContext;
  renderer.setProjectionMatrixFromDrawingContext = function (drawingContext) {
    if (drawingContext.useCanvas && this._hiDpiLogicalWidth && this._hiDpiLogicalHeight) {
      return this.setProjectionMatrix(this._hiDpiLogicalWidth, this._hiDpiLogicalHeight, false);
    }
    return origSetProj.call(this, drawingContext);
  };

  const origResize = renderer.resize;
  renderer.resize = function (width?: number, height?: number) {
    const logicalW = Math.max(1, Math.round(width ?? game.scale.width));
    const logicalH = Math.max(1, Math.round(height ?? game.scale.height));
    const dpr = getRenderDpr();
    const physW = Math.max(1, Math.round(logicalW * dpr));
    const physH = Math.max(1, Math.round(logicalH * dpr));
    this._hiDpiScale = dpr;
    this._hiDpiLogicalWidth = logicalW;
    this._hiDpiLogicalHeight = logicalH;
    if (this.canvas.width !== physW || this.canvas.height !== physH) {
      this.canvas.width = physW;
      this.canvas.height = physH;
    }
    this.canvas.style.width = `${logicalW}px`;
    this.canvas.style.height = `${logicalH}px`;
    return origResize.call(this, physW, physH);
  };

  renderer.resize(game.scale.width, game.scale.height);
  syncSceneTextResolutions(game);

  game.scale.on(Phaser.Scale.Events.RESIZE, (gameSize: Phaser.Structs.Size) => {
    const dpr = getRenderDpr();
    const expectedW = Math.max(1, Math.round(gameSize.width * dpr));
    const expectedH = Math.max(1, Math.round(gameSize.height * dpr));
    if (
      renderer.canvas.width !== expectedW ||
      renderer.canvas.height !== expectedH ||
      renderer._hiDpiScale !== dpr
    ) {
      renderer.resize(gameSize.width, gameSize.height);
    }
    syncSceneTextResolutions(game);
  });
}

patchPhaserTextResolution();

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: window.innerWidth || 1280,
  height: window.innerHeight || 720,
  backgroundColor: '#0e7490',
  scale: {
    mode: Phaser.Scale.RESIZE,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  render: {
    antialias: true,
    mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
  },
  scene: [BootScene, TitleScene, MapScene, PlayScene, DivisionPlayScene, ShopScene],
  callbacks: {
    postBoot: (game) => {
      enableTileSpriteHardwareRepeat(game);
      enableHiDpiRendering(game);
    },
  },
};

const phaserGame = new Phaser.Game(config);

window.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
});

window.game = {
  get state() {
    gameState.snapshot.musicTrack = audioManager.getCurrentTrack();
    gameState.snapshot.musicContext = audioManager.getCurrentContext();
    return gameState.snapshot;
  },
  sim(seconds: number) {
    const steps = Math.max(1, Math.min(60, Math.round(seconds * 15)));
    const dt = (seconds * 1000) / steps;
    let t = phaserGame.loop.time || performance.now();
    for (let i = 0; i < steps; i++) {
      t += dt;
      phaserGame.step(t, dt);
    }
  },
  pause() {
    phaserGame.pause();
  },
  resume() {
    phaserGame.resume();
  },
  unlockAll() {
    gameState.save.completedLevels = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    gameState.save.purchasedCargo = [2, 3, 4, 5, 6, 7, 8, 9, 10];
    gameState.save.unlockedLevel = 11;
    for (let i = 1; i <= 11; i++) {
      gameState.save.stars[i] = Math.max(gameState.save.stars[i] ?? 0, 3);
    }
    gameState.save.lockCompletedLevels = Array.from(
      new Set([...gameState.save.lockCompletedLevels, 1, 2, 3])
    ).sort((a, b) => a - b);
    gameState.save.cannonCompletedLevels = Array.from(
      new Set([...gameState.save.cannonCompletedLevels, 1, 2])
    ).sort((a, b) => a - b);
    gameState.save.bonusCompletedLevels = Array.from(
      new Set([...gameState.save.bonusCompletedLevels, 1, 2])
    ).sort((a, b) => a - b);
    gameState.save.unlockedDivisionMissions = [1, 2, 3, 4, 5, 6, 7, 8];
    gameState.save.completedDivisionMissions = Array.from(
      new Set([...gameState.save.completedDivisionMissions, 1, 2])
    ).sort((a, b) => a - b);
    gameState.save.divisionStars[1] = Math.max(gameState.save.divisionStars[1] ?? 0, 3);
    gameState.save.divisionStars[2] = Math.max(gameState.save.divisionStars[2] ?? 0, 2);
    gameState.save.bottlesCollected = Math.max(gameState.save.bottlesCollected ?? 0, 2);
    gameState.save.totalCoins = Math.max(gameState.save.totalCoins, 600);
    gameState.syncSnapshotMeta();
    persistSaveData(gameState.save);
  },
  startPlay(
    levelId: number,
    mode: import('./types').PlayMode,
    bonusDifficulty?: import('./types').BonusDifficultyId
  ) {
    if (mode === 'division') {
      this.startDivisionPlay?.(levelId);
      return;
    }
    gameState.activeLevelId = levelId;
    gameState.playMode = mode;
    phaserGame.scene.getScenes(true).forEach((s) => {
      if (s.scene.key !== 'PlayScene') {
        s.scene.stop();
      }
    });
    phaserGame.scene.start('PlayScene', { levelId, mode, bonusDifficulty });
  },
  startDivisionPlay(missionId: number) {
    gameState.playMode = 'division';
    phaserGame.scene.getScenes(true).forEach((s) => {
      if (s.scene.key !== 'DivisionPlayScene') {
        s.scene.stop();
      }
    });
    phaserGame.scene.start('DivisionPlayScene', { missionId });
  },
  openTreasureVault(tab: 'missions' | 'vault' = 'missions') {
    openTreasureVault({
      initialTab: tab,
      onStartMission: (missionId) => {
        window.game?.startDivisionPlay?.(missionId);
      },
      onCoinsChanged: () => {
        const mapScene = phaserGame.scene.getScene('MapScene') as MapScene | null;
        if (mapScene && mapScene.sys.isActive()) {
          mapScene.refreshFromProfile();
        }
      },
    });
  },
  spawnBottleNow() {
    const mapScene = phaserGame.scene.getScene('MapScene') as MapScene | null;
    if (mapScene && mapScene.sys.isActive()) {
      mapScene.trySpawnMessageBottle();
    }
  },
  openInfoModal() {
    openInfoModal();
  },
  setLanguage(lang) {
    gameState.setAppLanguage(lang);
    const activeScenes = phaserGame.scene.getScenes(true);
    for (const s of activeScenes) {
      if (s instanceof TitleScene) {
        s.refreshFromProfile();
      } else if (s instanceof MapScene) {
        s.refreshFromProfile();
      } else if (s instanceof ShopScene) {
        s.scene.restart({ returnTo: 'MapScene' });
      }
    }
  },
};
