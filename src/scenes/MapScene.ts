import Phaser from 'phaser';
import { audioManager } from '../audio';
import {
  spawnBottleOpenCelebration,
  spawnTreasureChestCelebration,
} from '../celebrationEffects';
import { drawCosmeticIcon, getExclusiveCosmeticForBonusLevel, JosefineVisual } from '../cosmetics';
import { gameState } from '../gameState';
import { t } from '../i18n';
import { getBonusDifficulties, getBonusDifficulty, getLevelById, getLevels } from '../levels';
import { getPiratePossessive } from '../pirateName';
import { getActiveProfile } from '../platform';
import {
  closeCertificatesModal,
  isCertificatesModalOpen,
  openCertificatesModal,
} from '../certificatesModal';
import { closeInfoModal } from '../infoModal';
import { closeProfileModal, isProfileModalOpen, openProfileModal } from '../profileModal';
import {
  closeTreasureVault,
  isTreasureVaultOpen,
  openTreasureVault,
  VaultModalTab,
} from '../treasureVaultModal';
import { ShipVisual } from '../shipRenderer';
import { getCannonStoryForLevel } from '../cannonStory';
import {
  BottleEncounter,
  createBottleEncounter,
  getBottleRemainingCooldownMs,
  getOperationSymbol,
  markBottleCollected,
} from '../messageBottle';
import { formatPirateText } from '../pirateName';
import { getBonusStoryForLevel, getCargoForLevel, getStoryForLevel } from '../story';
import { buildGearEnrichedIntro } from '../storyGear';
import { formatEquationForSpeech, ttsManager } from '../tts';
import { BonusDifficultyConfig, BonusDifficultyId, LevelConfig, PlayMode } from '../types';
import {
  AudioControlsHandle,
  ButtonHandle,
  createAudioControls,
  createCoinBadge,
  createPirateButton,
  createProfileButton,
  createSpeakButton,
  FONT_BODY,
  FONT_DISPLAY,
  getSafeAreaInsets,
  spawnSparkleBurst,
  SpeakButtonHandle,
} from '../uiHelpers';

interface MapNodeUI {
  level: LevelConfig;
  container: Phaser.GameObjects.Container;
  islandSprite: Phaser.GameObjects.Image;
  lockSprite: Phaser.GameObjects.Image;
  cargoBadgeGroup: Phaser.GameObjects.Container;
  cargoBadgeBg: Phaser.GameObjects.Graphics;
  cargoIcon: Phaser.GameObjects.Sprite;
  cargoPriceText: Phaser.GameObjects.Text;
  halo: Phaser.GameObjects.Graphics;
  starsGroup: Phaser.GameObjects.Container;
  starIcons: Phaser.GameObjects.Image[];
  labelBg: Phaser.GameObjects.Graphics;
  labelText: Phaser.GameObjects.Text;
  numContainer: Phaser.GameObjects.Container;
  numBadge: Phaser.GameObjects.Graphics;
  numText: Phaser.GameObjects.Text;
  hitZone: Phaser.GameObjects.Zone;
  bonusContainer: Phaser.GameObjects.Container;
  bonusGlow: Phaser.GameObjects.Graphics;
  bonusIslandSprite: Phaser.GameObjects.Image;
  bonusBadgeBg: Phaser.GameObjects.Graphics;
  bonusBadgeText: Phaser.GameObjects.Text;
}

export class MapScene extends Phaser.Scene {
  private bg!: Phaser.GameObjects.Image;
  private pathGfx!: Phaser.GameObjects.Graphics;
  private titlePill!: Phaser.GameObjects.Graphics;
  private titleText!: Phaser.GameObjects.Text;
  private subtitleText!: Phaser.GameObjects.Text;
  private backBtn!: ButtonHandle;
  private logbookBtn!: ButtonHandle;
  private shopSceneBtn!: ButtonHandle;
  private certificatesBtn!: ButtonHandle;
  private profileBtn!: ButtonHandle;
  private pikoFlightsBtn!: ButtonHandle;
  private treasureVaultBtn!: ButtonHandle;
  private pendingVaultTab: VaultModalTab | null = null;
  private coinBadge!: { container: Phaser.GameObjects.Container; setCoins: (n: number) => void };
  private audioControls!: AudioControlsHandle;
  private nodes: MapNodeUI[] = [];

  // Harbor Cargo / Story Bottom Bar
  private harborContainer!: Phaser.GameObjects.Container;
  private harborBg!: Phaser.GameObjects.Graphics;
  private harborIcon!: Phaser.GameObjects.Sprite;
  private harborJosefine!: JosefineVisual;
  private harborTitleText!: Phaser.GameObjects.Text;
  private harborDescText!: Phaser.GameObjects.Text;
  private harborActionBtn!: ButtonHandle;
  private harborActionMode: 'buy' | 'earn' | 'sail' | 'none' = 'none';
  private harborTargetLevel = 1;

  // Cargo Purchase Modal
  private shopContainer!: Phaser.GameObjects.Container;
  private shopScrim!: Phaser.GameObjects.Graphics;
  private shopPanel!: Phaser.GameObjects.Graphics;
  private shopTitle!: Phaser.GameObjects.Text;
  private shopIcon!: Phaser.GameObjects.Sprite;
  private shopShipPreview!: ShipVisual;
  private shopItemName!: Phaser.GameObjects.Text;
  private shopItemDesc!: Phaser.GameObjects.Text;
  private shopStatusText!: Phaser.GameObjects.Text;
  private shopConfirmBtn!: ButtonHandle;
  private shopCloseBtn!: ButtonHandle;
  private shopTargetLevelId = 2;
  private shopOpen = false;

  // Story Logbook Modal
  private logContainer!: Phaser.GameObjects.Container;
  private logScrim!: Phaser.GameObjects.Graphics;
  private logPanel!: Phaser.GameObjects.Graphics;
  private logHeader!: Phaser.GameObjects.Text;
  private logJosefine!: JosefineVisual;
  private logModeBtn!: ButtonHandle;
  private logSpeakBtn!: SpeakButtonHandle;
  private logChapterTitle!: Phaser.GameObjects.Text;
  private logBodyText!: Phaser.GameObjects.Text;
  private logPageText!: Phaser.GameObjects.Text;
  private logPrevBtn!: ButtonHandle;
  private logNextBtn!: ButtonHandle;
  private logCloseBtn!: ButtonHandle;
  private logOpen = false;
  private logPageIdx = 0;
  private logTab: 'main' | 'cannon' | 'bonus' = 'main';

  // Mode Choice Modal (Fässer vs. Zahlenschloss + Kanonen-Fahrt + Bonus-Insel strip)
  private modeContainer!: Phaser.GameObjects.Container;
  private modeScrim!: Phaser.GameObjects.Graphics;
  private modePanel!: Phaser.GameObjects.Graphics;
  private modeHeaderText!: Phaser.GameObjects.Text;
  private modeSubtitleText!: Phaser.GameObjects.Text;
  private modeChoiceCardBg!: Phaser.GameObjects.Graphics;
  private modeChoiceIcon!: Phaser.GameObjects.Image;
  private modeChoiceTitle!: Phaser.GameObjects.Text;
  private modeChoiceDesc!: Phaser.GameObjects.Text;
  private modeChoiceStars!: Phaser.GameObjects.Text;
  private modeChoiceBtn!: ButtonHandle;
  private modeChoiceZone!: Phaser.GameObjects.Zone;
  private modeLockCardBg!: Phaser.GameObjects.Graphics;
  private modeLockIcon!: Phaser.GameObjects.Image;
  private modeLockBadgeBg!: Phaser.GameObjects.Graphics;
  private modeLockBadgeText!: Phaser.GameObjects.Text;
  private modeLockTitle!: Phaser.GameObjects.Text;
  private modeLockDesc!: Phaser.GameObjects.Text;
  private modeLockStars!: Phaser.GameObjects.Text;
  private modeLockBtn!: ButtonHandle;
  private modeLockZone!: Phaser.GameObjects.Zone;
  private modeCannonBarBg!: Phaser.GameObjects.Graphics;
  private modeCannonIcon!: Phaser.GameObjects.Graphics;
  private modeCannonTitle!: Phaser.GameObjects.Text;
  private modeCannonDesc!: Phaser.GameObjects.Text;
  private modeCannonBtn!: ButtonHandle;
  private modeCannonZone!: Phaser.GameObjects.Zone;
  private modeBonusBarBg!: Phaser.GameObjects.Graphics;
  private modeBonusIcon!: Phaser.GameObjects.Graphics;
  private modeBonusTitle!: Phaser.GameObjects.Text;
  private modeBonusDesc!: Phaser.GameObjects.Text;
  private modeBonusBtn!: ButtonHandle;
  private modeBonusZone!: Phaser.GameObjects.Zone;
  private modeCloseBtn!: ButtonHandle;
  private modeOpen = false;
  private modeTargetLevelId = 1;

  // Bonus-Insel Difficulty & Coin Wager Modal
  private bonusSetupContainer!: Phaser.GameObjects.Container;
  private bonusSetupScrim!: Phaser.GameObjects.Graphics;
  private bonusSetupPanel!: Phaser.GameObjects.Graphics;
  private bonusSetupHeader!: Phaser.GameObjects.Text;
  private bonusSetupSubtitle!: Phaser.GameObjects.Text;
  private bonusSetupGoldBg!: Phaser.GameObjects.Graphics;
  private bonusSetupGoldCoin!: Phaser.GameObjects.Image;
  private bonusSetupGoldText!: Phaser.GameObjects.Text;
  private bonusTierCards: Array<{
    config: BonusDifficultyConfig;
    bg: Phaser.GameObjects.Graphics;
    badgeBg: Phaser.GameObjects.Graphics;
    badgeText: Phaser.GameObjects.Text;
    titleText: Phaser.GameObjects.Text;
    wagerText: Phaser.GameObjects.Text;
    detailText: Phaser.GameObjects.Text;
    zone: Phaser.GameObjects.Zone;
  }> = [];
  private bonusSetupSummaryBg!: Phaser.GameObjects.Graphics;
  private bonusSetupSummaryText!: Phaser.GameObjects.Text;
  private bonusSetupStartBtn!: ButtonHandle;
  private bonusSetupBackBtn!: ButtonHandle;
  private bonusSetupOpen = false;
  private bonusSetupLevelId = 1;
  private selectedBonusDifficulty: BonusDifficultyId = 'easy';
  private pendingBonusModalLevelId: number | null = null;

  // Mysterious Message-in-a-Bottle ("Geheime Flaschenpost") on open ocean
  private bottleContainer!: Phaser.GameObjects.Container;
  private bottleRippleGfx!: Phaser.GameObjects.Graphics;
  private bottleGlowGfx!: Phaser.GameObjects.Graphics;
  private bottleBobGroup!: Phaser.GameObjects.Container;
  private bottleSprite!: Phaser.GameObjects.Image;
  private bottleSparkles: Phaser.GameObjects.Graphics[] = [];
  private bottleTagBg!: Phaser.GameObjects.Graphics;
  private bottleTagText!: Phaser.GameObjects.Text;
  private bottleHitZone!: Phaser.GameObjects.Zone;
  private bottleVisible = false;
  private bottleSpotIndex = 0;
  private bottleSpawnTimer?: Phaser.Time.TimerEvent;
  private bottleCandidates: Array<{ x: number; y: number }> = [];

  // Flaschenpost Modal
  private bottleModalContainer!: Phaser.GameObjects.Container;
  private bottleScrim!: Phaser.GameObjects.Graphics;
  private bottlePanel!: Phaser.GameObjects.Graphics;
  private bottleHeaderText!: Phaser.GameObjects.Text;
  private bottleSubtitleText!: Phaser.GameObjects.Text;
  private bottleJosefine!: JosefineVisual;
  private bottleArtSprite!: Phaser.GameObjects.Image;
  private bottleSpeakBtn!: SpeakButtonHandle;
  private bottleBodyText!: Phaser.GameObjects.Text;
  private bottleEqBg!: Phaser.GameObjects.Graphics;
  private bottleEqText!: Phaser.GameObjects.Text;
  private bottleAnswerBtns: ButtonHandle[] = [];
  private bottleAnswerValues: number[] = [0, 0, 0, 0];
  private bottleRewardBg!: Phaser.GameObjects.Graphics;
  private bottleRewardCoin!: Phaser.GameObjects.Image;
  private bottleRewardText!: Phaser.GameObjects.Text;
  private bottleActionBtn!: ButtonHandle;
  private bottleOpen = false;
  private bottleAnswered = false;
  private bottleEncounter: BottleEncounter | null = null;

  private toastContainer!: Phaser.GameObjects.Container;
  private toastBg!: Phaser.GameObjects.Graphics;
  private toastText!: Phaser.GameObjects.Text;
  private toastTimer?: Phaser.Time.TimerEvent;
  private transitionStarted = false;

  constructor() {
    super({ key: 'MapScene' });
  }

  public init(data?: { openBonusForLevel?: number; openVaultTab?: VaultModalTab }): void {
    this.transitionStarted = false;
    this.shopOpen = false;
    this.logOpen = false;
    this.modeOpen = false;
    this.bonusSetupOpen = false;
    this.selectedBonusDifficulty = 'easy';
    this.bonusTierCards = [];
    this.pendingBonusModalLevelId = data?.openBonusForLevel ?? null;
    this.pendingVaultTab = data?.openVaultTab ?? null;
    this.bottleOpen = false;
    this.bottleAnswered = false;
    this.bottleVisible = false;
    this.bottleEncounter = null;
    this.bottleSparkles = [];
    this.bottleAnswerBtns = [];
    this.bottleCandidates = [];
    this.logTab = 'main';
    this.nodes = [];
    gameState.recomputeUnlockedLevel();
    gameState.snapshot.screen = 'map';
    gameState.snapshot.bottleAvailable = false;
    gameState.snapshot.bottleModalOpen = false;
    gameState.syncSnapshotMeta();
  }

  public create(): void {
    this.bg = this.add.image(0, 0, 'treasure_map').setOrigin(0.5).setDepth(0);
    this.pathGfx = this.add.graphics().setDepth(2);

    this.titlePill = this.add.graphics().setDepth(15);
    this.titleText = this.add
      .text(0, 0, t('SCHATZKARTE', 'TREASURE MAP'), {
        fontFamily: FONT_DISPLAY,
        fontSize: '30px',
        color: '#fef08a',
        stroke: '#451a03',
        strokeThickness: 6,
      })
      .setOrigin(0.5)
      .setDepth(16);

    this.subtitleText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '15px',
        color: '#fef3c7',
        fontStyle: 'bold',
      })
      .setOrigin(0.5)
      .setDepth(16);

    this.backBtn = createPirateButton(
      this,
      0,
      0,
      78,
      44,
      t('Start', 'Home'),
      () => {
        if (this.isAnyModalOpen()) return;
        this.transitionStarted = true;
        this.scene.start('TitleScene');
      },
      {
        fillColor: 0xd97706,
        highlightColor: 0xfde68a,
        borderColor: 0x451a03,
        textColor: '#ffffff',
        fontSize: 18,
        depth: 25,
      }
    );

    this.logbookBtn = createPirateButton(
      this,
      0,
      0,
      94,
      44,
      t('Logbuch', 'Logbook'),
      () => {
        if (this.isAnyModalOpen()) {
          return;
        }
        this.openLogbook();
      },
      {
        fillColor: 0x0284c7,
        highlightColor: 0x7dd3fc,
        borderColor: 0x0c4a6e,
        textColor: '#ffffff',
        fontSize: 18,
        depth: 25,
      }
    );

    this.shopSceneBtn = createPirateButton(
      this,
      0,
      0,
      82,
      44,
      t('Laden', 'Shop'),
      () => {
        if (this.isAnyModalOpen()) return;
        this.transitionStarted = true;
        this.scene.start('ShopScene', { returnTo: 'MapScene' });
      },
      {
        fillColor: 0xe11d48,
        highlightColor: 0xfda4af,
        borderColor: 0x881337,
        textColor: '#ffffff',
        fontSize: 18,
        depth: 25,
      }
    );

    this.certificatesBtn = createPirateButton(
      this,
      0,
      0,
      104,
      44,
      t('Urkunden', 'Awards'),
      () => {
        if (this.isAnyModalOpen()) return;
        openCertificatesModal({
          onClickSfx: () => audioManager.playSfx(this, 'sfx_click', 0.6),
          onSaveSfx: () => audioManager.playSfx(this, 'sfx_fanfare', 0.65),
        });
      },
      {
        fillColor: 0x7c3aed,
        highlightColor: 0xc4b5fd,
        borderColor: 0x4c1d95,
        textColor: '#fef08a',
        fontSize: 18,
        depth: 25,
      }
    );

    this.profileBtn = createProfileButton(this, 0, 0, 25, () => {
      if (this.isAnyModalOpen()) return;
      openProfileModal({
        onChanged: () => this.refreshFromProfile(),
      });
    });

    this.pikoFlightsBtn = createPirateButton(
      this,
      0,
      0,
      138,
      44,
      t('Piko-Flüge', 'Piko Flights'),
      () => {
        if (this.isAnyModalOpen()) return;
        this.openPikoVaultModal('missions');
      },
      {
        fillColor: 0x10b981,
        highlightColor: 0x6ee7b7,
        borderColor: 0x064e3b,
        textColor: '#ffffff',
        fontSize: 18,
        depth: 25,
      }
    );

    this.treasureVaultBtn = createPirateButton(
      this,
      0,
      0,
      146,
      44,
      this.getVaultButtonLabel(),
      () => {
        if (this.isAnyModalOpen()) return;
        this.openPikoVaultModal('vault');
      },
      {
        fillColor: 0xf59e0b,
        highlightColor: 0xfef08a,
        borderColor: 0x78350f,
        textColor: '#451a03',
        fontSize: 17,
        depth: 25,
      }
    );

    this.coinBadge = createCoinBadge(this, 0, 0, 25);
    this.audioControls = createAudioControls(this, 0, 0, 25, {
      onTtsToggle: (enabled) => {
        if (enabled && this.logOpen) {
          ttsManager.speak(`${this.logChapterTitle.text}. ${this.logBodyText.text}`);
        } else if (
          enabled &&
          this.bottleOpen &&
          this.bottleEncounter?.kind === 'riddle' &&
          !this.bottleAnswered
        ) {
          ttsManager.speak(
            formatEquationForSpeech(
              this.bottleEncounter.a,
              this.bottleEncounter.b,
              undefined,
              this.bottleEncounter.operation
            )
          );
        }
      },
    });

    this.createNodes();
    this.createMessageBottle();
    this.createHarborBar();
    this.createShopModal();
    this.createLogbookModal();
    this.createModeModal();
    this.createBonusSetupModal();
    this.createBottleModal();

    this.toastContainer = this.add.container(0, 0).setDepth(60).setAlpha(0);
    this.toastBg = this.add.graphics();
    this.toastText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '16px',
        color: '#ffffff',
        fontStyle: 'bold',
        align: 'center',
        wordWrap: { width: 340 },
      })
      .setOrigin(0.5);
    this.toastContainer.add([this.toastBg, this.toastText]);

    this.refreshMapState();

    const onResize = (size: Phaser.Structs.Size) => {
      this.applyLayout(size.width, size.height);
    };
    this.scale.on('resize', onResize);
    this.events.once('shutdown', () => {
      this.scale.off('resize', onResize);
      this.bottleSpawnTimer?.remove();
      this.bottleSpawnTimer = undefined;
      gameState.snapshot.bottleAvailable = false;
      gameState.snapshot.bottleModalOpen = false;
      closeProfileModal();
      closeCertificatesModal();
      closeTreasureVault();
      closeInfoModal();
      ttsManager.stop();
    });

    this.applyLayout(this.scale.width, this.scale.height);
    this.scheduleNextBottle();
    audioManager.setContext(this, 'map');

    if (this.pendingBonusModalLevelId !== null) {
      const targetId = this.pendingBonusModalLevelId;
      this.pendingBonusModalLevelId = null;
      this.openBonusSetupModal(targetId);
    } else if (this.pendingVaultTab !== null) {
      const tab = this.pendingVaultTab;
      this.pendingVaultTab = null;
      this.openPikoVaultModal(tab);
    }
  }

  private getVaultButtonLabel(): string {
    const found = gameState.getFoundTreasuresCount();
    return t(`Schätze (${found}/8)`, `Vault (${found}/8)`);
  }

  private openPikoVaultModal(tab: VaultModalTab): void {
    openTreasureVault({
      initialTab: tab,
      onStartMission: (missionId) => {
        this.transitionStarted = true;
        this.scene.start('DivisionPlayScene', { missionId });
      },
      onCoinsChanged: () => {
        this.coinBadge.setCoins(gameState.save.totalCoins);
        this.treasureVaultBtn.setLabel(this.getVaultButtonLabel());
        this.refreshMapState();
      },
      onClickSfx: () => audioManager.playSfx(this, 'sfx_click', 0.6),
      onPurchaseSfx: () => audioManager.playSfx(this, 'sfx_purchase', 0.8),
      onErrorSfx: () => audioManager.playSfx(this, 'sfx_wrong', 0.5),
    });
  }

  private isAnyModalOpen(): boolean {
    return (
      this.transitionStarted ||
      this.shopOpen ||
      this.logOpen ||
      this.modeOpen ||
      this.bonusSetupOpen ||
      this.bottleOpen ||
      isProfileModalOpen() ||
      isCertificatesModalOpen() ||
      isTreasureVaultOpen()
    );
  }

  public refreshFromProfile(): void {
    this.titleText.setText(t('SCHATZKARTE', 'TREASURE MAP'));
    this.backBtn.setLabel(t('Start', 'Home'));
    this.logbookBtn.setLabel(t('Logbuch', 'Logbook'));
    this.shopSceneBtn.setLabel(t('Laden', 'Shop'));
    this.certificatesBtn.setLabel(t('Urkunden', 'Awards'));
    this.profileBtn.setLabel(t('Profil', 'Profile'));
    this.pikoFlightsBtn.setLabel(t('Piko-Flüge', 'Piko Flights'));
    this.treasureVaultBtn.setLabel(this.getVaultButtonLabel());
    this.bottleTagText.setText(t('Flaschenpost!', 'Bottle Mail!'));
    this.bottleHeaderText.setText(t('GEHEIME FLASCHENPOST', 'SECRET BOTTLE MAIL'));
    this.shopTitle.setText(t('SCHIFFSLADUNG KAUFEN', 'BUY SHIP CARGO'));
    this.shopCloseBtn.setLabel(t('Zurück', 'Back'));
    this.logCloseBtn.setLabel(t('Schließen', 'Close'));
    this.modeChoiceTitle.setText(t('Schatzfässer', 'Treasure Barrels'));
    this.modeChoiceDesc.setText(
      t('Wähle das richtige Fass aus 4 Zahlen.', 'Pick the right barrel from 4 numbers.')
    );
    this.modeChoiceBtn.setLabel(t('Auswahl spielen', 'Play Choice'));
    this.modeLockBadgeText.setText(t('NEU · EINGABE', 'NEW · TYPE IN'));
    this.modeLockTitle.setText(t('Zahlenschloss', 'Number Lock'));
    this.modeLockDesc.setText(
      t('Tippe die Lösung selbst über die Tasten ein!', 'Type the answer yourself on the keypad!')
    );
    this.modeLockBtn.setLabel(t('Schloss knacken', 'Crack Lock'));
    this.modeCannonBtn.setLabel(t('Kanone laden!', 'Load Cannon!'));
    this.modeBonusBtn.setLabel(t('Bonus-Insel!', 'Bonus Island!'));
    this.modeCloseBtn.setLabel(t('Zurück', 'Back'));
    this.bonusSetupSubtitle.setText(
      t('Wähle Schwierigkeit & Münz-Einsatz:', 'Choose difficulty & coin wager:')
    );
    this.bonusSetupBackBtn.setLabel(t('Zurück', 'Back'));
    this.logSpeakBtn.refresh();
    this.bottleSpeakBtn.refresh();

    this.refreshMapState();
    this.audioControls.refresh();
    this.applyLayout(this.scale.width, this.scale.height);
  }

  private createNodes(): void {
    for (const level of getLevels()) {
      const container = this.add.container(0, 0).setDepth(10);
      const halo = this.add.graphics();

      const textureKey = level.id >= 10 ? 'treasure_island' : 'map_island';
      const islandSprite = this.add.image(0, -4, textureKey).setOrigin(0.5);

      const numContainer = this.add.container(0, 0);
      const numBadge = this.add.graphics();
      const numText = this.add
        .text(0, 0, String(level.id), {
          fontFamily: FONT_DISPLAY,
          fontSize: '18px',
          color: '#ffffff',
          stroke: '#451a03',
          strokeThickness: 3,
        })
        .setOrigin(0.5);
      numContainer.add([numBadge, numText]);

      const lockSprite = this.add.image(0, -4, 'lock_icon').setDisplaySize(44, 44);

      const cargoBadgeGroup = this.add.container(0, -4);
      const cargoBadgeBg = this.add.graphics();
      const cargoIcon = this.add.sprite(0, -6, 'cargo_items', 0).setDisplaySize(34, 34);
      const cargoPriceText = this.add
        .text(0, 16, '', {
          fontFamily: FONT_DISPLAY,
          fontSize: '14px',
          color: '#fef08a',
          stroke: '#451a03',
          strokeThickness: 3,
        })
        .setOrigin(0.5);
      cargoBadgeGroup.add([cargoBadgeBg, cargoIcon, cargoPriceText]);
      cargoBadgeGroup.setVisible(false);

      const labelBg = this.add.graphics();
      const labelText = this.add
        .text(0, 44, level.title, {
          fontFamily: FONT_DISPLAY,
          fontSize: '18px',
          color: '#fef3c7',
          align: 'center',
        })
        .setOrigin(0.5);

      const starsGroup = this.add.container(0, 68);
      const starIcons: Phaser.GameObjects.Image[] = [];
      for (let s = 0; s < 3; s++) {
        const star = this.add.image((s - 1) * 20, 0, 'star_badge').setDisplaySize(18, 18);
        starsGroup.add(star);
        starIcons.push(star);
      }

      const hitZone = this.add.zone(0, 8, 128, 128).setInteractive({ useHandCursor: true });

      container.add([
        halo,
        islandSprite,
        lockSprite,
        cargoBadgeGroup,
        numContainer,
        labelBg,
        labelText,
        starsGroup,
        hitZone,
      ]);

      hitZone.on('pointerover', () => {
        if (this.isAnyModalOpen()) return;
        const unlocked = level.id <= gameState.save.unlockedLevel;
        const req = gameState.getNextCargoRequirement();
        if (unlocked || req?.nextLevelId === level.id) {
          this.tweens.add({ targets: container, scaleX: 1.08, scaleY: 1.08, duration: 90 });
        }
      });
      hitZone.on('pointerout', () => {
        this.tweens.add({ targets: container, scaleX: 1, scaleY: 1, duration: 90 });
      });
      hitZone.on('pointerup', () => {
        if (this.isAnyModalOpen()) return;
        audioManager.unlockAndStartMusic(this);
        this.onNodeClicked(getLevelById(level.id));
      });

      // Non-interactive visual Bonus-Insel indicator (top-right of main island)
      const bonusContainer = this.add.container(0, 0).setDepth(13);
      const bonusGlow = this.add.graphics();
      const bonusIslandSprite = this.add.image(0, 0, 'map_island').setOrigin(0.5);
      const bonusBadgeBg = this.add.graphics();
      const bonusBadgeText = this.add
        .text(0, 0, '★', {
          fontFamily: FONT_DISPLAY,
          fontSize: '14px',
          color: '#fef08a',
          stroke: '#451a03',
          strokeThickness: 3,
        })
        .setOrigin(0.5);

      bonusContainer.add([
        bonusGlow,
        bonusIslandSprite,
        bonusBadgeBg,
        bonusBadgeText,
      ]);

      this.nodes.push({
        level,
        container,
        islandSprite,
        lockSprite,
        cargoBadgeGroup,
        cargoBadgeBg,
        cargoIcon,
        cargoPriceText,
        halo,
        starsGroup,
        starIcons,
        labelBg,
        labelText,
        numContainer,
        numBadge,
        numText,
        hitZone,
        bonusContainer,
        bonusGlow,
        bonusIslandSprite,
        bonusBadgeBg,
        bonusBadgeText,
      });
    }
  }

  private onNodeClicked(level: LevelConfig): void {
    const unlockedMax = gameState.save.unlockedLevel;
    if (level.id <= unlockedMax) {
      audioManager.playSfx(this, 'sfx_click', 0.7);
      this.openModeModal(level.id);
      return;
    }

    const req = gameState.getNextCargoRequirement();
    if (req && req.nextLevelId === level.id) {
      audioManager.playSfx(this, 'sfx_click', 0.7);
      this.openShopModal(level.id);
      return;
    }

    audioManager.playSfx(this, 'sfx_wrong', 0.5);
    const node = this.nodes.find((n) => n.level.id === level.id);
    if (node) {
      this.tweens.add({
        targets: node.container,
        x: node.container.x + 6,
        duration: 50,
        yoyo: true,
        repeat: 3,
      });
    }
    this.showToast(
      t(
        `Schaffe zuerst Level ${level.id - 1} und kaufe die Schiffsladung!`,
        `Complete Level ${level.id - 1} first and buy the ship cargo!`
      )
    );
  }

  private createHarborBar(): void {
    this.harborContainer = this.add.container(0, 0).setDepth(24);
    this.harborBg = this.add.graphics();
    this.harborIcon = this.add.sprite(0, 0, 'cargo_items', 0).setDisplaySize(44, 44);
    this.harborJosefine = new JosefineVisual(this, 0, 0, {
      mode: 'static',
      anchorBottom: false,
    });

    this.harborTitleText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '18px',
        color: '#fef08a',
      })
      .setOrigin(0, 0.5);

    this.harborDescText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '14px',
        color: '#fef3c7',
        fontStyle: 'bold',
      })
      .setOrigin(0, 0.5);

    this.harborActionBtn = createPirateButton(
      this,
      0,
      0,
      154,
      42,
      t('Kaufen', 'Buy'),
      () => this.onHarborAction(),
      {
        fillColor: 0x22c55e,
        highlightColor: 0x86efac,
        borderColor: 0x14532d,
        textColor: '#ffffff',
        fontSize: 18,
        depth: 26,
      }
    );

    this.harborContainer.add([
      this.harborBg,
      this.harborIcon,
      this.harborJosefine.container,
      this.harborTitleText,
      this.harborDescText,
      this.harborActionBtn.container,
    ]);
  }

  private onHarborAction(): void {
    if (this.isAnyModalOpen()) return;
    if (this.harborActionMode === 'buy') {
      this.buyCargoAndRefresh(this.harborTargetLevel);
    } else if (this.harborActionMode === 'earn' || this.harborActionMode === 'sail') {
      this.openModeModal(this.harborTargetLevel);
    }
  }

  private buyCargoAndRefresh(nextLevelId: number): void {
    const cargo = getCargoForLevel(nextLevelId);
    if (!cargo) return;
    if (gameState.save.totalCoins < cargo.price) {
      const missing = cargo.price - gameState.save.totalCoins;
      this.showToast(
        t(
          `Es fehlen noch ${missing} Goldmünzen für ${cargo.name}!`,
          `You still need ${missing} gold coins for ${cargo.name}!`
        )
      );
      return;
    }

    if (gameState.purchaseCargo(nextLevelId)) {
      audioManager.playSfx(this, 'sfx_purchase', 0.82);
      this.coinBadge.setCoins(gameState.save.totalCoins);
      this.refreshMapState();
      this.applyLayout(this.scale.width, this.scale.height);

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

      const unlockedNode = this.nodes.find((n) => n.level.id === nextLevelId);
      if (unlockedNode) {
        spawnSparkleBurst(this, unlockedNode.container.x, unlockedNode.container.y, {
          depth: 40,
          count: 16,
          radius: 72,
        });
      }
      spawnSparkleBurst(this, this.harborContainer.x, this.harborContainer.y, {
        depth: 40,
        count: 12,
        radius: 64,
      });

      const nextLvl = getLevelById(nextLevelId);
      this.showToast(
        t(
          `${cargo.name} gekauft! Jetzt am Schiff sichtbar – Level ${nextLevelId} (${nextLvl.islandName}) ist frei!`,
          `${cargo.name} bought! Mounted on your ship — Level ${nextLevelId} (${nextLvl.islandName}) is unlocked!`
        )
      );
    }
  }

  private createModeModal(): void {
    this.modeContainer = this.add.container(0, 0).setDepth(54).setVisible(false);
    this.modeScrim = this.add.graphics();
    this.modePanel = this.add.graphics();

    this.modeHeaderText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '24px',
        color: '#fef08a',
        stroke: '#451a03',
        strokeThickness: 5,
        align: 'center',
      })
      .setOrigin(0.5);

    this.modeSubtitleText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '15px',
        color: '#451a03',
        fontStyle: 'bold',
        align: 'center',
      })
      .setOrigin(0.5);

    // Card 1: Schatzfässer (Auswahl)
    this.modeChoiceCardBg = this.add.graphics();
    this.modeChoiceIcon = this.add.image(0, 0, 'wooden_barrel').setOrigin(0.5);
    this.modeChoiceTitle = this.add
      .text(0, 0, t('Schatzfässer', 'Treasure Barrels'), {
        fontFamily: FONT_DISPLAY,
        fontSize: '21px',
        color: '#451a03',
        align: 'center',
      })
      .setOrigin(0.5);
    this.modeChoiceDesc = this.add
      .text(0, 0, t('Wähle das richtige Fass aus 4 Zahlen.', 'Pick the right barrel from 4 numbers.'), {
        fontFamily: FONT_BODY,
        fontSize: '13.5px',
        color: '#78350f',
        fontStyle: 'bold',
        align: 'center',
      })
      .setOrigin(0.5);
    this.modeChoiceStars = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '15px',
        color: '#b45309',
        align: 'center',
      })
      .setOrigin(0.5);
    this.modeChoiceBtn = createPirateButton(
      this,
      0,
      0,
      166,
      44,
      t('Auswahl spielen', 'Play Choice'),
      () => this.launchMode('choice'),
      {
        fillColor: 0x22c55e,
        highlightColor: 0x86efac,
        borderColor: 0x14532d,
        textColor: '#ffffff',
        fontSize: 17,
        depth: 56,
      }
    );
    this.modeChoiceZone = this.add.zone(0, 0, 200, 200).setInteractive({ useHandCursor: true });
    this.modeChoiceZone.on('pointerup', () => this.launchMode('choice'));

    // Card 2: Piraten-Zahlenschloss (Eingabe)
    this.modeLockCardBg = this.add.graphics();
    this.modeLockIcon = this.add.image(0, 0, 'lock_icon').setOrigin(0.5);
    this.modeLockBadgeBg = this.add.graphics();
    this.modeLockBadgeText = this.add
      .text(0, 0, t('NEU · EINGABE', 'NEW · TYPE IN'), {
        fontFamily: FONT_DISPLAY,
        fontSize: '12px',
        color: '#ffffff',
      })
      .setOrigin(0.5);
    this.modeLockTitle = this.add
      .text(0, 0, t('Zahlenschloss', 'Number Lock'), {
        fontFamily: FONT_DISPLAY,
        fontSize: '21px',
        color: '#451a03',
        align: 'center',
      })
      .setOrigin(0.5);
    this.modeLockDesc = this.add
      .text(0, 0, t('Tippe die Lösung selbst über die Tasten ein!', 'Type the answer yourself on the keypad!'), {
        fontFamily: FONT_BODY,
        fontSize: '13.5px',
        color: '#78350f',
        fontStyle: 'bold',
        align: 'center',
      })
      .setOrigin(0.5);
    this.modeLockStars = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '15px',
        color: '#0369a1',
        align: 'center',
      })
      .setOrigin(0.5);
    this.modeLockBtn = createPirateButton(
      this,
      0,
      0,
      166,
      44,
      t('Schloss knacken', 'Crack Lock'),
      () => this.launchMode('lock'),
      {
        fillColor: 0x0284c7,
        highlightColor: 0x7dd3fc,
        borderColor: 0x0c4a6e,
        textColor: '#ffffff',
        fontSize: 17,
        depth: 56,
      }
    );
    this.modeLockZone = this.add.zone(0, 0, 200, 200).setInteractive({ useHandCursor: true });
    this.modeLockZone.on('pointerup', () => this.launchMode('lock'));

    // Kanonen-Fahrt (Nacht & Sturm) strip inside Mode Modal
    this.modeCannonBarBg = this.add.graphics();
    this.modeCannonIcon = this.add.graphics();
    this.modeCannonTitle = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '17px',
        color: '#fef08a',
      })
      .setOrigin(0, 0.5);
    this.modeCannonDesc = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '12.5px',
        color: '#e0f2fe',
        fontStyle: 'bold',
      })
      .setOrigin(0, 0.5);
    this.modeCannonBtn = createPirateButton(
      this,
      0,
      0,
      142,
      40,
      t('Kanone laden!', 'Load Cannon!'),
      () => this.launchMode('cannon'),
      {
        fillColor: 0xf59e0b,
        highlightColor: 0xfef08a,
        borderColor: 0x451a03,
        textColor: '#451a03',
        fontSize: 15,
        depth: 56,
      }
    );
    this.modeCannonZone = this.add.zone(0, 0, 200, 64).setInteractive({ useHandCursor: true });
    this.modeCannonZone.on('pointerup', () => this.launchMode('cannon'));

    // Bonus-Insel strip inside Mode Modal
    this.modeBonusBarBg = this.add.graphics();
    this.modeBonusIcon = this.add.graphics();
    this.modeBonusTitle = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '17px',
        color: '#451a03',
      })
      .setOrigin(0, 0.5);
    this.modeBonusDesc = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '12.5px',
        color: '#78350f',
        fontStyle: 'bold',
      })
      .setOrigin(0, 0.5);
    this.modeBonusBtn = createPirateButton(
      this,
      0,
      0,
      142,
      40,
      t('Bonus-Insel!', 'Bonus Island!'),
      () => this.launchMode('bonus'),
      {
        fillColor: 0x9333ea,
        highlightColor: 0xd8b4fe,
        borderColor: 0x4c1d95,
        textColor: '#ffffff',
        fontSize: 16,
        depth: 56,
      }
    );
    this.modeBonusZone = this.add.zone(0, 0, 200, 64).setInteractive({ useHandCursor: true });
    this.modeBonusZone.on('pointerup', () => this.launchMode('bonus'));

    this.modeCloseBtn = createPirateButton(
      this,
      0,
      0,
      146,
      44,
      t('Zurück', 'Back'),
      () => this.closeModeModal(),
      {
        fillColor: 0xf59e0b,
        highlightColor: 0xfde68a,
        borderColor: 0x451a03,
        textColor: '#451a03',
        fontSize: 18,
        depth: 56,
      }
    );

    this.modeContainer.add([
      this.modeScrim,
      this.modePanel,
      this.modeHeaderText,
      this.modeSubtitleText,
      this.modeChoiceCardBg,
      this.modeChoiceZone,
      this.modeChoiceIcon,
      this.modeChoiceTitle,
      this.modeChoiceDesc,
      this.modeChoiceStars,
      this.modeChoiceBtn.container,
      this.modeLockCardBg,
      this.modeLockZone,
      this.modeLockIcon,
      this.modeLockBadgeBg,
      this.modeLockBadgeText,
      this.modeLockTitle,
      this.modeLockDesc,
      this.modeLockStars,
      this.modeLockBtn.container,
      this.modeCannonBarBg,
      this.modeCannonZone,
      this.modeCannonIcon,
      this.modeCannonTitle,
      this.modeCannonDesc,
      this.modeCannonBtn.container,
      this.modeBonusBarBg,
      this.modeBonusZone,
      this.modeBonusIcon,
      this.modeBonusTitle,
      this.modeBonusDesc,
      this.modeBonusBtn.container,
      this.modeCloseBtn.container,
    ]);
  }

  private drawCannonEmblem(g: Phaser.GameObjects.Graphics): void {
    g.clear();
    // Night sky circle backdrop with golden border
    g.fillStyle(0x0f172a, 1);
    g.fillCircle(0, 0, 20);
    g.lineStyle(2.5, 0xfbbf24, 1);
    g.strokeCircle(0, 0, 20);
    // Tiny crescent moon & star
    g.fillStyle(0xfef08a, 0.95);
    g.fillCircle(-8, -9, 4);
    g.fillStyle(0x0f172a, 1);
    g.fillCircle(-6.2, -10, 3.2);
    g.fillStyle(0xfef9c3, 1);
    g.fillCircle(8, -10, 1.5);
    // Miniature iron cannon barrel + wheel
    g.fillStyle(0x64748b, 1);
    g.beginPath();
    g.moveTo(-10, 4);
    g.lineTo(10, -4);
    g.lineTo(12, 3);
    g.lineTo(-8, 9);
    g.closePath();
    g.fillPath();
    g.fillStyle(0xfbbf24, 1);
    g.fillCircle(12, -1, 3);
    g.fillStyle(0xb45309, 1);
    g.fillCircle(-4, 9, 5.5);
    g.lineStyle(1.5, 0xfde68a, 1);
    g.strokeCircle(-4, 9, 5.5);
  }

  private openModeModal(levelId: number): void {
    const level = getLevelById(levelId);
    this.modeTargetLevelId = level.id;
    this.modeOpen = true;

    this.modeHeaderText.setText(
      t(`Insel ${level.id} · ${level.islandName}`, `Island ${level.id} · ${level.islandName}`)
    );
    this.modeSubtitleText.setText(
      t(
        `${level.title} (${level.subtitle}) – Wähle deinen Spielmodus:`,
        `${level.title} (${level.subtitle}) – Choose your game mode:`
      )
    );

    const starsTotal = gameState.save.stars[level.id] ?? 0;
    this.modeChoiceStars.setText(
      starsTotal > 0
        ? t(
            `Geschafft: ${'★'.repeat(starsTotal)}${'☆'.repeat(3 - starsTotal)}`,
            `Cleared: ${'★'.repeat(starsTotal)}${'☆'.repeat(3 - starsTotal)}`
          )
        : t('Noch ungespielt', 'Not played yet')
    );

    const lockStars = gameState.save.lockStars[level.id] ?? 0;
    this.modeLockStars.setText(
      lockStars > 0
        ? t(
            `Geknackt: ${'★'.repeat(lockStars)}${'☆'.repeat(3 - lockStars)}`,
            `Cracked: ${'★'.repeat(lockStars)}${'☆'.repeat(3 - lockStars)}`
          )
        : t('Neues Schloss-Rätsel!', 'New lock puzzle!')
    );

    const cannonStory = getCannonStoryForLevel(level.id);
    const cannonStars = gameState.save.cannonStars[level.id] ?? 0;
    const cannonStarStr =
      cannonStars > 0
        ? ` ${'★'.repeat(cannonStars)}${'☆'.repeat(3 - cannonStars)}`
        : t(' · NEU!', ' · NEW!');
    this.modeCannonTitle.setText(
      t(
        `Kanonen-Fahrt (${cannonStory.weatherLabel})${cannonStarStr}`,
        `Cannon Voyage (${cannonStory.weatherLabel})${cannonStarStr}`
      )
    );
    this.modeCannonDesc.setText(
      t(
        'Nacht- & Sturm-Geschichte: Schieße mit der Schiffskanone auf die richtige Boje!',
        'Night & storm story: Fire the ship’s cannon at the right glowing buoy!'
      )
    );
    this.drawCannonEmblem(this.modeCannonIcon);

    const bonusStory = getBonusStoryForLevel(level.id);
    const reward = getExclusiveCosmeticForBonusLevel(level.id);
    const bonusDone = gameState.isBonusCompleted(level.id);
    const bestTime = gameState.getBonusBestTime(level.id);
    this.modeBonusTitle.setText(
      t(
        `★ Bonus-Insel: ${bonusStory.bonusIslandName}${bonusDone ? ' ✓' : ''}`,
        `★ Bonus Island: ${bonusStory.bonusIslandName}${bonusDone ? ' ✓' : ''}`
      )
    );
    this.modeBonusDesc.setText(
      bonusDone && bestTime !== undefined
        ? t(
            `Bestzeit: ${bestTime}s · 4 Stufen & Münz-Einsatz (bis 4× Gewinn!)`,
            `Best time: ${bestTime}s · 4 tiers & coin wager (up to 4× win!)`
          )
        : t(
            `Zeit-Jagd mit Münz-Einsatz (bis 4×) · Schatz: ${reward?.name ?? 'Sonderpreis'}!`,
            `Timed chase with coin wager (up to 4×) · Prize: ${reward?.name ?? 'Special Prize'}!`
          )
    );
    if (reward) {
      drawCosmeticIcon(this.modeBonusIcon, reward.id, 38);
    } else {
      this.modeBonusIcon.clear();
    }

    this.modeContainer.setVisible(true);
    this.layoutModeModal(this.scale.width, this.scale.height);
  }

  private closeModeModal(): void {
    this.modeOpen = false;
    this.modeContainer.setVisible(false);
  }

  private launchMode(mode: PlayMode): void {
    if (!this.modeOpen || this.transitionStarted) return;
    if (mode === 'bonus') {
      const targetLevel = this.modeTargetLevelId;
      this.closeModeModal();
      this.openBonusSetupModal(targetLevel);
      return;
    }
    this.closeModeModal();
    this.startLevel(this.modeTargetLevelId, mode);
  }

  private createBonusSetupModal(): void {
    this.bonusSetupContainer = this.add.container(0, 0).setDepth(55).setVisible(false);
    this.bonusSetupScrim = this.add.graphics();
    this.bonusSetupPanel = this.add.graphics();

    this.bonusSetupHeader = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '23px',
        color: '#fef08a',
        stroke: '#451a03',
        strokeThickness: 5,
        align: 'center',
      })
      .setOrigin(0.5);

    this.bonusSetupSubtitle = this.add
      .text(0, 0, t('Wähle Schwierigkeit & Münz-Einsatz:', 'Choose difficulty & coin wager:'), {
        fontFamily: FONT_BODY,
        fontSize: '14.5px',
        color: '#451a03',
        fontStyle: 'bold',
        align: 'center',
      })
      .setOrigin(0.5);

    this.bonusSetupGoldBg = this.add.graphics();
    this.bonusSetupGoldCoin = this.add.image(0, 0, 'gold_coin').setOrigin(0.5);
    this.bonusSetupGoldText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '16px',
        color: '#fef08a',
      })
      .setOrigin(0, 0.5);

    this.bonusTierCards = [];
    for (const cfg of getBonusDifficulties()) {
      const bg = this.add.graphics();
      const badgeBg = this.add.graphics();
      const badgeText = this.add
        .text(0, 0, cfg.badgeText, {
          fontFamily: FONT_DISPLAY,
          fontSize: '12px',
          color: '#ffffff',
        })
        .setOrigin(0.5);
      const titleText = this.add
        .text(0, 0, cfg.label, {
          fontFamily: FONT_DISPLAY,
          fontSize: '19px',
          color: '#451a03',
          align: 'left',
        })
        .setOrigin(0, 0.5);
      const wagerText = this.add
        .text(0, 0, '', {
          fontFamily: FONT_DISPLAY,
          fontSize: '14.5px',
          color: '#78350f',
          align: 'left',
        })
        .setOrigin(0, 0.5);
      const detailText = this.add
        .text(0, 0, '', {
          fontFamily: FONT_BODY,
          fontSize: '12px',
          color: '#475569',
          fontStyle: 'bold',
          align: 'left',
        })
        .setOrigin(0, 0.5);
      const zone = this.add.zone(0, 0, 200, 100).setInteractive({ useHandCursor: true });
      zone.on('pointerup', () => this.selectBonusDifficulty(cfg.id));

      this.bonusTierCards.push({
        config: cfg,
        bg,
        badgeBg,
        badgeText,
        titleText,
        wagerText,
        detailText,
        zone,
      });
    }

    this.bonusSetupSummaryBg = this.add.graphics();
    this.bonusSetupSummaryText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '13.5px',
        color: '#4c1d95',
        fontStyle: 'bold',
        align: 'center',
      })
      .setOrigin(0.5);

    this.bonusSetupStartBtn = createPirateButton(
      this,
      0,
      0,
      224,
      46,
      t('Bonus-Jagd starten!', 'Start Bonus Chase!'),
      () => this.confirmBonusSetupStart(),
      {
        fillColor: 0x9333ea,
        highlightColor: 0xd8b4fe,
        borderColor: 0x4c1d95,
        textColor: '#ffffff',
        fontSize: 17,
        depth: 57,
      }
    );

    this.bonusSetupBackBtn = createPirateButton(
      this,
      0,
      0,
      138,
      46,
      t('Zurück', 'Back'),
      () => {
        const lvlId = this.bonusSetupLevelId;
        this.closeBonusSetupModal();
        this.openModeModal(lvlId);
      },
      {
        fillColor: 0xf59e0b,
        highlightColor: 0xfde68a,
        borderColor: 0x451a03,
        textColor: '#451a03',
        fontSize: 17,
        depth: 57,
      }
    );

    const tierObjects: Phaser.GameObjects.GameObject[] = [];
    for (const c of this.bonusTierCards) {
      tierObjects.push(c.bg, c.zone, c.badgeBg, c.badgeText, c.titleText, c.wagerText, c.detailText);
    }

    this.bonusSetupContainer.add([
      this.bonusSetupScrim,
      this.bonusSetupPanel,
      this.bonusSetupHeader,
      this.bonusSetupSubtitle,
      this.bonusSetupGoldBg,
      this.bonusSetupGoldCoin,
      this.bonusSetupGoldText,
      ...tierObjects,
      this.bonusSetupSummaryBg,
      this.bonusSetupSummaryText,
      this.bonusSetupStartBtn.container,
      this.bonusSetupBackBtn.container,
    ]);
  }

  private openBonusSetupModal(levelId: number): void {
    const level = getLevelById(levelId);
    const bonusStory = getBonusStoryForLevel(level.id);
    this.bonusSetupLevelId = level.id;
    this.bonusSetupOpen = true;
    this.selectedBonusDifficulty = 'easy';

    this.bonusSetupHeader.setText(
      t(`★ Bonus-Insel: ${bonusStory.bonusIslandName}`, `★ Bonus Island: ${bonusStory.bonusIslandName}`)
    );
    this.bonusSetupSubtitle.setText(
      t('Wähle Schwierigkeit & Münz-Einsatz:', 'Choose difficulty & coin wager:')
    );
    this.bonusSetupBackBtn.setLabel(t('Zurück', 'Back'));
    this.bonusSetupGoldText.setText(t(`Dein Gold: ${gameState.save.totalCoins}`, `Your Gold: ${gameState.save.totalCoins}`));
    this.refreshBonusSetupState();

    this.bonusSetupContainer.setVisible(true);
    this.layoutBonusSetupModal(this.scale.width, this.scale.height);
  }

  private closeBonusSetupModal(): void {
    this.bonusSetupOpen = false;
    this.bonusSetupContainer.setVisible(false);
  }

  private selectBonusDifficulty(id: BonusDifficultyId): void {
    if (!this.bonusSetupOpen) return;
    const cfg = getBonusDifficulty(id);
    if (gameState.save.totalCoins < cfg.wager) {
      const missing = cfg.wager - gameState.save.totalCoins;
      audioManager.playSfx(this, 'sfx_wrong', 0.48);
      this.showToast(
        t(
          `Für „${cfg.label}“ fehlen noch ${missing} Goldmünzen!`,
          `You need ${missing} more gold coins for “${cfg.label}”!`
        )
      );
      return;
    }
    audioManager.playSfx(this, 'sfx_click', 0.65);
    this.selectedBonusDifficulty = id;
    this.refreshBonusSetupState();
    this.layoutBonusSetupModal(this.scale.width, this.scale.height);
  }

  private refreshBonusSetupState(): void {
    const coins = gameState.save.totalCoins;
    this.bonusSetupGoldText.setText(t(`Dein Gold: ${coins}`, `Your Gold: ${coins}`));

    const selected = getBonusDifficulty(this.selectedBonusDifficulty);
    if (coins < selected.wager) {
      this.selectedBonusDifficulty = 'easy';
    }
    const active = getBonusDifficulty(this.selectedBonusDifficulty);

    for (const card of this.bonusTierCards) {
      const cfg = getBonusDifficulty(card.config.id);
      card.config = cfg;
      const canAfford = coins >= cfg.wager;
      const isSelected = cfg.id === active.id;

      card.titleText.setText(isSelected ? `✓ ${cfg.label}` : cfg.label);
      card.titleText.setColor(canAfford ? '#451a03' : '#64748b');

      if (cfg.wager === 0) {
        card.wagerText.setText(t('0 Münzen Einsatz · Sicher', '0 Coin Wager · Safe'));
        card.wagerText.setColor('#15803d');
        card.detailText.setText(
          t(`⏳ ${cfg.timeLimitSec}s · +${cfg.bonusTimePerCorrect}s Zeitbonus`, `⏳ ${cfg.timeLimitSec}s · +${cfg.bonusTimePerCorrect}s time bonus`)
        );
        card.detailText.setColor('#166534');
      } else if (canAfford) {
        card.wagerText.setText(
          t(`Einsatz: ${cfg.wager} → +${cfg.payout} Gold`, `Wager: ${cfg.wager} → +${cfg.payout} Gold`)
        );
        card.wagerText.setColor('#78350f');
        const bonusNote =
          cfg.bonusTimePerCorrect > 0
            ? t(`+${cfg.bonusTimePerCorrect}s Zeitbonus`, `+${cfg.bonusTimePerCorrect}s time bonus`)
            : t('Kein Zeitbonus!', 'No time bonus!');
        card.detailText.setText(`⏳ ${cfg.timeLimitSec}s · ${bonusNote}`);
        card.detailText.setColor('#451a03');
      } else {
        const missing = cfg.wager - coins;
        card.wagerText.setText(
          t(`Einsatz: ${cfg.wager} → +${cfg.payout} Gold`, `Wager: ${cfg.wager} → +${cfg.payout} Gold`)
        );
        card.wagerText.setColor('#64748b');
        card.detailText.setText(
          t(`⏳ ${cfg.timeLimitSec}s · Noch ${missing} Gold nötig`, `⏳ ${cfg.timeLimitSec}s · Need ${missing} more Gold`)
        );
        card.detailText.setColor('#94a3b8');
      }

      card.badgeText.setText(cfg.badgeText);
    }

    if (active.wager === 0) {
      this.bonusSetupSummaryText.setText(
        t(
          'Kein Risiko: 0 Münzen Einsatz · Normaler Gewinn + Exklusiv-Schatz!',
          'No risk: 0 coin wager · Normal reward + Exclusive Treasure!'
        )
      );
      this.bonusSetupSummaryText.setColor('#15803d');
      this.bonusSetupStartBtn.setLabel(t('Kostenlos starten!', 'Start for Free!'));
    } else {
      this.bonusSetupSummaryText.setText(
        t(
          `Einsatz: ${active.wager} Münzen · Sieg: +${active.payout} Gold (${active.multiplier}×)! Zeit vorbei = Einsatz weg.`,
          `Wager: ${active.wager} coins · Win: +${active.payout} Gold (${active.multiplier}×)! Time up = wager lost.`
        )
      );
      this.bonusSetupSummaryText.setColor('#6b21a8');
      this.bonusSetupStartBtn.setLabel(
        t(`Mit ${active.wager} Gold starten!`, `Start with ${active.wager} Gold!`)
      );
    }
  }

  private confirmBonusSetupStart(): void {
    if (!this.bonusSetupOpen || this.transitionStarted) return;
    const cfg = getBonusDifficulty(this.selectedBonusDifficulty);
    if (cfg.wager > 0) {
      if (!gameState.deductCoins(cfg.wager)) {
        audioManager.playSfx(this, 'sfx_wrong', 0.55);
        this.showToast(
          t(
            `Du hast nicht genug Gold für ${cfg.wager} Münzen Einsatz!`,
            `You don’t have enough gold for a ${cfg.wager}-coin wager!`
          )
        );
        this.refreshBonusSetupState();
        this.layoutBonusSetupModal(this.scale.width, this.scale.height);
        return;
      }
      audioManager.playSfx(this, 'sfx_coin', 0.72);
      this.coinBadge.setCoins(gameState.save.totalCoins);
    }
    const targetLevel = this.bonusSetupLevelId;
    this.closeBonusSetupModal();
    this.startLevel(targetLevel, 'bonus', cfg.id, cfg.wager);
  }

  private createShopModal(): void {
    this.shopContainer = this.add.container(0, 0).setDepth(50).setVisible(false);
    this.shopScrim = this.add.graphics();
    this.shopPanel = this.add.graphics();

    this.shopTitle = this.add
      .text(0, 0, t('SCHIFFSLADUNG KAUFEN', 'BUY SHIP CARGO'), {
        fontFamily: FONT_DISPLAY,
        fontSize: '26px',
        color: '#fef08a',
        stroke: '#451a03',
        strokeThickness: 5,
      })
      .setOrigin(0.5);

    this.shopIcon = this.add.sprite(0, 0, 'cargo_items', 0).setOrigin(0.5);
    this.shopShipPreview = new ShipVisual(this, 0, 0, { animated: true });

    this.shopItemName = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '24px',
        color: '#451a03',
        align: 'center',
      })
      .setOrigin(0.5);

    this.shopItemDesc = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '16px',
        color: '#78350f',
        fontStyle: 'bold',
        align: 'center',
        wordWrap: { width: 380 },
      })
      .setOrigin(0.5);

    this.shopStatusText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '19px',
        color: '#b45309',
        align: 'center',
        wordWrap: { width: 380 },
      })
      .setOrigin(0.5);

    this.shopConfirmBtn = createPirateButton(
      this,
      0,
      0,
      194,
      50,
      t('Kaufen', 'Buy'),
      () => {
        const cargo = getCargoForLevel(this.shopTargetLevelId);
        if (!cargo) return;
        if (gameState.save.totalCoins >= cargo.price) {
          this.closeShopModal();
          this.buyCargoAndRefresh(this.shopTargetLevelId);
        } else {
          this.closeShopModal();
          this.openModeModal(gameState.save.unlockedLevel);
        }
      },
      {
        fillColor: 0x22c55e,
        highlightColor: 0x86efac,
        borderColor: 0x14532d,
        textColor: '#ffffff',
        fontSize: 20,
        depth: 52,
      }
    );

    this.shopCloseBtn = createPirateButton(
      this,
      0,
      0,
      150,
      50,
      t('Zurück', 'Back'),
      () => this.closeShopModal(),
      {
        fillColor: 0xf59e0b,
        highlightColor: 0xfde68a,
        borderColor: 0x451a03,
        textColor: '#451a03',
        fontSize: 20,
        depth: 52,
      }
    );

    this.shopContainer.add([
      this.shopScrim,
      this.shopPanel,
      this.shopTitle,
      this.shopIcon,
      this.shopShipPreview.container,
      this.shopItemName,
      this.shopItemDesc,
      this.shopStatusText,
      this.shopConfirmBtn.container,
      this.shopCloseBtn.container,
    ]);
  }

  private openShopModal(nextLevelId: number): void {
    const cargo = getCargoForLevel(nextLevelId);
    if (!cargo) return;
    this.shopTargetLevelId = nextLevelId;
    this.shopOpen = true;

    this.shopTitle.setText(t('SCHIFFSLADUNG KAUFEN', 'BUY SHIP CARGO'));
    this.shopCloseBtn.setLabel(t('Zurück', 'Back'));
    this.shopShipPreview.refreshUpgrades();
    const nextLvl = getLevelById(nextLevelId);
    this.shopIcon.setFrame(cargo.iconFrame);
    this.shopItemName.setText(t(`${cargo.name} (${cargo.price} Münzen)`, `${cargo.name} (${cargo.price} Coins)`));
    this.shopItemDesc.setText(
      t(
        `Für die Weiterfahrt zu Level ${nextLevelId} (${nextLvl.islandName}):\n${cargo.description}\n(Wird sichtbar am Schiff angebracht!)`,
        `For sailing on to Level ${nextLevelId} (${nextLvl.islandName}):\n${cargo.description}\n(Will be mounted right on your ship!)`
      )
    );

    if (gameState.save.totalCoins >= cargo.price) {
      this.shopStatusText.setText(
        t(
          `Dein Gold: ${gameState.save.totalCoins} Münzen · Bereit zum Kauf!`,
          `Your Gold: ${gameState.save.totalCoins} coins · Ready to buy!`
        )
      );
      this.shopStatusText.setColor('#15803d');
      this.shopConfirmBtn.setLabel(t(`Kaufen (${cargo.price})`, `Buy (${cargo.price})`));
    } else {
      const missing = cargo.price - gameState.save.totalCoins;
      this.shopStatusText.setText(
        t(
          `Dein Gold: ${gameState.save.totalCoins} · Es fehlen noch ${missing} Münzen!`,
          `Your Gold: ${gameState.save.totalCoins} · You need ${missing} more coins!`
        )
      );
      this.shopStatusText.setColor('#c2410c');
      this.shopConfirmBtn.setLabel(t('Gold sammeln', 'Earn Gold'));
    }

    this.shopContainer.setVisible(true);
    this.layoutShopModal(this.scale.width, this.scale.height);
  }

  private closeShopModal(): void {
    this.shopOpen = false;
    this.shopContainer.setVisible(false);
  }

  private createLogbookModal(): void {
    this.logContainer = this.add.container(0, 0).setDepth(55).setVisible(false);
    this.logScrim = this.add.graphics();
    this.logPanel = this.add.graphics();

    this.logHeader = this.add
      .text(0, 0, `${getPiratePossessive().toUpperCase()} ${t('LOGBUCH', 'LOGBOOK')}`, {
        fontFamily: FONT_DISPLAY,
        fontSize: '26px',
        color: '#fef08a',
        stroke: '#451a03',
        strokeThickness: 5,
      })
      .setOrigin(0.5);

    this.logJosefine = new JosefineVisual(this, 0, 0, {
      mode: 'static',
      anchorBottom: false,
    });

    this.logModeBtn = createPirateButton(
      this,
      0,
      0,
      154,
      32,
      t('Kanonen-Geschichte', 'Cannon Story'),
      () => {
        ttsManager.stop();
        this.logTab =
          this.logTab === 'main' ? 'cannon' : this.logTab === 'cannon' ? 'bonus' : 'main';
        this.renderLogbookPage();
        this.layoutLogbookModal(this.scale.width, this.scale.height);
        if (ttsManager.isEnabled()) {
          ttsManager.speak(`${this.logChapterTitle.text}. ${this.logBodyText.text}`);
        }
      },
      {
        fillColor: 0x9333ea,
        highlightColor: 0xd8b4fe,
        borderColor: 0x4c1d95,
        textColor: '#ffffff',
        fontSize: 13,
        depth: 57,
      }
    );

    this.logSpeakBtn = createSpeakButton(this, 0, 0, 57, () => {
      ttsManager.speakOrStop(`${this.logChapterTitle.text}. ${this.logBodyText.text}`);
    });

    this.logChapterTitle = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '21px',
        color: '#451a03',
        align: 'center',
        wordWrap: { width: 420 },
      })
      .setOrigin(0.5);

    this.logBodyText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '15px',
        color: '#451a03',
        fontStyle: 'bold',
        align: 'center',
        lineSpacing: 4,
        wordWrap: { width: 440 },
      })
      .setOrigin(0.5);

    this.logPageText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '16px',
        color: '#78350f',
      })
      .setOrigin(0.5);

    this.logPrevBtn = createPirateButton(
      this,
      0,
      0,
      64,
      44,
      '<',
      () => {
        if (this.logPageIdx > 0) {
          ttsManager.stop();
          this.logPageIdx--;
          this.renderLogbookPage();
          this.layoutLogbookModal(this.scale.width, this.scale.height);
          if (ttsManager.isEnabled()) {
            ttsManager.speak(`${this.logChapterTitle.text}. ${this.logBodyText.text}`);
          }
        }
      },
      {
        fillColor: 0xd97706,
        highlightColor: 0xfde68a,
        borderColor: 0x451a03,
        textColor: '#ffffff',
        fontSize: 22,
        depth: 57,
      }
    );

    this.logNextBtn = createPirateButton(
      this,
      0,
      0,
      64,
      44,
      '>',
      () => {
        const maxIdx = Math.max(0, gameState.save.unlockedLevel - 1);
        if (this.logPageIdx < maxIdx) {
          ttsManager.stop();
          this.logPageIdx++;
          this.renderLogbookPage();
          this.layoutLogbookModal(this.scale.width, this.scale.height);
          if (ttsManager.isEnabled()) {
            ttsManager.speak(`${this.logChapterTitle.text}. ${this.logBodyText.text}`);
          }
        }
      },
      {
        fillColor: 0xd97706,
        highlightColor: 0xfde68a,
        borderColor: 0x451a03,
        textColor: '#ffffff',
        fontSize: 22,
        depth: 57,
      }
    );

    this.logCloseBtn = createPirateButton(
      this,
      0,
      0,
      164,
      46,
      t('Schließen', 'Close'),
      () => {
        ttsManager.stop();
        this.logOpen = false;
        this.logContainer.setVisible(false);
      },
      {
        fillColor: 0x22c55e,
        highlightColor: 0x86efac,
        borderColor: 0x14532d,
        textColor: '#ffffff',
        fontSize: 20,
        depth: 57,
      }
    );

    this.logContainer.add([
      this.logScrim,
      this.logPanel,
      this.logHeader,
      this.logJosefine.container,
      this.logModeBtn.container,
      this.logSpeakBtn.container,
      this.logChapterTitle,
      this.logBodyText,
      this.logPageText,
      this.logPrevBtn.container,
      this.logNextBtn.container,
      this.logCloseBtn.container,
    ]);
  }

  private openLogbook(): void {
    this.logOpen = true;
    this.logTab = 'main';
    this.logPageIdx = Math.max(0, gameState.save.unlockedLevel - 1);
    this.logHeader.setText(`${getPiratePossessive().toUpperCase()} ${t('LOGBUCH', 'LOGBOOK')}`);
    this.logCloseBtn.setLabel(t('Schließen', 'Close'));
    this.logJosefine.refreshEquipment();
    this.renderLogbookPage();
    this.logContainer.setVisible(true);
    this.layoutLogbookModal(this.scale.width, this.scale.height);
    if (ttsManager.isEnabled()) {
      ttsManager.speak(`${this.logChapterTitle.text}. ${this.logBodyText.text}`);
    }
  }

  private renderLogbookPage(): void {
    const maxLevel = gameState.save.unlockedLevel;
    const levelId = Math.min(maxLevel, this.logPageIdx + 1);
    const story = getStoryForLevel(levelId);
    const cannonStory = getCannonStoryForLevel(levelId);
    const bonusStory = getBonusStoryForLevel(levelId);
    const completed = gameState.isLevelCompleted(levelId);
    const cannonDone = gameState.isCannonCompleted(levelId);
    const bonusDone = gameState.isBonusCompleted(levelId);

    this.logModeBtn.setLabel(
      this.logTab === 'main'
        ? t('Kanonen-Geschichte', 'Cannon Story')
        : this.logTab === 'cannon'
          ? t('Bonus-Geschichte', 'Bonus Story')
          : t('Haupt-Kapitel', 'Main Chapter')
    );

    if (this.logTab === 'cannon') {
      this.logChapterTitle.setText(cannonStory.title);
      const introEnriched = buildGearEnrichedIntro(
        cannonStory.introText,
        levelId,
        'cannon',
        gameState.save.equippedCosmetics,
        gameState.save.purchasedCargo
      ).text;
      const body = cannonDone ? `${introEnriched}\n\n${cannonStory.outroText}` : introEnriched;
      this.logBodyText.setText(body);
      this.logPageText.setText(t(`Kanonen-Fahrt ${levelId} / ${maxLevel}`, `Cannon Voyage ${levelId} / ${maxLevel}`));
    } else if (this.logTab === 'bonus') {
      this.logChapterTitle.setText(bonusStory.title);
      const introEnriched = buildGearEnrichedIntro(
        bonusStory.introText,
        levelId,
        'bonus',
        gameState.save.equippedCosmetics,
        gameState.save.purchasedCargo
      ).text;
      const body = bonusDone ? `${introEnriched}\n\n${bonusStory.outroText}` : introEnriched;
      this.logBodyText.setText(body);
      this.logPageText.setText(t(`Bonus-Insel ${levelId} / ${maxLevel}`, `Bonus Island ${levelId} / ${maxLevel}`));
    } else {
      this.logChapterTitle.setText(story.chapterTitle);
      const introEnriched = buildGearEnrichedIntro(
        story.introText,
        levelId,
        'choice',
        gameState.save.equippedCosmetics,
        gameState.save.purchasedCargo
      ).text;
      const body = completed ? `${introEnriched}\n\n${story.outroText}` : introEnriched;
      this.logBodyText.setText(body);
      this.logPageText.setText(t(`Kapitel ${levelId} / ${maxLevel}`, `Chapter ${levelId} / ${maxLevel}`));
    }

    this.logPrevBtn.container.setAlpha(this.logPageIdx > 0 ? 1 : 0.4);
    this.logNextBtn.container.setAlpha(this.logPageIdx < maxLevel - 1 ? 1 : 0.4);
  }

  private refreshMapState(): void {
    const unlockedMax = gameState.recomputeUnlockedLevel();
    const req = gameState.getNextCargoRequirement();
    const activeProfile = getActiveProfile();
    const isVeryNarrow = this.scale.width < 560;
    this.subtitleText.setText(
      isVeryNarrow
        ? t(`Kapitän: ${activeProfile.name}`, `Captain: ${activeProfile.name}`)
        : t(
            `Kapitän: ${activeProfile.name} · Tippe auf eine Insel!`,
            `Captain: ${activeProfile.name} · Tap an island!`
          )
    );
    this.coinBadge.setCoins(gameState.save.totalCoins);
    this.harborJosefine.refreshEquipment();
    this.bottleTagText?.setText(t('Flaschenpost!', 'Bottle Mail!'));

    for (const node of this.nodes) {
      const level = getLevelById(node.level.id);
      node.level = level;
      node.labelText.setText(level.title);
      const unlocked = level.id <= unlockedMax;
      const isAwaitingCargo = req?.nextLevelId === level.id;
      const isCurrent = unlocked ? level.id === unlockedMax && !req : isAwaitingCargo;
      const earnedStars = gameState.save.stars[level.id] ?? 0;

      this.tweens.killTweensOf(node.halo);
      node.halo.clear();
      node.halo.setScale(1).setAlpha(1);
      if (isCurrent) {
        node.halo.lineStyle(5, isAwaitingCargo ? 0xf59e0b : 0xfef08a, 0.95);
        node.halo.strokeCircle(0, -4, 42);
        node.halo.fillStyle(isAwaitingCargo ? 0xf59e0b : 0xfbbf24, 0.24);
        node.halo.fillCircle(0, -4, 42);
        this.tweens.add({
          targets: node.halo,
          scaleX: 1.12,
          scaleY: 1.12,
          alpha: 0.45,
          duration: 850,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut',
        });
      }

      if (unlocked) {
        node.islandSprite.clearTint();
        node.islandSprite.setAlpha(1);
      } else if (isAwaitingCargo) {
        node.islandSprite.setTint(0xfef3c7);
        node.islandSprite.setAlpha(0.88);
      } else {
        node.islandSprite.setTint(0x94a3b8);
        node.islandSprite.setAlpha(0.75);
      }

      node.lockSprite.setVisible(!unlocked && !isAwaitingCargo);

      if (isAwaitingCargo && req) {
        node.cargoBadgeGroup.setVisible(true);
        node.cargoIcon.setFrame(req.cargo.iconFrame);
        node.cargoPriceText.setText(`${req.cargo.price} G`);
        node.cargoBadgeBg.clear();
        node.cargoBadgeBg.fillStyle(req.canAfford ? 0x15803d : 0x78350f, 0.92);
        node.cargoBadgeBg.fillRoundedRect(-28, -28, 56, 56, 14);
        node.cargoBadgeBg.lineStyle(2.5, 0xfef08a, 1);
        node.cargoBadgeBg.strokeRoundedRect(-28, -28, 56, 56, 14);
      } else {
        node.cargoBadgeGroup.setVisible(false);
      }

      node.labelText.setColor(unlocked ? '#fef3c7' : isAwaitingCargo ? '#fde68a' : '#cbd5e1');
      node.starsGroup.setVisible(unlocked);
      node.starIcons.forEach((star, s) => {
        if (s < earnedStars) {
          star.clearTint();
          star.setAlpha(1);
        } else {
          star.setTint(0x334155);
          star.setAlpha(0.5);
        }
      });

      // Satellite Bonus-Insel visual state
      const bonusUnlocked = gameState.isBonusUnlocked(level.id);
      const bonusDone = gameState.isBonusCompleted(level.id);
      this.tweens.killTweensOf(node.bonusGlow);
      node.bonusGlow.clear();
      node.bonusGlow.setScale(1).setAlpha(1);
      if (bonusUnlocked) {
        node.bonusIslandSprite.setTint(0xfef08a);
        node.bonusIslandSprite.setAlpha(1);
        if (!bonusDone) {
          node.bonusGlow.lineStyle(3, 0xe879f9, 0.9);
          node.bonusGlow.strokeCircle(0, 0, 20);
          node.bonusGlow.fillStyle(0xfef08a, 0.25);
          node.bonusGlow.fillCircle(0, 0, 20);
          this.tweens.add({
            targets: node.bonusGlow,
            scaleX: 1.15,
            scaleY: 1.15,
            alpha: 0.45,
            duration: 900,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut',
          });
        } else {
          node.bonusGlow.lineStyle(2.5, 0x22c55e, 0.9);
          node.bonusGlow.strokeCircle(0, 0, 19);
        }
        node.bonusBadgeText.setText(bonusDone ? '✓' : '★');
        node.bonusBadgeText.setColor(bonusDone ? '#86efac' : '#fef08a');
      } else {
        node.bonusIslandSprite.setTint(0x94a3b8);
        node.bonusIslandSprite.setAlpha(0.65);
        node.bonusBadgeText.setText('⏳');
        node.bonusBadgeText.setColor('#e2e8f0');
      }
    }

    if (req) {
      this.harborIcon.setVisible(true);
      this.harborJosefine.setVisible(false);
      this.harborIcon.setFrame(req.cargo.iconFrame);
      this.harborTargetLevel = req.nextLevelId;
      const nextLvl = getLevelById(req.nextLevelId);
      this.harborTitleText.setText(
        t(
          `Nächste Ladung: ${req.cargo.name} (${req.cargo.price} Münzen)`,
          `Next Cargo: ${req.cargo.name} (${req.cargo.price} Coins)`
        )
      );
      if (req.canAfford) {
        this.harborActionMode = 'buy';
        this.harborDescText.setText(
          t(
            `Genug Gold! Schalte ${nextLvl.islandName} frei.`,
            `Enough gold! Unlock ${nextLvl.islandName}.`
          )
        );
        this.harborDescText.setColor('#bbf7d0');
        this.harborActionBtn.setLabel(t('Kaufen!', 'Buy!'));
        this.harborActionBtn.container.setVisible(true);
      } else {
        this.harborActionMode = 'earn';
        this.harborTargetLevel = gameState.save.unlockedLevel;
        this.harborDescText.setText(
          t(
            `Noch ${req.missingCoins} Münzen nötig! Spiele ein Level noch mal.`,
            `Need ${req.missingCoins} more coins! Replay a level to earn gold.`
          )
        );
        this.harborDescText.setColor('#fde68a');
        this.harborActionBtn.setLabel(t('Gold holen', 'Earn Gold'));
        this.harborActionBtn.container.setVisible(true);
      }
    } else if (unlockedMax === 11 && gameState.isLevelCompleted(11)) {
      this.harborIcon.setVisible(false);
      this.harborJosefine.setVisible(true);
      this.harborActionMode = 'sail';
      this.harborTargetLevel = 11;
      this.harborTitleText.setText(
        t(
          'Kronenschatz gefunden – alle 11 Kapitel geschafft!',
          'Crown Treasure found — all 11 chapters completed!'
        )
      );
      this.harborDescText.setText(
        t(
          'Spiele Level noch mal für Gold und schau im Laden vorbei!',
          'Replay levels for more gold and visit the Shop!'
        )
      );
      this.harborDescText.setColor('#fef3c7');
      this.harborActionBtn.setLabel(t('Finale', 'Finale'));
      this.harborActionBtn.container.setVisible(true);
    } else {
      const story = getStoryForLevel(unlockedMax);
      const lvl = getLevelById(unlockedMax);
      this.harborIcon.setVisible(false);
      this.harborJosefine.setVisible(true);
      this.harborActionMode = 'sail';
      this.harborTargetLevel = unlockedMax;
      this.harborTitleText.setText(story.chapterTitle);
      this.harborDescText.setText(
        t(
          `Tippe auf Insel ${unlockedMax} (${lvl.title}) für Fässer, Schloss & Kanone!`,
          `Tap Island ${unlockedMax} (${lvl.title}) for Barrels, Lock & Cannon!`
        )
      );
      this.harborDescText.setColor('#fef3c7');
      this.harborActionBtn.setLabel(
        unlockedMax === 11 ? t('Zum Finale!', 'To Finale!') : t('Segeln!', 'Set Sail!')
      );
      this.harborActionBtn.container.setVisible(true);
    }
  }

  private startLevel(
    levelId: number,
    mode: PlayMode,
    bonusDifficulty?: BonusDifficultyId,
    wagerPaid?: number
  ): void {
    if (this.transitionStarted) return;
    this.transitionStarted = true;
    gameState.activeLevelId = levelId;
    gameState.playMode = mode;
    this.scene.start('PlayScene', { levelId, mode, bonusDifficulty, wagerPaid });
  }

  private showToast(msg: string): void {
    const maxW = Math.max(200, this.scale.width - 56);
    this.toastText.setWordWrapWidth(maxW);
    this.toastText.setFontSize(this.scale.width < 460 ? '14.5px' : '17px');
    this.toastText.setText(msg);
    const tw = Math.min(this.scale.width - 24, Math.max(220, this.toastText.width + 36));
    const th = Math.max(44, this.toastText.height + 16);
    this.toastBg.clear();
    this.toastBg.fillStyle(0x451a03, 0.94);
    this.toastBg.fillRoundedRect(-tw / 2, -th / 2, tw, th, 16);
    this.toastBg.lineStyle(3, 0xfbbf24, 1);
    this.toastBg.strokeRoundedRect(-tw / 2, -th / 2, tw, th, 16);

    this.toastContainer.setAlpha(1);
    this.toastTimer?.remove();
    this.toastTimer = this.time.delayedCall(2600, () => {
      this.tweens.add({ targets: this.toastContainer, alpha: 0, duration: 250 });
    });
  }

  private applyLayout(w: number, h: number): void {
    const pad = Math.max(10, Math.round(Math.min(w, h) * 0.024));
    const safe = getSafeAreaInsets();
    const padLeft = pad + safe.left;
    const padRight = pad + safe.right;
    const padTop = pad + safe.top;
    const padBottom = pad + safe.bottom;
    const safeW = Math.max(240, w - padLeft - padRight);
    const centerX = padLeft + safeW / 2;

    const isNarrow = w < 780;
    const isShort = h < 480;
    const isPortrait = w < h * 0.98;

    const activeProfile = getActiveProfile();
    this.subtitleText.setText(
      w < 560
        ? t(`Kapitän: ${activeProfile.name}`, `Captain: ${activeProfile.name}`)
        : t(
            `Kapitän: ${activeProfile.name} · Tippe auf eine Insel!`,
            `Captain: ${activeProfile.name} · Tap an island!`
          )
    );

    const bgScale = Math.max(w / 2048, h / 1024);
    this.bg.setPosition(w / 2, h / 2).setScale(bgScale);

    let headerY: number;
    let pillW: number;
    let pillH: number;
    let pillCenterX: number;

    const audioW = this.audioControls.width;
    const hudY = padTop + 22;
    if (isNarrow) {
      // Row 1: Start, Logbuch, Laden on left | CoinBadge, AudioControls on right
      const neededRow1W = 280 + 130 + audioW + 24;
      const hudScale = Math.min(0.92, Math.max(0.56, safeW / neededRow1W));
      this.backBtn.setScale(hudScale).setPosition(padLeft + 39 * hudScale, hudY);
      this.logbookBtn.setScale(hudScale).setPosition(padLeft + (39 + 92) * hudScale, hudY);
      this.shopSceneBtn.setScale(hudScale).setPosition(padLeft + (39 + 92 + 94) * hudScale, hudY);

      this.audioControls.container
        .setScale(hudScale)
        .setPosition(w - padRight - (audioW / 2) * hudScale, hudY);
      this.coinBadge.container
        .setScale(hudScale)
        .setPosition(w - padRight - (audioW + 71) * hudScale, hudY);

      // Row 2: Profil on left, SCHATZKARTE pill in center, Urkunden on right
      headerY = padTop + 72;
      const pScale = Math.min(0.88, Math.max(0.64, safeW / 470));
      this.profileBtn.setScale(pScale).setPosition(padLeft + 48 * pScale, headerY);
      this.certificatesBtn.setScale(pScale).setPosition(w - padRight - 52 * pScale, headerY);

      const pillLeft = padLeft + 96 * pScale + 8;
      const pillRight = w - padRight - 104 * pScale - 8;
      pillW = Math.min(390, Math.max(150, pillRight - pillLeft));
      pillH = isShort ? 46 : 52;
      pillCenterX = pillLeft + (pillRight - pillLeft) / 2;
    } else {
      // Wide single-row top bar: Start, Logbuch, Laden, Urkunden, Profil | SCHATZKARTE | Coin, Audio
      const neededWideW = 486 + 220 + 130 + audioW + 32;
      const hudScale = Math.min(isShort ? 0.84 : 1, Math.max(0.6, safeW / neededWideW));
      this.backBtn.setScale(hudScale).setPosition(padLeft + 39 * hudScale, hudY);
      this.logbookBtn.setScale(hudScale).setPosition(padLeft + (39 + 92) * hudScale, hudY);
      this.shopSceneBtn.setScale(hudScale).setPosition(padLeft + (39 + 92 + 94) * hudScale, hudY);
      this.certificatesBtn
        .setScale(hudScale)
        .setPosition(padLeft + (39 + 92 + 94 + 99) * hudScale, hudY);
      this.profileBtn
        .setScale(hudScale)
        .setPosition(padLeft + (39 + 92 + 94 + 99 + 106) * hudScale, hudY);

      this.audioControls.container
        .setScale(hudScale)
        .setPosition(w - padRight - (audioW / 2) * hudScale, hudY);
      this.coinBadge.container
        .setScale(hudScale)
        .setPosition(w - padRight - (audioW + 71) * hudScale, hudY);

      headerY = padTop + (isShort ? 26 : 30);
      const leftUsed = padLeft + 486 * hudScale;
      const rightUsed = padRight + (audioW + 136) * hudScale;
      const freeSpace = Math.max(180, w - leftUsed - rightUsed - 16);
      pillW = Math.min(freeSpace, isShort ? 280 : 320);
      pillH = isShort ? 48 : 54;
      pillCenterX = Phaser.Math.Clamp(
        centerX,
        leftUsed + pillW / 2 + 8,
        w - rightUsed - pillW / 2 - 8
      );
    }

    this.titlePill.clear();
    this.titlePill.fillStyle(0x451a03, 0.88);
    this.titlePill.fillRoundedRect(pillCenterX - pillW / 2, headerY - pillH / 2, pillW, pillH, 18);
    this.titlePill.lineStyle(3, 0xfbbf24, 1);
    this.titlePill.strokeRoundedRect(pillCenterX - pillW / 2, headerY - pillH / 2, pillW, pillH, 18);

    this.titleText.setPosition(pillCenterX, headerY - (isShort ? 8 : 9));
    this.titleText.setFontSize(isShort ? '19px' : isNarrow ? '21px' : '25px');
    this.subtitleText.setPosition(pillCenterX, headerY + (isShort ? 11 : 14));
    this.subtitleText.setFontSize(isShort ? '10.5px' : isNarrow ? '11.5px' : '12.5px');
    this.subtitleText.setWordWrapWidth(pillW - 18);

    // Bottom Harbor / Cargo Bar + Piko Flights & Treasure Vault buttons
    const harborH = isShort ? 58 : isPortrait ? 76 : 68;
    const harborY = h - padBottom - harborH / 2;
    const stackPikoAboveHarbor = isPortrait || safeW < 700;
    let harborW: number;
    let harborCenterX = centerX;
    let bottomObstructionTop = harborY - harborH / 2;

    if (stackPikoAboveHarbor) {
      harborW = Math.min(safeW, 460);
      const pikoScale = Math.min(0.96, (safeW - 12) / 294);
      const pikoRowY = harborY - harborH / 2 - 22 * pikoScale - 8;
      this.pikoFlightsBtn
        .setScale(pikoScale)
        .setPosition(centerX - 75 * pikoScale, pikoRowY);
      this.treasureVaultBtn
        .setScale(pikoScale)
        .setPosition(centerX + 75 * pikoScale, pikoRowY);
      bottomObstructionTop = pikoRowY - 22 * pikoScale;
    } else {
      const pikoScale = isShort ? 0.8 : Math.min(1, safeW / 980);
      const pikoW = 138 * pikoScale;
      const vaultW = 146 * pikoScale;
      const buttonsGap = 8;
      const sideGap = 10;
      const buttonsBlockW = pikoW + buttonsGap + vaultW;
      harborW = Math.min(Math.max(360, safeW - buttonsBlockW - sideGap), 580);
      const totalRowW = harborW + sideGap + buttonsBlockW;
      const rowLeft = centerX - totalRowW / 2;
      harborCenterX = rowLeft + harborW / 2;
      const pikoBtnX = rowLeft + harborW + sideGap + pikoW / 2;
      const vaultBtnX = pikoBtnX + pikoW / 2 + buttonsGap + vaultW / 2;
      this.pikoFlightsBtn.setScale(pikoScale).setPosition(pikoBtnX, harborY);
      this.treasureVaultBtn.setScale(pikoScale).setPosition(vaultBtnX, harborY);
    }

    this.treasureVaultBtn.setLabel(this.getVaultButtonLabel());
    this.harborContainer.setPosition(harborCenterX, harborY);
    this.harborBg.clear();
    this.harborBg.fillStyle(0x451a03, 0.92);
    this.harborBg.fillRoundedRect(-harborW / 2, -harborH / 2, harborW, harborH, 18);
    this.harborBg.lineStyle(3, 0xfbbf24, 1);
    this.harborBg.strokeRoundedRect(-harborW / 2, -harborH / 2, harborW, harborH, 18);

    const iconSize = isShort ? 36 : isPortrait ? 40 : 46;
    const iconX = -harborW / 2 + iconSize * 0.6 + 8;
    this.harborIcon.setPosition(iconX, 0).setDisplaySize(iconSize, iconSize);
    this.harborJosefine.setPosition(iconX, 0).setDisplaySize(iconSize, iconSize);

    const btnScale = isShort ? 0.78 : isPortrait ? 0.78 : Math.min(0.92, harborW / 540);
    this.harborActionBtn.setScale(btnScale);
    this.harborActionBtn.setPosition(harborW / 2 - 80 * btnScale - 8, 0);

    const textLeft = iconX + iconSize * 0.55 + 8;
    const textRight = harborW / 2 - 160 * btnScale - 14;
    const availTextW = Math.max(120, textRight - textLeft);

    this.harborTitleText.setFontSize(isPortrait || isShort ? '13px' : '15.5px');
    this.harborTitleText.setWordWrapWidth(availTextW);
    this.harborDescText.setFontSize(isPortrait || isShort ? '11.5px' : '13.5px');
    this.harborDescText.setWordWrapWidth(availTextW);

    const gapY = 3;
    const totalTextH = this.harborTitleText.height + gapY + this.harborDescText.height;
    const topTextY = -totalTextH / 2;
    this.harborTitleText.setPosition(textLeft, topTextY + this.harborTitleText.height / 2);
    this.harborDescText.setPosition(
      textLeft,
      topTextY + this.harborTitleText.height + gapY + this.harborDescText.height / 2
    );

    this.toastContainer.setPosition(centerX, bottomObstructionTop - 28);

    // Compute positions for the 11 level nodes cleanly above Harbor bar
    const topBound = headerY + pillH / 2 + (isPortrait ? 34 : isShort ? 30 : 46);
    const bottomBound = bottomObstructionTop - (isPortrait ? 44 : isShort ? 44 : 58);
    const leftBound = padLeft + (isPortrait ? 52 : 66);
    const rightBound = w - padRight - (isPortrait ? 52 : 66);

    const positions: Array<{ x: number; y: number }> = [];

    if (isPortrait) {
      const colX = [
        leftBound + (rightBound - leftBound) * 0.2,
        leftBound + (rightBound - leftBound) * 0.8,
      ];
      const rowStep = (bottomBound - topBound) / 5;
      for (let i = 0; i < 10; i++) {
        const row = Math.floor(i / 2);
        const colInRow = i % 2;
        const col = row % 2 === 0 ? colInRow : 1 - colInRow;
        positions.push({ x: colX[col], y: topBound + row * rowStep });
      }
      // Grand Finale Island 11 centered at bottom row
      positions.push({ x: centerX, y: topBound + 5 * rowStep });
    } else {
      // Top row: Islands 1..6 (left to right), Bottom row: Islands 7..11 (right to left, Island 11 grand finale on left)
      const colStepTop = (rightBound - leftBound) / 5;
      const colStepBot = (rightBound - leftBound) / 4;
      const row1Y = topBound + (bottomBound - topBound) * (isShort ? 0.16 : 0.22);
      const row2Y = topBound + (bottomBound - topBound) * (isShort ? 0.8 : 0.76);
      for (let i = 0; i < 11; i++) {
        if (i < 6) {
          const waveOffset = isShort ? 0 : i % 2 === 1 ? -11 : 9;
          positions.push({ x: leftBound + i * colStepTop, y: row1Y + waveOffset });
        } else {
          const revCol = 10 - i; // 4, 3, 2, 1, 0
          const waveOffset = isShort ? 0 : revCol % 2 === 1 ? 11 : -9;
          positions.push({ x: leftBound + revCol * colStepBot, y: row2Y + waveOffset });
        }
      }
    }

    this.pathGfx.clear();
    for (let i = 0; i < positions.length - 1; i++) {
      const a = positions[i];
      const b = positions[i + 1];
      const unlockedSegment = i + 2 <= gameState.save.unlockedLevel;
      const color = unlockedSegment ? 0xfef08a : 0x78350f;
      const alpha = unlockedSegment ? 0.95 : 0.5;
      const dist = Phaser.Math.Distance.Between(a.x, a.y, b.x, b.y);
      const steps = Math.max(4, Math.floor(dist / 22));
      for (let s = 1; s < steps; s++) {
        const t = s / steps;
        const px = Phaser.Math.Linear(a.x, b.x, t);
        const py = Phaser.Math.Linear(a.y, b.y, t);
        this.pathGfx.fillStyle(0x451a03, alpha * 0.65);
        this.pathGfx.fillCircle(px, py + 2, 5.5);
        this.pathGfx.fillStyle(color, alpha);
        this.pathGfx.fillCircle(px, py, 4.5);
      }
    }

    const islandDisp = isPortrait
      ? Math.max(44, Math.min(64, Math.round(Math.min(w, h) * 0.115)))
      : isShort
        ? Math.max(40, Math.min(52, Math.round(h * 0.12)))
        : Math.max(58, Math.min(82, Math.round(Math.min(w / 12.2, h / 6.9))));

    this.nodes.forEach((node, idx) => {
      const pos = positions[idx];
      node.container.setPosition(pos.x, pos.y);
      const imgSize =
        node.level.id === 11
          ? islandDisp * 1.18
          : node.level.id === 10
            ? islandDisp * 1.06
            : islandDisp;
      node.islandSprite.setDisplaySize(imgSize, imgSize);
      node.lockSprite.setDisplaySize(imgSize * 0.48, imgSize * 0.48);

      const badgeR = Math.max(12, Math.round(imgSize * 0.21));
      const unlocked = node.level.id <= gameState.save.unlockedLevel;
      node.numBadge.clear();
      node.numBadge.fillStyle(
        node.level.id === 11 && unlocked ? 0xeab308 : unlocked ? 0xf59e0b : 0x64748b,
        1
      );
      node.numBadge.fillCircle(0, 0, badgeR);
      node.numBadge.lineStyle(2.5, node.level.id === 11 ? 0xfef08a : 0x451a03, 1);
      node.numBadge.strokeCircle(0, 0, badgeR);
      node.numText.setFontSize(`${Math.max(14, Math.round(badgeR * 1.1))}px`);
      node.numContainer.setPosition(-imgSize * 0.36, -imgSize * 0.36);

      // Satellite Bonus-Insel mini-node (top-right of main island)
      const bonusOffX = imgSize * 0.56;
      const bonusOffY = -imgSize * 0.34;
      const bonusX = pos.x + bonusOffX;
      const bonusY = pos.y + bonusOffY;
      const bonusUnlocked = gameState.isBonusUnlocked(node.level.id);
      const bonusDone = gameState.isBonusCompleted(node.level.id);

      // Tether dots from main island to Bonus-Insel
      for (let t = 0.35; t <= 0.75; t += 0.2) {
        const tx = Phaser.Math.Linear(pos.x, bonusX, t);
        const ty = Phaser.Math.Linear(pos.y - 4, bonusY, t);
        this.pathGfx.fillStyle(bonusUnlocked ? 0xfef08a : 0x94a3b8, bonusUnlocked ? 0.9 : 0.45);
        this.pathGfx.fillCircle(tx, ty, 2.5);
      }

      node.bonusContainer.setPosition(bonusX, bonusY);
      const bonusSize = Math.max(24, Math.round(imgSize * 0.42));
      node.bonusIslandSprite.setDisplaySize(bonusSize, bonusSize);

      const bBadgeR = Math.max(9, Math.round(bonusSize * 0.34));
      node.bonusBadgeBg.clear();
      node.bonusBadgeBg.fillStyle(
        bonusDone ? 0x16a34a : bonusUnlocked ? 0x9333ea : 0x475569,
        0.96
      );
      node.bonusBadgeBg.fillCircle(bonusSize * 0.28, -bonusSize * 0.28, bBadgeR);
      node.bonusBadgeBg.lineStyle(2, 0xfef08a, 1);
      node.bonusBadgeBg.strokeCircle(bonusSize * 0.28, -bonusSize * 0.28, bBadgeR);
      node.bonusBadgeText
        .setPosition(bonusSize * 0.28, -bonusSize * 0.28)
        .setFontSize(`${Math.max(11, Math.round(bBadgeR * 1.1))}px`);

      const labelFontSize = isShort ? 12 : isPortrait ? 14 : Math.max(14, Math.min(17, Math.round(w / 65)));
      node.labelText.setFontSize(`${labelFontSize}px`);
      node.labelText.setPosition(0, imgSize * 0.46 + (isShort ? 8 : 11));

      const pillWidth = Math.max(isShort ? 82 : 98, node.labelText.width + 16);
      const pillHeight = isShort ? 21 : 25;
      const pillCenterY = node.labelText.y;
      node.labelBg.clear();
      node.labelBg.fillStyle(unlocked ? 0x451a03 : 0x334155, 0.9);
      node.labelBg.fillRoundedRect(-pillWidth / 2, pillCenterY - pillHeight / 2, pillWidth, pillHeight, 10);
      node.labelBg.lineStyle(2, unlocked ? 0xfbbf24 : 0x94a3b8, 1);
      node.labelBg.strokeRoundedRect(-pillWidth / 2, pillCenterY - pillHeight / 2, pillWidth, pillHeight, 10);

      node.starsGroup.setPosition(0, pillCenterY + (isShort ? 17 : 22));
      node.starsGroup.setScale(isShort ? 0.74 : 0.94);
      const hitW = Math.max(96, pillWidth, Math.round(imgSize * 1.65));
      const hitH = imgSize + 52;
      node.hitZone.setSize(hitW, hitH);
      const hitRect = node.hitZone.input?.hitArea as Phaser.Geom.Rectangle | undefined;
      hitRect?.setSize(hitW, hitH);
    });

    this.updateBottleCandidates(
      positions,
      islandDisp,
      topBound,
      bottomBound,
      leftBound,
      rightBound,
      centerX,
      isPortrait,
      isShort
    );
    this.layoutMessageBottle(w, h, isPortrait, isShort);

    if (this.shopOpen) this.layoutShopModal(w, h);
    if (this.logOpen) this.layoutLogbookModal(w, h);
    if (this.modeOpen) this.layoutModeModal(w, h);
    if (this.bonusSetupOpen) this.layoutBonusSetupModal(w, h);
    if (this.bottleOpen) this.layoutBottleModal(w, h);
  }

  private layoutBonusSetupModal(w: number, h: number): void {
    const safe = getSafeAreaInsets();
    this.bonusSetupScrim.clear();
    this.bonusSetupScrim.fillStyle(0x0f172a, 0.68);
    this.bonusSetupScrim.fillRect(0, 0, w, h);

    const isPortrait = w < h * 0.95;
    const availW = Math.max(264, w - safe.left - safe.right - 22);
    const availH = Math.max(300, h - safe.top - safe.bottom - 16);
    const pw = Math.min(availW, isPortrait ? 430 : 640);
    const ph = Math.min(availH, isPortrait ? 650 : 548);
    const px = safe.left + (w - safe.left - safe.right) / 2;
    const py = safe.top + (h - safe.top - safe.bottom) / 2;
    const topY = py - ph / 2;
    const bottomY = py + ph / 2;

    this.bonusSetupPanel.clear();
    this.bonusSetupPanel.fillStyle(0xfffbeb, 0.98);
    this.bonusSetupPanel.fillRoundedRect(px - pw / 2, topY, pw, ph, 26);
    this.bonusSetupPanel.lineStyle(6, 0x6b21a8, 1);
    this.bonusSetupPanel.strokeRoundedRect(px - pw / 2, topY, pw, ph, 26);
    this.bonusSetupPanel.fillStyle(0x9333ea, 1);
    this.bonusSetupPanel.fillRoundedRect(px - pw / 2 + 12, topY + 12, pw - 24, 46, 16);

    this.bonusSetupHeader
      .setPosition(px, topY + 35)
      .setFontSize(pw < 360 ? '17px' : '21px')
      .setWordWrapWidth(pw - 36);

    // Subtitle + Gold Pill row
    const subRowY = topY + 78;
    const goldFontSize = pw < 380 ? 13.5 : 15;
    this.bonusSetupGoldText.setFontSize(`${goldFontSize}px`);
    const goldCoinSize = pw < 380 ? 20 : 22;
    const goldPillW = Math.max(118, goldCoinSize + 10 + this.bonusSetupGoldText.width + 20);
    const goldPillH = 30;

    if (isPortrait || pw < 480) {
      this.bonusSetupSubtitle
        .setPosition(px, topY + 70)
        .setFontSize(pw < 360 ? '12.5px' : '13.5px')
        .setWordWrapWidth(pw - 32);
      const pillY = topY + 96;
      this.bonusSetupGoldBg.clear();
      this.bonusSetupGoldBg.fillStyle(0x451a03, 0.92);
      this.bonusSetupGoldBg.fillRoundedRect(px - goldPillW / 2, pillY - goldPillH / 2, goldPillW, goldPillH, 15);
      this.bonusSetupGoldBg.lineStyle(2.5, 0xfbbf24, 1);
      this.bonusSetupGoldBg.strokeRoundedRect(px - goldPillW / 2, pillY - goldPillH / 2, goldPillW, goldPillH, 15);
      const startX = px - (goldCoinSize + 8 + this.bonusSetupGoldText.width) / 2;
      this.bonusSetupGoldCoin.setPosition(startX + goldCoinSize / 2, pillY).setDisplaySize(goldCoinSize, goldCoinSize);
      this.bonusSetupGoldText.setPosition(startX + goldCoinSize + 8, pillY);
    } else {
      const goldPillX = px + pw / 2 - 18 - goldPillW / 2;
      this.bonusSetupGoldBg.clear();
      this.bonusSetupGoldBg.fillStyle(0x451a03, 0.92);
      this.bonusSetupGoldBg.fillRoundedRect(goldPillX - goldPillW / 2, subRowY - goldPillH / 2, goldPillW, goldPillH, 15);
      this.bonusSetupGoldBg.lineStyle(2.5, 0xfbbf24, 1);
      this.bonusSetupGoldBg.strokeRoundedRect(goldPillX - goldPillW / 2, subRowY - goldPillH / 2, goldPillW, goldPillH, 15);
      const startX = goldPillX - (goldCoinSize + 8 + this.bonusSetupGoldText.width) / 2;
      this.bonusSetupGoldCoin.setPosition(startX + goldCoinSize / 2, subRowY).setDisplaySize(goldCoinSize, goldCoinSize);
      this.bonusSetupGoldText.setPosition(startX + goldCoinSize + 8, subRowY);

      const subMaxW = goldPillX - goldPillW / 2 - (px - pw / 2 + 20) - 10;
      const subCenterX = px - pw / 2 + 18 + subMaxW / 2;
      this.bonusSetupSubtitle
        .setPosition(subCenterX, subRowY)
        .setFontSize('14.5px')
        .setWordWrapWidth(Math.max(140, subMaxW));
    }

    // Bottom buttons
    const btnY = bottomY - 34;
    const btnScale = Math.min(0.96, (pw - 36) / 382);
    this.bonusSetupStartBtn.setScale(btnScale).setPosition(px - 74 * btnScale, btnY);
    this.bonusSetupBackBtn.setScale(btnScale).setPosition(px + 114 * btnScale, btnY);

    // Summary strip above buttons
    const summaryW = pw - 32;
    const summaryH = isPortrait ? 44 : 38;
    const summaryY = btnY - 26 * btnScale - summaryH / 2 - 8;
    const activeCfg = getBonusDifficulty(this.selectedBonusDifficulty);
    this.bonusSetupSummaryBg.clear();
    this.bonusSetupSummaryBg.fillStyle(activeCfg.wager === 0 ? 0xdcfce7 : 0xf3e8ff, 1);
    this.bonusSetupSummaryBg.fillRoundedRect(px - summaryW / 2, summaryY - summaryH / 2, summaryW, summaryH, 12);
    this.bonusSetupSummaryBg.lineStyle(2.5, activeCfg.wager === 0 ? 0x16a34a : 0x9333ea, 1);
    this.bonusSetupSummaryBg.strokeRoundedRect(px - summaryW / 2, summaryY - summaryH / 2, summaryW, summaryH, 12);

    let sumFont = pw < 380 ? 11.5 : 13;
    this.bonusSetupSummaryText.setFontSize(`${sumFont}px`).setWordWrapWidth(summaryW - 20);
    while (this.bonusSetupSummaryText.height > summaryH - 6 && sumFont > 9.5) {
      sumFont -= 0.5;
      this.bonusSetupSummaryText.setFontSize(`${sumFont}px`);
    }
    this.bonusSetupSummaryText.setPosition(px, summaryY);

    // Tier cards area
    const cardsTop = isPortrait || pw < 480 ? topY + 118 : topY + 100;
    const cardsBottom = summaryY - summaryH / 2 - 10;
    const cardsAvailH = Math.max(160, cardsBottom - cardsTop);
    const coins = gameState.save.totalCoins;
    const useSingleCol = isPortrait || pw < 460;

    const cols = useSingleCol ? 1 : 2;
    const rows = useSingleCol ? 4 : 2;
    const gapX = 12;
    const gapY = useSingleCol ? 8 : 12;
    const cardW = Math.floor((pw - 32 - gapX * (cols - 1)) / cols);
    const cardH = Math.floor((cardsAvailH - gapY * (rows - 1)) / rows);

    this.bonusTierCards.forEach((card, idx) => {
      const cfg = card.config;
      const canAfford = coins >= cfg.wager;
      const isSelected = cfg.id === this.selectedBonusDifficulty;
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const cx = px - ((cols - 1) * (cardW + gapX)) / 2 + col * (cardW + gapX);
      const cy = cardsTop + cardH / 2 + row * (cardH + gapY);

      card.bg.clear();
      const fill = canAfford ? cfg.fillColor : 0xe2e8f0;
      const border = isSelected ? 0x9333ea : canAfford ? cfg.borderColor : 0x94a3b8;
      card.bg.fillStyle(fill, canAfford ? 1 : 0.78);
      card.bg.fillRoundedRect(cx - cardW / 2, cy - cardH / 2, cardW, cardH, 16);
      if (isSelected) {
        card.bg.lineStyle(5, 0xf59e0b, 1);
        card.bg.strokeRoundedRect(cx - cardW / 2 - 2, cy - cardH / 2 - 2, cardW + 4, cardH + 4, 18);
      }
      card.bg.lineStyle(isSelected ? 3.5 : 2.5, border, 1);
      card.bg.strokeRoundedRect(cx - cardW / 2, cy - cardH / 2, cardW, cardH, 16);

      card.zone.setPosition(cx, cy).setSize(cardW, cardH);
      const hitRect = card.zone.input?.hitArea as Phaser.Geom.Rectangle | undefined;
      hitRect?.setSize(cardW, cardH);

      // Top-right multiplier/free badge inside card
      const badgeFont = pw < 380 ? 10.5 : 11.5;
      card.badgeText.setFontSize(`${badgeFont}px`);
      const badgeW = Math.max(72, card.badgeText.width + 16);
      const badgeH = 22;
      const badgeX = cx + cardW / 2 - badgeW / 2 - 10;
      const badgeY = cy - cardH / 2 + badgeH / 2 + 8;

      card.badgeBg.clear();
      card.badgeBg.fillStyle(canAfford ? cfg.badgeColor : 0x64748b, 1);
      card.badgeBg.fillRoundedRect(badgeX - badgeW / 2, badgeY - badgeH / 2, badgeW, badgeH, 10);
      card.badgeText.setPosition(badgeX, badgeY);

      const textLeft = cx - cardW / 2 + 12;
      const titleMaxW = Math.max(90, badgeX - badgeW / 2 - textLeft - 6);
      const fullTextW = cardW - 24;

      let tSize = useSingleCol ? (cardH < 72 ? 15 : 16.5) : 18.5;
      let wSize = useSingleCol ? (cardH < 72 ? 12.5 : 13.5) : 14.5;
      let dSize = useSingleCol ? (cardH < 72 ? 10.5 : 11.5) : 12;

      card.titleText.setFontSize(`${tSize}px`).setWordWrapWidth(titleMaxW);
      card.wagerText.setFontSize(`${wSize}px`).setWordWrapWidth(fullTextW);
      card.detailText.setFontSize(`${dSize}px`).setWordWrapWidth(fullTextW);

      while (
        card.titleText.height + card.wagerText.height + card.detailText.height + 10 > cardH - 12 &&
        dSize > 9.5
      ) {
        tSize = Math.max(13, tSize - 0.5);
        wSize = Math.max(11, wSize - 0.5);
        dSize = Math.max(9.5, dSize - 0.5);
        card.titleText.setFontSize(`${tSize}px`);
        card.wagerText.setFontSize(`${wSize}px`);
        card.detailText.setFontSize(`${dSize}px`);
      }

      const rowGap = useSingleCol ? 2 : 5;
      const blockH =
        card.titleText.height + rowGap + card.wagerText.height + rowGap + card.detailText.height;
      const blockTop = cy - blockH / 2;

      card.titleText.setPosition(textLeft, blockTop + card.titleText.height / 2);
      card.wagerText.setPosition(
        textLeft,
        blockTop + card.titleText.height + rowGap + card.wagerText.height / 2
      );
      card.detailText.setPosition(
        textLeft,
        blockTop +
          card.titleText.height +
          rowGap +
          card.wagerText.height +
          rowGap +
          card.detailText.height / 2
      );

      const alpha = canAfford ? 1 : 0.72;
      card.badgeText.setAlpha(alpha);
      card.titleText.setAlpha(alpha);
      card.wagerText.setAlpha(alpha);
      card.detailText.setAlpha(alpha);
    });
  }

  private layoutModeModal(w: number, h: number): void {
    const safe = getSafeAreaInsets();
    this.modeScrim.clear();
    this.modeScrim.fillStyle(0x0f172a, 0.66);
    this.modeScrim.fillRect(0, 0, w, h);

    const isPortrait = w < h * 0.95;
    const availW = Math.max(260, w - safe.left - safe.right - 24);
    const availH = Math.max(280, h - safe.top - safe.bottom - 16);
    const pw = Math.min(availW, isPortrait ? 430 : 620);
    const ph = Math.min(availH, isPortrait ? 650 : 548);
    const px = safe.left + (w - safe.left - safe.right) / 2;
    const py = safe.top + (h - safe.top - safe.bottom) / 2;

    this.modePanel.clear();
    this.modePanel.fillStyle(0xfffbeb, 0.98);
    this.modePanel.fillRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 26);
    this.modePanel.lineStyle(6, 0x78350f, 1);
    this.modePanel.strokeRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 26);
    this.modePanel.fillStyle(0xf59e0b, 1);
    this.modePanel.fillRoundedRect(px - pw / 2 + 12, py - ph / 2 + 12, pw - 24, 46, 16);

    this.modeHeaderText
      .setPosition(px, py - ph / 2 + 35)
      .setFontSize(pw < 360 ? '18px' : '22px')
      .setWordWrapWidth(pw - 42);

    this.modeSubtitleText
      .setPosition(px, py - ph / 2 + 73)
      .setFontSize(pw < 360 ? '12.5px' : '14.5px')
      .setWordWrapWidth(pw - 36);

    const closeBtnY = py + ph / 2 - 30;
    this.modeCloseBtn.setScale(Math.min(0.94, pw / 360)).setPosition(px, closeBtnY);

    // Helper for horizontal mode strips (Kanonen-Fahrt & Bonus-Insel)
    const stripW = pw - 32;
    const stripH = Math.min(72, Math.max(58, Math.floor(ph * 0.135)));
    const bonusY = closeBtnY - 26 - stripH / 2 - 4;
    const cannonY = bonusY - stripH - 8;

    const layoutStrip = (
      bg: Phaser.GameObjects.Graphics,
      zone: Phaser.GameObjects.Zone,
      icon: Phaser.GameObjects.Graphics,
      title: Phaser.GameObjects.Text,
      desc: Phaser.GameObjects.Text,
      btn: ButtonHandle,
      sy: number,
      fill: number,
      border: number
    ) => {
      bg.clear();
      bg.fillStyle(fill, 1);
      bg.fillRoundedRect(px - stripW / 2, sy - stripH / 2, stripW, stripH, 16);
      bg.lineStyle(3.5, border, 1);
      bg.strokeRoundedRect(px - stripW / 2, sy - stripH / 2, stripW, stripH, 16);
      zone.setPosition(px, sy).setSize(stripW, stripH);

      const iconX = px - stripW / 2 + 28;
      icon.setPosition(iconX, sy);
      const btnScale = Math.min(0.88, Math.max(0.68, stripW / 445));
      const btnX = px + stripW / 2 - 74 * btnScale - 10;
      btn.setScale(btnScale).setPosition(btnX, sy);

      const textLeft = iconX + 26;
      const textW = Math.max(115, btnX - 72 * btnScale - textLeft - 8);
      let tSize = pw < 390 ? 12.5 : 15;
      let dSize = pw < 390 ? 10 : 11.5;
      title.setFontSize(`${tSize}px`).setWordWrapWidth(textW);
      desc.setFontSize(`${dSize}px`).setWordWrapWidth(textW);
      while (title.height + 2 + desc.height > stripH - 10 && tSize > 10.5) {
        tSize -= 0.5;
        dSize = Math.max(9.2, dSize - 0.5);
        title.setFontSize(`${tSize}px`);
        desc.setFontSize(`${dSize}px`);
      }
      const totalH = title.height + 2 + desc.height;
      const topY = sy - totalH / 2;
      title.setPosition(textLeft, topY + title.height / 2);
      desc.setPosition(textLeft, topY + title.height + 2 + desc.height / 2);
    };

    layoutStrip(
      this.modeCannonBarBg,
      this.modeCannonZone,
      this.modeCannonIcon,
      this.modeCannonTitle,
      this.modeCannonDesc,
      this.modeCannonBtn,
      cannonY,
      0x1e293b,
      0xf59e0b
    );

    layoutStrip(
      this.modeBonusBarBg,
      this.modeBonusZone,
      this.modeBonusIcon,
      this.modeBonusTitle,
      this.modeBonusDesc,
      this.modeBonusBtn,
      bonusY,
      0xf3e8ff,
      0x9333ea
    );

    const cardsTop = py - ph / 2 + 92;
    const cardsBottom = cannonY - stripH / 2 - 8;
    const cardsAvailH = Math.max(128, cardsBottom - cardsTop);

    const drawCard = (
      bg: Phaser.GameObjects.Graphics,
      zone: Phaser.GameObjects.Zone,
      icon: Phaser.GameObjects.Image,
      title: Phaser.GameObjects.Text,
      desc: Phaser.GameObjects.Text,
      stars: Phaser.GameObjects.Text,
      btn: ButtonHandle,
      cx: number,
      cy: number,
      cw: number,
      ch: number,
      fill: number,
      border: number,
      isHorizontalCard: boolean
    ) => {
      bg.clear();
      bg.fillStyle(fill, 1);
      bg.fillRoundedRect(cx - cw / 2, cy - ch / 2, cw, ch, 18);
      bg.lineStyle(3.5, border, 1);
      bg.strokeRoundedRect(cx - cw / 2, cy - ch / 2, cw, ch, 18);
      zone.setPosition(cx, cy).setSize(cw, ch);

      if (isHorizontalCard) {
        const iconSize = Math.min(52, ch - 22);
        const ix = cx - cw / 2 + iconSize * 0.6 + 10;
        icon.setPosition(ix, cy).setDisplaySize(iconSize, iconSize);
        const btnScale = Math.min(0.78, (cw * 0.36) / 166);
        const bx = cx + cw / 2 - 86 * btnScale - 10;
        btn.setScale(btnScale).setPosition(bx, cy + 12);

        const tx = ix + iconSize * 0.55 + 8;
        const maxTW = Math.max(105, bx - 84 * btnScale - tx - 8);
        let tSize = cw < 360 ? 15.5 : 17;
        let dSize = cw < 360 ? 10.5 : 11.5;
        title.setOrigin(0, 0.5).setFontSize(`${tSize}px`).setWordWrapWidth(maxTW);
        desc.setOrigin(0, 0.5).setFontSize(`${dSize}px`).setWordWrapWidth(maxTW);
        stars.setOrigin(0, 0.5).setFontSize(cw < 360 ? '11.5px' : '12.5px').setWordWrapWidth(maxTW);

        while (title.height + 2 + desc.height + 2 + stars.height > ch - 12 && dSize > 9.5) {
          dSize -= 0.5;
          tSize = Math.max(13.5, tSize - 0.5);
          title.setFontSize(`${tSize}px`);
          desc.setFontSize(`${dSize}px`);
        }

        const totalH = title.height + 2 + desc.height + 2 + stars.height;
        const topY = cy - totalH / 2;
        title.setPosition(tx, topY + title.height / 2);
        desc.setPosition(tx, topY + title.height + 2 + desc.height / 2);
        stars.setPosition(tx, topY + title.height + 2 + desc.height + 2 + stars.height / 2);
      } else {
        const iconSize = Math.min(58, ch * 0.27);
        icon.setPosition(cx, cy - ch / 2 + iconSize * 0.62 + 8).setDisplaySize(iconSize, iconSize);
        title.setOrigin(0.5).setPosition(cx, cy - ch * 0.08).setFontSize(cw < 220 ? '18px' : '21px');
        desc
          .setOrigin(0.5)
          .setPosition(cx, cy + ch * 0.09)
          .setFontSize(cw < 220 ? '12px' : '13px')
          .setWordWrapWidth(cw - 24);
        stars.setOrigin(0.5).setPosition(cx, cy + ch * 0.24).setFontSize('13.5px');
        const btnScale = Math.min(0.92, (cw - 24) / 172);
        btn.setScale(btnScale).setPosition(cx, cy + ch / 2 - 28);
      }
    };

    if (isPortrait || pw < 440) {
      const cw = pw - 32;
      const ch = Math.floor((cardsAvailH - 10) / 2);
      const c1y = cardsTop + ch / 2;
      const c2y = c1y + ch + 10;
      drawCard(
        this.modeChoiceCardBg,
        this.modeChoiceZone,
        this.modeChoiceIcon,
        this.modeChoiceTitle,
        this.modeChoiceDesc,
        this.modeChoiceStars,
        this.modeChoiceBtn,
        px,
        c1y,
        cw,
        ch,
        0xfef3c7,
        0xd97706,
        true
      );
      drawCard(
        this.modeLockCardBg,
        this.modeLockZone,
        this.modeLockIcon,
        this.modeLockTitle,
        this.modeLockDesc,
        this.modeLockStars,
        this.modeLockBtn,
        px,
        c2y,
        cw,
        ch,
        0xe0f2fe,
        0x0284c7,
        true
      );
      this.modeLockBadgeBg.clear();
      this.modeLockBadgeBg.fillStyle(0x0284c7, 1);
      this.modeLockBadgeBg.fillRoundedRect(px + cw / 2 - 114, c2y - ch / 2 + 8, 102, 22, 10);
      this.modeLockBadgeText.setPosition(px + cw / 2 - 63, c2y - ch / 2 + 19);
    } else {
      const cw = Math.floor((pw - 48) / 2);
      const ch = cardsAvailH;
      const cy = cardsTop + ch / 2;
      const c1x = px - cw / 2 - 8;
      const c2x = px + cw / 2 + 8;
      drawCard(
        this.modeChoiceCardBg,
        this.modeChoiceZone,
        this.modeChoiceIcon,
        this.modeChoiceTitle,
        this.modeChoiceDesc,
        this.modeChoiceStars,
        this.modeChoiceBtn,
        c1x,
        cy,
        cw,
        ch,
        0xfef3c7,
        0xd97706,
        false
      );
      drawCard(
        this.modeLockCardBg,
        this.modeLockZone,
        this.modeLockIcon,
        this.modeLockTitle,
        this.modeLockDesc,
        this.modeLockStars,
        this.modeLockBtn,
        c2x,
        cy,
        cw,
        ch,
        0xe0f2fe,
        0x0284c7,
        false
      );
      this.modeLockBadgeBg.clear();
      this.modeLockBadgeBg.fillStyle(0x0284c7, 1);
      this.modeLockBadgeBg.fillRoundedRect(c2x + cw / 2 - 110, cy - ch / 2 + 8, 100, 22, 10);
      this.modeLockBadgeText.setPosition(c2x + cw / 2 - 60, cy - ch / 2 + 19);
    }
  }

  private layoutShopModal(w: number, h: number): void {
    const safe = getSafeAreaInsets();
    this.shopScrim.clear();
    this.shopScrim.fillStyle(0x0f172a, 0.62);
    this.shopScrim.fillRect(0, 0, w, h);

    const pw = Math.min(w - safe.left - safe.right - 28, 490);
    const ph = Math.min(h - safe.top - safe.bottom - 28, 440);
    const px = safe.left + (w - safe.left - safe.right) / 2;
    const py = safe.top + (h - safe.top - safe.bottom) / 2;

    this.shopPanel.clear();
    this.shopPanel.fillStyle(0xfffbeb, 0.98);
    this.shopPanel.fillRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 24);
    this.shopPanel.lineStyle(5, 0x78350f, 1);
    this.shopPanel.strokeRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 24);
    this.shopPanel.fillStyle(0xf59e0b, 1);
    this.shopPanel.fillRoundedRect(px - pw / 2 + 10, py - ph / 2 + 10, pw - 20, 52, 16);

    this.shopTitle.setPosition(px, py - ph / 2 + 36).setFontSize(pw < 350 ? '19px' : '24px');

    const previewY = py - ph * 0.16;
    const iconSize = Math.min(82, ph * 0.2);
    const shipSize = Math.min(112, ph * 0.27);
    this.shopIcon.setPosition(px - pw * 0.2, previewY).setDisplaySize(iconSize, iconSize);
    this.shopShipPreview.setPosition(px + pw * 0.16, previewY).setDisplaySize(shipSize, shipSize);

    this.shopItemName.setPosition(px, py + ph * 0.02).setFontSize(pw < 350 ? '19px' : '22px');
    this.shopItemDesc
      .setPosition(px, py + ph * 0.15)
      .setFontSize(pw < 350 ? '13px' : '15px')
      .setWordWrapWidth(pw - 44);
    this.shopStatusText
      .setPosition(px, py + ph * 0.28)
      .setFontSize(pw < 350 ? '15px' : '17px')
      .setWordWrapWidth(pw - 44);

    const btnY = py + ph / 2 - 40;
    const btnScale = Math.min(1, (pw - 36) / 370);
    this.shopConfirmBtn.setScale(btnScale).setPosition(px - 92 * btnScale, btnY);
    this.shopCloseBtn.setScale(btnScale).setPosition(px + 92 * btnScale, btnY);
  }

  private layoutLogbookModal(w: number, h: number): void {
    const safe = getSafeAreaInsets();
    this.logScrim.clear();
    this.logScrim.fillStyle(0x0f172a, 0.62);
    this.logScrim.fillRect(0, 0, w, h);

    const pw = Math.min(w - safe.left - safe.right - 24, 580);
    const ph = Math.min(h - safe.top - safe.bottom - 24, 520);
    const px = safe.left + (w - safe.left - safe.right) / 2;
    const py = safe.top + (h - safe.top - safe.bottom) / 2;

    this.logPanel.clear();
    this.logPanel.fillStyle(0xfffbeb, 0.98);
    this.logPanel.fillRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 24);
    this.logPanel.lineStyle(5, 0x78350f, 1);
    this.logPanel.strokeRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 24);
    this.logPanel.fillStyle(
      this.logTab === 'bonus' ? 0x9333ea : this.logTab === 'cannon' ? 0x1e293b : 0x0284c7,
      1
    );
    this.logPanel.fillRoundedRect(px - pw / 2 + 10, py - ph / 2 + 10, pw - 20, 50, 16);

    const headerTop = py - ph / 2 + 35;
    this.logHeader.setPosition(px, headerTop).setFontSize(pw < 360 ? '20px' : '24px');

    const jSize = Math.min(82, ph * 0.16);
    const josefineY = py - ph / 2 + 68 + jSize * 0.5;
    const ctrlScale = Math.min(1, (pw - 40) / 340);
    this.logJosefine.setPosition(px - pw * 0.2, josefineY).setDisplaySize(jSize, jSize);
    if (ttsManager.isSupported()) {
      this.logModeBtn.setScale(ctrlScale).setPosition(px + pw * 0.16, josefineY - 19 * ctrlScale);
      this.logSpeakBtn.setScale(ctrlScale).setPosition(px + pw * 0.16, josefineY + 19 * ctrlScale);
    } else {
      this.logModeBtn.setScale(ctrlScale).setPosition(px + pw * 0.16, josefineY);
    }

    const btnY = py + ph / 2 - 38;
    const navScale = Math.min(1, (pw - 36) / 360);
    this.logPrevBtn.setScale(navScale).setPosition(px - 134 * navScale, btnY);
    this.logCloseBtn.setScale(navScale).setPosition(px, btnY);
    this.logNextBtn.setScale(navScale).setPosition(px + 134 * navScale, btnY);
    this.logPageText.setPosition(px, btnY - 36);

    const textAreaTop = josefineY + jSize * 0.5 + 8;
    const textAreaBottom = btnY - 54;

    this.logChapterTitle
      .setFontSize(pw < 360 ? '16px' : '19px')
      .setWordWrapWidth(pw - 44);
    this.logChapterTitle.setPosition(px, textAreaTop + this.logChapterTitle.height / 2);

    const bodyTop = this.logChapterTitle.y + this.logChapterTitle.height / 2 + 8;
    const availBodyH = Math.max(80, textAreaBottom - bodyTop);

    let bodyFontSize = pw < 380 ? 13 : 14.5;
    this.logBodyText.setFontSize(`${bodyFontSize}px`).setWordWrapWidth(pw - 44);
    while (this.logBodyText.height > availBodyH && bodyFontSize > 10.5) {
      bodyFontSize -= 0.5;
      this.logBodyText.setFontSize(`${bodyFontSize}px`);
    }
    this.logBodyText.setPosition(px, bodyTop + availBodyH / 2);
  }

  // =========================================================================
  // Geheime Flaschenpost (Collectible Floating Message-in-a-Bottle)
  // =========================================================================

  private createMessageBottle(): void {
    this.bottleContainer = this.add.container(0, 0).setDepth(14).setVisible(false);

    this.bottleRippleGfx = this.add.graphics();
    this.bottleRippleGfx.lineStyle(2.5, 0xe0f2fe, 0.72);
    this.bottleRippleGfx.strokeEllipse(0, 16, 62, 20);
    this.bottleRippleGfx.lineStyle(1.8, 0xfef08a, 0.45);
    this.bottleRippleGfx.strokeEllipse(0, 16, 42, 13);

    this.bottleGlowGfx = this.add.graphics();
    this.bottleGlowGfx.fillStyle(0xfef08a, 0.24);
    this.bottleGlowGfx.fillCircle(0, 0, 42);
    this.bottleGlowGfx.fillStyle(0x38bdf8, 0.2);
    this.bottleGlowGfx.fillCircle(0, 0, 30);
    this.bottleGlowGfx.fillStyle(0xffffff, 0.22);
    this.bottleGlowGfx.fillCircle(0, -2, 18);

    this.bottleBobGroup = this.add.container(0, 0);
    this.bottleSprite = this.add.image(0, 0, 'message_bottle').setOrigin(0.5);
    this.bottleBobGroup.add(this.bottleSprite);

    const sparkleOffsets = [
      { x: -24, y: -22, size: 7, delay: 0 },
      { x: 26, y: -14, size: 6, delay: 480 },
      { x: 18, y: 18, size: 5.5, delay: 960 },
    ];
    for (const sp of sparkleOffsets) {
      const star = this.add.graphics().setPosition(sp.x, sp.y);
      star.fillStyle(0xfef08a, 1);
      const s = sp.size;
      star.fillTriangle(0, -s, s * 0.34, 0, -s * 0.34, 0);
      star.fillTriangle(0, s, s * 0.34, 0, -s * 0.34, 0);
      star.fillTriangle(-s, 0, 0, -s * 0.34, 0, s * 0.34);
      star.fillTriangle(s, 0, 0, -s * 0.34, 0, s * 0.34);
      this.bottleBobGroup.add(star);
      this.bottleSparkles.push(star);

      this.tweens.add({
        targets: star,
        scaleX: 0.35,
        scaleY: 0.35,
        alpha: 0.2,
        duration: 750,
        delay: sp.delay,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    }

    this.bottleTagBg = this.add.graphics();
    this.bottleTagText = this.add
      .text(0, 38, t('Flaschenpost!', 'Bottle Mail!'), {
        fontFamily: FONT_DISPLAY,
        fontSize: '12px',
        color: '#fef08a',
        stroke: '#451a03',
        strokeThickness: 3,
      })
      .setOrigin(0.5);

    this.bottleHitZone = this.add
      .zone(0, 4, 108, 108)
      .setInteractive({ useHandCursor: true });

    this.bottleContainer.add([
      this.bottleRippleGfx,
      this.bottleGlowGfx,
      this.bottleBobGroup,
      this.bottleTagBg,
      this.bottleTagText,
      this.bottleHitZone,
    ]);

    // Gentle wave bobbing + rocking
    this.tweens.add({
      targets: this.bottleBobGroup,
      y: -6,
      angle: 7,
      duration: 1400,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    // Subtle glow pulse
    this.tweens.add({
      targets: this.bottleGlowGfx,
      scaleX: 1.14,
      scaleY: 1.14,
      alpha: 0.55,
      duration: 1200,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    // Expanding water ripple pulse
    this.tweens.add({
      targets: this.bottleRippleGfx,
      scaleX: 1.24,
      scaleY: 1.18,
      alpha: 0.25,
      duration: 1650,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    this.bottleHitZone.on('pointerover', () => {
      if (this.isAnyModalOpen() || !this.bottleVisible) return;
      this.tweens.add({
        targets: this.bottleContainer,
        scaleX: 1.12,
        scaleY: 1.12,
        duration: 100,
        ease: 'Back.easeOut',
      });
    });

    this.bottleHitZone.on('pointerout', () => {
      if (!this.bottleVisible) return;
      this.tweens.add({
        targets: this.bottleContainer,
        scaleX: 1,
        scaleY: 1,
        duration: 110,
      });
    });

    this.bottleHitZone.on('pointerup', () => {
      if (this.isAnyModalOpen() || !this.bottleVisible) return;
      audioManager.unlockAndStartMusic(this);
      this.onBottleClicked();
    });
  }

  private updateBottleCandidates(
    islandPositions: Array<{ x: number; y: number }>,
    islandDisp: number,
    topBound: number,
    bottomBound: number,
    leftBound: number,
    rightBound: number,
    centerX: number,
    isPortrait: boolean,
    isShort: boolean
  ): void {
    const rawCandidates: Array<{ x: number; y: number }> = [];

    if (isPortrait) {
      const rowStep = (bottomBound - topBound) / 5;
      for (let r = 0; r < 4; r++) {
        rawCandidates.push({
          x: centerX,
          y: topBound + (r + 0.52) * rowStep,
        });
      }
    } else {
      const row1Y = topBound + (bottomBound - topBound) * (isShort ? 0.16 : 0.22);
      const row2Y = topBound + (bottomBound - topBound) * (isShort ? 0.8 : 0.76);
      const midY = (row1Y + row2Y) * 0.5 + (isShort ? 6 : 12);
      const fractions = [0.16, 0.34, 0.52, 0.7, 0.86];
      for (const f of fractions) {
        rawCandidates.push({
          x: leftBound + (rightBound - leftBound) * f,
          y: midY,
        });
      }
    }

    const minClearance = islandDisp * 0.78 + 26;
    const scored = rawCandidates.map((pt) => {
      let minDist = Infinity;
      for (let i = 0; i < islandPositions.length; i++) {
        const p = islandPositions[i];
        const dMain = Phaser.Math.Distance.Between(pt.x, pt.y, p.x, p.y + 10);
        const dBonus = Phaser.Math.Distance.Between(
          pt.x,
          pt.y,
          p.x + islandDisp * 0.56,
          p.y - islandDisp * 0.34
        );
        minDist = Math.min(minDist, dMain, dBonus);
      }
      return { pt, minDist };
    });

    const safeSpots = scored.filter((s) => s.minDist >= minClearance).map((s) => s.pt);
    if (safeSpots.length > 0) {
      this.bottleCandidates = safeSpots;
    } else {
      scored.sort((a, b) => b.minDist - a.minDist);
      this.bottleCandidates = scored.slice(0, 2).map((s) => s.pt);
    }
  }

  private layoutMessageBottle(
    w: number,
    h: number,
    isPortrait: boolean,
    isShort: boolean
  ): void {
    if (!this.bottleContainer || this.bottleCandidates.length === 0) return;

    const idx = this.bottleSpotIndex % this.bottleCandidates.length;
    const pos = this.bottleCandidates[idx];
    this.bottleContainer.setPosition(pos.x, pos.y);

    const bottleSize = isShort
      ? 46
      : isPortrait
        ? Math.max(48, Math.min(60, Math.round(Math.min(w, h) * 0.13)))
        : Math.max(54, Math.min(68, Math.round(Math.min(w / 18, h / 10.5))));
    this.bottleSprite.setDisplaySize(bottleSize, bottleSize);

    const tagY = bottleSize * 0.5 + 11;
    this.bottleTagText.setPosition(0, tagY);
    this.bottleTagText.setFontSize(isShort ? '10.5px' : '12px');
    const tagW = Math.max(78, this.bottleTagText.width + 14);
    const tagH = isShort ? 18 : 21;
    this.bottleTagBg.clear();
    this.bottleTagBg.fillStyle(0x0e7490, 0.92);
    this.bottleTagBg.fillRoundedRect(-tagW / 2, tagY - tagH / 2, tagW, tagH, 10);
    this.bottleTagBg.lineStyle(2, 0xfef08a, 1);
    this.bottleTagBg.strokeRoundedRect(-tagW / 2, tagY - tagH / 2, tagW, tagH, 10);

    const hitDim = Math.max(92, Math.round(bottleSize * 1.65));
    this.bottleHitZone.setSize(hitDim, hitDim);
    const hitRect = this.bottleHitZone.input?.hitArea as Phaser.Geom.Rectangle | undefined;
    hitRect?.setSize(hitDim, hitDim);

    if (this.bottleVisible) {
      gameState.snapshot.bottlePos = { x: Math.round(pos.x), y: Math.round(pos.y) };
    }
  }

  private scheduleNextBottle(): void {
    this.bottleSpawnTimer?.remove();
    const delay = Math.max(400, getBottleRemainingCooldownMs());
    this.bottleSpawnTimer = this.time.delayedCall(delay, () => {
      this.trySpawnMessageBottle();
    });
  }

  public trySpawnMessageBottle(): void {
    if (this.bottleVisible || this.transitionStarted) return;
    if (this.isAnyModalOpen()) {
      this.bottleSpawnTimer = this.time.delayedCall(1500, () => {
        this.trySpawnMessageBottle();
      });
      return;
    }

    if (this.bottleCandidates.length > 0) {
      this.bottleSpotIndex = Math.floor(Math.random() * this.bottleCandidates.length);
    }

    const w = this.scale.width;
    const h = this.scale.height;
    this.bottleVisible = true;
    this.layoutMessageBottle(w, h, w < h * 0.98, h < 480);

    gameState.snapshot.bottleAvailable = true;
    gameState.snapshot.bottlePos = {
      x: Math.round(this.bottleContainer.x),
      y: Math.round(this.bottleContainer.y),
    };
    this.bottleContainer.setVisible(true).setScale(0.2).setAlpha(0);

    audioManager.playSfx(this, 'sfx_splash', 0.35);
    this.tweens.add({
      targets: this.bottleContainer,
      scaleX: 1,
      scaleY: 1,
      alpha: 1,
      duration: 420,
      ease: 'Back.easeOut',
    });

    spawnSparkleBurst(this, this.bottleContainer.x, this.bottleContainer.y, {
      depth: 18,
      count: 10,
      radius: 46,
      colors: [0xfef08a, 0x38bdf8, 0xffffff],
    });
  }

  private onBottleClicked(): void {
    const bx = this.bottleContainer.x;
    const by = this.bottleContainer.y;

    audioManager.playBottleOpenSfx(this, 'open', 0.85);
    spawnBottleOpenCelebration(this, bx, by, {
      depth: 62,
      variant: 'open',
      radius: 90,
    });

    this.bottleVisible = false;
    this.bottleContainer.setVisible(false);
    gameState.snapshot.bottleAvailable = false;
    gameState.snapshot.bottlePos = null;

    markBottleCollected();
    gameState.recordBottleCollected();
    this.scheduleNextBottle();

    const encounter = createBottleEncounter(gameState.save.unlockedLevel);
    this.openBottleModal(encounter);

    // Secondary sparkling shimmer bursting from the newly uncorked bottle inside the modal
    this.time.delayedCall(120, () => {
      if (!this.sys || !this.sys.isActive() || !this.bottleOpen) return;
      spawnBottleOpenCelebration(this, this.bottleArtSprite.x, this.bottleArtSprite.y, {
        depth: 62,
        variant: 'open',
        radius: 76,
      });
    });
  }

  private createBottleModal(): void {
    this.bottleModalContainer = this.add.container(0, 0).setDepth(55).setVisible(false);
    this.bottleScrim = this.add.graphics();
    this.bottlePanel = this.add.graphics();

    this.bottleHeaderText = this.add
      .text(0, 0, t('GEHEIME FLASCHENPOST', 'SECRET BOTTLE MAIL'), {
        fontFamily: FONT_DISPLAY,
        fontSize: '23px',
        color: '#fef08a',
        stroke: '#451a03',
        strokeThickness: 5,
        align: 'center',
      })
      .setOrigin(0.5);

    this.bottleSubtitleText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '19px',
        color: '#0e7490',
        align: 'center',
      })
      .setOrigin(0.5);

    this.bottleJosefine = new JosefineVisual(this, 0, 0, {
      mode: 'animated',
      anchorBottom: false,
    });

    this.bottleArtSprite = this.add.image(0, 0, 'message_bottle').setOrigin(0.5);

    this.bottleSpeakBtn = createSpeakButton(this, 0, 0, 57, () => {
      if (!this.bottleEncounter) return;
      if (this.bottleEncounter.kind === 'riddle' && !this.bottleAnswered) {
        ttsManager.speakOrStop(
          `${this.bottleBodyText.text} ${formatEquationForSpeech(
            this.bottleEncounter.a,
            this.bottleEncounter.b,
            undefined,
            this.bottleEncounter.operation
          )}`
        );
      } else {
        ttsManager.speakOrStop(`${this.bottleSubtitleText.text}. ${this.bottleBodyText.text}`);
      }
    });

    this.bottleBodyText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '15px',
        color: '#451a03',
        fontStyle: 'bold',
        align: 'center',
        lineSpacing: 4,
        wordWrap: { width: 420 },
      })
      .setOrigin(0.5);

    this.bottleEqBg = this.add.graphics();
    this.bottleEqText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '34px',
        color: '#451a03',
        align: 'center',
      })
      .setOrigin(0.5);

    for (let i = 0; i < 4; i++) {
      const idx = i;
      const btn = createPirateButton(
        this,
        0,
        0,
        148,
        50,
        '0',
        () => this.handleBottleAnswer(idx),
        {
          fillColor: 0xf59e0b,
          highlightColor: 0xfef08a,
          borderColor: 0x451a03,
          textColor: '#451a03',
          fontSize: 24,
          depth: 57,
        }
      );
      this.bottleAnswerBtns.push(btn);
    }

    this.bottleRewardBg = this.add.graphics();
    this.bottleRewardCoin = this.add.image(0, 0, 'gold_coin').setOrigin(0.5);
    this.bottleRewardText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '20px',
        color: '#15803d',
        align: 'center',
      })
      .setOrigin(0.5);

    this.bottleActionBtn = createPirateButton(
      this,
      0,
      0,
      230,
      50,
      t('Schatz einsammeln!', 'Collect Treasure!'),
      () => this.handleBottleAction(),
      {
        fillColor: 0x22c55e,
        highlightColor: 0x86efac,
        borderColor: 0x14532d,
        textColor: '#ffffff',
        fontSize: 20,
        depth: 57,
      }
    );

    this.bottleModalContainer.add([
      this.bottleScrim,
      this.bottlePanel,
      this.bottleHeaderText,
      this.bottleSubtitleText,
      this.bottleJosefine.container,
      this.bottleArtSprite,
      this.bottleSpeakBtn.container,
      this.bottleBodyText,
      this.bottleEqBg,
      this.bottleEqText,
      ...this.bottleAnswerBtns.map((b) => b.container),
      this.bottleRewardBg,
      this.bottleRewardCoin,
      this.bottleRewardText,
      this.bottleActionBtn.container,
    ]);
  }

  private openBottleModal(encounter: BottleEncounter): void {
    this.bottleEncounter = encounter;
    this.bottleOpen = true;
    this.bottleAnswered = false;
    gameState.snapshot.bottleModalOpen = true;

    this.bottleHeaderText.setText(t('GEHEIME FLASCHENPOST', 'SECRET BOTTLE MAIL'));
    this.bottleJosefine.refreshEquipment();
    this.bottleSubtitleText.setText(encounter.title);
    this.bottleArtSprite.setTexture('message_bottle');

    if (encounter.kind === 'riddle') {
      const opSymbol = getOperationSymbol(encounter.operation);
      this.bottleBodyText.setText(encounter.introText);
      this.bottleEqBg.setVisible(true);
      this.bottleEqText
        .setVisible(true)
        .setText(`${encounter.a} ${opSymbol} ${encounter.b} = ?`)
        .setColor('#451a03');

      this.bottleAnswerValues = [...encounter.choices];
      this.bottleAnswerBtns.forEach((btn, i) => {
        btn.setLabel(String(encounter.choices[i]));
        btn.container.setVisible(true);
      });

      this.bottleRewardBg.setVisible(false);
      this.bottleRewardCoin.setVisible(false);
      this.bottleRewardText.setVisible(false);
      this.bottleActionBtn.container.setVisible(false);

      if (ttsManager.isEnabled()) {
        ttsManager.speak(
          formatEquationForSpeech(encounter.a, encounter.b, undefined, encounter.operation)
        );
      }
    } else {
      this.bottleBodyText.setText(encounter.storyText);
      this.bottleEqBg.setVisible(false);
      this.bottleEqText.setVisible(false);
      this.bottleAnswerBtns.forEach((btn) => btn.container.setVisible(false));

      this.bottleRewardBg.setVisible(true);
      this.bottleRewardCoin.setVisible(true);
      this.bottleRewardText
        .setVisible(true)
        .setText(t(`+${encounter.rewardCoins} Goldmünzen!`, `+${encounter.rewardCoins} Gold Coins!`))
        .setColor('#15803d');
      this.bottleActionBtn.setLabel(t('Schatz einsammeln!', 'Collect Treasure!'));
      this.bottleActionBtn.container.setVisible(true);
    }

    this.bottleModalContainer.setVisible(true);
    this.layoutBottleModal(this.scale.width, this.scale.height);
  }

  private handleBottleAnswer(choiceIndex: number): void {
    if (!this.bottleOpen || this.bottleAnswered || !this.bottleEncounter) return;
    if (this.bottleEncounter.kind !== 'riddle') return;

    this.bottleAnswered = true;
    ttsManager.stop();

    const chosen = this.bottleAnswerValues[choiceIndex];
    const { a, b, operation, answer, rewardCoins, consolationCoins } = this.bottleEncounter;
    const opSymbol = getOperationSymbol(operation);
    const isCorrect = chosen === answer;

    this.bottleAnswerBtns.forEach((btn) => btn.container.setVisible(false));
    this.bottleRewardBg.setVisible(true);
    this.bottleRewardCoin.setVisible(true);
    this.bottleRewardText.setVisible(true);
    this.bottleActionBtn.setLabel(t('Weiter segeln!', 'Sail On!'));
    this.bottleActionBtn.container.setVisible(true);

    const awarded = isCorrect ? rewardCoins : consolationCoins;
    gameState.addBonusCoins(awarded);
    this.coinBadge.setCoins(gameState.save.totalCoins);
    this.animateCoinBadgeBounce();
    this.refreshMapState();

    if (isCorrect) {
      audioManager.playSfx(this, 'sfx_correct', 0.8);
      this.time.delayedCall(120, () => {
        if (this.sys && this.sys.isActive()) audioManager.playBottleOpenSfx(this, 'reward', 0.82);
      });
      this.time.delayedCall(260, () => {
        if (this.sys && this.sys.isActive()) audioManager.playSfx(this, 'sfx_fanfare', 0.65);
      });
      this.tweens.add({
        targets: this.bottleJosefine.container,
        y: this.bottleJosefine.container.y - 10,
        duration: 180,
        yoyo: true,
        repeat: 2,
        ease: 'Sine.easeOut',
      });
      this.bottleArtSprite.setTexture('gold_coin');
      this.bottleEqText.setText(`${a} ${opSymbol} ${b} = ${answer} ✓`).setColor('#15803d');
      this.bottleBodyText.setText(
        formatPirateText(
          t(
            'Juhu, Josefine! Goldrichtig gerechnet! Koko flattert begeistert vor Freude!',
            'Hooray, Josefine! Spot-on math! Koko flutters excitedly with joy!'
          )
        )
      );
      this.bottleRewardText
        .setText(t(`+${awarded} Goldmünzen erhalten!`, `+${awarded} Gold Coins earned!`))
        .setColor('#15803d');
      spawnBottleOpenCelebration(this, this.bottleArtSprite.x, this.bottleArtSprite.y, {
        depth: 62,
        variant: 'reward',
        radius: 102,
      });
    } else {
      audioManager.playSfx(this, 'sfx_wrong', 0.45);
      this.time.delayedCall(220, () => {
        if (this.sys && this.sys.isActive()) audioManager.playSfx(this, 'sfx_coin', 0.52);
      });
      this.bottleEqText.setText(`${a} ${opSymbol} ${b} = ${answer}`).setColor('#b45309');
      this.bottleBodyText.setText(
        formatPirateText(
          t(
            `Fast geschafft, Josefine! ${a} ${opSymbol} ${b} ist ${answer}. Koko findet trotzdem ${awarded} Goldmünzen im Flaschenhals für deinen Mut!`,
            `Almost there, Josefine! ${a} ${opSymbol} ${b} is ${answer}. Koko still finds ${awarded} gold coins tucked inside the bottle for your courage!`
          )
        )
      );
      this.bottleRewardText
        .setText(t(`+${awarded} Trost-Goldmünzen!`, `+${awarded} Bonus Gold Coins!`))
        .setColor('#b45309');
    }

    this.layoutBottleModal(this.scale.width, this.scale.height);
  }

  private handleBottleAction(): void {
    if (!this.bottleOpen || !this.bottleEncounter) return;

    if (this.bottleEncounter.kind === 'treasure' && !this.bottleAnswered) {
      this.bottleAnswered = true;
      const awarded = this.bottleEncounter.rewardCoins;
      gameState.addBonusCoins(awarded);
      this.coinBadge.setCoins(gameState.save.totalCoins);
      this.animateCoinBadgeBounce();
      audioManager.playChestOpenSfx(this, 'reward', 0.85);
      this.time.delayedCall(160, () => {
        if (this.sys && this.sys.isActive()) audioManager.playSfx(this, 'sfx_fanfare', 0.62);
      });
      spawnTreasureChestCelebration(this, this.scale.width / 2, this.scale.height / 2, {
        depth: 62,
        intensity: 'high',
        radius: 104,
      });
      this.closeBottleModal();
      this.refreshMapState();
      this.applyLayout(this.scale.width, this.scale.height);
      this.showToast(
        t(
          `+${awarded} Goldmünzen aus der Flaschenpost!`,
          `+${awarded} Gold Coins from the Bottle Mail!`
        )
      );
      return;
    }

    this.closeBottleModal();
    this.applyLayout(this.scale.width, this.scale.height);
  }

  private closeBottleModal(): void {
    ttsManager.stop();
    this.bottleOpen = false;
    this.bottleEncounter = null;
    gameState.snapshot.bottleModalOpen = false;
    this.bottleModalContainer.setVisible(false);
  }

  private animateCoinBadgeBounce(): void {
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
  }

  private layoutBottleModal(w: number, h: number): void {
    const safe = getSafeAreaInsets();
    this.bottleScrim.clear();
    this.bottleScrim.fillStyle(0x0f172a, 0.66);
    this.bottleScrim.fillRect(0, 0, w, h);

    const availW = Math.max(268, w - safe.left - safe.right - 24);
    const availH = Math.max(300, h - safe.top - safe.bottom - 20);
    const pw = Math.min(availW, 520);
    const ph = Math.min(availH, 500);
    const px = safe.left + (w - safe.left - safe.right) / 2;
    const py = safe.top + (h - safe.top - safe.bottom) / 2;
    const topY = py - ph / 2;
    const bottomY = py + ph / 2;

    this.bottlePanel.clear();
    this.bottlePanel.fillStyle(0xfffbeb, 0.98);
    this.bottlePanel.fillRoundedRect(px - pw / 2, topY, pw, ph, 26);
    this.bottlePanel.lineStyle(5, 0x78350f, 1);
    this.bottlePanel.strokeRoundedRect(px - pw / 2, topY, pw, ph, 26);
    this.bottlePanel.fillStyle(0x0e7490, 1);
    this.bottlePanel.fillRoundedRect(px - pw / 2 + 10, topY + 10, pw - 20, 48, 16);

    this.bottleHeaderText
      .setPosition(px, topY + 34)
      .setFontSize(pw < 350 ? '18px' : '22px')
      .setWordWrapWidth(pw - 36);

    const subY = topY + 72;
    this.bottleSubtitleText
      .setPosition(px, subY)
      .setFontSize(pw < 350 ? '16px' : '19px')
      .setWordWrapWidth(pw - 36);

    const artSize = Math.min(80, Math.max(58, ph * 0.16));
    const josefineSize = artSize * 1.34;
    const artY = subY + 18 + artSize * 0.5;
    const hasSpeak = ttsManager.isSupported();
    if (hasSpeak) {
      this.bottleJosefine.setPosition(px - pw * 0.25, artY).setDisplaySize(josefineSize, josefineSize);
      this.bottleArtSprite.setPosition(px - pw * 0.02, artY).setDisplaySize(artSize * 0.88, artSize * 0.88);
      this.bottleSpeakBtn.setScale(Math.min(0.92, pw / 390)).setPosition(px + pw * 0.26, artY);
      this.bottleSpeakBtn.container.setVisible(true);
    } else {
      this.bottleJosefine.setPosition(px - pw * 0.15, artY).setDisplaySize(josefineSize, josefineSize);
      this.bottleArtSprite.setPosition(px + pw * 0.15, artY).setDisplaySize(artSize * 0.88, artSize * 0.88);
      this.bottleSpeakBtn.container.setVisible(false);
    }

    const bodyTop = artY + artSize * 0.5 + 10;
    const isRiddle = this.bottleEncounter?.kind === 'riddle';
    const showChoices = isRiddle && !this.bottleAnswered;

    const lowerBlockH = showChoices ? 194 : isRiddle ? 182 : 128;
    const availBodyH = Math.max(48, bottomY - lowerBlockH - bodyTop);

    let bodyFontSize = pw < 360 ? 13 : 14.5;
    this.bottleBodyText.setFontSize(`${bodyFontSize}px`).setWordWrapWidth(pw - 44);
    while (this.bottleBodyText.height > availBodyH && bodyFontSize > 10.5) {
      bodyFontSize -= 0.5;
      this.bottleBodyText.setFontSize(`${bodyFontSize}px`);
    }
    this.bottleBodyText.setPosition(px, bodyTop + availBodyH / 2);

    if (isRiddle) {
      const eqW = Math.min(pw - 56, 260);
      const eqH = 52;
      const eqY = showChoices ? bottomY - 160 : bottomY - 154;
      this.bottleEqBg.clear();
      this.bottleEqBg.fillStyle(0xfef3c7, 1);
      this.bottleEqBg.fillRoundedRect(px - eqW / 2, eqY - eqH / 2, eqW, eqH, 16);
      this.bottleEqBg.lineStyle(3.5, 0xd97706, 1);
      this.bottleEqBg.strokeRoundedRect(px - eqW / 2, eqY - eqH / 2, eqW, eqH, 16);
      this.bottleEqText.setPosition(px, eqY).setFontSize(pw < 350 ? '26px' : '32px');

      if (showChoices) {
        const btnScale = Math.min(0.95, (pw - 52) / 316);
        const colGap = 82 * btnScale;
        const row1Y = bottomY - 94;
        const row2Y = bottomY - 36;
        const coords = [
          { x: px - colGap, y: row1Y },
          { x: px + colGap, y: row1Y },
          { x: px - colGap, y: row2Y },
          { x: px + colGap, y: row2Y },
        ];
        this.bottleAnswerBtns.forEach((btn, i) => {
          btn.setScale(btnScale).setPosition(coords[i].x, coords[i].y);
        });
      }
    }

    if (!showChoices) {
      const rewardW = Math.min(pw - 48, 340);
      const rewardH = 44;
      const rewardY = bottomY - 90;
      this.bottleRewardBg.clear();
      this.bottleRewardBg.fillStyle(0xfef3c7, 1);
      this.bottleRewardBg.fillRoundedRect(px - rewardW / 2, rewardY - rewardH / 2, rewardW, rewardH, 16);
      this.bottleRewardBg.lineStyle(3, 0xf59e0b, 1);
      this.bottleRewardBg.strokeRoundedRect(px - rewardW / 2, rewardY - rewardH / 2, rewardW, rewardH, 16);

      this.bottleRewardText.setFontSize(pw < 360 ? '16px' : '19px');
      const coinSize = 28;
      const totalRewardContentW = coinSize + 8 + this.bottleRewardText.width;
      const startX = px - totalRewardContentW / 2;
      this.bottleRewardCoin.setPosition(startX + coinSize / 2, rewardY).setDisplaySize(coinSize, coinSize);
      this.bottleRewardText.setOrigin(0, 0.5).setPosition(startX + coinSize + 8, rewardY);

      const actionScale = Math.min(0.96, (pw - 40) / 240);
      this.bottleActionBtn.setScale(actionScale).setPosition(px, bottomY - 34);
    }
  }
}
