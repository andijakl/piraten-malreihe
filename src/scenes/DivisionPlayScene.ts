import Phaser from 'phaser';
import { audioManager } from '../audio';
import { spawnTreasureChestCelebration } from '../celebrationEffects';
import {
  DivisionMission,
  formatDivisionEquation,
  generateDivisionQuestions,
  generateDivisionStoryPrompt,
  getDivisionCompletionBonus,
  getDivisionEncourageMessages,
  getDivisionMissionById,
  getDivisionMissions,
  getDivisionPraiseMessages,
  getDivisionQuestionCoins,
} from '../divisionMissions';
import { gameState } from '../gameState';
import { t } from '../i18n';
import { calculateStars } from '../levels';
import { formatEquationForSpeech, ttsManager } from '../tts';
import { Question } from '../types';
import {
  AudioControlsHandle,
  ButtonHandle,
  createAudioControls,
  createCoinBadge,
  createPirateButton,
  createSpeakButton,
  FONT_BODY,
  FONT_DISPLAY,
  getSafeAreaInsets,
  spawnSparkleBurst,
  SpeakButtonHandle,
} from '../uiHelpers';

interface AnswerStone {
  container: Phaser.GameObjects.Container;
  stoneImg: Phaser.GameObjects.Image;
  valueText: Phaser.GameObjects.Text;
  hitZone: Phaser.GameObjects.Zone;
  value: number;
  disabled: boolean;
  baseX: number;
  baseY: number;
  bobPhase: number;
}

export class DivisionPlayScene extends Phaser.Scene {
  private mission!: DivisionMission;
  private questions: Question[] = [];
  private questionIndex = 0;
  private firstTryCorrect = 0;
  private mistakesOnCurrent = 0;
  private coinsEarned = 0;
  private lastBonusCoins = 0;
  private inputLocked = true;
  private storyIntroOpen = true;
  private victoryShown = false;
  private newlyFoundTreasure = false;

  // Background & World
  private bg!: Phaser.GameObjects.Image;
  private clouds: Phaser.GameObjects.Graphics[] = [];
  private pathGfx!: Phaser.GameObjects.Graphics;
  private castleImg!: Phaser.GameObjects.Image;
  private pikoSprite!: Phaser.GameObjects.Sprite;

  // Flight geometry
  private startX = 140;
  private endX = 960;
  private pathBaseY = 200;
  private pathArcHeight = 46;
  private currentProgress = 0;
  private bobTime = 0;

  // Top HUD
  private backBtn!: ButtonHandle;
  private missionPillBg!: Phaser.GameObjects.Graphics;
  private missionPillText!: Phaser.GameObjects.Text;
  private progressBg!: Phaser.GameObjects.Graphics;
  private progressFill!: Phaser.GameObjects.Graphics;
  private progressText!: Phaser.GameObjects.Text;
  private coinBadge!: { container: Phaser.GameObjects.Container; setCoins: (n: number) => void };
  private audioControls!: AudioControlsHandle;

  // Prompt & Equation
  private storyCardBg!: Phaser.GameObjects.Graphics;
  private storyCardText!: Phaser.GameObjects.Text;
  private storySpeakBtn!: SpeakButtonHandle;
  private plankImg!: Phaser.GameObjects.Image;
  private equationText!: Phaser.GameObjects.Text;
  private feedbackContainer!: Phaser.GameObjects.Container;
  private feedbackBg!: Phaser.GameObjects.Graphics;
  private feedbackText!: Phaser.GameObjects.Text;
  private currentFeedbackBg = 0xecfdf5;
  private currentFeedbackColor = '#065f46';

  // Floating Rune Stones
  private stones: AnswerStone[] = [];

  // Intro Modal
  private introContainer!: Phaser.GameObjects.Container;
  private introScrim!: Phaser.GameObjects.Graphics;
  private introPanel!: Phaser.GameObjects.Graphics;
  private introHeaderText!: Phaser.GameObjects.Text;
  private introBirdImg!: Phaser.GameObjects.Image;
  private introTreasureImg!: Phaser.GameObjects.Sprite;
  private introBodyText!: Phaser.GameObjects.Text;
  private introTreasureHint!: Phaser.GameObjects.Text;
  private introSpeakBtn!: SpeakButtonHandle;
  private introStartBtn!: ButtonHandle;

  // Victory Modal
  private victoryContainer!: Phaser.GameObjects.Container;
  private victoryScrim!: Phaser.GameObjects.Graphics;
  private victoryPanel!: Phaser.GameObjects.Graphics;
  private victoryTitle!: Phaser.GameObjects.Text;
  private victoryGlow!: Phaser.GameObjects.Graphics;
  private victoryTreasureSprite!: Phaser.GameObjects.Sprite;
  private victoryTreasureLabel!: Phaser.GameObjects.Text;
  private victoryStars: Phaser.GameObjects.Image[] = [];
  private victoryOutroText!: Phaser.GameObjects.Text;
  private victoryStatsText!: Phaser.GameObjects.Text;
  private victorySpeakBtn!: SpeakButtonHandle;
  private victoryVaultBtn!: ButtonHandle;
  private victoryNextBtn!: ButtonHandle;
  private victoryMapBtn!: ButtonHandle;
  private nextMissionId: number | null = null;

  constructor() {
    super({ key: 'DivisionPlayScene' });
  }

  public init(data?: { missionId?: number }): void {
    const id = data?.missionId ?? 1;
    this.mission = getDivisionMissionById(id);
    this.questions = generateDivisionQuestions(this.mission);
    this.questionIndex = 0;
    this.firstTryCorrect = 0;
    this.mistakesOnCurrent = 0;
    this.coinsEarned = 0;
    this.lastBonusCoins = 0;
    this.inputLocked = true;
    this.storyIntroOpen = true;
    this.victoryShown = false;
    this.newlyFoundTreasure = false;
    this.currentProgress = 0;
    this.bobTime = 0;
    this.stones = [];
    this.clouds = [];
    this.victoryStars = [];
    this.nextMissionId = null;

    gameState.playMode = 'division';
    gameState.snapshot.screen = 'playing';
    gameState.snapshot.playMode = 'division';
    gameState.snapshot.divisionMissionId = this.mission.id;
    gameState.snapshot.questionIndex = 0;
    gameState.snapshot.totalQuestions = this.questions.length;
    gameState.snapshot.storyIntroOpen = true;
    gameState.snapshot.currentEquation = '';
    gameState.snapshot.lives = 3;
    gameState.syncSnapshotMeta();
  }

  public preload(): void {
    if (!this.textures.exists('ruins_sky')) {
      this.load.image('ruins_sky', 'assets/backgrounds/ruins_sky.png');
    }
    if (!this.textures.exists('piko_bird')) {
      this.load.image('piko_bird', 'assets/sprites/piko_bird.png');
    }
    if (!this.textures.exists('ruin_castle')) {
      this.load.image('ruin_castle', 'assets/sprites/ruin_castle.png');
    }
    if (!this.textures.exists('rune_stone')) {
      this.load.image('rune_stone', 'assets/sprites/rune_stone.png');
    }
    if (!this.textures.exists('piko_fly_sheet')) {
      this.load.spritesheet('piko_fly_sheet', 'assets/sprites/piko_bird_fly_8x4.png', {
        frameWidth: 512,
        frameHeight: 512,
      });
    }
    if (!this.textures.exists('piko_treasures')) {
      this.load.spritesheet('piko_treasures', 'assets/sprites/piko_treasures_4x2.png', {
        frameWidth: 1024,
        frameHeight: 1024,
      });
    }
    if (!this.cache.audio.exists('piko_flight')) {
      this.load.audio('piko_flight', 'assets/audio/piko_flight.mp3');
    }
  }

  public create(): void {
    if (!this.anims.exists('piko_fly') && this.textures.exists('piko_fly_sheet')) {
      this.anims.create({
        key: 'piko_fly',
        frames: this.anims.generateFrameNumbers('piko_fly_sheet', { start: 0, end: 23 }),
        frameRate: 10,
        repeat: -1,
      });
    }

    this.bg = this.add.image(0, 0, 'ruins_sky').setOrigin(0.5).setDepth(0);

    // Subtle drifting sky clouds
    for (let i = 0; i < 4; i++) {
      const c = this.add.graphics().setDepth(1);
      c.fillStyle(0xffffff, 0.42);
      c.fillEllipse(0, 0, 120, 40);
      c.fillEllipse(-34, 6, 70, 30);
      c.fillEllipse(34, 8, 76, 30);
      c.setData('speed', 8 + i * 3.5);
      c.setData('yFrac', 0.14 + i * 0.08);
      c.setPosition((i * 340) % Math.max(800, this.scale.width), 100);
      this.clouds.push(c);
    }

    this.pathGfx = this.add.graphics().setDepth(3);
    this.castleImg = this.add.image(0, 0, 'ruin_castle').setOrigin(0.5).setDepth(4);

    this.pikoSprite = this.add.sprite(0, 0, 'piko_fly_sheet', 0).setOrigin(0.5).setDepth(7);
    if (this.anims.exists('piko_fly')) {
      this.pikoSprite.play('piko_fly');
    }

    // Top HUD
    this.backBtn = createPirateButton(
      this,
      0,
      0,
      98,
      44,
      t('Karte', 'Map'),
      () => this.scene.start('MapScene'),
      {
        fillColor: 0xd97706,
        highlightColor: 0xfde68a,
        borderColor: 0x451a03,
        textColor: '#ffffff',
        fontSize: 19,
        depth: 30,
      }
    );

    this.missionPillBg = this.add.graphics().setDepth(28);
    this.missionPillText = this.add
      .text(0, 0, `${t('Flug', 'Flight')} ${this.mission.id} · ${this.mission.divisorLabel}`, {
        fontFamily: FONT_DISPLAY,
        fontSize: '19px',
        color: '#fef08a',
        stroke: '#064e3b',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(29);

    this.progressBg = this.add.graphics().setDepth(28);
    this.progressFill = this.add.graphics().setDepth(29);
    this.progressText = this.add
      .text(0, 0, `1 / ${this.questions.length}`, {
        fontFamily: FONT_DISPLAY,
        fontSize: '16px',
        color: '#ffffff',
        stroke: '#064e3b',
        strokeThickness: 3,
      })
      .setOrigin(0.5)
      .setDepth(30);

    this.coinBadge = createCoinBadge(this, 0, 0, 30);
    this.audioControls = createAudioControls(this, 0, 0, 30, {
      onTtsToggle: (enabled) => {
        if (!enabled) return;
        if (this.storyIntroOpen) {
          ttsManager.speak(`${this.mission.title}. ${this.mission.introStory}`);
        } else if (this.victoryShown) {
          ttsManager.speak(`${this.victoryTitle.text}. ${this.victoryOutroText.text}`);
        } else {
          this.speakCurrentQuestion(false);
        }
      },
    });

    // Story Prompt & Equation Plank
    this.storyCardBg = this.add.graphics().setDepth(14);
    this.storyCardText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '15px',
        color: '#064e3b',
        fontStyle: 'bold',
        align: 'center',
      })
      .setOrigin(0.5)
      .setDepth(15);

    this.storySpeakBtn = createSpeakButton(
      this,
      0,
      0,
      16,
      () => this.speakCurrentQuestion(true),
      { compact: true }
    );

    this.plankImg = this.add.image(0, 0, 'wood_plank_banner').setDepth(15);
    this.equationText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '42px',
        color: '#451a03',
        stroke: '#fef3c7',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(16);

    // Feedback Pill
    this.feedbackContainer = this.add.container(0, 0).setDepth(22).setAlpha(0);
    this.feedbackBg = this.add.graphics();
    this.feedbackText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '20px',
        color: '#065f46',
        align: 'center',
      })
      .setOrigin(0.5);
    this.feedbackContainer.add([this.feedbackBg, this.feedbackText]);

    this.createAnswerStones();
    this.createIntroModal();
    this.createVictoryModal();

    // Keyboard shortcuts 1-4 and Enter/Space for intro
    const onKeyDown = (ev: KeyboardEvent) => {
      if (this.victoryShown) return;
      if (this.storyIntroOpen) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          this.dismissIntro();
        }
        return;
      }
      if (this.inputLocked) return;
      const idx = ['1', '2', '3', '4'].indexOf(ev.key);
      if (idx >= 0 && this.stones[idx] && !this.stones[idx].disabled) {
        this.onStoneSelected(this.stones[idx]);
      }
    };
    this.input.keyboard?.on('keydown', onKeyDown);

    const onResize = (size: Phaser.Structs.Size) => {
      this.applyLayout(size.width, size.height);
    };
    this.scale.on('resize', onResize);

    this.events.once('shutdown', () => {
      this.scale.off('resize', onResize);
      this.input.keyboard?.off('keydown', onKeyDown);
      ttsManager.stop();
    });

    this.loadCurrentQuestion(false);
    this.applyLayout(this.scale.width, this.scale.height);
    audioManager.setContext(this, 'piko');
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(0.05, delta / 1000);
    this.bobTime += dt;

    // Drift clouds gently
    const w = this.scale.width;
    for (const cloud of this.clouds) {
      const speed = (cloud.getData('speed') as number) || 10;
      cloud.x += speed * dt;
      if (cloud.x > w + 130) {
        cloud.x = -130;
      }
    }

    // Smoothly glide Piko along the sky arc
    const targetProgress = this.questionIndex / Math.max(1, this.questions.length);
    this.currentProgress = Phaser.Math.Linear(this.currentProgress, targetProgress, Math.min(1, dt * 5.2));
    const px = Phaser.Math.Linear(this.startX, this.endX, this.currentProgress);
    const arcY = -Math.sin(this.currentProgress * Math.PI) * this.pathArcHeight;
    const bobY = Math.sin(this.bobTime * 4.2) * 7;
    this.pikoSprite.setPosition(px, this.pathBaseY + arcY + bobY);
    this.pikoSprite.setAngle(Math.sin(this.bobTime * 3.1) * 4);

    gameState.snapshot.player = {
      x: Math.round(px),
      y: Math.round(this.pikoSprite.y),
      progress: Number(this.currentProgress.toFixed(2)),
    };

    // Gentle floating bob for rune stones
    if (!this.storyIntroOpen && !this.victoryShown) {
      for (const st of this.stones) {
        if (!st.disabled) {
          st.container.y = st.baseY + Math.sin(this.bobTime * 2.5 + st.bobPhase) * 5;
        }
      }
    }
  }

  private createAnswerStones(): void {
    for (let i = 0; i < 4; i++) {
      const container = this.add.container(0, 0).setDepth(18);
      const stoneImg = this.add.image(0, 0, 'rune_stone').setOrigin(0.5);
      const valueText = this.add
        .text(0, 0, '0', {
          fontFamily: FONT_DISPLAY,
          fontSize: '36px',
          color: '#451a03',
          stroke: '#fef3c7',
          strokeThickness: 4,
        })
        .setOrigin(0.5);
      const hitZone = this.add.zone(0, 0, 118, 118).setInteractive({ useHandCursor: true });

      container.add([stoneImg, valueText, hitZone]);

      const stone: AnswerStone = {
        container,
        stoneImg,
        valueText,
        hitZone,
        value: 0,
        disabled: false,
        baseX: 0,
        baseY: 0,
        bobPhase: i * 1.4,
      };

      hitZone.on('pointerover', () => {
        if (this.inputLocked || stone.disabled) return;
        this.tweens.add({ targets: container, scaleX: 1.09, scaleY: 1.09, duration: 90, ease: 'Back.easeOut' });
      });
      hitZone.on('pointerout', () => {
        if (stone.disabled) return;
        this.tweens.add({ targets: container, scaleX: 1, scaleY: 1, duration: 90 });
      });
      hitZone.on('pointerdown', () => {
        if (this.inputLocked || stone.disabled) return;
        container.setScale(0.94);
      });
      hitZone.on('pointerup', () => {
        if (this.inputLocked || stone.disabled) return;
        container.setScale(1);
        audioManager.unlockAndStartMusic(this);
        this.onStoneSelected(stone);
      });

      this.stones.push(stone);
    }
  }

  private createIntroModal(): void {
    this.introContainer = this.add.container(0, 0).setDepth(50);
    this.introScrim = this.add.graphics();
    this.introPanel = this.add.graphics();

    this.introHeaderText = this.add
      .text(0, 0, this.mission.title, {
        fontFamily: FONT_DISPLAY,
        fontSize: '24px',
        color: '#fef08a',
        stroke: '#064e3b',
        strokeThickness: 5,
        align: 'center',
      })
      .setOrigin(0.5);

    this.introBirdImg = this.add.image(0, 0, 'piko_bird').setOrigin(0.5);
    this.introTreasureImg = this.add
      .sprite(0, 0, 'piko_treasures', this.mission.treasureFrame)
      .setOrigin(0.5);
    if (!gameState.isDivisionMissionCompleted(this.mission.id)) {
      this.introTreasureImg.setTint(0x1e293b).setAlpha(0.75);
    }

    this.introBodyText = this.add
      .text(0, 0, this.mission.introStory, {
        fontFamily: FONT_BODY,
        fontSize: '15.5px',
        color: '#451a03',
        fontStyle: 'bold',
        align: 'center',
        lineSpacing: 4,
      })
      .setOrigin(0.5);

    this.introTreasureHint = this.add
      .text(
        0,
        0,
        t(
          `Ziel: ${this.mission.islandName} · ${this.mission.divisorLabel}`,
          `Goal: ${this.mission.islandName} · ${this.mission.divisorLabel}`
        ),
        {
          fontFamily: FONT_DISPLAY,
          fontSize: '15px',
          color: '#065f46',
          align: 'center',
        }
      )
      .setOrigin(0.5);

    this.introSpeakBtn = createSpeakButton(this, 0, 0, 52, () => {
      ttsManager.speakOrStop(`${this.mission.title}. ${this.mission.introStory}`);
    });

    this.introStartBtn = createPirateButton(
      this,
      0,
      0,
      210,
      50,
      t('Losfliegen!', 'Take Off!'),
      () => this.dismissIntro(),
      {
        fillColor: 0x10b981,
        highlightColor: 0x6ee7b7,
        borderColor: 0x064e3b,
        textColor: '#ffffff',
        fontSize: 22,
        depth: 52,
      }
    );

    this.introContainer.add([
      this.introScrim,
      this.introPanel,
      this.introHeaderText,
      this.introBirdImg,
      this.introTreasureImg,
      this.introBodyText,
      this.introTreasureHint,
      this.introSpeakBtn.container,
      this.introStartBtn.container,
    ]);
  }

  private dismissIntro(): void {
    if (!this.storyIntroOpen) return;
    this.storyIntroOpen = false;
    this.inputLocked = false;
    this.introContainer.setVisible(false);
    gameState.snapshot.storyIntroOpen = false;
    audioManager.unlockAndStartMusic(this);
    ttsManager.stop();
    if (ttsManager.isEnabled()) {
      this.speakCurrentQuestion(false);
    }
  }

  private createVictoryModal(): void {
    this.victoryContainer = this.add.container(0, 0).setDepth(55).setVisible(false);
    this.victoryScrim = this.add.graphics();
    this.victoryPanel = this.add.graphics();

    this.victoryTitle = this.add
      .text(0, 0, t('SCHATZ GEBORGEN!', 'TREASURE FOUND!'), {
        fontFamily: FONT_DISPLAY,
        fontSize: '28px',
        color: '#fef08a',
        stroke: '#064e3b',
        strokeThickness: 6,
        align: 'center',
      })
      .setOrigin(0.5);

    this.victoryGlow = this.add.graphics();
    this.victoryTreasureSprite = this.add
      .sprite(0, 0, 'piko_treasures', this.mission.treasureFrame)
      .setOrigin(0.5);

    this.victoryTreasureLabel = this.add
      .text(0, 0, this.mission.treasureName, {
        fontFamily: FONT_DISPLAY,
        fontSize: '21px',
        color: '#b45309',
        align: 'center',
      })
      .setOrigin(0.5);

    for (let i = 0; i < 3; i++) {
      const s = this.add.image(0, 0, 'star_badge').setDisplaySize(38, 38);
      this.victoryStars.push(s);
    }

    this.victoryOutroText = this.add
      .text(0, 0, this.mission.outroStory, {
        fontFamily: FONT_BODY,
        fontSize: '15px',
        color: '#451a03',
        fontStyle: 'bold',
        align: 'center',
        lineSpacing: 4,
      })
      .setOrigin(0.5);

    this.victoryStatsText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '18px',
        color: '#065f46',
        align: 'center',
      })
      .setOrigin(0.5);

    this.victorySpeakBtn = createSpeakButton(this, 0, 0, 57, () => {
      ttsManager.speakOrStop(
        `${this.victoryTitle.text}. ${this.mission.treasureName}. ${this.victoryOutroText.text}`
      );
    });

    this.victoryVaultBtn = createPirateButton(
      this,
      0,
      0,
      174,
      46,
      t('Schatzkammer', 'Treasure Vault'),
      () => {
        this.scene.start('MapScene', { openVaultTab: 'vault' });
      },
      {
        fillColor: 0xf59e0b,
        highlightColor: 0xfef08a,
        borderColor: 0x78350f,
        textColor: '#451a03',
        fontSize: 18,
        depth: 57,
      }
    );

    this.victoryNextBtn = createPirateButton(
      this,
      0,
      0,
      166,
      46,
      t('Nochmal fliegen', 'Fly Again'),
      () => {
        const targetId = this.nextMissionId ?? this.mission.id;
        this.scene.restart({ missionId: targetId });
      },
      {
        fillColor: 0x10b981,
        highlightColor: 0x6ee7b7,
        borderColor: 0x064e3b,
        textColor: '#ffffff',
        fontSize: 18,
        depth: 57,
      }
    );

    this.victoryMapBtn = createPirateButton(
      this,
      0,
      0,
      118,
      46,
      t('Karte', 'Map'),
      () => this.scene.start('MapScene'),
      {
        fillColor: 0x0284c7,
        highlightColor: 0x7dd3fc,
        borderColor: 0x0c4a6e,
        textColor: '#ffffff',
        fontSize: 18,
        depth: 57,
      }
    );

    this.victoryContainer.add([
      this.victoryScrim,
      this.victoryPanel,
      this.victoryTitle,
      this.victoryGlow,
      this.victoryTreasureSprite,
      this.victoryTreasureLabel,
      ...this.victoryStars,
      this.victoryOutroText,
      this.victoryStatsText,
      this.victorySpeakBtn.container,
      this.victoryVaultBtn.container,
      this.victoryNextBtn.container,
      this.victoryMapBtn.container,
    ]);
  }

  private loadCurrentQuestion(speakNow: boolean): void {
    const q = this.questions[this.questionIndex];
    if (!q) return;

    this.mistakesOnCurrent = 0;
    const eqStr = formatDivisionEquation(q.a, q.b, true);
    const prompt = generateDivisionStoryPrompt(this.mission, this.questionIndex, q.a, q.b);

    this.equationText.setText(eqStr);
    this.storyCardText.setText(prompt);
    this.progressText.setText(`${this.questionIndex + 1} / ${this.questions.length}`);

    q.choices.forEach((val, idx) => {
      const st = this.stones[idx];
      if (!st) return;
      st.value = val;
      st.disabled = false;
      st.valueText.setText(String(val));
      st.container.setAlpha(1).setScale(1);
      st.stoneImg.clearTint();
    });

    gameState.snapshot.questionIndex = this.questionIndex;
    gameState.snapshot.currentEquation = eqStr;
    gameState.snapshot.storyPrompt = prompt;
    gameState.snapshot.choices = [...q.choices];

    this.redrawProgressBar();
    this.redrawStoryCard(this.scale.width, this.scale.height);

    if (speakNow && ttsManager.isEnabled()) {
      this.speakCurrentQuestion(false);
    }
  }

  private speakCurrentQuestion(forceToggle: boolean): void {
    const q = this.questions[this.questionIndex];
    if (!q) return;
    const spoken = formatEquationForSpeech(q.a, q.b, undefined, 'divide');
    if (forceToggle) {
      ttsManager.speakOrStop(`${this.storyCardText.text} ${spoken}`);
    } else {
      ttsManager.speak(spoken);
    }
  }

  private onStoneSelected(stone: AnswerStone): void {
    const q = this.questions[this.questionIndex];
    if (!q) return;

    if (stone.value === q.answer) {
      this.inputLocked = true;
      audioManager.playSfx(this, 'sfx_correct', 0.78);

      const gained = getDivisionQuestionCoins(this.mistakesOnCurrent);
      if (this.mistakesOnCurrent === 0) {
        this.firstTryCorrect++;
      }
      if (gained > 0) {
        this.coinsEarned += gained;
        gameState.addBonusCoins(gained);
        this.coinBadge.setCoins(gameState.save.totalCoins);
        audioManager.playSfx(this, 'sfx_coin', 0.65);
      }

      spawnSparkleBurst(this, stone.container.x, stone.container.y, {
        depth: 42,
        count: 14,
        radius: 64,
      });

      const praises = getDivisionPraiseMessages();
      const msg = praises[this.questionIndex % praises.length];
      this.showFeedback(
        gained > 0 ? `${msg}  +${gained} 🪙` : msg,
        0xdcfce7,
        '#14532d'
      );

      // Piko joyful swoop pulse
      this.tweens.add({
        targets: this.pikoSprite,
        scaleX: this.pikoSprite.scaleX * 1.16,
        scaleY: this.pikoSprite.scaleY * 1.16,
        duration: 180,
        yoyo: true,
        ease: 'Back.easeOut',
      });

      this.questionIndex++;

      this.time.delayedCall(820, () => {
        if (!this.sys || !this.sys.isActive()) return;
        if (this.questionIndex >= this.questions.length) {
          this.showVictory();
        } else {
          this.inputLocked = false;
          this.loadCurrentQuestion(true);
        }
      });
    } else {
      this.mistakesOnCurrent++;
      stone.disabled = true;
      stone.container.setAlpha(0.45);
      stone.stoneImg.setTint(0x94a3b8);
      audioManager.playSfx(this, 'sfx_wrong', 0.6);

      this.tweens.add({
        targets: stone.container,
        x: stone.baseX + 8,
        duration: 50,
        yoyo: true,
        repeat: 3,
        onComplete: () => stone.container.setX(stone.baseX),
      });

      const encourages = getDivisionEncourageMessages();
      this.showFeedback(
        encourages[(this.mistakesOnCurrent - 1) % encourages.length],
        0xfef3c7,
        '#92400e'
      );
    }
  }

  private showFeedback(text: string, bgColor: number, textColor: string): void {
    this.currentFeedbackBg = bgColor;
    this.currentFeedbackColor = textColor;
    this.feedbackText.setText(text).setColor(textColor);
    const w = Math.max(200, this.feedbackText.width + 36);
    const h = 38;
    this.feedbackBg.clear();
    this.feedbackBg.fillStyle(bgColor, 0.96);
    this.feedbackBg.fillRoundedRect(-w / 2, -h / 2, w, h, 16);
    this.feedbackBg.lineStyle(3, 0x065f46, 1);
    this.feedbackBg.strokeRoundedRect(-w / 2, -h / 2, w, h, 16);

    this.tweens.killTweensOf(this.feedbackContainer);
    this.feedbackContainer.setAlpha(1).setScale(0.88);
    this.tweens.add({
      targets: this.feedbackContainer,
      scaleX: 1,
      scaleY: 1,
      duration: 160,
      ease: 'Back.easeOut',
    });
  }

  private showVictory(): void {
    this.victoryShown = true;
    this.inputLocked = true;
    gameState.snapshot.screen = 'victory';

    const stars = calculateStars(this.firstTryCorrect, this.questions.length);
    this.lastBonusCoins = getDivisionCompletionBonus(stars, this.mission.id);
    this.coinsEarned += this.lastBonusCoins;
    gameState.addBonusCoins(this.lastBonusCoins);
    const { newlyFoundTreasure } = gameState.markDivisionMissionCompleted(this.mission.id, stars);
    this.newlyFoundTreasure = newlyFoundTreasure;
    this.coinBadge.setCoins(gameState.save.totalCoins);

    // Check if next mission exists and is unlocked
    const allMissions = getDivisionMissions();
    const next = allMissions.find((m) => m.id === this.mission.id + 1);
    if (next && gameState.isDivisionMissionUnlocked(next.id)) {
      this.nextMissionId = next.id;
      this.victoryNextBtn.setLabel(t('Nächster Flug', 'Next Flight'));
    } else {
      this.nextMissionId = null;
      this.victoryNextBtn.setLabel(t('Nochmal fliegen', 'Fly Again'));
    }

    this.victoryTitle.setText(
      newlyFoundTreasure
        ? t('NEUER SCHATZ GEBORGEN!', 'NEW TREASURE FOUND!')
        : t('FLUG GEMEISTERT!', 'FLIGHT MASTERED!')
    );
    this.victoryTreasureLabel.setText(this.mission.treasureName);
    this.victoryStatsText.setText(
      t(
        `+${this.coinsEarned} Goldmünzen · ${this.firstTryCorrect}/${this.questions.length} sofort richtig`,
        `+${this.coinsEarned} Gold Coins · ${this.firstTryCorrect}/${this.questions.length} first try`
      )
    );

    this.victoryStars.forEach((star, i) => {
      star.setTint(i < stars ? 0xffffff : 0x64748b).setAlpha(i < stars ? 1 : 0.45);
    });

    this.victoryContainer.setVisible(true);
    this.layoutVictoryModal(this.scale.width, this.scale.height);

    audioManager.setContext(this, 'victory');
    audioManager.playChestOpenSfx(this, 'chest', 0.85);
    spawnTreasureChestCelebration(this, this.victoryTreasureSprite.x, this.victoryTreasureSprite.y, {
      depth: 62,
      radius: 120,
    });

    if (ttsManager.isEnabled()) {
      ttsManager.speak(`${this.victoryTitle.text}. ${this.mission.treasureName}. ${this.victoryOutroText.text}`);
    }
  }

  private redrawProgressBar(): void {
    const w = this.scale.width;
    const isNarrow = w < 640;
    const barW = isNarrow ? 112 : 160;
    const barH = 24;
    const bx = this.progressText.x;
    const by = this.progressText.y;

    this.progressBg.clear();
    this.progressBg.fillStyle(0x064e3b, 0.88);
    this.progressBg.fillRoundedRect(bx - barW / 2, by - barH / 2, barW, barH, 12);
    this.progressBg.lineStyle(2.5, 0xfbbf24, 1);
    this.progressBg.strokeRoundedRect(bx - barW / 2, by - barH / 2, barW, barH, 12);

    const frac = Math.min(1, this.questionIndex / Math.max(1, this.questions.length));
    this.progressFill.clear();
    if (frac > 0) {
      this.progressFill.fillStyle(0x10b981, 1);
      this.progressFill.fillRoundedRect(
        bx - barW / 2 + 3,
        by - barH / 2 + 3,
        Math.max(14, (barW - 6) * frac),
        barH - 6,
        9
      );
    }
  }

  private redrawStoryCard(w: number, h: number): void {
    const safe = getSafeAreaInsets();
    const safeW = Math.max(260, w - safe.left - safe.right - 24);
    const cardW = Math.min(safeW, 660);
    const hasSpeak = ttsManager.isSupported();
    const textWrapW = cardW - (hasSpeak ? 74 : 28);
    const isShort = h < 480;

    this.storyCardText
      .setFontSize(isShort ? '12.5px' : w < 520 ? '13.5px' : '15px')
      .setWordWrapWidth(textWrapW);

    const cardH = Math.max(isShort ? 36 : 42, this.storyCardText.height + 14);
    const cx = safe.left + (w - safe.left - safe.right) / 2;
    const cy = this.storyCardText.y;

    this.storyCardBg.clear();
    this.storyCardBg.fillStyle(0xfffbeb, 0.94);
    this.storyCardBg.fillRoundedRect(cx - cardW / 2, cy - cardH / 2, cardW, cardH, 14);
    this.storyCardBg.lineStyle(2.5, 0x059669, 1);
    this.storyCardBg.strokeRoundedRect(cx - cardW / 2, cy - cardH / 2, cardW, cardH, 14);

    if (hasSpeak) {
      this.storyCardText.setX(cx - 18);
      this.storySpeakBtn.setPosition(cx + cardW / 2 - 24, cy).setScale(isShort ? 0.85 : 0.95);
    } else {
      this.storyCardText.setX(cx);
    }
  }

  private applyLayout(w: number, h: number): void {
    const pad = Math.max(10, Math.round(Math.min(w, h) * 0.022));
    const safe = getSafeAreaInsets();
    const padLeft = pad + safe.left;
    const padRight = pad + safe.right;
    const padTop = pad + safe.top;
    const padBottom = pad + safe.bottom;
    const safeW = Math.max(240, w - padLeft - padRight);
    const centerX = padLeft + safeW / 2;
    const isShort = h < 480;
    const isNarrow = w < 680;

    // Background cover
    const bgScale = Math.max(w / 2048, h / 1024);
    this.bg.setPosition(w / 2, h / 2).setScale(bgScale);

    for (const cloud of this.clouds) {
      const yFrac = (cloud.getData('yFrac') as number) || 0.2;
      cloud.setY(padTop + h * yFrac);
    }

    // Top HUD
    const audioW = this.audioControls.width;
    const hudY = padTop + 22;
    const neededHudW = 104 + 130 + audioW + 24;
    const hudScale = Math.min(isShort ? 0.86 : 1, Math.max(0.6, safeW / neededHudW));

    this.backBtn.setScale(hudScale).setPosition(padLeft + 49 * hudScale, hudY);
    this.audioControls.container
      .setScale(hudScale)
      .setPosition(w - padRight - (audioW / 2) * hudScale, hudY);
    this.coinBadge.container
      .setScale(hudScale)
      .setPosition(w - padRight - (audioW + 71) * hudScale, hudY);

    // Mission Pill + Progress
    const pillY = isNarrow ? padTop + 68 : hudY;
    this.missionPillText.setFontSize(isShort ? '14px' : isNarrow ? '15px' : '18px');
    const pillW = Math.min(safeW * 0.62, Math.max(180, this.missionPillText.width + 28));
    const pillH = isShort ? 32 : 38;
    const pillX = isNarrow ? centerX - 58 : centerX - 64;
    this.missionPillBg.clear();
    this.missionPillBg.fillStyle(0x065f46, 0.92);
    this.missionPillBg.fillRoundedRect(pillX - pillW / 2, pillY - pillH / 2, pillW, pillH, 16);
    this.missionPillBg.lineStyle(2.5, 0xfbbf24, 1);
    this.missionPillBg.strokeRoundedRect(pillX - pillW / 2, pillY - pillH / 2, pillW, pillH, 16);
    this.missionPillText.setPosition(pillX, pillY);

    const progX = Math.min(
      w - padRight - (isNarrow ? 62 : (audioW + 145) * hudScale + 88),
      pillX + pillW / 2 + (isNarrow ? 66 : 92)
    );
    this.progressText.setPosition(progX, pillY);
    this.redrawProgressBar();

    // Sky Flight Track & Castle Ruin
    const skyTop = pillY + pillH / 2 + (isShort ? 18 : 28);
    const skyH = isShort ? h * 0.23 : h * 0.25;
    this.pathBaseY = skyTop + skyH * 0.62;
    this.pathArcHeight = Math.min(48, skyH * 0.34);
    this.startX = padLeft + Math.min(110, safeW * 0.14);
    this.endX = w - padRight - Math.min(115, safeW * 0.15);

    const castleSize = isShort
      ? Math.min(96, h * 0.24)
      : Math.max(96, Math.min(152, Math.round(Math.min(w * 0.16, h * 0.24))));
    this.castleImg.setPosition(this.endX + 10, this.pathBaseY - 4).setDisplaySize(castleSize, castleSize);

    const pikoSize = isShort
      ? 72
      : Math.max(76, Math.min(118, Math.round(Math.min(w * 0.12, h * 0.18))));
    this.pikoSprite.setDisplaySize(pikoSize, pikoSize);

    // Draw dashed golden sky flight path
    this.pathGfx.clear();
    const steps = 18;
    for (let i = 0; i <= steps; i++) {
      const frac = i / steps;
      const x = Phaser.Math.Linear(this.startX, this.endX - castleSize * 0.22, frac);
      const y = this.pathBaseY - Math.sin(frac * Math.PI) * this.pathArcHeight;
      this.pathGfx.fillStyle(0xffffff, 0.72);
      this.pathGfx.fillCircle(x, y, i % 2 === 0 ? 4.5 : 3);
      this.pathGfx.fillStyle(0xfef08a, 0.9);
      this.pathGfx.fillCircle(x, y, i % 2 === 0 ? 3 : 2);
    }

    // Story Card + Equation Plank
    const storyY = this.pathBaseY + (isShort ? 38 : 58);
    this.storyCardText.setPosition(centerX, storyY);
    this.redrawStoryCard(w, h);

    const plankY = storyY + (isShort ? 48 : 66);
    const plankW = Math.min(safeW * 0.82, isShort ? 310 : 410);
    const plankH = isShort ? 58 : 78;
    this.plankImg.setPosition(centerX, plankY).setDisplaySize(plankW, plankH);
    this.equationText
      .setPosition(centerX, plankY - 2)
      .setFontSize(isShort ? '28px' : w < 440 ? '32px' : '40px');

    this.feedbackContainer.setPosition(centerX, plankY + plankH / 2 + (isShort ? 18 : 24));

    // Floating Rune Stones (4 in a row on landscape, 2x2 on narrow portrait)
    const stonesAreaTop = plankY + plankH / 2 + (isShort ? 34 : 50);
    const stonesAreaBottom = h - padBottom - (isShort ? 10 : 18);
    const availH = Math.max(84, stonesAreaBottom - stonesAreaTop);
    const useGrid2x2 = w < 520 && h > 560;

    if (useGrid2x2) {
      const stoneSize = Math.max(82, Math.min(118, Math.floor(Math.min(safeW * 0.38, availH * 0.44))));
      const colGap = Math.min(168, safeW * 0.42);
      const rowGap = Math.min(126, availH * 0.48);
      const midY = stonesAreaTop + availH / 2;
      this.stones.forEach((st, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        st.baseX = centerX + (col === 0 ? -colGap / 2 : colGap / 2);
        st.baseY = midY + (row === 0 ? -rowGap / 2 : rowGap / 2);
        st.container.setPosition(st.baseX, st.baseY);
        st.stoneImg.setDisplaySize(stoneSize, stoneSize);
        st.valueText.setFontSize(`${Math.round(stoneSize * 0.38)}px`);
        st.hitZone.setSize(stoneSize + 10, stoneSize + 10);
      });
    } else {
      const stoneSize = Math.max(
        74,
        Math.min(isShort ? 88 : 124, Math.floor(Math.min((safeW - 48) / 4.2, availH * 0.88)))
      );
      const spacing = Math.min(stoneSize + 36, safeW / 4.15);
      const rowY = stonesAreaTop + availH / 2;
      this.stones.forEach((st, i) => {
        st.baseX = centerX + (i - 1.5) * spacing;
        st.baseY = rowY;
        st.container.setPosition(st.baseX, st.baseY);
        st.stoneImg.setDisplaySize(stoneSize, stoneSize);
        st.valueText.setFontSize(`${Math.round(stoneSize * 0.38)}px`);
        st.hitZone.setSize(stoneSize + 10, stoneSize + 10);
      });
    }

    if (this.storyIntroOpen) this.layoutIntroModal(w, h);
    if (this.victoryShown) this.layoutVictoryModal(w, h);
  }

  private layoutIntroModal(w: number, h: number): void {
    const safe = getSafeAreaInsets();
    this.introScrim.clear();
    this.introScrim.fillStyle(0x0f172a, 0.68);
    this.introScrim.fillRect(0, 0, w, h);

    const pw = Math.min(w - safe.left - safe.right - 24, 560);
    const ph = Math.min(h - safe.top - safe.bottom - 24, 460);
    const px = safe.left + (w - safe.left - safe.right) / 2;
    const py = safe.top + (h - safe.top - safe.bottom) / 2;

    this.introPanel.clear();
    this.introPanel.fillStyle(0xfffbeb, 0.98);
    this.introPanel.fillRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 24);
    this.introPanel.lineStyle(5, 0x065f46, 1);
    this.introPanel.strokeRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 24);
    this.introPanel.fillStyle(0x10b981, 1);
    this.introPanel.fillRoundedRect(px - pw / 2 + 10, py - ph / 2 + 10, pw - 20, 50, 16);

    this.introHeaderText
      .setPosition(px, py - ph / 2 + 35)
      .setFontSize(pw < 360 ? '18px' : '22px')
      .setWordWrapWidth(pw - 36);

    const artY = py - ph * 0.17;
    const birdSize = Math.min(106, ph * 0.24);
    const trSize = Math.min(82, ph * 0.19);
    this.introBirdImg.setPosition(px - pw * 0.17, artY).setDisplaySize(birdSize, birdSize);
    this.introTreasureImg.setPosition(px + pw * 0.17, artY).setDisplaySize(trSize, trSize);

    this.introTreasureHint
      .setPosition(px, artY + birdSize * 0.52 + 8)
      .setFontSize(pw < 380 ? '13px' : '15px')
      .setWordWrapWidth(pw - 40);

    const btnY = py + ph / 2 - 38;
    const bodyTop = this.introTreasureHint.y + 18;
    const bodyBottom = btnY - 38;
    const availBodyH = Math.max(60, bodyBottom - bodyTop);

    let fSize = pw < 380 ? 13 : 15;
    this.introBodyText.setFontSize(`${fSize}px`).setWordWrapWidth(pw - 44);
    while (this.introBodyText.height > availBodyH && fSize > 10.5) {
      fSize -= 0.5;
      this.introBodyText.setFontSize(`${fSize}px`);
    }
    this.introBodyText.setPosition(px, bodyTop + availBodyH / 2);

    const btnScale = Math.min(1, (pw - 36) / 360);
    if (ttsManager.isSupported()) {
      this.introSpeakBtn.setScale(btnScale).setPosition(px - 116 * btnScale, btnY);
      this.introStartBtn.setScale(btnScale).setPosition(px + 60 * btnScale, btnY);
    } else {
      this.introStartBtn.setScale(btnScale).setPosition(px, btnY);
    }
  }

  private layoutVictoryModal(w: number, h: number): void {
    const safe = getSafeAreaInsets();
    this.victoryScrim.clear();
    this.victoryScrim.fillStyle(0x0f172a, 0.72);
    this.victoryScrim.fillRect(0, 0, w, h);

    const pw = Math.min(w - safe.left - safe.right - 24, 580);
    const ph = Math.min(h - safe.top - safe.bottom - 20, 500);
    const px = safe.left + (w - safe.left - safe.right) / 2;
    const py = safe.top + (h - safe.top - safe.bottom) / 2;

    this.victoryPanel.clear();
    this.victoryPanel.fillStyle(0xfffbeb, 0.98);
    this.victoryPanel.fillRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 24);
    this.victoryPanel.lineStyle(5, 0x065f46, 1);
    this.victoryPanel.strokeRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 24);
    this.victoryPanel.fillStyle(0x10b981, 1);
    this.victoryPanel.fillRoundedRect(px - pw / 2 + 10, py - ph / 2 + 10, pw - 20, 50, 16);

    this.victoryTitle
      .setPosition(px, py - ph / 2 + 35)
      .setFontSize(pw < 360 ? '19px' : '24px');

    const trY = py - ph * 0.17;
    const trSize = Math.min(112, ph * 0.24);
    this.victoryGlow.clear();
    this.victoryGlow.fillStyle(0xfef08a, 0.55);
    this.victoryGlow.fillCircle(px, trY, trSize * 0.56);
    this.victoryGlow.lineStyle(3, 0xf59e0b, 0.9);
    this.victoryGlow.strokeCircle(px, trY, trSize * 0.56);

    this.victoryTreasureSprite.setPosition(px, trY).setDisplaySize(trSize, trSize);
    this.victoryTreasureLabel
      .setPosition(px, trY + trSize * 0.56 + 14)
      .setFontSize(pw < 360 ? '17px' : '21px');

    const starsY = this.victoryTreasureLabel.y + 30;
    const starSize = Math.min(34, ph * 0.075);
    this.victoryStars.forEach((s, i) => {
      s.setPosition(px + (i - 1) * (starSize + 10), starsY).setDisplaySize(starSize, starSize);
    });

    const btnY = py + ph / 2 - 36;
    const statsY = btnY - 40;
    this.victoryStatsText.setPosition(px, statsY).setFontSize(pw < 380 ? '14px' : '17px');

    const outroTop = starsY + starSize * 0.6 + 8;
    const outroAvailH = Math.max(46, statsY - 16 - outroTop);
    let fSize = pw < 380 ? 12.5 : 14.5;
    this.victoryOutroText.setFontSize(`${fSize}px`).setWordWrapWidth(pw - 44);
    while (this.victoryOutroText.height > outroAvailH && fSize > 10) {
      fSize -= 0.5;
      this.victoryOutroText.setFontSize(`${fSize}px`);
    }
    this.victoryOutroText.setPosition(px, outroTop + outroAvailH / 2);

    this.victorySpeakBtn
      .setScale(0.85)
      .setPosition(px + pw / 2 - 64, py - ph / 2 + 86);

    const btnScale = Math.min(0.95, (pw - 32) / 486);
    this.victoryVaultBtn.setScale(btnScale).setPosition(px - 144 * btnScale, btnY);
    this.victoryNextBtn.setScale(btnScale).setPosition(px + 28 * btnScale, btnY);
    this.victoryMapBtn.setScale(btnScale).setPosition(px + 178 * btnScale, btnY);
  }
}
