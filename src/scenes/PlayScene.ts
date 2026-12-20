import Phaser from 'phaser';
import { audioManager, MusicContext } from '../audio';
import { generateCannonStoryPrompt, getCannonStoryForLevel } from '../cannonStory';
import { spawnTreasureChestCelebration } from '../celebrationEffects';
import { drawCosmeticIcon, getExclusiveCosmeticForBonusLevel, JosefineVisual } from '../cosmetics';
import { gameState } from '../gameState';
import { t } from '../i18n';
import {
  calculateStars,
  generateQuestionsForBonusLevel,
  generateQuestionsForLevel,
  getBonusDifficulty,
  getBonusTimeLimit,
  getCompletionBonusCoins,
  getEncourageMessages,
  getLevelById,
  getPraiseMessages,
  getQuestionCoins,
} from '../levels';
import { getPirateName } from '../pirateName';
import { persistSaveData } from '../platform';
import { isProfileModalOpen } from '../profileModal';
import { ShipVisual } from '../shipRenderer';
import {
  generateBonusStoryPrompt,
  generateLockStoryPrompt,
  generateStoryPrompt,
  getBonusStoryForLevel,
  getCargoForLevel,
  getLockStoryForLevel,
  getStoryForLevel,
} from '../story';
import {
  buildGearEnrichedIntro,
  buildGearEnrichedOutro,
  decorateStoryPromptWithGear,
  getGearPraiseRemark,
} from '../storyGear';
import { formatEquationForSpeech, ttsManager } from '../tts';
import {
  BonusDifficultyConfig,
  BonusDifficultyId,
  LevelConfig,
  PlayMode,
  Question,
  WeatherType,
} from '../types';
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
import {
  getWeatherBadgeColors,
  getWeatherForQuestion,
  getWeatherLabel,
  WeatherSystem,
} from '../weather';

interface AnswerBarrel {
  container: Phaser.GameObjects.Container;
  barrelImg: Phaser.GameObjects.Image;
  buoyGfx: Phaser.GameObjects.Graphics;
  badgeBg: Phaser.GameObjects.Graphics;
  valueText: Phaser.GameObjects.Text;
  hitZone: Phaser.GameObjects.Zone;
  value: number;
  disabled: boolean;
  baseX: number;
  baseY: number;
  bobPhase: number;
}

type KeypadAction = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | 'DEL' | 'OK';

interface KeypadButton {
  key: KeypadAction;
  label: string;
  container: Phaser.GameObjects.Container;
  shadow: Phaser.GameObjects.Graphics;
  bg: Phaser.GameObjects.Graphics;
  txt: Phaser.GameObjects.Text;
  hitZone: Phaser.GameObjects.Zone;
}

export class PlayScene extends Phaser.Scene {
  private level!: LevelConfig;
  private playMode: PlayMode = 'choice';
  private questions: Question[] = [];
  private questionIndex = 0;
  private firstTryCorrect = 0;
  private mistakesOnCurrent = 0;
  private levelCoinsEarned = 0;
  private lastBonusCoins = 0;
  private inputLocked = false;
  private storyIntroOpen = true;
  private victoryShown = false;
  private introGearKey?: string;

  // Dynamic Weather & Cannon Mode state
  private weatherSystem!: WeatherSystem;
  private currentWeather: WeatherType = 'sunny';
  private weatherPillBg!: Phaser.GameObjects.Graphics;
  private weatherPillText!: Phaser.GameObjects.Text;
  private aimArcGfx!: Phaser.GameObjects.Graphics;
  private hoveredBarrel: AnswerBarrel | null = null;
  private shipDisplaySize = 110;

  // Bonus-Insel gentle timer & wager state
  private bonusDifficulty: BonusDifficultyConfig = getBonusDifficulty('easy');
  private bonusWager = 0;
  private bonusTimeLeft = 90;
  private bonusMaxTime = 90;
  private bonusElapsedSec = 0;
  private bonusTimerPaused = false;
  private timeUpShown = false;
  private newlyUnlockedRewardId?: string;

  // Zahlenschloss state
  private typedAnswer = '';
  private clearOnNextDigit = false;

  // Scene display objects
  private bg!: Phaser.GameObjects.Image;
  private waves!: Phaser.GameObjects.TileSprite;
  private trackGfx!: Phaser.GameObjects.Graphics;
  private island!: Phaser.GameObjects.Image;
  private ship!: ShipVisual;
  private josefine!: JosefineVisual;

  // HUD
  private backBtn!: ButtonHandle;
  private levelPillBg!: Phaser.GameObjects.Graphics;
  private levelPillText!: Phaser.GameObjects.Text;
  private progressBg!: Phaser.GameObjects.Graphics;
  private progressFill!: Phaser.GameObjects.Graphics;
  private progressText!: Phaser.GameObjects.Text;
  private timerContainer!: Phaser.GameObjects.Container;
  private timerBg!: Phaser.GameObjects.Graphics;
  private timerFill!: Phaser.GameObjects.Graphics;
  private timerText!: Phaser.GameObjects.Text;
  private timerPlusText!: Phaser.GameObjects.Text;
  private coinBadge!: { container: Phaser.GameObjects.Container; setCoins: (n: number) => void };
  private audioControls!: AudioControlsHandle;

  // Story Question Context & Equation Plank & Feedback
  private storyCardBg!: Phaser.GameObjects.Graphics;
  private storyCardText!: Phaser.GameObjects.Text;
  private storySpeakBtn!: SpeakButtonHandle;
  private plankImg!: Phaser.GameObjects.Image;
  private equationText!: Phaser.GameObjects.Text;
  private lockSlotBg!: Phaser.GameObjects.Graphics;
  private lockSlotText!: Phaser.GameObjects.Text;
  private lockPadlockGfx!: Phaser.GameObjects.Graphics;
  private feedbackContainer!: Phaser.GameObjects.Container;
  private feedbackBg!: Phaser.GameObjects.Graphics;
  private feedbackText!: Phaser.GameObjects.Text;

  // Choice / Bonus barrels & Cannon floating target buoys
  private barrels: AnswerBarrel[] = [];

  // Lock mode in-game number pad
  private keypadContainer!: Phaser.GameObjects.Container;
  private keypadPanelBg!: Phaser.GameObjects.Graphics;
  private keypadButtons: KeypadButton[] = [];

  // Story Intro Modal
  private introContainer!: Phaser.GameObjects.Container;
  private introScrim!: Phaser.GameObjects.Graphics;
  private introPanel!: Phaser.GameObjects.Graphics;
  private introHeaderText!: Phaser.GameObjects.Text;
  private introJosefine!: JosefineVisual;
  private introShip!: ShipVisual;
  private introBodyText!: Phaser.GameObjects.Text;
  private introBonusRewardBg!: Phaser.GameObjects.Graphics;
  private introBonusRewardIcon!: Phaser.GameObjects.Graphics;
  private introBonusRewardText!: Phaser.GameObjects.Text;
  private introSpeakBtn!: SpeakButtonHandle;
  private introStartBtn!: ButtonHandle;

  // Victory Overlay + Cargo Purchase / Bonus Reward
  private victoryContainer!: Phaser.GameObjects.Container;
  private victoryScrim!: Phaser.GameObjects.Graphics;
  private victoryPanel!: Phaser.GameObjects.Graphics;
  private victoryTitle!: Phaser.GameObjects.Text;
  private victoryChest!: Phaser.GameObjects.Sprite;
  private victoryStars: Phaser.GameObjects.Image[] = [];
  private victoryOutroText!: Phaser.GameObjects.Text;
  private victoryStatsText!: Phaser.GameObjects.Text;
  private victoryCargoBg!: Phaser.GameObjects.Graphics;
  private victoryCargoIcon!: Phaser.GameObjects.Sprite;
  private victoryRewardIcon!: Phaser.GameObjects.Graphics;
  private victoryCargoText!: Phaser.GameObjects.Text;
  private victorySpeakBtn!: SpeakButtonHandle;
  private primaryVictoryBtn!: ButtonHandle;
  private mapBtn!: ButtonHandle;
  private shopVictoryBtn!: ButtonHandle;
  private victoryPrimaryAction: 'buy' | 'replay' | 'next' = 'next';

  // Time-Up Gentle Overlay (Bonus-Insel)
  private timeUpContainer!: Phaser.GameObjects.Container;
  private timeUpScrim!: Phaser.GameObjects.Graphics;
  private timeUpPanel!: Phaser.GameObjects.Graphics;
  private timeUpTitle!: Phaser.GameObjects.Text;
  private timeUpJosefine!: JosefineVisual;
  private timeUpBodyText!: Phaser.GameObjects.Text;
  private timeUpRetryBtn!: ButtonHandle;
  private timeUpMapBtn!: ButtonHandle;

  // Ship voyage geometry
  private shipStartX = 150;
  private shipEndX = 900;
  private shipBaseY = 200;
  private currentProgress = 0;
  private currentFeedbackBg = 0xfffbeb;
  private currentFeedbackColor = '#451a03';
  private lockDisplayState: 'normal' | 'correct' | 'wrong' = 'normal';

  constructor() {
    super({ key: 'PlayScene' });
  }

  public init(data?: {
    levelId?: number;
    mode?: PlayMode;
    bonusDifficulty?: BonusDifficultyId;
    wagerPaid?: number;
  }): void {
    const id = data?.levelId ?? gameState.activeLevelId ?? 1;
    this.level = getLevelById(id);
    this.playMode = data?.mode ?? gameState.playMode ?? 'choice';
    gameState.activeLevelId = this.level.id;
    gameState.playMode = this.playMode;

    if (this.playMode === 'bonus') {
      const bonusStory = getBonusStoryForLevel(this.level.id);
      this.bonusDifficulty = getBonusDifficulty(data?.bonusDifficulty ?? 'easy');
      this.bonusWager = Math.max(0, Math.floor(data?.wagerPaid ?? 0));
      this.questions = generateQuestionsForBonusLevel(this.level, bonusStory.questionCount);
      this.bonusMaxTime = getBonusTimeLimit(this.level, this.bonusDifficulty.id);
      this.bonusTimeLeft = this.bonusMaxTime;
      this.bonusElapsedSec = 0;
      this.bonusTimerPaused = false;
    } else {
      this.bonusDifficulty = getBonusDifficulty('easy');
      this.bonusWager = 0;
      this.questions = generateQuestionsForLevel(this.level);
      this.bonusMaxTime = 0;
      this.bonusTimeLeft = 0;
      this.bonusElapsedSec = 0;
      this.bonusTimerPaused = false;
    }

    this.questionIndex = 0;
    this.firstTryCorrect = 0;
    this.mistakesOnCurrent = 0;
    this.levelCoinsEarned = 0;
    this.lastBonusCoins = 0;
    this.storyIntroOpen = true;
    this.inputLocked = true;
    this.victoryShown = false;
    this.timeUpShown = false;
    this.introGearKey = undefined;
    this.newlyUnlockedRewardId = undefined;
    this.currentProgress = 0;
    this.typedAnswer = '';
    this.clearOnNextDigit = false;
    this.lockDisplayState = 'normal';
    this.barrels = [];
    this.keypadButtons = [];
    this.victoryStars = [];
    this.hoveredBarrel = null;
    this.currentWeather = getWeatherForQuestion(this.level.id, this.playMode, 0);

    gameState.snapshot.screen = 'playing';
    gameState.snapshot.currentLevel = this.level.id;
    gameState.snapshot.questionIndex = 0;
    gameState.snapshot.totalQuestions = this.questions.length;
    gameState.snapshot.playMode = this.playMode;
    gameState.snapshot.weather = this.currentWeather;
    gameState.snapshot.typedAnswer = '';
    gameState.snapshot.bonusTimeRemaining =
      this.playMode === 'bonus' ? Math.ceil(this.bonusTimeLeft) : undefined;
    gameState.snapshot.bonusDifficulty =
      this.playMode === 'bonus' ? this.bonusDifficulty.id : undefined;
    gameState.snapshot.bonusWager = this.playMode === 'bonus' ? this.bonusWager : undefined;
    gameState.syncSnapshotMeta();
    gameState.snapshot.lives = 3;
    gameState.snapshot.storyIntroOpen = true;
  }

  public create(): void {
    this.bg = this.add.image(0, 0, 'ocean_sky').setOrigin(0.5).setDepth(0);
    this.waves = this.add.tileSprite(0, 0, 1280, 140, 'ocean_waves').setOrigin(0.5, 1).setDepth(2);

    this.weatherSystem = new WeatherSystem(this, this.currentWeather);

    this.trackGfx = this.add.graphics().setDepth(4);
    this.island = this.add.image(0, 0, 'treasure_island').setDepth(5);
    if (this.playMode === 'bonus') {
      this.island.setTint(0xfef08a);
    } else if (this.playMode === 'cannon') {
      this.island.setTint(0x94a3b8);
    }

    this.ship = new ShipVisual(this, 0, 0, {
      animated: true,
      depth: 7,
      showCannon: this.playMode === 'cannon',
    });
    this.josefine = new JosefineVisual(this, 0, 0, {
      mode: 'animated',
      anchorBottom: true,
      depth: 8,
    });

    this.aimArcGfx = this.add.graphics().setDepth(18);

    // Top HUD
    this.backBtn = createPirateButton(
      this,
      0,
      0,
      102,
      44,
      t('Karte', 'Map'),
      () => this.scene.start('MapScene'),
      {
        fillColor: 0xd97706,
        highlightColor: 0xfde68a,
        borderColor: 0x451a03,
        textColor: '#ffffff',
        fontSize: 20,
        depth: 30,
      }
    );

    this.levelPillBg = this.add.graphics().setDepth(28);
    this.levelPillText = this.add
      .text(0, 0, `Level ${this.level.id} · ${this.level.title}`, {
        fontFamily: FONT_DISPLAY,
        fontSize: '20px',
        color: '#fef08a',
      })
      .setOrigin(0.5)
      .setDepth(29);

    this.weatherPillBg = this.add.graphics().setDepth(28);
    this.weatherPillText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '12.5px',
        fontStyle: 'bold',
        color: '#fef9c3',
      })
      .setOrigin(0.5)
      .setDepth(29);

    this.progressBg = this.add.graphics().setDepth(28);
    this.progressFill = this.add.graphics().setDepth(29);
    this.progressText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '18px',
        color: '#ffffff',
        stroke: '#451a03',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(30);

    // Gentle Bonus-Insel Timer Bar
    this.timerContainer = this.add
      .container(0, 0)
      .setDepth(30)
      .setVisible(this.playMode === 'bonus');
    this.timerBg = this.add.graphics();
    this.timerFill = this.add.graphics();
    this.timerText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '16px',
        color: '#ffffff',
        stroke: '#451a03',
        strokeThickness: 4,
      })
      .setOrigin(0.5);
    this.timerPlusText = this.add
      .text(0, 0, '+3s!', {
        fontFamily: FONT_DISPLAY,
        fontSize: '17px',
        color: '#fef08a',
        stroke: '#14532d',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setAlpha(0);
    this.timerContainer.add([this.timerBg, this.timerFill, this.timerText, this.timerPlusText]);

    this.coinBadge = createCoinBadge(this, 0, 0, 30);
    this.audioControls = createAudioControls(this, 0, 0, 30, {
      onTtsToggle: (enabled) => {
        if (enabled) {
          this.speakActiveContext();
        }
      },
    });

    // Story Question Prompt Ribbon above Plank
    this.storyCardBg = this.add.graphics().setDepth(10);
    this.storyCardText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '16px',
        color: '#451a03',
        fontStyle: 'bold',
        align: 'center',
      })
      .setOrigin(0.5)
      .setDepth(11);
    this.storySpeakBtn = createSpeakButton(
      this,
      0,
      0,
      12,
      () => {
        const q = this.questions[this.questionIndex];
        const eqSpeech = q ? formatEquationForSpeech(q.a, q.b) : '';
        ttsManager.speakOrStop(`${this.storyCardText.text}. ${eqSpeech}`);
      },
      { compact: true }
    );

    // Question Plank + Zahlenschloss Answer Slot
    this.plankImg = this.add.image(0, 0, 'wood_plank_banner').setDepth(10);
    this.lockPadlockGfx = this.add.graphics().setDepth(11).setVisible(this.playMode === 'lock');
    this.equationText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '52px',
        color: '#451a03',
        stroke: '#fef3c7',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(11);

    this.lockSlotBg = this.add.graphics().setDepth(11).setVisible(this.playMode === 'lock');
    this.lockSlotText = this.add
      .text(0, 0, '?', {
        fontFamily: FONT_DISPLAY,
        fontSize: '36px',
        color: '#451a03',
      })
      .setOrigin(0.5)
      .setDepth(12)
      .setVisible(this.playMode === 'lock');

    // Feedback speech bubble
    this.feedbackContainer = this.add.container(0, 0).setDepth(14);
    this.feedbackBg = this.add.graphics();
    this.feedbackText = this.add
      .text(
        0,
        0,
        t(
          `Auf geht’s! Kurs: ${this.level.islandName}!`,
          `Let’s go! Course: ${this.level.islandName}!`
        ),
        {
          fontFamily: FONT_BODY,
          fontSize: '18px',
          color: '#451a03',
          fontStyle: 'bold',
          align: 'center',
        }
      )
      .setOrigin(0.5);
    this.feedbackContainer.add([this.feedbackBg, this.feedbackText]);

    // 4 Answer Barrels (choice & bonus) or Floating Target Buoys (cannon)
    for (let i = 0; i < 4; i++) {
      const container = this.add
        .container(0, 0)
        .setDepth(16)
        .setVisible(this.playMode !== 'lock');
      const barrelImg = this.add
        .image(0, 0, 'wooden_barrel')
        .setOrigin(0.5)
        .setVisible(this.playMode !== 'cannon');
      const buoyGfx = this.add.graphics().setVisible(this.playMode === 'cannon');
      const badgeBg = this.add.graphics();
      const valueText = this.add
        .text(0, 0, '', {
          fontFamily: FONT_DISPLAY,
          fontSize: '40px',
          color: '#451a03',
        })
        .setOrigin(0.5);
      const hitZone = this.add.zone(0, 0, 128, 128).setInteractive({ useHandCursor: true });

      container.add([barrelImg, buoyGfx, badgeBg, valueText, hitZone]);

      const barrel: AnswerBarrel = {
        container,
        barrelImg,
        buoyGfx,
        badgeBg,
        valueText,
        hitZone,
        value: 0,
        disabled: false,
        baseX: 0,
        baseY: 0,
        bobPhase: i * 1.45,
      };

      hitZone.on('pointerover', () => {
        if (
          !this.inputLocked &&
          !barrel.disabled &&
          !this.victoryShown &&
          !this.timeUpShown &&
          !this.storyIntroOpen
        ) {
          this.tweens.add({ targets: container, scaleX: 1.08, scaleY: 1.08, duration: 90 });
          if (this.playMode === 'cannon') {
            this.hoveredBarrel = barrel;
            this.ship.aimCannonAt(barrel.container.x, barrel.container.y);
            this.drawCannonAimArc(barrel.container.x, barrel.container.y);
          }
        }
      });
      hitZone.on('pointerout', () => {
        this.tweens.add({ targets: container, scaleX: 1, scaleY: 1, duration: 90 });
        if (this.hoveredBarrel === barrel) {
          this.hoveredBarrel = null;
          this.aimArcGfx.clear();
        }
      });
      hitZone.on('pointerup', () => {
        if (this.playMode === 'cannon') {
          this.fireCannonAtTarget(barrel);
        } else {
          this.handleChoice(barrel);
        }
      });

      this.barrels.push(barrel);
    }

    // Pirate In-Game Number Pad (lock mode)
    this.createKeypad();

    // Keyboard shortcuts
    this.input.keyboard?.on('keydown', (ev: KeyboardEvent) => {
      if (isProfileModalOpen()) return;
      if (this.storyIntroOpen) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          this.dismissStoryIntro();
        }
        return;
      }
      if (this.timeUpShown) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          this.scene.start('MapScene', { openBonusForLevel: this.level.id });
        }
        return;
      }
      if (this.victoryShown) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          this.handlePrimaryVictoryAction();
        }
        return;
      }

      if (this.playMode === 'lock') {
        if (/^[0-9]$/.test(ev.key)) {
          this.handleKeypadPress(ev.key as KeypadAction);
        } else if (ev.key === 'Backspace' || ev.key === 'Delete') {
          this.handleKeypadPress('DEL');
        } else if (ev.key === 'Enter' || ev.key === ' ') {
          this.handleKeypadPress('OK');
        }
        return;
      }

      const idx = ['1', '2', '3', '4'].indexOf(ev.key);
      if (idx >= 0 && this.barrels[idx]) {
        if (this.playMode === 'cannon') {
          this.fireCannonAtTarget(this.barrels[idx]);
        } else {
          this.handleChoice(this.barrels[idx]);
        }
      }
    });

    this.createStoryIntroOverlay();
    this.createVictoryOverlay();
    this.createTimeUpOverlay();

    const onResize = (size: Phaser.Structs.Size) => {
      this.applyLayout(size.width, size.height);
    };
    this.scale.on('resize', onResize);
    this.events.once('shutdown', () => {
      this.scale.off('resize', onResize);
      ttsManager.stop();
    });

    this.loadCurrentQuestion();
    this.applyLayout(this.scale.width, this.scale.height);

    const musicCtx: MusicContext =
      this.playMode === 'bonus'
        ? 'bonus'
        : this.playMode === 'lock'
          ? 'lock'
          : this.playMode === 'cannon'
            ? 'cannon'
            : 'voyage';
    audioManager.setContext(this, musicCtx);
  }

  private speakActiveContext(): void {
    if (this.storyIntroOpen) {
      ttsManager.speak(`${this.introHeaderText.text}. ${this.introBodyText.text}`);
      return;
    }
    if (this.victoryShown) {
      ttsManager.speak(`${this.victoryTitle.text}. ${this.victoryOutroText.text}`);
      return;
    }
    if (this.timeUpShown) {
      ttsManager.speak(`${this.timeUpTitle.text}. ${this.timeUpBodyText.text}`);
      return;
    }
    const q = this.questions[this.questionIndex];
    if (q) {
      ttsManager.speak(formatEquationForSpeech(q.a, q.b));
    }
  }

  public update(time: number, delta: number): void {
    const waveMult = this.weatherSystem ? this.weatherSystem.getWaveSpeedMultiplier() : 1;
    this.waves.tilePositionX += delta * 0.04 * waveMult;

    if (this.weatherSystem) {
      const hasLantern = gameState.isCargoPurchased(9);
      this.weatherSystem.update(
        time,
        delta,
        this.bg,
        this.waves,
        this.ship.x,
        this.ship.y,
        this.shipDisplaySize,
        hasLantern
      );
    }

    // Gently bob floating sea targets on the waves in Cannon Mode
    if (this.playMode === 'cannon') {
      const tSec = time * 0.0024;
      const amp = this.currentWeather === 'storm' ? 6.5 : 4.2;
      for (const b of this.barrels) {
        if (b.baseY > 0 && !b.disabled) {
          b.container.y = b.baseY + Math.sin(tSec + b.bobPhase) * amp;
          b.container.angle = Math.sin(tSec * 0.85 + b.bobPhase) * 2.8;
        }
      }
      if (this.hoveredBarrel && !this.hoveredBarrel.disabled && !this.inputLocked) {
        this.drawCannonAimArc(this.hoveredBarrel.container.x, this.hoveredBarrel.container.y);
      }
    }

    gameState.snapshot.player.x = Math.round(this.ship.x);
    gameState.snapshot.player.y = Math.round(this.ship.y);
    gameState.snapshot.player.progress = Number(this.currentProgress.toFixed(2));

    if (
      this.playMode === 'bonus' &&
      !this.storyIntroOpen &&
      !this.victoryShown &&
      !this.timeUpShown &&
      !this.bonusTimerPaused
    ) {
      const dt = Math.min(0.25, delta / 1000);
      this.bonusTimeLeft = Math.max(0, this.bonusTimeLeft - dt);
      this.bonusElapsedSec += dt;
      gameState.snapshot.bonusTimeRemaining = Math.ceil(this.bonusTimeLeft);
      this.updateTimerBar();
      if (this.bonusTimeLeft <= 0) {
        this.showTimeUp();
      }
    }
  }

  private createKeypad(): void {
    this.keypadContainer = this.add
      .container(0, 0)
      .setDepth(18)
      .setVisible(this.playMode === 'lock');
    this.keypadPanelBg = this.add.graphics();
    this.keypadContainer.add(this.keypadPanelBg);

    const defs: Array<{ key: KeypadAction; label: string }> = [
      { key: '1', label: '1' },
      { key: '2', label: '2' },
      { key: '3', label: '3' },
      { key: '4', label: '4' },
      { key: '5', label: '5' },
      { key: '6', label: '6' },
      { key: '7', label: '7' },
      { key: '8', label: '8' },
      { key: '9', label: '9' },
      { key: '0', label: '0' },
      { key: 'DEL', label: '⌫' },
      { key: 'OK', label: 'OK ✓' },
    ];

    for (const def of defs) {
      const container = this.add.container(0, 0);
      const shadow = this.add.graphics();
      const bg = this.add.graphics();
      const txt = this.add
        .text(0, 0, def.label, {
          fontFamily: FONT_DISPLAY,
          fontSize: '26px',
          color: def.key === 'OK' ? '#ffffff' : '#451a03',
          align: 'center',
        })
        .setOrigin(0.5);
      const hitZone = this.add.zone(0, 0, 64, 52).setInteractive({ useHandCursor: true });

      container.add([shadow, bg, txt, hitZone]);
      this.keypadContainer.add(container);

      const btn: KeypadButton = {
        key: def.key,
        label: def.label,
        container,
        shadow,
        bg,
        txt,
        hitZone,
      };

      hitZone.on('pointerover', () => {
        if (!this.inputLocked && !this.victoryShown && !this.storyIntroOpen) {
          container.setScale(1.05);
        }
      });
      hitZone.on('pointerout', () => {
        container.setScale(1);
      });
      hitZone.on('pointerdown', () => {
        if (!this.inputLocked && !this.victoryShown && !this.storyIntroOpen) {
          container.setScale(0.92);
        }
      });
      hitZone.on('pointerup', () => {
        container.setScale(1);
        this.handleKeypadPress(def.key);
      });

      this.keypadButtons.push(btn);
    }
  }

  private handleKeypadPress(action: KeypadAction): void {
    if (this.playMode !== 'lock' || this.inputLocked || this.victoryShown || this.storyIntroOpen) {
      return;
    }

    audioManager.unlockAndStartMusic(this);

    if (action === 'DEL') {
      audioManager.playSfx(this, 'sfx_click', 0.55);
      if (this.clearOnNextDigit) {
        this.typedAnswer = '';
        this.clearOnNextDigit = false;
      } else if (this.typedAnswer.length > 0) {
        this.typedAnswer = this.typedAnswer.slice(0, -1);
      }
      this.lockDisplayState = 'normal';
      this.refreshLockDisplay();
      return;
    }

    if (action === 'OK') {
      this.submitLockAnswer();
      return;
    }

    // Digit '0'..'9'
    audioManager.playSfx(this, 'sfx_click', 0.65);
    if (this.clearOnNextDigit) {
      this.typedAnswer = '';
      this.clearOnNextDigit = false;
    }
    if (this.typedAnswer.length >= 3) {
      return;
    }
    if (this.typedAnswer === '0') {
      this.typedAnswer = action;
    } else {
      this.typedAnswer += action;
    }
    this.lockDisplayState = 'normal';
    this.refreshLockDisplay();
  }

  private submitLockAnswer(): void {
    if (this.typedAnswer.length === 0) {
      audioManager.playSfx(this, 'sfx_wrong', 0.45);
      this.setFeedback(
        t('Tippe zuerst eine Zahl über die Tasten ein!', 'Tap a number on the keypad first!'),
        0xffedd5,
        '#9a3412'
      );
      this.tweens.add({
        targets: this.lockSlotText,
        x: this.lockSlotText.x + 6,
        duration: 50,
        yoyo: true,
        repeat: 2,
      });
      return;
    }

    const q = this.questions[this.questionIndex];
    const entered = Number(this.typedAnswer);

    if (entered === q.answer) {
      this.inputLocked = true;
      this.lockDisplayState = 'correct';
      this.refreshLockDisplay();

      const earned = this.mistakesOnCurrent === 0 ? 10 : this.mistakesOnCurrent === 1 ? 5 : 0;
      if (this.mistakesOnCurrent === 0) {
        this.firstTryCorrect++;
      }
      this.levelCoinsEarned += earned;
      if (earned > 0) {
        gameState.save.totalCoins += earned;
        gameState.syncSnapshotMeta();
        this.coinBadge.setCoins(gameState.save.totalCoins);
        persistSaveData(gameState.save);
      }

      audioManager.playSfx(this, 'sfx_correct', 0.72);
      audioManager.playChestOpenSfx(this, 'lock', 0.78);

      this.equationText.setColor('#15803d');

      spawnTreasureChestCelebration(this, this.lockSlotText.x, this.lockSlotText.y, {
        depth: 42,
        intensity: 'medium',
        radius: 82,
      });

      if (earned > 0) {
        const praiseList = getPraiseMessages();
        const praise = praiseList[Math.floor(Math.random() * praiseList.length)];
        const gearRemark = getGearPraiseRemark(
          this.questionIndex,
          gameState.save.equippedCosmetics,
          gameState.save.purchasedCargo
        );
        const lead = gearRemark
          ? `${praise} ${gearRemark}`
          : t(`${praise} Schloss geknackt!`, `${praise} Lock cracked!`);
        this.setFeedback(
          t(`${lead} +${earned} Goldmünzen!`, `${lead} +${earned} Gold Coins!`),
          0xdcfce7,
          '#14532d'
        );
        this.spawnCoinAndConfettiBurst(this.lockSlotText.x, this.lockSlotText.y, earned);
      } else {
        this.setFeedback(
          t('Richtig! Schloss offen (leider +0 Münzen).', 'Correct! Lock open (+0 coins this time).'),
          0xfef3c7,
          '#92400e'
        );
        this.spawnConfettiOnly();
      }

      this.cheerJosefine();
      this.advanceShip(this.questionIndex + 1);

      this.time.delayedCall(920, () => {
        this.questionIndex++;
        if (this.questionIndex >= this.questions.length) {
          this.showVictory();
        } else {
          this.loadCurrentQuestion();
        }
      });
    } else {
      this.mistakesOnCurrent++;
      this.lockDisplayState = 'wrong';
      this.clearOnNextDigit = true;
      this.refreshLockDisplay();
      audioManager.playSfx(this, 'sfx_wrong', 0.65);

      this.tweens.add({
        targets: this.lockSlotText,
        x: this.lockSlotText.x + 8,
        duration: 55,
        yoyo: true,
        repeat: 3,
      });

      if (this.mistakesOnCurrent === 1) {
        const encourageList = getEncourageMessages();
        const encourage = encourageList[Math.floor(Math.random() * encourageList.length)];
        this.setFeedback(encourage, 0xffedd5, '#9a3412');
      } else {
        this.setFeedback(
          t(
            'Knapp daneben! Tippe einfach eine neue Zahl ein!',
            'So close! Just enter a new number!'
          ),
          0xfee2e2,
          '#991b1b'
        );
      }
    }
  }

  private refreshLockDisplay(): void {
    gameState.snapshot.typedAnswer = this.typedAnswer;
    if (this.playMode !== 'lock') return;

    if (this.typedAnswer.length === 0) {
      this.lockSlotText.setText('?');
      this.lockSlotText.setColor('#92400e');
    } else {
      this.lockSlotText.setText(this.typedAnswer);
      this.lockSlotText.setColor(
        this.lockDisplayState === 'correct'
          ? '#15803d'
          : this.lockDisplayState === 'wrong'
            ? '#dc2626'
            : '#451a03'
      );
    }
    this.drawLockSlotBox();
  }

  private drawLockSlotBox(): void {
    const slotW = this.lockSlotText.getData('slotW') as number | undefined;
    const slotH = this.lockSlotText.getData('slotH') as number | undefined;
    if (!slotW || !slotH) return;

    const sx = this.lockSlotText.x;
    const sy = this.lockSlotText.y;
    const fill =
      this.lockDisplayState === 'correct'
        ? 0xdcfce7
        : this.lockDisplayState === 'wrong'
          ? 0xfee2e2
          : 0xfffbeb;
    const border =
      this.lockDisplayState === 'correct'
        ? 0x16a34a
        : this.lockDisplayState === 'wrong'
          ? 0xdc2626
          : 0x451a03;

    this.lockSlotBg.clear();
    this.lockSlotBg.fillStyle(fill, 0.98);
    this.lockSlotBg.fillRoundedRect(sx - slotW / 2, sy - slotH / 2, slotW, slotH, 12);
    this.lockSlotBg.lineStyle(3.5, border, 1);
    this.lockSlotBg.strokeRoundedRect(sx - slotW / 2, sy - slotH / 2, slotW, slotH, 12);
  }

  private createStoryIntroOverlay(): void {
    const story = getStoryForLevel(this.level.id);
    const lockStory = getLockStoryForLevel(this.level.id);
    const bonusStory = getBonusStoryForLevel(this.level.id);
    const cannonStory = getCannonStoryForLevel(this.level.id);
    const bonusReward =
      this.playMode === 'bonus' ? getExclusiveCosmeticForBonusLevel(this.level.id) : undefined;

    this.introContainer = this.add.container(0, 0).setDepth(45);
    this.introScrim = this.add.graphics();
    this.introPanel = this.add.graphics();

    const headerTitle =
      this.playMode === 'bonus'
        ? bonusStory.title
        : this.playMode === 'lock'
          ? lockStory.title
          : this.playMode === 'cannon'
            ? cannonStory.title
            : story.chapterTitle;
    const baseBodyText =
      this.playMode === 'bonus'
        ? bonusStory.introText
        : this.playMode === 'lock'
          ? lockStory.text
          : this.playMode === 'cannon'
            ? cannonStory.introText
            : story.introText;
    const enrichedIntro = buildGearEnrichedIntro(
      baseBodyText,
      this.level.id,
      this.playMode,
      gameState.save.equippedCosmetics,
      gameState.save.purchasedCargo
    );
    this.introGearKey = enrichedIntro.usedKey;
    const bodyText = enrichedIntro.text;
    const btnLabel =
      this.playMode === 'bonus'
        ? t('Bonus-Jagd starten!', 'Start Bonus Chase!')
        : this.playMode === 'lock'
          ? t('Schloss knacken!', 'Crack the Lock!')
          : this.playMode === 'cannon'
            ? t('Kanone laden!', 'Load the Cannon!')
            : t('Segel setzen!', 'Set Sail!');

    this.introHeaderText = this.add
      .text(0, 0, headerTitle, {
        fontFamily: FONT_DISPLAY,
        fontSize: '25px',
        color: '#fef08a',
        stroke: '#451a03',
        strokeThickness: 5,
        align: 'center',
      })
      .setOrigin(0.5);

    this.introJosefine = new JosefineVisual(this, 0, 0, {
      mode: 'static',
      anchorBottom: false,
    });
    this.introShip = new ShipVisual(this, 0, 0, {
      animated: true,
      showCannon: this.playMode === 'cannon',
    });

    this.introBodyText = this.add
      .text(0, 0, bodyText, {
        fontFamily: FONT_BODY,
        fontSize: '17px',
        color: '#451a03',
        fontStyle: 'bold',
        align: 'center',
        lineSpacing: 5,
      })
      .setOrigin(0.5);

    this.introBonusRewardBg = this.add.graphics().setVisible(this.playMode === 'bonus');
    this.introBonusRewardIcon = this.add.graphics().setVisible(this.playMode === 'bonus');
    this.introBonusRewardText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '13.5px',
        color: '#4c1d95',
        fontStyle: 'bold',
        align: 'left',
      })
      .setOrigin(0, 0.5)
      .setVisible(this.playMode === 'bonus');

    if (this.playMode === 'bonus' && bonusReward) {
      drawCosmeticIcon(this.introBonusRewardIcon, bonusReward.id, 40);
      const owned = gameState.isCosmeticOwned(bonusReward.id);
      const timeBonusHint =
        this.bonusDifficulty.bonusTimePerCorrect > 0
          ? t(
              ` (+${this.bonusDifficulty.bonusTimePerCorrect}s pro 1. Versuch)`,
              ` (+${this.bonusDifficulty.bonusTimePerCorrect}s per 1st try)`
            )
          : t(' (kein Zeitbonus!)', ' (no time bonus!)');
      const topLine =
        this.bonusWager > 0
          ? t(
              `${this.bonusDifficulty.label} · ⏳ ${this.bonusMaxTime}s · Einsatz: ${this.bonusWager} → +${this.bonusWager * this.bonusDifficulty.multiplier} Gold (${this.bonusDifficulty.multiplier}×)`,
              `${this.bonusDifficulty.label} · ⏳ ${this.bonusMaxTime}s · Wager: ${this.bonusWager} → +${this.bonusWager * this.bonusDifficulty.multiplier} Gold (${this.bonusDifficulty.multiplier}×)`
            )
          : `${this.bonusDifficulty.label} · ⏳ ${this.bonusMaxTime}s${timeBonusHint}`;
      this.introBonusRewardText.setText(
        t(
          `${topLine}\n★ Schatz: ${bonusReward.name}${owned ? ' (schon freigeschaltet ✓)' : ' (nur hier!)'}`,
          `${topLine}\n★ Prize: ${bonusReward.name}${owned ? ' (already unlocked ✓)' : ' (exclusive!)'}`
        )
      );
    }

    this.introSpeakBtn = createSpeakButton(this, 0, 0, 47, () => {
      ttsManager.speakOrStop(`${this.introHeaderText.text}. ${this.introBodyText.text}`);
    });

    this.introStartBtn = createPirateButton(
      this,
      0,
      0,
      244,
      56,
      btnLabel,
      () => this.dismissStoryIntro(),
      {
        fillColor:
          this.playMode === 'bonus'
            ? 0x9333ea
            : this.playMode === 'lock'
              ? 0x0284c7
              : this.playMode === 'cannon'
                ? 0xf59e0b
                : 0x22c55e,
        highlightColor:
          this.playMode === 'bonus'
            ? 0xd8b4fe
            : this.playMode === 'lock'
              ? 0x7dd3fc
              : this.playMode === 'cannon'
                ? 0xfef08a
                : 0x86efac,
        borderColor:
          this.playMode === 'bonus'
            ? 0x4c1d95
            : this.playMode === 'lock'
              ? 0x0c4a6e
              : this.playMode === 'cannon'
                ? 0x451a03
                : 0x14532d,
        textColor: this.playMode === 'cannon' ? '#451a03' : '#ffffff',
        fontSize: 22,
        depth: 47,
      }
    );

    this.introContainer.add([
      this.introScrim,
      this.introPanel,
      this.introHeaderText,
      this.introJosefine.container,
      this.introShip.container,
      this.introBodyText,
      this.introBonusRewardBg,
      this.introBonusRewardIcon,
      this.introBonusRewardText,
      this.introSpeakBtn.container,
      this.introStartBtn.container,
    ]);
  }

  private dismissStoryIntro(): void {
    if (!this.storyIntroOpen) return;
    ttsManager.stop();
    this.storyIntroOpen = false;
    this.inputLocked = false;
    this.bonusTimerPaused = false;
    gameState.snapshot.storyIntroOpen = false;
    audioManager.unlockAndStartMusic(this);
    this.introContainer.setVisible(false);
    if (ttsManager.isEnabled()) {
      this.speakActiveContext();
    }
  }

  private loadCurrentQuestion(): void {
    const q = this.questions[this.questionIndex];
    this.mistakesOnCurrent = 0;
    this.inputLocked = this.storyIntroOpen;
    this.bonusTimerPaused = this.storyIntroOpen;
    this.typedAnswer = '';
    this.clearOnNextDigit = false;
    this.lockDisplayState = 'normal';
    this.hoveredBarrel = null;
    this.aimArcGfx.clear();

    // Update dynamic weather smoothly for this stage of the voyage
    const nextWeather = getWeatherForQuestion(this.level.id, this.playMode, this.questionIndex);
    this.currentWeather = nextWeather;
    this.weatherSystem?.setWeather(nextWeather, this.questionIndex === 0);
    gameState.snapshot.weather = nextWeather;

    const eq = this.playMode === 'lock' ? `${q.a} × ${q.b} =` : `${q.a} × ${q.b} = ?`;
    const baseStoryLine =
      this.playMode === 'bonus'
        ? generateBonusStoryPrompt(this.level.id, q.a, q.b, this.questionIndex)
        : this.playMode === 'lock'
          ? generateLockStoryPrompt(this.level.id, q.a, q.b, this.questionIndex)
          : this.playMode === 'cannon'
            ? generateCannonStoryPrompt(this.level.id, q.a, q.b, this.questionIndex)
            : generateStoryPrompt(this.level.id, q.a, q.b, this.questionIndex);
    const storyLine = decorateStoryPromptWithGear(
      baseStoryLine,
      this.level.id,
      this.playMode,
      this.questionIndex,
      gameState.save.equippedCosmetics,
      gameState.save.purchasedCargo
    );

    this.equationText.setText(eq);
    this.equationText.setColor('#451a03');
    this.storyCardText.setText(storyLine);

    gameState.snapshot.questionIndex = this.questionIndex;
    gameState.snapshot.currentEquation = `${q.a} × ${q.b} = ?`;
    gameState.snapshot.typedAnswer = '';
    gameState.snapshot.storyPrompt = storyLine;
    gameState.snapshot.choices = [...q.choices];

    if (this.playMode !== 'lock') {
      this.barrels.forEach((b, i) => {
        b.value = q.choices[i];
        b.disabled = false;
        b.valueText.setText(String(b.value));
        b.barrelImg.clearTint();
        b.container.setAlpha(1);
        b.container.setScale(1);
        b.container.setAngle(0);
      });
    } else {
      this.refreshLockDisplay();
    }

    this.updateProgressUI();
    if (this.playMode === 'bonus') {
      this.updateTimerBar();
    }

    const bonusStory = getBonusStoryForLevel(this.level.id);
    this.setFeedback(
      this.playMode === 'bonus'
        ? this.questionIndex === 0
          ? t(
              `Bonus-Insel: ${bonusStory.bonusIslandName}! Tippe auf das richtige Fass!`,
              `Bonus Island: ${bonusStory.bonusIslandName}! Tap the right barrel!`
            )
          : t('Schnell und ruhig – welches Fass stimmt?', 'Fast and steady — which barrel is right?')
        : this.playMode === 'lock'
          ? this.questionIndex === 0
            ? t(
                `Knacke das ${this.level.title}-Zahlenschloss!`,
                `Crack the ${this.level.title} Number Lock!`
              )
            : t('Tippe die Lösung auf den Zahlentasten ein!', 'Enter the answer on the number pad!')
          : this.playMode === 'cannon'
            ? this.questionIndex === 0
              ? t('Tippe auf die richtige Leuchtboje – Feuer frei!', 'Tap the right glowing buoy — fire away!')
              : t('Ziele mit der Kanone auf die richtige Zahl!', 'Aim the cannon at the right number!')
            : this.questionIndex === 0
              ? this.level.id === 11
                ? t(
                    `Hilf ${getPirateName()} beim Großen Finale!`,
                    `Help ${getPirateName()} in the Grand Finale!`
                  )
                : this.level.id === 10
                  ? t(
                      `Hilf ${getPirateName()} beim Schatz-Finale!`,
                      `Help ${getPirateName()} in the Treasure Finale!`
                    )
                  : t(
                      `Hilf ${getPirateName()} bei der ${this.level.title}!`,
                      `Help ${getPirateName()} with the ${this.level.title}!`
                    )
              : t('Welches Fass hat die richtige Zahl?', 'Which barrel has the right number?'),
      0xfffbeb,
      '#451a03'
    );
    this.applyLayout(this.scale.width, this.scale.height);
    if (!this.storyIntroOpen && ttsManager.isEnabled()) {
      this.speakActiveContext();
    }
  }

  private drawCannonAimArc(targetX: number, targetY: number): void {
    this.aimArcGfx.clear();
    if (this.playMode !== 'cannon' || this.storyIntroOpen || this.victoryShown) return;

    const muzzle = this.ship.getCannonMuzzleWorldPos();
    const midX = (muzzle.x + targetX) * 0.5;
    const arcLift = Math.max(55, Math.min(130, Math.abs(targetX - muzzle.x) * 0.24 + 48));
    const ctrlY = Math.min(muzzle.y, targetY) - arcLift;

    const dots = 12;
    for (let i = 1; i < dots; i++) {
      const t = i / dots;
      const omt = 1 - t;
      const px = omt * omt * muzzle.x + 2 * omt * t * midX + t * t * targetX;
      const py = omt * omt * muzzle.y + 2 * omt * t * ctrlY + t * t * targetY;
      this.aimArcGfx.fillStyle(0xfef08a, 0.72 * (1 - t * 0.35));
      this.aimArcGfx.fillCircle(px, py, 3.2);
    }

    // Subtle golden target reticle ring around hovered buoy
    this.aimArcGfx.lineStyle(2.5, 0xfef08a, 0.85);
    this.aimArcGfx.strokeCircle(targetX, targetY, 36);
  }

  private fireCannonAtTarget(barrel: AnswerBarrel): void {
    if (
      this.playMode !== 'cannon' ||
      this.inputLocked ||
      barrel.disabled ||
      this.victoryShown ||
      this.timeUpShown ||
      this.storyIntroOpen
    ) {
      return;
    }

    audioManager.unlockAndStartMusic(this);
    this.inputLocked = true;
    this.hoveredBarrel = null;
    this.aimArcGfx.clear();

    const targetX = barrel.container.x;
    const targetY = barrel.container.y;
    this.ship.aimCannonAt(targetX, targetY);
    this.ship.triggerCannonRecoil();
    audioManager.playSfx(this, 'sfx_cannon', 0.8);

    const muzzle = this.ship.getCannonMuzzleWorldPos();
    this.spawnCannonMuzzleFlash(muzzle.x, muzzle.y);

    // Parabolic cannonball flight
    const ball = this.add.container(muzzle.x, muzzle.y).setDepth(19);
    const ballGfx = this.add.graphics();
    ballGfx.fillStyle(0xf97316, 0.35);
    ballGfx.fillCircle(0, 0, 16);
    ballGfx.fillStyle(0x0f172a, 1);
    ballGfx.fillCircle(0, 0, 11);
    ballGfx.lineStyle(2.5, 0xfbbf24, 0.9);
    ballGfx.strokeCircle(0, 0, 11);
    ballGfx.fillStyle(0xe2e8f0, 0.85);
    ballGfx.fillCircle(-3.5, -3.5, 3.5);
    ball.add(ballGfx);

    const midX = (muzzle.x + targetX) * 0.5;
    const arcLift = Math.max(60, Math.min(135, Math.abs(targetX - muzzle.x) * 0.24 + 52));
    const ctrlY = Math.min(muzzle.y, targetY) - arcLift;
    const flightObj = { t: 0 };
    let trailStep = 0;

    this.tweens.add({
      targets: flightObj,
      t: 1,
      duration: 340,
      ease: 'Sine.easeInOut',
      onUpdate: () => {
        const t = flightObj.t;
        const omt = 1 - t;
        const px = omt * omt * muzzle.x + 2 * omt * t * midX + t * t * targetX;
        const py = omt * omt * muzzle.y + 2 * omt * t * ctrlY + t * t * targetY;
        ball.setPosition(px, py);
        const s = 0.85 + Math.sin(t * Math.PI) * 0.34;
        ball.setScale(s);

        trailStep++;
        if (trailStep % 2 === 0) {
          const spark = this.add
            .circle(px, py, Phaser.Math.FloatBetween(3.5, 6), trailStep % 4 === 0 ? 0xfef08a : 0xf97316, 0.9)
            .setDepth(18);
          this.tweens.add({
            targets: spark,
            alpha: 0,
            scaleX: 0.2,
            scaleY: 0.2,
            duration: 280,
            onComplete: () => spark.destroy(),
          });
        }
      },
      onComplete: () => {
        ball.destroy();
        this.resolveCannonImpact(barrel);
      },
    });
  }

  private spawnCannonMuzzleFlash(x: number, y: number): void {
    const flash = this.add.circle(x, y, 22, 0xfef08a, 0.95).setDepth(20);
    const outer = this.add.circle(x, y, 32, 0xf97316, 0.65).setDepth(19);
    this.tweens.add({
      targets: [flash, outer],
      scaleX: 1.5,
      scaleY: 1.5,
      alpha: 0,
      duration: 170,
      ease: 'Quad.easeOut',
      onComplete: () => {
        flash.destroy();
        outer.destroy();
      },
    });

    // Cannon smoke puffs
    for (let i = 0; i < 5; i++) {
      const puff = this.add
        .circle(x + Phaser.Math.Between(-6, 8), y + Phaser.Math.Between(-6, 6), Phaser.Math.Between(8, 14), 0xe2e8f0, 0.68)
        .setDepth(19);
      this.tweens.add({
        targets: puff,
        x: puff.x + Phaser.Math.Between(14, 38),
        y: puff.y - Phaser.Math.Between(10, 28),
        scaleX: 1.9,
        scaleY: 1.9,
        alpha: 0,
        duration: 420 + i * 45,
        ease: 'Quad.easeOut',
        onComplete: () => puff.destroy(),
      });
    }
  }

  private spawnWaterSplash(x: number, y: number, isHit: boolean): void {
    const ring = this.add.graphics().setDepth(19);
    ring.lineStyle(4, isHit ? 0xfef08a : 0xe0f2fe, 0.9);
    ring.strokeEllipse(x, y + 18, 42, 16);
    this.tweens.add({
      targets: ring,
      alpha: 0,
      duration: 380,
      onComplete: () => ring.destroy(),
    });

    const count = isHit ? 14 : 9;
    for (let i = 0; i < count; i++) {
      const col = isHit
        ? i % 2 === 0
          ? 0xfef08a
          : i % 3 === 0
            ? 0xf97316
            : 0x38bdf8
        : i % 2 === 0
          ? 0xe0f2fe
          : 0x7dd3fc;
      const drop = this.add
        .circle(x, y, Phaser.Math.FloatBetween(3.5, isHit ? 7 : 5.5), col, 0.95)
        .setDepth(20);
      const ang = Phaser.Math.FloatBetween(-Math.PI * 0.92, -Math.PI * 0.08);
      const dist = Phaser.Math.Between(isHit ? 48 : 30, isHit ? 105 : 64);
      this.tweens.add({
        targets: drop,
        x: x + Math.cos(ang) * dist,
        y: y + Math.sin(ang) * dist + 14,
        alpha: 0,
        scaleX: 0.3,
        scaleY: 0.3,
        duration: isHit ? 520 : 380,
        ease: 'Quad.easeOut',
        onComplete: () => drop.destroy(),
      });
    }
  }

  private resolveCannonImpact(barrel: AnswerBarrel): void {
    const q = this.questions[this.questionIndex];
    const tx = barrel.container.x;
    const ty = barrel.container.y;

    if (barrel.value === q.answer) {
      this.spawnWaterSplash(tx, ty, true);
      audioManager.playSfx(this, 'sfx_splash', 0.42);

      const earned = getQuestionCoins(this.playMode, this.mistakesOnCurrent);
      if (this.mistakesOnCurrent === 0) {
        this.firstTryCorrect++;
      }
      this.levelCoinsEarned += earned;
      if (earned > 0) {
        gameState.save.totalCoins += earned;
        gameState.syncSnapshotMeta();
        this.coinBadge.setCoins(gameState.save.totalCoins);
        persistSaveData(gameState.save);
        this.time.delayedCall(220, () => audioManager.playSfx(this, 'sfx_coin', 0.56));
      }

      audioManager.playSfx(this, 'sfx_correct', 0.74);

      this.equationText.setText(`${q.a} × ${q.b} = ${q.answer}!`);
      this.equationText.setColor('#15803d');

      this.tweens.add({
        targets: barrel.container,
        scaleX: 1.24,
        scaleY: 1.24,
        alpha: 0.15,
        duration: 280,
        ease: 'Back.easeOut',
      });

      if (earned > 0) {
        const praiseList = getPraiseMessages();
        const praise = praiseList[Math.floor(Math.random() * praiseList.length)];
        const gearRemark = getGearPraiseRemark(
          this.questionIndex,
          gameState.save.equippedCosmetics,
          gameState.save.purchasedCargo
        );
        const lead = gearRemark
          ? t(`Volltreffer! ${gearRemark}`, `Direct hit! ${gearRemark}`)
          : t(`${praise} Direkter Treffer!`, `${praise} Direct hit!`);
        this.setFeedback(
          t(`${lead} +${earned} Goldmünzen!`, `${lead} +${earned} Gold Coins!`),
          0xdcfce7,
          '#14532d'
        );
        this.spawnCoinAndConfettiBurst(tx, ty, earned);
      } else {
        this.setFeedback(
          t(
            'Treffer! Leider +0 Münzen (zu viele Fehlschüsse).',
            'Hit! +0 coins this time (too many misses).'
          ),
          0xfef3c7,
          '#92400e'
        );
        this.spawnConfettiOnly();
      }

      this.cheerJosefine();
      this.advanceShip(this.questionIndex + 1);

      this.time.delayedCall(920, () => {
        this.questionIndex++;
        if (this.questionIndex >= this.questions.length) {
          this.showVictory();
        } else {
          this.loadCurrentQuestion();
        }
      });
    } else {
      this.mistakesOnCurrent++;
      barrel.disabled = true;
      this.spawnWaterSplash(tx, ty, false);
      audioManager.playSfx(this, 'sfx_splash', 0.62);
      audioManager.playSfx(this, 'sfx_wrong', 0.65);

      this.tweens.add({
        targets: barrel.container,
        x: barrel.container.x + 8,
        duration: 55,
        yoyo: true,
        repeat: 3,
      });
      this.tweens.add({
        targets: barrel.container,
        alpha: 0.38,
        duration: 220,
      });

      if (this.mistakesOnCurrent === 1) {
        this.setFeedback(
          t(
            'Platsch! Knapp daneben – noch +2 Münzen möglich!',
            'Splash! Close shot — +2 coins still possible!'
          ),
          0xffedd5,
          '#9a3412'
        );
      } else {
        this.setFeedback(
          t(
            'Platsch! Probier einfach die nächste Leuchtboje!',
            'Splash! Try the next glowing buoy!'
          ),
          0xfee2e2,
          '#991b1b'
        );
      }
      this.inputLocked = false;
    }
  }

  private handleChoice(barrel: AnswerBarrel): void {
    if (
      this.playMode === 'lock' ||
      this.inputLocked ||
      barrel.disabled ||
      this.victoryShown ||
      this.timeUpShown ||
      this.storyIntroOpen
    ) {
      return;
    }

    audioManager.unlockAndStartMusic(this);
    const q = this.questions[this.questionIndex];

    if (barrel.value === q.answer) {
      this.inputLocked = true;
      this.bonusTimerPaused = true;

      const earned = getQuestionCoins(this.playMode, this.mistakesOnCurrent);
      const timeBonusSec =
        this.playMode === 'bonus' && this.mistakesOnCurrent === 0
          ? this.bonusDifficulty.bonusTimePerCorrect
          : 0;
      if (this.mistakesOnCurrent === 0) {
        this.firstTryCorrect++;
        if (timeBonusSec > 0) {
          this.bonusTimeLeft = Math.min(this.bonusMaxTime + 15, this.bonusTimeLeft + timeBonusSec);
          gameState.snapshot.bonusTimeRemaining = Math.ceil(this.bonusTimeLeft);
          this.timerPlusText.setText(`+${timeBonusSec}s!`);
          this.updateTimerBar();
          this.flashTimerBonus();
        }
      }
      this.levelCoinsEarned += earned;
      const holdUntilVictory = this.playMode === 'bonus' && this.bonusWager > 0;
      if (earned > 0 && !holdUntilVictory) {
        gameState.save.totalCoins += earned;
        gameState.syncSnapshotMeta();
        this.coinBadge.setCoins(gameState.save.totalCoins);
        persistSaveData(gameState.save);
        this.time.delayedCall(220, () => audioManager.playSfx(this, 'sfx_coin', 0.56));
      } else if (earned > 0) {
        this.time.delayedCall(220, () => audioManager.playSfx(this, 'sfx_coin', 0.56));
      }

      audioManager.playSfx(this, 'sfx_correct', 0.72);

      this.equationText.setText(`${q.a} × ${q.b} = ${q.answer}!`);
      this.equationText.setColor('#15803d');

      this.tweens.add({
        targets: barrel.container,
        scaleX: 1.16,
        scaleY: 1.16,
        duration: 140,
        yoyo: true,
      });

      if (earned > 0) {
        const praiseList = getPraiseMessages();
        const praise = praiseList[Math.floor(Math.random() * praiseList.length)];
        const gearRemark = getGearPraiseRemark(
          this.questionIndex,
          gameState.save.equippedCosmetics,
          gameState.save.purchasedCargo
        );
        const timeSuffix =
          timeBonusSec > 0 ? t(` · +${timeBonusSec}s Zeit!`, ` · +${timeBonusSec}s time!`) : '';
        const lead = gearRemark ? `${praise} ${gearRemark}` : praise;
        const coinSuffix = holdUntilVictory
          ? t(`+${earned} im Schatz!`, `+${earned} in treasure!`)
          : t(`+${earned} Goldmünzen!`, `+${earned} Gold Coins!`);
        this.setFeedback(`${lead} ${coinSuffix}${timeSuffix}`, 0xdcfce7, '#14532d');
        this.spawnCoinAndConfettiBurst(barrel.container.x, barrel.container.y, earned);
      } else {
        this.setFeedback(
          t(
            'Richtig! Leider +0 Münzen (zu viele Fehler).',
            'Correct! +0 coins this time (too many tries).'
          ),
          0xfef3c7,
          '#92400e'
        );
        this.spawnConfettiOnly();
      }

      this.cheerJosefine();
      this.advanceShip(this.questionIndex + 1);

      this.time.delayedCall(920, () => {
        this.questionIndex++;
        if (this.questionIndex >= this.questions.length) {
          this.showVictory();
        } else {
          this.loadCurrentQuestion();
        }
      });
    } else {
      this.mistakesOnCurrent++;
      barrel.disabled = true;
      audioManager.playSfx(this, 'sfx_wrong', 0.65);

      barrel.barrelImg.setTint(0xfca5a5);
      this.tweens.add({
        targets: barrel.container,
        x: barrel.container.x + 8,
        duration: 55,
        yoyo: true,
        repeat: 3,
      });
      this.tweens.add({
        targets: barrel.container,
        alpha: 0.45,
        duration: 200,
      });

      if (this.mistakesOnCurrent === 1) {
        const encourageList = getEncourageMessages();
        const encourage = encourageList[Math.floor(Math.random() * encourageList.length)];
        this.setFeedback(encourage, 0xffedd5, '#9a3412');
      } else {
        this.setFeedback(
          t(
            'Oh nein! Diesmal leider +0 Münzen – probier weiter!',
            'Oh no! +0 coins this time — keep trying!'
          ),
          0xfee2e2,
          '#991b1b'
        );
      }
    }
  }

  private cheerJosefine(): void {
    if (!this.josefine?.container?.visible) return;
    this.tweens.killTweensOf(this.josefine.container);
    const baseY = this.josefine.container.y;
    this.tweens.add({
      targets: this.josefine.container,
      y: baseY - 12,
      duration: 160,
      yoyo: true,
      repeat: 1,
      ease: 'Sine.easeOut',
    });
  }

  private advanceShip(step: number): void {
    this.currentProgress = step / this.questions.length;
    const targetX = Phaser.Math.Linear(this.shipStartX, this.shipEndX, this.currentProgress);
    this.tweens.add({
      targets: this.ship.container,
      x: targetX,
      duration: 620,
      ease: 'Sine.easeInOut',
    });
    this.updateProgressUI(step);
  }

  private spawnConfettiOnly(): void {
    const colors = [0xfbbf24, 0x38bdf8, 0x4ade80, 0xf472b6, 0xfb923c];
    for (let i = 0; i < 12; i++) {
      const p = this.add
        .circle(this.ship.x + 25, this.ship.y - 25, Phaser.Math.Between(4, 7), colors[i % colors.length])
        .setDepth(20);
      const angle = Phaser.Math.FloatBetween(-Math.PI * 0.9, -Math.PI * 0.1);
      const dist = Phaser.Math.Between(45, 110);
      this.tweens.add({
        targets: p,
        x: p.x + Math.cos(angle) * dist,
        y: p.y + Math.sin(angle) * dist,
        alpha: 0,
        duration: 600,
        ease: 'Quad.easeOut',
        onComplete: () => p.destroy(),
      });
    }
  }

  private spawnCoinAndConfettiBurst(fromX: number, fromY: number, earned: number): void {
    const targetX = this.coinBadge.container.x;
    const targetY = this.coinBadge.container.y;
    const coinCount = earned >= 4 ? 3 : 1;
    for (let i = 0; i < coinCount; i++) {
      const coin = this.add
        .sprite(fromX + (i - 1.5) * 16, fromY - 20, 'coin_spin_sheet')
        .setDisplaySize(38, 38)
        .setDepth(35);
      coin.play('coin_spin');
      this.tweens.add({
        targets: coin,
        x: targetX,
        y: targetY,
        scaleX: 0.25,
        scaleY: 0.25,
        duration: 580 + i * 70,
        ease: 'Cubic.easeIn',
        onComplete: () => coin.destroy(),
      });
    }

    this.spawnConfettiOnly();
  }

  private setFeedback(msg: string, bgColor: number, textColor: string): void {
    this.currentFeedbackBg = bgColor;
    this.currentFeedbackColor = textColor;
    this.feedbackText.setWordWrapWidth(Math.max(220, this.scale.width - 56));
    this.feedbackText.setText(msg);
    this.feedbackText.setColor(textColor);
    const bw = Math.min(this.scale.width - 24, Math.max(260, this.feedbackText.width + 36));
    const bh = Math.max(38, this.feedbackText.height + 14);
    this.feedbackBg.clear();
    this.feedbackBg.fillStyle(bgColor, 0.96);
    this.feedbackBg.fillRoundedRect(-bw / 2, -bh / 2, bw, bh, 16);
    this.feedbackBg.lineStyle(3, 0x451a03, 1);
    this.feedbackBg.strokeRoundedRect(-bw / 2, -bh / 2, bw, bh, 16);
  }

  private updateProgressUI(completedOverride?: number): void {
    const shownQ = Math.min(
      this.questions.length,
      (completedOverride ?? this.questionIndex) + (completedOverride !== undefined ? 0 : 1)
    );
    const ratio = (completedOverride ?? this.questionIndex) / this.questions.length;
    this.progressText.setText(
      completedOverride !== undefined && completedOverride >= this.questions.length
        ? t('Insel erreicht!', 'Island reached!')
        : t(`Aufgabe ${shownQ} / ${this.questions.length}`, `Task ${shownQ} / ${this.questions.length}`)
    );

    const w = this.scale.width;
    const h = this.scale.height;
    const safe = getSafeAreaInsets();
    const pad = Math.max(12, Math.round(Math.min(w, h) * 0.022));
    const padTop = pad + safe.top;
    const safeW = Math.max(240, w - pad * 2 - safe.left - safe.right);
    const centerX = pad + safe.left + safeW / 2;

    const isNarrow = w < 720;
    const barW = isNarrow ? Math.min(250, safeW - 16) : Math.min(230, safeW * 0.23);
    const barH = 24;
    const bx = centerX - barW / 2;
    const by = padTop + (isNarrow ? 54 : 10);

    this.progressBg.clear();
    this.progressBg.fillStyle(0x451a03, 0.85);
    this.progressBg.fillRoundedRect(bx, by, barW, barH, 12);
    this.progressBg.lineStyle(3, 0xfbbf24, 1);
    this.progressBg.strokeRoundedRect(bx, by, barW, barH, 12);

    this.progressFill.clear();
    if (ratio > 0) {
      this.progressFill.fillStyle(0x22c55e, 1);
      this.progressFill.fillRoundedRect(bx + 4, by + 4, Math.max(14, (barW - 8) * ratio), barH - 8, 8);
    }
    this.progressText.setPosition(centerX, by + barH / 2);
  }

  private updateTimerBar(): void {
    if (this.playMode !== 'bonus') return;
    const w = this.scale.width;
    const h = this.scale.height;
    const safe = getSafeAreaInsets();
    const pad = Math.max(12, Math.round(Math.min(w, h) * 0.022));
    const padTop = pad + safe.top;
    const safeW = Math.max(240, w - pad * 2 - safe.left - safe.right);
    const centerX = pad + safe.left + safeW / 2;

    const isNarrow = w < 720;
    const barW = isNarrow ? Math.min(264, safeW - 16) : Math.min(300, safeW * 0.28);
    const barH = isNarrow ? 22 : 24;
    const bx = centerX;
    const by = padTop + (isNarrow ? 94 : 48);

    this.timerContainer.setPosition(bx, by);
    const ratio = Phaser.Math.Clamp(this.bonusTimeLeft / Math.max(1, this.bonusMaxTime), 0, 1);
    const secs = Math.max(0, Math.ceil(this.bonusTimeLeft));
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    const timeStr = mins > 0 ? `${mins}:${rem.toString().padStart(2, '0')}` : `${secs}s`;
    const wagerTag =
      this.bonusWager > 0
        ? t(
            ` · Einsatz ${this.bonusWager} (${this.bonusDifficulty.multiplier}×)`,
            ` · Wager ${this.bonusWager} (${this.bonusDifficulty.multiplier}×)`
          )
        : '';
    this.timerText.setText(`⏳ ${timeStr}${wagerTag}`);
    this.timerText.setFontSize(isNarrow ? '12.5px' : '14px');

    const fillCol = ratio > 0.45 ? 0x22c55e : ratio > 0.2 ? 0xf59e0b : 0xef4444;

    this.timerBg.clear();
    this.timerBg.fillStyle(0x4c1d95, 0.88);
    this.timerBg.fillRoundedRect(-barW / 2, -barH / 2, barW, barH, 12);
    this.timerBg.lineStyle(2.5, 0xfef08a, 1);
    this.timerBg.strokeRoundedRect(-barW / 2, -barH / 2, barW, barH, 12);

    this.timerFill.clear();
    if (ratio > 0) {
      this.timerFill.fillStyle(fillCol, 1);
      this.timerFill.fillRoundedRect(
        -barW / 2 + 4,
        -barH / 2 + 4,
        Math.max(12, (barW - 8) * ratio),
        barH - 8,
        8
      );
    }

    this.timerPlusText.setPosition(barW / 2 + 28, 0);
  }

  private flashTimerBonus(): void {
    this.tweens.killTweensOf(this.timerPlusText);
    this.timerPlusText.setAlpha(1).setY(0).setScale(1.15);
    this.tweens.add({
      targets: this.timerPlusText,
      y: -16,
      alpha: 0,
      scaleX: 1,
      scaleY: 1,
      duration: 750,
      ease: 'Cubic.easeOut',
    });
  }

  private createTimeUpOverlay(): void {
    this.timeUpContainer = this.add.container(0, 0).setDepth(50).setVisible(false);
    this.timeUpScrim = this.add.graphics();
    this.timeUpPanel = this.add.graphics();

    this.timeUpTitle = this.add
      .text(0, 0, t('Sanduhr abgelaufen!', 'Hourglass Empty!'), {
        fontFamily: FONT_DISPLAY,
        fontSize: '26px',
        color: '#fef08a',
        stroke: '#451a03',
        strokeThickness: 5,
        align: 'center',
      })
      .setOrigin(0.5);

    this.timeUpJosefine = new JosefineVisual(this, 0, 0, {
      mode: 'static',
      anchorBottom: false,
    });

    this.timeUpBodyText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '16px',
        color: '#451a03',
        fontStyle: 'bold',
        align: 'center',
        lineSpacing: 5,
      })
      .setOrigin(0.5);

    this.timeUpRetryBtn = createPirateButton(
      this,
      0,
      0,
      200,
      50,
      t('Noch mal versuchen', 'Try Again'),
      () => this.scene.start('MapScene', { openBonusForLevel: this.level.id }),
      {
        fillColor: 0x9333ea,
        highlightColor: 0xd8b4fe,
        borderColor: 0x4c1d95,
        textColor: '#ffffff',
        fontSize: 18,
        depth: 52,
      }
    );

    this.timeUpMapBtn = createPirateButton(
      this,
      0,
      0,
      146,
      50,
      t('Zur Karte', 'To Map'),
      () => this.scene.start('MapScene'),
      {
        fillColor: 0xf59e0b,
        highlightColor: 0xfde68a,
        borderColor: 0x451a03,
        textColor: '#451a03',
        fontSize: 18,
        depth: 52,
      }
    );

    this.timeUpContainer.add([
      this.timeUpScrim,
      this.timeUpPanel,
      this.timeUpTitle,
      this.timeUpJosefine.container,
      this.timeUpBodyText,
      this.timeUpRetryBtn.container,
      this.timeUpMapBtn.container,
    ]);
  }

  private showTimeUp(): void {
    if (this.timeUpShown || this.victoryShown) return;
    this.timeUpShown = true;
    this.inputLocked = true;
    this.bonusTimerPaused = true;
    gameState.snapshot.screen = 'gameover';
    gameState.snapshot.bonusTimeRemaining = 0;

    audioManager.playSfx(this, 'sfx_wrong', 0.55);

    const bonusStory = getBonusStoryForLevel(this.level.id);
    if (this.bonusWager > 0) {
      this.timeUpTitle.setText(t('Zeit abgelaufen!', 'Time’s Up!'));
      this.timeUpBodyText.setText(
        t(
          `Schade auf „${bonusStory.bonusIslandName}“ (${this.bonusDifficulty.label})!\nDu hast ${this.questionIndex} von ${this.questions.length} Aufgaben gelöst.\nDein Einsatz von ${this.bonusWager} Goldmünzen ist leider verloren.\nGold übrig: ${gameState.save.totalCoins} · Wähle einfach einen neuen Einsatz!`,
          `Tough luck on “${bonusStory.bonusIslandName}” (${this.bonusDifficulty.label})!\nYou solved ${this.questionIndex} of ${this.questions.length} tasks.\nYour wager of ${this.bonusWager} gold coins was lost.\nGold left: ${gameState.save.totalCoins} · Just pick a new wager!`
        )
      );
    } else {
      this.timeUpTitle.setText(t('Sanduhr abgelaufen!', 'Hourglass Empty!'));
      this.timeUpBodyText.setText(
        t(
          `Fast geschafft auf „${bonusStory.bonusIslandName}“!\nDu hast schon ${this.questionIndex} von ${this.questions.length} Aufgaben gelöst und ${this.levelCoinsEarned} Münzen behalten.\nProbiere die Bonus-Insel gleich noch einmal!`,
          `Almost made it on “${bonusStory.bonusIslandName}”!\nYou already solved ${this.questionIndex} of ${this.questions.length} tasks and kept ${this.levelCoinsEarned} coins.\nTry the Bonus Island again right away!`
        )
      );
    }

    this.timeUpContainer.setVisible(true);
    this.layoutTimeUpOverlay(this.scale.width, this.scale.height);
  }

  private createVictoryOverlay(): void {
    this.victoryContainer = this.add.container(0, 0).setDepth(50).setVisible(false);
    this.victoryScrim = this.add.graphics();
    this.victoryPanel = this.add.graphics();

    this.victoryTitle = this.add
      .text(0, 0, t('Insel erreicht!', 'Island Reached!'), {
        fontFamily: FONT_DISPLAY,
        fontSize: '30px',
        color: '#fef08a',
        stroke: '#451a03',
        strokeThickness: 6,
      })
      .setOrigin(0.5);

    this.victoryChest = this.add.sprite(0, 0, 'treasure_chest', 0).setOrigin(0.5);

    for (let i = 0; i < 3; i++) {
      const star = this.add.image(0, 0, 'star_badge').setOrigin(0.5);
      this.victoryStars.push(star);
    }

    this.victoryOutroText = this.add
      .text(0, 0, '', {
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
        fontSize: '17px',
        color: '#78350f',
        align: 'center',
      })
      .setOrigin(0.5);

    this.victoryCargoBg = this.add.graphics();
    this.victoryCargoIcon = this.add.sprite(0, 0, 'cargo_items', 0).setOrigin(0.5);
    this.victoryRewardIcon = this.add.graphics().setVisible(false);
    this.victoryCargoText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '14px',
        color: '#451a03',
        fontStyle: 'bold',
        align: 'left',
      })
      .setOrigin(0, 0.5);

    this.primaryVictoryBtn = createPirateButton(
      this,
      0,
      0,
      194,
      48,
      t('Weiter', 'Next'),
      () => this.handlePrimaryVictoryAction(),
      {
        fillColor: 0x22c55e,
        highlightColor: 0x86efac,
        borderColor: 0x14532d,
        textColor: '#ffffff',
        fontSize: 18,
        depth: 52,
      }
    );

    this.mapBtn = createPirateButton(
      this,
      0,
      0,
      138,
      48,
      t('Karte', 'Map'),
      () => this.scene.start('MapScene'),
      {
        fillColor: 0xf59e0b,
        highlightColor: 0xfde68a,
        borderColor: 0x451a03,
        textColor: '#451a03',
        fontSize: 18,
        depth: 52,
      }
    );

    this.shopVictoryBtn = createPirateButton(
      this,
      0,
      0,
      128,
      48,
      t('Laden', 'Shop'),
      () => {
        const reward =
          this.playMode === 'bonus' ? getExclusiveCosmeticForBonusLevel(this.level.id) : undefined;
        this.scene.start('ShopScene', {
          returnTo: 'MapScene',
          tab: reward?.target === 'parrot' ? 'parrot' : 'josefine',
        });
      },
      {
        fillColor: 0xe11d48,
        highlightColor: 0xfda4af,
        borderColor: 0x881337,
        textColor: '#ffffff',
        fontSize: 18,
        depth: 52,
      }
    );

    this.victorySpeakBtn = createSpeakButton(
      this,
      0,
      0,
      52,
      () => {
        ttsManager.speakOrStop(`${this.victoryTitle.text}. ${this.victoryOutroText.text}`);
      },
      { compact: true }
    );

    this.victoryContainer.add([
      this.victoryScrim,
      this.victoryPanel,
      this.victoryTitle,
      this.victorySpeakBtn.container,
      this.victoryChest,
      ...this.victoryStars,
      this.victoryOutroText,
      this.victoryStatsText,
      this.victoryCargoBg,
      this.victoryCargoIcon,
      this.victoryRewardIcon,
      this.victoryCargoText,
      this.primaryVictoryBtn.container,
      this.mapBtn.container,
      this.shopVictoryBtn.container,
    ]);
  }

  private showVictory(): void {
    this.victoryShown = true;
    this.inputLocked = true;
    this.bonusTimerPaused = true;
    gameState.snapshot.screen = 'victory';
    gameState.snapshot.questionIndex = this.questions.length;

    const starsEarned = calculateStars(this.firstTryCorrect, this.questions.length);
    this.lastBonusCoins = getCompletionBonusCoins(this.playMode, starsEarned, this.level.id);
    const wagerPayout =
      this.playMode === 'bonus' && this.bonusWager > 0
        ? this.bonusWager * this.bonusDifficulty.multiplier
        : 0;
    const heldQuestionCoins =
      this.playMode === 'bonus' && this.bonusWager > 0 ? this.levelCoinsEarned : 0;
    this.levelCoinsEarned += this.lastBonusCoins;
    gameState.save.totalCoins += this.lastBonusCoins + heldQuestionCoins + wagerPayout;
    this.coinBadge.setCoins(gameState.save.totalCoins);

    if (this.playMode === 'bonus') {
      const reward = getExclusiveCosmeticForBonusLevel(this.level.id);
      const res = gameState.markBonusCompleted(
        this.level.id,
        Math.max(1, Math.round(this.bonusElapsedSec)),
        reward?.id
      );
      if (res.newlyUnlockedReward && reward) {
        this.newlyUnlockedRewardId = reward.id;
      }
      this.josefine.refreshEquipment();
    } else {
      gameState.markLevelCompleted(this.level.id, starsEarned, this.playMode);
    }

    audioManager.playSfx(this, 'sfx_fanfare', 0.78);
    audioManager.setContext(this, 'victory');
    if (wagerPayout > 0) {
      this.time.delayedCall(260, () => {
        if (this.scene.isActive()) audioManager.playSfx(this, 'sfx_coin', 0.75);
      });
    }
    if (this.level.id === 11) {
      this.triggerGrandFinaleCelebration();
    }

    if (this.playMode === 'bonus') {
      const bonusStory = getBonusStoryForLevel(this.level.id);
      const elapsed = Math.max(1, Math.round(this.bonusElapsedSec));
      this.victoryTitle.setText(
        this.level.id === 11
          ? t('★ Kronen-Lagune gemeistert! ★', '★ Crown Lagoon Mastered! ★')
          : wagerPayout > 0
            ? t('★ Wette gewonnen! ★', '★ Wager Won! ★')
            : t('Bonus-Insel geschafft!', 'Bonus Island Cleared!')
      );
      this.victoryOutroText.setText(
        buildGearEnrichedOutro(
          bonusStory.outroText,
          this.level.id,
          'bonus',
          gameState.save.equippedCosmetics,
          gameState.save.purchasedCargo,
          this.introGearKey
        )
      );
      if (wagerPayout > 0) {
        this.victoryStatsText.setText(
          t(
            `${this.bonusDifficulty.label} (${elapsed}s) · Einsatz-Gewinn: +${wagerPayout} Gold (${this.bonusDifficulty.multiplier}×) + ${this.levelCoinsEarned} Bonus · Gold: ${gameState.save.totalCoins}`,
            `${this.bonusDifficulty.label} (${elapsed}s) · Wager Win: +${wagerPayout} Gold (${this.bonusDifficulty.multiplier}×) + ${this.levelCoinsEarned} Bonus · Gold: ${gameState.save.totalCoins}`
          )
        );
      } else {
        this.victoryStatsText.setText(
          t(
            `${this.firstTryCorrect}/${this.questions.length} beim 1. Versuch · Zeit: ${elapsed}s · +${this.levelCoinsEarned} Münzen`,
            `${this.firstTryCorrect}/${this.questions.length} on 1st try · Time: ${elapsed}s · +${this.levelCoinsEarned} Coins`
          )
        );
      }
    } else {
      const story = getStoryForLevel(this.level.id);
      const cannonStory = getCannonStoryForLevel(this.level.id);
      this.victoryTitle.setText(
        this.level.id === 11
          ? this.playMode === 'cannon'
            ? t('★ Kronenschatz-Feuerwerk! ★', '★ Crown Treasure Fireworks! ★')
            : t('★ Kronenschatz erobert! ★', '★ Crown Treasure Won! ★')
          : this.playMode === 'cannon'
            ? this.level.id === 10
              ? t('Mitternachts-Schatz erobert!', 'Midnight Treasure Won!')
              : t('Sturmfahrt gemeistert!', 'Storm Voyage Mastered!')
            : this.level.id === 10
              ? t('Goldschatz erobert!', 'Gold Treasure Won!')
              : this.playMode === 'lock'
                ? t('Zahlenschloss geknackt!', 'Number Lock Cracked!')
                : t('Insel erreicht!', 'Island Reached!')
      );
      this.victoryOutroText.setText(
        buildGearEnrichedOutro(
          this.playMode === 'cannon' ? cannonStory.outroText : story.outroText,
          this.level.id,
          this.playMode,
          gameState.save.equippedCosmetics,
          gameState.save.purchasedCargo,
          this.introGearKey
        )
      );
      this.victoryStatsText.setText(
        t(
          `${this.firstTryCorrect}/${this.questions.length} beim 1. Versuch · +${this.levelCoinsEarned} Münzen (+${this.lastBonusCoins} Bonus) · Gold: ${gameState.save.totalCoins}`,
          `${this.firstTryCorrect}/${this.questions.length} on 1st try · +${this.levelCoinsEarned} Coins (+${this.lastBonusCoins} Bonus) · Gold: ${gameState.save.totalCoins}`
        )
      );
    }

    this.refreshVictoryCargoBox();
    this.layoutVictoryOverlay(this.scale.width, this.scale.height);
    this.victoryContainer.setVisible(true);

    this.victoryChest.setFrame(0);
    this.tweens.add({
      targets: this.victoryChest,
      angle: 6,
      duration: 70,
      yoyo: true,
      repeat: 4,
      onComplete: () => {
        if (!this.sys || !this.sys.isActive()) return;
        this.victoryChest.setAngle(0);
        this.victoryChest.setFrame(1);
        audioManager.playChestOpenSfx(this, 'chest', 0.86);
        spawnTreasureChestCelebration(
          this,
          this.victoryChest.x,
          this.victoryChest.y - 6,
          {
            depth: 56,
            intensity: 'high',
            radius: Math.min(126, Math.min(this.scale.width, this.scale.height) * 0.21),
          }
        );
        this.tweens.add({
          targets: this.victoryChest,
          scaleX: this.victoryChest.scaleX * 1.12,
          scaleY: this.victoryChest.scaleY * 1.12,
          duration: 140,
          yoyo: true,
        });
      },
    });

    this.victoryStars.forEach((star, i) => {
      const lit = i < starsEarned;
      if (lit) {
        star.clearTint();
        star.setAlpha(1);
        const baseScale = star.scaleX;
        star.setScale(0.01);
        this.tweens.add({
          targets: star,
          scaleX: baseScale,
          scaleY: baseScale,
          duration: 320,
          delay: 320 + i * 180,
          ease: 'Back.easeOut',
        });
      } else {
        star.setTint(0x475569);
        star.setAlpha(0.42);
      }
    });
  }

  private triggerGrandFinaleCelebration(): void {
    const w = this.scale.width;
    const h = this.scale.height;
    const fireworkSpots = [
      { x: w * 0.2, y: h * 0.24, delay: 180 },
      { x: w * 0.8, y: h * 0.22, delay: 420 },
      { x: w * 0.5, y: h * 0.16, delay: 720 },
      { x: w * 0.25, y: h * 0.42, delay: 1050 },
      { x: w * 0.75, y: h * 0.4, delay: 1320 },
    ];
    const palette = [0xfef08a, 0xfbbf24, 0xf43f5e, 0x38bdf8, 0x4ade80, 0xe879f9];

    for (const spot of fireworkSpots) {
      this.time.delayedCall(spot.delay, () => {
        if (!this.scene.isActive()) return;
        spawnSparkleBurst(this, spot.x, spot.y, {
          depth: 58,
          count: 18,
          radius: Math.min(115, Math.min(w, h) * 0.18),
          colors: palette,
        });
      });
    }

    // Celebratory second fanfare + coin chime cascade
    this.time.delayedCall(650, () => {
      if (!this.scene.isActive()) return;
      audioManager.playSfx(this, 'sfx_coin', 0.65);
    });
    this.time.delayedCall(1050, () => {
      if (!this.scene.isActive()) return;
      audioManager.playSfx(this, 'sfx_fanfare', 0.72);
    });

    // Golden confetti rain across the screen
    for (let i = 0; i < 36; i++) {
      this.time.delayedCall(i * 45, () => {
        if (!this.scene.isActive()) return;
        const cx = Phaser.Math.Between(Math.round(w * 0.08), Math.round(w * 0.92));
        const col = palette[i % palette.length];
        const piece = this.add
          .rectangle(cx, -12, Phaser.Math.Between(7, 12), Phaser.Math.Between(4, 8), col, 0.96)
          .setDepth(57)
          .setAngle(Phaser.Math.Between(0, 180));
        this.tweens.add({
          targets: piece,
          x: cx + Phaser.Math.Between(-60, 60),
          y: h + 24,
          angle: piece.angle + Phaser.Math.Between(180, 420),
          duration: Phaser.Math.Between(1400, 2200),
          ease: 'Sine.easeIn',
          onComplete: () => piece.destroy(),
        });
      });
    }
  }

  private refreshVictoryCargoBox(): void {
    if (this.playMode === 'bonus') {
      this.victoryCargoIcon.setVisible(false);
      const reward = getExclusiveCosmeticForBonusLevel(this.level.id);
      if (reward) {
        this.victoryRewardIcon.setVisible(true);
        drawCosmeticIcon(this.victoryRewardIcon, reward.id, 46);
        const who = reward.target === 'josefine' ? getPirateName() : t('Papagei Koko', 'Parrot Koko');
        if (this.newlyUnlockedRewardId === reward.id) {
          this.victoryCargoText.setText(
            t(
              `NEUER EXKLUSIV-SCHATZ: ${reward.name}!\nSofort für ${who} angelegt – schau im Laden vorbei!`,
              `NEW EXCLUSIVE PRIZE: ${reward.name}!\nEquipped right away for ${who} — visit the Shop!`
            )
          );
          this.victoryCargoText.setColor('#6b21a8');
        } else {
          this.victoryCargoText.setText(
            t(
              `Exklusiv-Schatz: ${reward.name} (für ${who}) ✓\nSchon in deinem Kleiderschrank – schau im Laden vorbei!`,
              `Exclusive Prize: ${reward.name} (for ${who}) ✓\nAlready in your wardrobe — visit the Shop!`
            )
          );
          this.victoryCargoText.setColor('#15803d');
        }
      } else {
        this.victoryRewardIcon.setVisible(false);
      }
      this.victoryPrimaryAction = 'replay';
      this.primaryVictoryBtn.setLabel(t('Noch mal spielen', 'Play Again'));
      return;
    }

    this.victoryRewardIcon.setVisible(false);
    const nextId = this.level.id + 1;
    const nextCargo = this.level.id < 10 ? getCargoForLevel(nextId) : undefined;
    const alreadyBought = this.level.id >= 10 || gameState.isCargoPurchased(nextId);

    if (this.level.id === 11) {
      this.victoryCargoIcon.setVisible(false);
      this.victoryCargoText.setText(
        t(
          `★ ALLE 11 KAPITEL & 1er–10er GEMEISTERT! ★\n${getPirateName()} und Koko sind die Einmaleins-Legenden der sieben Meere!`,
          `★ ALL 11 CHAPTERS & 1×–10× MASTERED! ★\n${getPirateName()} and Koko are the times-tables legends of the seven seas!`
        )
      );
      this.victoryCargoText.setColor('#92400e');
      this.victoryPrimaryAction = 'replay';
      this.primaryVictoryBtn.setLabel(t('Noch mal spielen', 'Play Again'));
      return;
    }

    if (this.level.id === 10) {
      this.victoryCargoIcon.setVisible(false);
      this.victoryCargoText.setText(
        t(
          '★ DAS GROSSE FINALE IST FREI! ★\nSegle zur Kronenschatz-Insel und meistere alle Reihen von 1er bis 10er!',
          '★ THE GRAND FINALE IS UNLOCKED! ★\nSail to Crown Treasure Island and master every table from 1× to 10×!'
        )
      );
      this.victoryCargoText.setColor('#15803d');
      this.victoryPrimaryAction = 'next';
      this.primaryVictoryBtn.setLabel(t('Zum Großen Finale!', 'To Grand Finale!'));
      return;
    }

    if (alreadyBought) {
      const nextLvl = getLevelById(nextId);
      this.victoryCargoIcon.setVisible(true);
      if (nextCargo) this.victoryCargoIcon.setFrame(nextCargo.iconFrame);
      this.victoryCargoText.setText(
        t(
          `Ladung bereit! Kurs auf Level ${nextId} (${nextLvl.islandName}) – oder sammle Gold für den Laden!`,
          `Cargo ready! Set course for Level ${nextId} (${nextLvl.islandName}) — or earn gold for the Shop!`
        )
      );
      this.victoryCargoText.setColor('#15803d');
      this.victoryPrimaryAction = 'next';
      this.primaryVictoryBtn.setLabel(t('Nächstes Level', 'Next Level'));
      return;
    }

    if (nextCargo) {
      this.victoryCargoIcon.setVisible(true);
      this.victoryCargoIcon.setFrame(nextCargo.iconFrame);
      const coins = gameState.save.totalCoins;
      if (coins >= nextCargo.price) {
        this.victoryCargoText.setText(
          t(
            `Nötige Ladung: ${nextCargo.name} (${nextCargo.price} Münzen)\nDu hast genug Gold – wird sichtbar am Schiff montiert!`,
            `Required Cargo: ${nextCargo.name} (${nextCargo.price} Coins)\nYou have enough gold — it will mount right onto your ship!`
          )
        );
        this.victoryCargoText.setColor('#15803d');
        this.victoryPrimaryAction = 'buy';
        this.primaryVictoryBtn.setLabel(t(`Kaufen (${nextCargo.price} Gold)`, `Buy (${nextCargo.price} Gold)`));
      } else {
        const missing = nextCargo.price - coins;
        this.victoryCargoText.setText(
          t(
            `Nötig: ${nextCargo.name} (${nextCargo.price} Münzen)\nEs fehlen noch ${missing} Münzen – spiel noch mal!`,
            `Needed: ${nextCargo.name} (${nextCargo.price} Coins)\nYou need ${missing} more coins — play again!`
          )
        );
        this.victoryCargoText.setColor('#c2410c');
        this.victoryPrimaryAction = 'replay';
        this.primaryVictoryBtn.setLabel(t('Noch mal spielen', 'Play Again'));
      }
    }
  }

  private handlePrimaryVictoryAction(): void {
    if (this.victoryPrimaryAction === 'buy') {
      const nextId = this.level.id + 1;
      if (gameState.purchaseCargo(nextId)) {
        audioManager.playSfx(this, 'sfx_purchase', 0.84);
        this.coinBadge.setCoins(gameState.save.totalCoins);
        this.ship.refreshUpgrades();
        this.victoryStatsText.setText(
          t(
            `${this.firstTryCorrect}/${this.questions.length} beim 1. Versuch · Gold übrig: ${gameState.save.totalCoins}`,
            `${this.firstTryCorrect}/${this.questions.length} on 1st try · Gold left: ${gameState.save.totalCoins}`
          )
        );
        this.refreshVictoryCargoBox();
        this.layoutVictoryOverlay(this.scale.width, this.scale.height);

        const badgeScale = this.coinBadge.container.scaleX || 1;
        this.tweens.killTweensOf(this.coinBadge.container);
        this.tweens.add({
          targets: this.coinBadge.container,
          scaleX: badgeScale * 1.16,
          scaleY: badgeScale * 1.16,
          duration: 150,
          yoyo: true,
          ease: 'Back.easeOut',
        });
        spawnSparkleBurst(this, this.victoryCargoIcon.x, this.victoryCargoIcon.y, {
          depth: 58,
          count: 14,
          radius: 68,
        });
        this.spawnConfettiOnly();
      }
      return;
    }

    if (this.victoryPrimaryAction === 'replay') {
      if (this.playMode === 'bonus') {
        this.scene.start('MapScene', { openBonusForLevel: this.level.id });
        return;
      }
      this.scene.start('PlayScene', { levelId: this.level.id, mode: this.playMode });
      return;
    }

    const nextId = this.level.id < 11 ? this.level.id + 1 : 11;
    gameState.activeLevelId = nextId;
    this.scene.start('PlayScene', { levelId: nextId, mode: this.playMode });
  }

  private drawStoryCard(w: number): { cardW: number; cardH: number } {
    const isPortrait = w < this.scale.height * 0.98;
    const speakReserve = ttsManager.isSupported() ? 42 : 0;
    const maxW = Math.min(w - 24 - speakReserve, isPortrait ? 400 : 600);
    this.storyCardText.setWordWrapWidth(maxW - 26);
    const cardW = Math.max(Math.min(w - 24 - speakReserve, 280), Math.min(maxW, this.storyCardText.width + 28));
    const cardH = Math.max(36, this.storyCardText.height + 14);

    this.storyCardBg.clear();
    this.storyCardBg.fillStyle(0xfef3c7, 0.95);
    this.storyCardBg.fillRoundedRect(
      this.storyCardText.x - cardW / 2,
      this.storyCardText.y - cardH / 2,
      cardW,
      cardH,
      14
    );
    this.storyCardBg.lineStyle(3, 0x78350f, 1);
    this.storyCardBg.strokeRoundedRect(
      this.storyCardText.x - cardW / 2,
      this.storyCardText.y - cardH / 2,
      cardW,
      cardH,
      14
    );
    const safeRight = getSafeAreaInsets().right;
    this.storySpeakBtn
      .setScale(0.88)
      .setPosition(
        Math.min(w - 22 - safeRight, this.storyCardText.x + cardW / 2 + 22),
        this.storyCardText.y
      );
    return { cardW, cardH };
  }

  private applyLayout(w: number, h: number): void {
    const pad = Math.max(12, Math.round(Math.min(w, h) * 0.022));
    const safe = getSafeAreaInsets();
    const padLeft = pad + safe.left;
    const padRight = pad + safe.right;
    const padTop = pad + safe.top;
    const padBottom = pad + safe.bottom;
    const safeW = Math.max(240, w - padLeft - padRight);
    const centerX = padLeft + safeW / 2;

    const isNarrow = w < 720;
    const isShort = h < 480;
    const isPortrait = w < h * 0.98;

    const bgScale = Math.max(w / 2048, h / 1024);
    this.bg.setPosition(w / 2, h / 2).setScale(bgScale);
    const horizonY = h / 2 + 151 * bgScale;
    this.weatherSystem?.resize(w, h, horizonY);

    const waveScale = Math.max(0.2, Math.min(0.32, h / 2150));
    this.waves.setPosition(w / 2, h + 6);
    this.waves.setSize(w / waveScale + 64, 640);
    this.waves.tilePositionY = 384;
    this.waves.setScale(waveScale);

    // Top HUD
    const audioW = this.audioControls.width;
    const neededHudW = 102 + 130 + audioW + (isNarrow ? 30 : 280);
    const hudScale = Math.min(isShort ? 0.86 : 1, Math.max(0.62, safeW / neededHudW));
    const hudY = padTop + 22;
    this.backBtn.setScale(hudScale).setPosition(padLeft + 51 * hudScale, hudY);
    this.audioControls.container
      .setScale(hudScale)
      .setPosition(w - padRight - (audioW / 2) * hudScale, hudY);
    this.coinBadge.container
      .setScale(hudScale)
      .setPosition(w - padRight - (audioW + 71) * hudScale, hudY);

    const wBadge = getWeatherBadgeColors(this.currentWeather);
    const wLabel = `${wBadge.icon} ${getWeatherLabel(this.currentWeather)}`;

    if (isNarrow) {
      this.levelPillBg.clear();
      this.weatherPillBg.clear();
      this.weatherPillText.setVisible(false);
      this.levelPillText.setPosition(centerX, hudY);
      this.levelPillText.setText(
        this.playMode === 'bonus'
          ? `★ Bonus ${this.level.id}`
          : this.playMode === 'cannon'
            ? t(`Lv ${this.level.id} · Kanone ${wBadge.icon}`, `Lv ${this.level.id} · Cannon ${wBadge.icon}`)
            : `Lv ${this.level.id}: ${this.level.title}`
      );
      this.levelPillText.setFontSize('15px');
      this.levelPillText.setVisible(safeW >= 440);
    } else {
      const progBarW = Math.min(230, safeW * 0.23);
      const maxLpW = Math.max(132, Math.floor(centerX - progBarW / 2 - (padLeft + 114) - 10));
      const lpLabel =
        this.playMode === 'bonus'
          ? maxLpW < 210
            ? `★ Bonus ${this.level.id}`
            : `★ Bonus ${this.level.id} · ${this.bonusDifficulty.label}`
          : this.playMode === 'lock'
            ? t(`Lv ${this.level.id} · Schloss`, `Lv ${this.level.id} · Lock`)
            : this.playMode === 'cannon'
              ? t(`Lv ${this.level.id} · Kanone`, `Lv ${this.level.id} · Cannon`)
              : `Lv ${this.level.id} · ${this.level.title}`;
      this.levelPillText.setVisible(true);
      this.levelPillText.setText(lpLabel);
      let lpFont = this.playMode === 'bonus' && lpLabel.length > 22 ? 14 : 16;
      this.levelPillText.setFontSize(`${lpFont}px`);
      while (this.levelPillText.width > maxLpW - 18 && lpFont > 11.5) {
        lpFont -= 0.5;
        this.levelPillText.setFontSize(`${lpFont}px`);
      }
      const lpW = Math.min(maxLpW, Math.max(150, Math.ceil(this.levelPillText.width + 24)));
      const lpH = 38;
      const lpX = padLeft + 114 + lpW / 2;
      this.levelPillText.setPosition(lpX, hudY);
      this.levelPillBg.clear();
      this.levelPillBg.fillStyle(
        this.playMode === 'bonus'
          ? 0x581c87
          : this.playMode === 'lock'
            ? 0x0c4a6e
            : this.playMode === 'cannon'
              ? 0x1e293b
              : 0x451a03,
        0.9
      );
      this.levelPillBg.fillRoundedRect(lpX - lpW / 2, padTop + 3, lpW, lpH, 19);
      this.levelPillBg.lineStyle(
        2.5,
        this.playMode === 'bonus'
          ? 0xe879f9
          : this.playMode === 'lock'
            ? 0x7dd3fc
            : this.playMode === 'cannon'
              ? 0xf59e0b
              : 0xfbbf24,
        1
      );
      this.levelPillBg.strokeRoundedRect(lpX - lpW / 2, padTop + 3, lpW, lpH, 19);

      // Compact German weather badge tucked neatly under the top-left Karte button
      this.weatherPillText.setVisible(true);
      this.weatherPillText.setText(wLabel).setColor(wBadge.text);
      const wpW = Math.max(118, this.weatherPillText.width + 20);
      const wpH = 24;
      const wpX = padLeft + wpW / 2;
      const wpY = padTop + 60;
      this.weatherPillText.setPosition(wpX, wpY);
      this.weatherPillBg.clear();
      this.weatherPillBg.fillStyle(wBadge.bg, 0.86);
      this.weatherPillBg.fillRoundedRect(wpX - wpW / 2, wpY - wpH / 2, wpW, wpH, 12);
      this.weatherPillBg.lineStyle(2, wBadge.border, 0.95);
      this.weatherPillBg.strokeRoundedRect(wpX - wpW / 2, wpY - wpH / 2, wpW, wpH, 12);
    }

    this.updateProgressUI(this.victoryShown ? this.questions.length : undefined);
    if (this.playMode === 'bonus') {
      this.updateTimerBar();
    }

    const hudBottom = padTop + (isNarrow ? (this.playMode === 'bonus' ? 112 : 84) : this.playMode === 'bonus' ? 66 : 42);

    // Story context card above wooden plank
    this.storyCardText.setFontSize(isShort ? '12.5px' : isPortrait ? '13.5px' : '15px');
    this.storyCardText.setWordWrapWidth(Math.min(safeW - 32, isPortrait ? 394 : 594));
    const cardH = Math.max(36, this.storyCardText.height + 14);
    const storyY = hudBottom + (isShort ? 4 : 8) + cardH / 2;
    this.storyCardText.setPosition(centerX, storyY);
    this.drawStoryCard(w);
    const storyBottom = storyY + cardH / 2 + (isShort ? 4 : 6);

    // Question wooden plank directly below story card
    const plankW = Math.min(safeW - 12, isPortrait ? 356 : isShort ? 340 : Math.min(440, h * 0.82));
    const plankH = Math.max(66, Math.min(108, plankW * 0.26));
    const plankY = storyBottom + plankH * 0.5;
    this.plankImg.setPosition(centerX, plankY).setDisplaySize(plankW, plankH);

    if (this.playMode === 'lock') {
      const eqFont = Math.max(24, Math.min(40, Math.round(plankH * 0.39)));
      this.equationText.setFontSize(`${eqFont}px`);
      const slotW = Math.max(66, Math.round(plankW * 0.22));
      const slotH = Math.max(38, Math.round(plankH * 0.52));
      const slotY = plankY + plankH * 0.13;
      const eqX = centerX - slotW * 0.42;
      const slotX = eqX + this.equationText.width * 0.5 + slotW * 0.58;

      this.equationText.setPosition(eqX, slotY);
      this.lockSlotText
        .setPosition(slotX, slotY)
        .setFontSize(`${Math.max(22, Math.round(eqFont * 0.86))}px`)
        .setData('slotW', slotW)
        .setData('slotH', slotH);
      this.drawLockSlotBox();

      // Draw crisp golden padlock emblem on left of plank
      const lx = centerX - plankW * 0.37;
      const ly = slotY;
      this.lockPadlockGfx.clear();
      this.lockPadlockGfx.lineStyle(3.5, 0x451a03, 1);
      this.lockPadlockGfx.beginPath();
      this.lockPadlockGfx.arc(lx, ly - 7, 7, Math.PI, 0);
      this.lockPadlockGfx.strokePath();
      this.lockPadlockGfx.fillStyle(0xfbbf24, 1);
      this.lockPadlockGfx.fillRoundedRect(lx - 10, ly - 5, 20, 17, 4);
      this.lockPadlockGfx.lineStyle(2.5, 0x451a03, 1);
      this.lockPadlockGfx.strokeRoundedRect(lx - 10, ly - 5, 20, 17, 4);
      this.lockPadlockGfx.fillStyle(0x451a03, 1);
      this.lockPadlockGfx.fillCircle(lx, ly + 3, 2.5);
    } else {
      this.equationText.setPosition(centerX, plankY + plankH * 0.13);
      this.equationText.setFontSize(`${Math.max(26, Math.min(46, Math.round(plankH * 0.43)))}px`);
    }

    // Feedback bubble right below plank
    const fbY = plankY + plankH * 0.5 + (isShort ? 18 : 22);
    this.feedbackContainer.setPosition(centerX, fbY);
    this.feedbackText.setFontSize(isShort ? '12.5px' : isPortrait ? '14px' : '16px');
    this.setFeedback(this.feedbackText.text, this.currentFeedbackBg, this.currentFeedbackColor);

    // Sea voyage strip
    const fbBottom = fbY + 22;
    const islandSize = isPortrait
      ? Math.max(64, Math.min(96, Math.round(safeW * 0.22)))
      : Math.max(72, Math.min(126, Math.round(Math.min(w, h) * 0.175)));
    const shipSize = isPortrait
      ? Math.max(78, Math.min(116, Math.round(safeW * 0.265)))
      : Math.max(76, Math.min(134, Math.round(Math.min(w, h) * 0.19)));

    let voyageY: number;
    const islandX = w - padRight - islandSize * 0.5;

    if (isPortrait) {
      // Keep Josefine & Koko visibly cheering beside the sailing ship on portrait screens too!
      const josefineH = Math.max(90, Math.min(132, Math.round(Math.min(safeW * 0.31, h * 0.165))));
      const reservedBottom =
        this.playMode === 'lock' ? Math.min(256, h * 0.34) : Math.min(220, h * 0.3);
      const maxVoyageY = h - reservedBottom - shipSize * 0.46 - padBottom;
      const minVoyageY = fbBottom + Math.max(shipSize * 0.5, josefineH * 0.55) + 4;
      const idealVoyageY = horizonY - shipSize * 0.14;
      voyageY = Math.max(minVoyageY, Math.min(maxVoyageY, idealVoyageY));

      this.josefine.setVisible(true);
      this.josefine
        .setPosition(padLeft + josefineH * 0.36, voyageY + shipSize * 0.44)
        .setScale(josefineH / 512);

      this.shipStartX = Math.max(padLeft + josefineH * 0.72 + shipSize * 0.34, padLeft + safeW * 0.34);
      this.shipEndX = Math.max(
        this.shipStartX + 46,
        islandX - islandSize * 0.4 - shipSize * 0.26
      );
    } else {
      voyageY = Math.max(
        fbBottom + shipSize * 0.48 + 4,
        horizonY - shipSize * 0.18
      );
      this.shipStartX = Math.max(padLeft + shipSize * 0.55, padLeft + safeW * 0.18);
      this.shipEndX = islandX - islandSize * 0.45 - shipSize * 0.25;

      this.josefine.setVisible(true);
      const capScale = Math.min(w, h) * 0.00076;
      this.josefine.setPosition(Math.max(padLeft + 46, padLeft + safeW * 0.09), h - 14 - safe.bottom).setScale(capScale);
    }

    this.shipBaseY = voyageY;
    this.shipDisplaySize = shipSize;

    this.island.setPosition(islandX, voyageY - islandSize * 0.08).setDisplaySize(islandSize, islandSize);
    this.ship
      .setPosition(
        Phaser.Math.Linear(this.shipStartX, this.shipEndX, this.currentProgress),
        this.shipBaseY
      )
      .setDisplaySize(shipSize, shipSize);

    this.trackGfx.clear();
    const steps = isPortrait ? 12 : 16;
    for (let s = 1; s < steps; s++) {
      const px = Phaser.Math.Linear(this.shipStartX, islandX - 18, s / steps);
      this.trackGfx.fillStyle(0x0e7490, 0.55);
      this.trackGfx.fillCircle(px, voyageY + shipSize * 0.34 + 2, 5);
      this.trackGfx.fillStyle(0xffffff, 0.92);
      this.trackGfx.fillCircle(px, voyageY + shipSize * 0.34, 4);
    }

    const voyageBottom = voyageY + shipSize * 0.46;

    if (this.playMode !== 'lock') {
      if (isPortrait) {
        const availH = Math.max(138, h - voyageBottom - padBottom);
        const maxBSize = Math.floor((availH - 18) / 2.12);
        const bSize = Math.max(62, Math.min(100, Math.min(Math.round(safeW * 0.22), maxBSize)));
        const gapX = Math.min(146, safeW * 0.36);
        const gapY = Math.max(8, Math.min(16, Math.round((availH - bSize * 2) * 0.35)));
        const row1Y = voyageBottom + Math.max(10, Math.round((availH - bSize * 2 - gapY) * 0.4)) + bSize * 0.5;
        const row2Y = Math.min(h - padBottom - bSize * 0.52 - 6, row1Y + bSize + gapY);
        const coords = [
          { x: centerX - gapX / 2, y: row1Y },
          { x: centerX + gapX / 2, y: row1Y },
          { x: centerX - gapX / 2, y: row2Y },
          { x: centerX + gapX / 2, y: row2Y },
        ];
        this.barrels.forEach((b, i) => this.layoutBarrel(b, coords[i].x, coords[i].y, bSize));
      } else {
        const bSize = Math.max(76, Math.min(118, Math.round(Math.min(safeW * 0.135, h * 0.185))));
        const spacing = Math.min(170, (safeW - (safeW >= 800 ? 180 : 24)) / 4.3);
        const centerOffset = safeW >= 800 ? 44 : 0;
        const startX = centerX + centerOffset - spacing * 1.5;
        const by = Math.min(
          h - padBottom - bSize * 0.54 - 4,
          Math.max(voyageY + shipSize * 0.5 + bSize * 0.55 + 8, h * 0.81)
        );
        this.barrels.forEach((b, i) => this.layoutBarrel(b, startX + i * spacing, by, bSize));
      }
    } else {
      this.layoutKeypad(w, h, padBottom, safe.left, safe.right, isPortrait, voyageBottom);
    }

    if (this.storyIntroOpen) {
      this.layoutStoryIntroOverlay(w, h);
    }
    if (this.victoryShown) {
      this.layoutVictoryOverlay(w, h);
    }
    if (this.timeUpShown) {
      this.layoutTimeUpOverlay(w, h);
    }
  }

  private layoutKeypad(
    w: number,
    h: number,
    padBottom: number,
    safeLeft: number,
    safeRight: number,
    isPortrait: boolean,
    voyageBottom: number
  ): void {
    const safeW = Math.max(240, w - safeLeft - safeRight);
    const centerX = safeLeft + safeW / 2;
    const availH = Math.max(112, h - voyageBottom - Math.max(8, padBottom * 0.8));
    const padCenterX = isPortrait ? centerX : safeW >= 800 ? centerX + 54 : centerX;
    const maxAreaW = isPortrait ? Math.min(safeW - 12, 340) : Math.min(safeW - (safeW >= 800 ? 210 : 20), 680);

    const cols = isPortrait ? 3 : 6;
    const rows = isPortrait ? 4 : 2;
    const order: KeypadAction[] = isPortrait
      ? ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'DEL', '0', 'OK']
      : ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'DEL', 'OK'];

    const gapX = isPortrait ? 10 : 10;
    const gapY = isPortrait ? 8 : 10;
    const panelPadX = 14;
    const panelPadY = 12;

    const btnW = Math.max(
      48,
      Math.min(isPortrait ? 98 : 96, Math.floor((maxAreaW - panelPadX * 2 - gapX * (cols - 1)) / cols))
    );
    const btnH = Math.max(
      36,
      Math.min(isPortrait ? 54 : 62, Math.floor((availH - panelPadY * 2 - gapY * (rows - 1)) / rows))
    );

    const panelW = cols * btnW + (cols - 1) * gapX + panelPadX * 2;
    const panelH = rows * btnH + (rows - 1) * gapY + panelPadY * 2;

    const centerY = Math.min(
      h - padBottom - panelH / 2 - 4,
      voyageBottom + Math.max(panelH / 2 + 4, availH * 0.5)
    );

    this.keypadContainer.setPosition(padCenterX, centerY);

    // Draw wooden/brass Zahlenschloss housing
    this.keypadPanelBg.clear();
    this.keypadPanelBg.fillStyle(0x451a03, 0.92);
    this.keypadPanelBg.fillRoundedRect(-panelW / 2, -panelH / 2, panelW, panelH, 20);
    this.keypadPanelBg.lineStyle(4, 0xfbbf24, 1);
    this.keypadPanelBg.strokeRoundedRect(-panelW / 2, -panelH / 2, panelW, panelH, 20);

    // Corner brass rivets
    this.keypadPanelBg.fillStyle(0xfbbf24, 1);
    const rxOff = panelW / 2 - 11;
    const ryOff = panelH / 2 - 11;
    for (const [rx, ry] of [
      [-rxOff, -ryOff],
      [rxOff, -ryOff],
      [-rxOff, ryOff],
      [rxOff, ryOff],
    ]) {
      this.keypadPanelBg.fillCircle(rx, ry, 3.5);
    }

    const startX = -((cols - 1) * (btnW + gapX)) / 2;
    const startY = -((rows - 1) * (btnH + gapY)) / 2;

    order.forEach((keyAction, idx) => {
      const btn = this.keypadButtons.find((b) => b.key === keyAction);
      if (!btn) return;
      const r = Math.floor(idx / cols);
      const c = idx % cols;
      const bx = startX + c * (btnW + gapX);
      const by = startY + r * (btnH + gapY);

      btn.container.setPosition(bx, by);
      btn.hitZone.setSize(btnW + 4, btnH + 4);

      const isOk = keyAction === 'OK';
      const isDel = keyAction === 'DEL';
      const fill = isOk ? 0x22c55e : isDel ? 0xf59e0b : 0xfffbeb;
      const highlight = isOk ? 0x86efac : isDel ? 0xfde68a : 0xffffff;
      const border = isOk ? 0x14532d : 0x78350f;
      const radius = Math.min(14, btnH * 0.3);

      btn.shadow.clear();
      btn.shadow.fillStyle(0x1c0a01, 0.45);
      btn.shadow.fillRoundedRect(-btnW / 2, -btnH / 2 + 4, btnW, btnH, radius);

      btn.bg.clear();
      btn.bg.fillStyle(fill, 1);
      btn.bg.fillRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, radius);
      btn.bg.fillStyle(highlight, 0.35);
      btn.bg.fillRoundedRect(-btnW / 2 + 4, -btnH / 2 + 3, btnW - 8, btnH * 0.36, Math.max(4, radius - 4));
      btn.bg.lineStyle(3, border, 1);
      btn.bg.strokeRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, radius);

      btn.txt.setColor(isOk ? '#ffffff' : '#451a03');
      btn.txt.setFontSize(
        isOk
          ? `${Math.max(15, Math.min(22, Math.round(btnH * 0.38)))}px`
          : `${Math.max(20, Math.min(30, Math.round(btnH * 0.56)))}px`
      );
    });
  }

  private layoutBarrel(b: AnswerBarrel, x: number, y: number, size: number): void {
    b.baseX = x;
    b.baseY = y;
    b.container.setPosition(x, y);
    b.barrelImg.setDisplaySize(size, size);
    b.hitZone.setSize(size + 14, size + 14);

    b.buoyGfx.clear();
    if (this.playMode === 'cannon') {
      const r = size * 0.45;
      // Glowing water ripple under floating buoy
      b.buoyGfx.lineStyle(2.5, 0x38bdf8, 0.55);
      b.buoyGfx.strokeEllipse(0, r * 0.78, size * 0.86, size * 0.24);
      b.buoyGfx.fillStyle(0x0f172a, 0.35);
      b.buoyGfx.fillEllipse(0, r * 0.74, size * 0.72, size * 0.2);

      // Lantern mast & glowing beacon on top of buoy
      b.buoyGfx.lineStyle(3.5, 0x1e293b, 1);
      b.buoyGfx.beginPath();
      b.buoyGfx.moveTo(0, -r * 0.72);
      b.buoyGfx.lineTo(0, -r * 1.15);
      b.buoyGfx.strokePath();
      b.buoyGfx.fillStyle(0xfef08a, 0.32);
      b.buoyGfx.fillCircle(0, -r * 1.18, r * 0.42);
      b.buoyGfx.fillStyle(0xfbbf24, 1);
      b.buoyGfx.fillCircle(0, -r * 1.18, r * 0.2);
      b.buoyGfx.fillStyle(0xffffff, 0.92);
      b.buoyGfx.fillCircle(-r * 0.05, -r * 1.22, r * 0.08);

      // Red & white maritime target ring buoy body
      b.buoyGfx.fillStyle(0xdc2626, 1);
      b.buoyGfx.fillCircle(0, 0, r);
      b.buoyGfx.lineStyle(3.5, 0x451a03, 1);
      b.buoyGfx.strokeCircle(0, 0, r);

      b.buoyGfx.fillStyle(0xfef3c7, 1);
      b.buoyGfx.fillCircle(0, 0, r * 0.74);

      b.buoyGfx.fillStyle(0xef4444, 0.92);
      b.buoyGfx.fillCircle(0, 0, r * 0.54);

      // High-contrast crisp number plaque in center
      const badgeW = size * 0.68;
      const badgeH = size * 0.46;
      b.badgeBg.clear();
      b.badgeBg.fillStyle(0xfffbeb, 0.98);
      b.badgeBg.fillRoundedRect(-badgeW / 2, -badgeH / 2, badgeW, badgeH, 14);
      b.badgeBg.lineStyle(3.5, 0xf59e0b, 1);
      b.badgeBg.strokeRoundedRect(-badgeW / 2, -badgeH / 2, badgeW, badgeH, 14);
    } else {
      const badgeW = size * 0.64;
      const badgeH = size * 0.44;
      b.badgeBg.clear();
      b.badgeBg.fillStyle(0xfffbeb, 0.96);
      b.badgeBg.fillRoundedRect(-badgeW / 2, -badgeH / 2, badgeW, badgeH, 14);
      b.badgeBg.lineStyle(3.5, 0x451a03, 1);
      b.badgeBg.strokeRoundedRect(-badgeW / 2, -badgeH / 2, badgeW, badgeH, 14);
    }

    b.valueText.setFontSize(`${Math.max(24, Math.round(size * 0.3))}px`);
  }

  private layoutStoryIntroOverlay(w: number, h: number): void {
    const safe = getSafeAreaInsets();
    this.introScrim.clear();
    this.introScrim.fillStyle(0x0f172a, 0.62);
    this.introScrim.fillRect(0, 0, w, h);

    const isBonus = this.playMode === 'bonus';
    const isCannon = this.playMode === 'cannon';
    const pw = Math.min(w - safe.left - safe.right - 24, 560);
    const ph = Math.min(h - safe.top - safe.bottom - 20, isBonus ? 530 : 490);
    const px = safe.left + (w - safe.left - safe.right) / 2;
    const py = safe.top + (h - safe.top - safe.bottom) / 2;

    this.introPanel.clear();
    this.introPanel.fillStyle(0xfffbeb, 0.98);
    this.introPanel.fillRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 26);
    this.introPanel.lineStyle(6, isBonus ? 0x6b21a8 : isCannon ? 0x1e293b : 0x78350f, 1);
    this.introPanel.strokeRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 26);
    this.introPanel.fillStyle(
      isBonus ? 0x9333ea : this.playMode === 'lock' ? 0x0284c7 : isCannon ? 0x1e293b : 0xf59e0b,
      1
    );
    this.introPanel.fillRoundedRect(px - pw / 2 + 12, py - ph / 2 + 12, pw - 24, 56, 16);

    this.introHeaderText
      .setPosition(px, py - ph / 2 + 40)
      .setFontSize(pw < 380 ? '16.5px' : '20px')
      .setWordWrapWidth(pw - 40);

    const jSize = Math.min(96, ph * 0.2);
    const shipIntroSize = Math.min(104, ph * 0.215);
    const josefineY = py - ph / 2 + 76 + jSize * 0.5;
    const pairOffset = Math.min(pw * 0.19, jSize * 0.72);
    this.introJosefine.setPosition(px - pairOffset, josefineY).setDisplaySize(jSize, jSize);
    this.introShip
      .setPosition(px + pairOffset, josefineY + 2)
      .setDisplaySize(shipIntroSize, shipIntroSize);

    const btnY = py + ph / 2 - 38;
    if (ttsManager.isSupported()) {
      const btnScale = Math.min(1, (pw - 40) / 382);
      this.introStartBtn.setScale(btnScale).setPosition(px - 62 * btnScale, btnY);
      this.introSpeakBtn.setScale(btnScale).setPosition(px + 124 * btnScale, btnY);
      const bodyBottomBase = btnY - 34 * btnScale - 8;
      let bodyBottom = bodyBottomBase;

      if (isBonus) {
        const boxW = pw - 36;
        const boxH = Math.min(62, ph * 0.13);
        const boxY = btnY - 34 * btnScale - boxH / 2 - 10;
        this.introBonusRewardBg.clear();
        this.introBonusRewardBg.fillStyle(0xf3e8ff, 1);
        this.introBonusRewardBg.fillRoundedRect(px - boxW / 2, boxY - boxH / 2, boxW, boxH, 14);
        this.introBonusRewardBg.lineStyle(2.5, 0x9333ea, 1);
        this.introBonusRewardBg.strokeRoundedRect(px - boxW / 2, boxY - boxH / 2, boxW, boxH, 14);

        const iconX = px - boxW / 2 + 30;
        this.introBonusRewardIcon.setPosition(iconX, boxY);
        const textX = iconX + 28;
        this.introBonusRewardText
          .setPosition(textX, boxY)
          .setFontSize(pw < 380 ? '11.5px' : '13px')
          .setWordWrapWidth(px + boxW / 2 - 12 - textX);

        bodyBottom = boxY - boxH / 2 - 8;
      }

      const bodyTop = josefineY + jSize * 0.5 + 8;
      const availBodyH = Math.max(66, bodyBottom - bodyTop);

      let fontSize = pw < 380 ? 14 : 15.5;
      this.introBodyText.setFontSize(`${fontSize}px`).setWordWrapWidth(pw - 44);
      while (this.introBodyText.height > availBodyH && fontSize > 11) {
        fontSize -= 0.5;
        this.introBodyText.setFontSize(`${fontSize}px`);
      }
      this.introBodyText.setPosition(px, bodyTop + availBodyH / 2);
      return;
    }

    const btnScale = Math.min(1, (pw - 40) / 260);
    this.introStartBtn.setScale(btnScale).setPosition(px, btnY);

    let bodyBottom = btnY - 34 * btnScale - 8;

    if (isBonus) {
      const boxW = pw - 36;
      const boxH = Math.min(62, ph * 0.13);
      const boxY = btnY - 34 * btnScale - boxH / 2 - 10;
      this.introBonusRewardBg.clear();
      this.introBonusRewardBg.fillStyle(0xf3e8ff, 1);
      this.introBonusRewardBg.fillRoundedRect(px - boxW / 2, boxY - boxH / 2, boxW, boxH, 14);
      this.introBonusRewardBg.lineStyle(2.5, 0x9333ea, 1);
      this.introBonusRewardBg.strokeRoundedRect(px - boxW / 2, boxY - boxH / 2, boxW, boxH, 14);

      const iconX = px - boxW / 2 + 30;
      this.introBonusRewardIcon.setPosition(iconX, boxY);
      const textX = iconX + 28;
      this.introBonusRewardText
        .setPosition(textX, boxY)
        .setFontSize(pw < 380 ? '11.5px' : '13px')
        .setWordWrapWidth(px + boxW / 2 - 12 - textX);

      bodyBottom = boxY - boxH / 2 - 8;
    }

    const bodyTop = josefineY + jSize * 0.5 + 8;
    const availBodyH = Math.max(66, bodyBottom - bodyTop);

    let fontSize = pw < 380 ? 14 : 15.5;
    this.introBodyText.setFontSize(`${fontSize}px`).setWordWrapWidth(pw - 44);
    while (this.introBodyText.height > availBodyH && fontSize > 11) {
      fontSize -= 0.5;
      this.introBodyText.setFontSize(`${fontSize}px`);
    }
    this.introBodyText.setPosition(px, bodyTop + availBodyH / 2);
  }

  private layoutVictoryOverlay(w: number, h: number): void {
    const safe = getSafeAreaInsets();
    this.victoryScrim.clear();
    this.victoryScrim.fillStyle(0x0f172a, 0.62);
    this.victoryScrim.fillRect(0, 0, w, h);

    const pw = Math.min(w - safe.left - safe.right - 24, 560);
    const ph = Math.min(h - safe.top - safe.bottom - 20, 560);
    const px = safe.left + (w - safe.left - safe.right) / 2;
    const py = safe.top + (h - safe.top - safe.bottom) / 2;

    this.victoryPanel.clear();
    this.victoryPanel.fillStyle(0xfffbeb, 0.98);
    this.victoryPanel.fillRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 26);
    this.victoryPanel.lineStyle(
      6,
      this.playMode === 'bonus' ? 0x6b21a8 : this.playMode === 'cannon' ? 0x1e293b : 0x78350f,
      1
    );
    this.victoryPanel.strokeRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 26);
    this.victoryPanel.fillStyle(
      this.playMode === 'bonus' ? 0x9333ea : this.playMode === 'cannon' ? 0x1e293b : 0xf59e0b,
      1
    );
    this.victoryPanel.fillRoundedRect(px - pw / 2 + 12, py - ph / 2 + 12, pw - 24, 52, 16);

    this.victoryTitle.setPosition(px, py - ph / 2 + 38);
    this.victoryTitle.setFontSize(pw < 360 ? '20px' : '25px');
    this.victorySpeakBtn
      .setScale(0.88)
      .setPosition(px + pw / 2 - 34, py - ph / 2 + 38);

    const chestSize = Math.min(82, ph * 0.15);
    const chestY = py - ph / 2 + 72 + chestSize * 0.5;
    this.victoryChest.setPosition(px, chestY).setDisplaySize(chestSize, chestSize);

    const starSize = Math.min(38, pw * 0.09);
    const starsY = chestY + chestSize * 0.5 + starSize * 0.55 + 2;
    this.victoryStars.forEach((star, i) => {
      star.setPosition(px + (i - 1) * (starSize + 10), starsY).setDisplaySize(starSize, starSize);
    });

    const btnY = py + ph / 2 - 36;
    const btnScale = Math.min(1, (pw - 32) / 486);
    this.primaryVictoryBtn.setScale(btnScale);
    this.mapBtn.setScale(btnScale);
    this.shopVictoryBtn.setScale(btnScale);
    this.primaryVictoryBtn.setPosition(px - 142 * btnScale, btnY);
    this.mapBtn.setPosition(px + 32 * btnScale, btnY);
    this.shopVictoryBtn.setPosition(px + 172 * btnScale, btnY);

    const boxW = pw - 36;
    const boxH = Math.min(72, ph * 0.135);
    const boxY = btnY - 30 * btnScale - boxH / 2 - 10;
    this.victoryCargoBg.clear();
    this.victoryCargoBg.fillStyle(this.playMode === 'bonus' ? 0xf3e8ff : 0xfef3c7, 1);
    this.victoryCargoBg.fillRoundedRect(px - boxW / 2, boxY - boxH / 2, boxW, boxH, 14);
    this.victoryCargoBg.lineStyle(2.5, this.playMode === 'bonus' ? 0x9333ea : 0xd97706, 1);
    this.victoryCargoBg.strokeRoundedRect(px - boxW / 2, boxY - boxH / 2, boxW, boxH, 14);

    const cIconSize = Math.min(48, boxH - 12);
    const hasCargoIcon = this.victoryCargoIcon.visible;
    const hasRewardIcon = this.victoryRewardIcon.visible;
    const hasAnyIcon = hasCargoIcon || hasRewardIcon;
    const iconX = px - boxW / 2 + cIconSize * 0.65 + 10;
    this.victoryCargoIcon.setPosition(iconX, boxY).setDisplaySize(cIconSize, cIconSize);
    this.victoryRewardIcon.setPosition(iconX, boxY);

    const textX = hasAnyIcon ? px - boxW / 2 + cIconSize + 22 : px - boxW / 2 + 16;
    const textW = px + boxW / 2 - 14 - textX;
    this.victoryCargoText
      .setPosition(textX, boxY)
      .setFontSize(pw < 380 ? '11.5px' : '13.5px')
      .setWordWrapWidth(textW);

    this.victoryStatsText
      .setFontSize(pw < 380 ? '13px' : '15px')
      .setWordWrapWidth(pw - 36);
    const statsY = boxY - boxH / 2 - this.victoryStatsText.height / 2 - 8;
    this.victoryStatsText.setPosition(px, statsY);

    const outroTop = starsY + starSize * 0.55 + 6;
    const outroBottom = statsY - this.victoryStatsText.height / 2 - 6;
    const availOutroH = Math.max(54, outroBottom - outroTop);
    let outroSize = pw < 380 ? 13 : 14.5;
    this.victoryOutroText.setFontSize(`${outroSize}px`).setWordWrapWidth(pw - 42);
    while (this.victoryOutroText.height > availOutroH && outroSize > 10.5) {
      outroSize -= 0.5;
      this.victoryOutroText.setFontSize(`${outroSize}px`);
    }
    this.victoryOutroText.setPosition(px, outroTop + availOutroH / 2);
  }

  private layoutTimeUpOverlay(w: number, h: number): void {
    const safe = getSafeAreaInsets();
    this.timeUpScrim.clear();
    this.timeUpScrim.fillStyle(0x0f172a, 0.65);
    this.timeUpScrim.fillRect(0, 0, w, h);

    const pw = Math.min(w - safe.left - safe.right - 24, 520);
    const ph = Math.min(h - safe.top - safe.bottom - 24, 420);
    const px = safe.left + (w - safe.left - safe.right) / 2;
    const py = safe.top + (h - safe.top - safe.bottom) / 2;

    this.timeUpPanel.clear();
    this.timeUpPanel.fillStyle(0xfffbeb, 0.98);
    this.timeUpPanel.fillRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 26);
    this.timeUpPanel.lineStyle(6, 0x6b21a8, 1);
    this.timeUpPanel.strokeRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 26);
    this.timeUpPanel.fillStyle(0x9333ea, 1);
    this.timeUpPanel.fillRoundedRect(px - pw / 2 + 12, py - ph / 2 + 12, pw - 24, 52, 16);

    this.timeUpTitle
      .setPosition(px, py - ph / 2 + 38)
      .setFontSize(pw < 360 ? '20px' : '24px');

    const jSize = Math.min(100, ph * 0.24);
    const josefineY = py - ph / 2 + 76 + jSize * 0.5;
    this.timeUpJosefine.setPosition(px, josefineY).setDisplaySize(jSize, jSize);

    const btnY = py + ph / 2 - 40;
    const btnScale = Math.min(1, (pw - 36) / 365);
    this.timeUpRetryBtn.setScale(btnScale).setPosition(px - 80 * btnScale, btnY);
    this.timeUpMapBtn.setScale(btnScale).setPosition(px + 102 * btnScale, btnY);

    const bodyTop = josefineY + jSize * 0.5 + 10;
    const bodyBottom = btnY - 32 * btnScale - 10;
    const availH = Math.max(70, bodyBottom - bodyTop);
    let bodySize = pw < 380 ? 13.5 : 15.5;
    this.timeUpBodyText.setFontSize(`${bodySize}px`).setWordWrapWidth(pw - 44);
    while (this.timeUpBodyText.height > availH && bodySize > 11) {
      bodySize -= 0.5;
      this.timeUpBodyText.setFontSize(`${bodySize}px`);
    }
    this.timeUpBodyText.setPosition(px, bodyTop + availH / 2);
  }
}
