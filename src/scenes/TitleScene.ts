import Phaser from 'phaser';
import { audioManager } from '../audio';
import { JosefineVisual } from '../cosmetics';
import { gameState } from '../gameState';
import { t } from '../i18n';
import { closeInfoModal, isInfoModalOpen, openInfoModal } from '../infoModal';
import { getPiratePossessive } from '../pirateName';
import { getActiveProfile } from '../platform';
import { closeProfileModal, isProfileModalOpen, openProfileModal } from '../profileModal';
import { ShipVisual } from '../shipRenderer';
import { getGearTitleGreeting } from '../storyGear';
import { ttsManager } from '../tts';
import {
  AudioControlsHandle,
  ButtonHandle,
  createAudioControls,
  createCoinBadge,
  createInfoButton,
  createLanguageToggleButton,
  createPirateButton,
  createProfileButton,
  createSpeakButton,
  FONT_BODY,
  FONT_DISPLAY,
  getSafeAreaInsets,
  LanguageToggleHandle,
  SpeakButtonHandle,
} from '../uiHelpers';

export class TitleScene extends Phaser.Scene {
  private bg!: Phaser.GameObjects.Image;
  private waves!: Phaser.GameObjects.TileSprite;
  private ship!: ShipVisual;
  private josefine!: JosefineVisual;
  private island!: Phaser.GameObjects.Image;
  private titleBanner!: Phaser.GameObjects.Image;
  private titleText!: Phaser.GameObjects.Text;
  private subtitleText!: Phaser.GameObjects.Text;
  private profilePillBg!: Phaser.GameObjects.Graphics;
  private profilePillText!: Phaser.GameObjects.Text;
  private speechContainer!: Phaser.GameObjects.Container;
  private speechBg!: Phaser.GameObjects.Graphics;
  private speechText!: Phaser.GameObjects.Text;
  private speechSpeakBtn!: SpeakButtonHandle;
  private startBtn!: ButtonHandle;
  private shopBtn!: ButtonHandle;
  private profileBtn!: ButtonHandle;
  private langBtn!: LanguageToggleHandle;
  private infoBtn!: ButtonHandle;
  private infoCompactBtn!: ButtonHandle;
  private audioControls!: AudioControlsHandle;
  private coinBadge!: { container: Phaser.GameObjects.Container; setCoins: (n: number) => void };
  private transitionStarted = false;

  constructor() {
    super({ key: 'TitleScene' });
  }

  public init(): void {
    this.transitionStarted = false;
    gameState.snapshot.screen = 'title';
    gameState.syncSnapshotMeta();
  }

  public create(): void {
    this.bg = this.add.image(0, 0, 'ocean_sky').setOrigin(0.5).setDepth(0);

    this.island = this.add.image(0, 0, 'treasure_island').setDepth(2);

    this.ship = new ShipVisual(this, 0, 0, { animated: true, depth: 3 });

    this.waves = this.add.tileSprite(0, 0, 1280, 140, 'ocean_waves').setOrigin(0.5, 1).setDepth(4);

    this.josefine = new JosefineVisual(this, 0, 0, {
      mode: 'animated',
      anchorBottom: true,
      depth: 6,
    });

    this.titleBanner = this.add.image(0, 0, 'wood_plank_banner').setDepth(10);
    this.titleText = this.add
      .text(0, 0, t('PIRATEN MALREIHE', 'PIRATE TIMES TABLES'), {
        fontFamily: FONT_DISPLAY,
        fontSize: '44px',
        color: '#451a03',
        stroke: '#fef3c7',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(11);

    this.subtitleText = this.add
      .text(
        0,
        0,
        t(
          `${getPiratePossessive()} großes Einmaleins-Abenteuer`,
          `${getPiratePossessive()} Great Multiplication Adventure`
        ),
        {
          fontFamily: FONT_DISPLAY,
          fontSize: '23px',
          color: '#fef3c7',
          stroke: '#451a03',
          strokeThickness: 6,
        }
      )
      .setOrigin(0.5)
      .setDepth(11);

    this.profilePillBg = this.add.graphics().setDepth(11);
    this.profilePillText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '13px',
        color: '#fef08a',
        fontStyle: 'bold',
      })
      .setOrigin(0.5)
      .setDepth(12);

    this.speechContainer = this.add.container(0, 0).setDepth(12);
    this.speechBg = this.add.graphics();
    this.speechText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '19px',
        color: '#451a03',
        align: 'center',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);
    this.speechSpeakBtn = createSpeakButton(
      this,
      0,
      0,
      13,
      () => {
        ttsManager.speakOrStop(this.speechText.text);
      },
      { compact: true }
    );
    this.speechContainer.add([this.speechBg, this.speechText, this.speechSpeakBtn.container]);

    this.startBtn = createPirateButton(
      this,
      0,
      0,
      270,
      68,
      t('LOS GEHT’S!', 'LET’S SAIL!'),
      () => this.goToMap(),
      {
        fillColor: 0x22c55e,
        highlightColor: 0x86efac,
        borderColor: 0x14532d,
        textColor: '#ffffff',
        fontSize: 32,
        depth: 20,
      }
    );

    this.shopBtn = createPirateButton(
      this,
      0,
      0,
      102,
      44,
      t('Laden', 'Shop'),
      () => this.goToShop(),
      {
        fillColor: 0xe11d48,
        highlightColor: 0xfda4af,
        borderColor: 0x881337,
        textColor: '#ffffff',
        fontSize: 19,
        depth: 25,
      }
    );

    this.profileBtn = createProfileButton(this, 0, 0, 25, () => {
      if (this.transitionStarted || isInfoModalOpen()) return;
      openProfileModal({
        onChanged: () => this.refreshFromProfile(),
      });
    });

    this.langBtn = createLanguageToggleButton(this, 0, 0, 25, () => {
      if (this.transitionStarted || isProfileModalOpen() || isInfoModalOpen()) return;
      this.refreshFromProfile();
    });

    const handleOpenInfo = () => {
      if (this.transitionStarted || isProfileModalOpen()) return;
      openInfoModal({
        onClickSfx: () => audioManager.playSfx(this, 'sfx_click', 0.65),
      });
    };
    this.infoBtn = createInfoButton(this, 0, 0, 25, handleOpenInfo, false);
    this.infoCompactBtn = createInfoButton(this, 0, 0, 25, handleOpenInfo, true);

    this.coinBadge = createCoinBadge(this, 0, 0, 25);
    this.audioControls = createAudioControls(this, 0, 0, 25, {
      onTtsToggle: (enabled) => {
        if (enabled) {
          ttsManager.speak(this.speechText.text);
        }
      },
    });

    this.input.keyboard?.on('keydown-ENTER', () => {
      if (!isProfileModalOpen() && !isInfoModalOpen()) this.goToMap();
    });
    this.input.keyboard?.on('keydown-SPACE', () => {
      if (!isProfileModalOpen() && !isInfoModalOpen()) this.goToMap();
    });

    const onResize = (size: Phaser.Structs.Size) => {
      this.applyLayout(size.width, size.height);
    };
    this.scale.on('resize', onResize);
    this.events.once('shutdown', () => {
      this.scale.off('resize', onResize);
      closeProfileModal();
      closeInfoModal();
      ttsManager.stop();
    });

    this.refreshFromProfile();
    this.applyLayout(this.scale.width, this.scale.height);
    audioManager.setContext(this, 'title');
  }

  public update(_time: number, delta: number): void {
    this.waves.tilePositionX += delta * 0.045;
  }

  public refreshFromProfile(): void {
    const profile = getActiveProfile();
    this.coinBadge.setCoins(gameState.save.totalCoins);
    this.ship.refreshUpgrades();
    this.josefine.refreshEquipment();
    this.audioControls.refresh();
    this.langBtn.refresh();
    this.titleText.setText(t('PIRATEN MALREIHE', 'PIRATE TIMES TABLES'));
    this.startBtn.setLabel(t('LOS GEHT’S!', 'LET’S SAIL!'));
    this.shopBtn.setLabel(t('Laden', 'Shop'));
    this.profileBtn.setLabel(t('Profil', 'Profile'));
    this.subtitleText.setText(
      t(
        `${getPiratePossessive()} großes Einmaleins-Abenteuer`,
        `${getPiratePossessive()} Great Multiplication Adventure`
      )
    );
    this.speechText.setText(
      getGearTitleGreeting(gameState.save.equippedCosmetics, gameState.save.purchasedCargo)
    );
    this.profilePillText.setText(
      t(
        `Kapitän: ${profile.name} · Kapitel ${gameState.save.unlockedLevel}/11`,
        `Captain: ${profile.name} · Chapter ${gameState.save.unlockedLevel}/11`
      )
    );
    this.applyLayout(this.scale.width, this.scale.height);
  }

  private goToMap(): void {
    if (this.transitionStarted || isProfileModalOpen() || isInfoModalOpen()) return;
    this.transitionStarted = true;
    ttsManager.stop();
    audioManager.unlockAndStartMusic(this);
    this.scene.start('MapScene');
  }

  private goToShop(): void {
    if (this.transitionStarted || isProfileModalOpen() || isInfoModalOpen()) return;
    this.transitionStarted = true;
    ttsManager.stop();
    audioManager.unlockAndStartMusic(this);
    this.scene.start('ShopScene', { returnTo: 'TitleScene' });
  }

  private applyLayout(w: number, h: number): void {
    const pad = Math.max(12, Math.round(Math.min(w, h) * 0.024));
    const safe = getSafeAreaInsets();
    const padLeft = pad + safe.left;
    const padRight = pad + safe.right;
    const padTop = pad + safe.top;
    const padBottom = pad + safe.bottom;
    const safeW = Math.max(240, w - padLeft - padRight);
    const centerX = padLeft + safeW / 2;
    const isPortrait = w < h * 0.95;

    const bgScale = Math.max(w / 2048, h / 1024);
    this.bg.setPosition(w / 2, h / 2).setScale(bgScale);
    const horizonY = h / 2 + 151 * bgScale;

    // Top HUD: Left = Shop (102) + Profile (96) + Lang (78) | Right = CoinBadge (130) + AudioControls (114 or 166)
    const audioW = this.audioControls.width;
    const neededHudW = 290 + 130 + audioW + 24;
    const hudScale = Math.min(1, Math.max(0.56, safeW / neededHudW));
    const hudY = padTop + 22;
    this.shopBtn.setScale(hudScale).setPosition(padLeft + 51 * hudScale, hudY);
    this.profileBtn.setScale(hudScale).setPosition(padLeft + (51 + 106) * hudScale, hudY);
    this.langBtn.setScale(hudScale).setPosition(padLeft + (51 + 106 + 94) * hudScale, hudY);

    this.audioControls.container
      .setScale(hudScale)
      .setPosition(w - padRight - (audioW / 2) * hudScale, hudY);
    this.coinBadge.container
      .setScale(hudScale)
      .setPosition(w - padRight - (audioW + 71) * hudScale, hudY);

    const waveScale = Math.max(0.22, Math.min(0.36, h / 1950));
    this.waves.setPosition(w / 2, h + 6);
    this.waves.setSize(w / waveScale + 64, 640);
    this.waves.tilePositionY = 384;
    this.waves.setScale(waveScale);

    const isShort = h < 460;
    const bannerW = Math.min(safeW, isPortrait ? 420 : Math.min(560, h * (isShort ? 0.78 : 0.88)));
    const bannerH = bannerW * 0.28;
    const minBannerY = padTop + 44 * hudScale + bannerH * 0.5 + 8;
    const bannerY = isPortrait
      ? Math.max(minBannerY, padTop + 92)
      : Math.max(padTop + Math.max(54, h * 0.13), safe.top > 0 ? minBannerY : 0);
    this.titleBanner.setPosition(centerX, bannerY);
    this.titleBanner.setDisplaySize(bannerW, bannerH);

    this.titleText.setPosition(centerX, bannerY + bannerH * 0.13);
    this.titleText.setFontSize(`${Math.max(22, Math.round(bannerW * 0.078))}px`);

    this.subtitleText.setPosition(centerX, bannerY + bannerH * 0.56);
    this.subtitleText.setFontSize(`${Math.max(14, Math.round(Math.min(23, bannerW * 0.041)))}px`);

    // Compact profile status pill right under subtitle
    const pillY = this.subtitleText.y + (isShort ? 24 : 30);
    this.profilePillText.setFontSize(isShort || w < 380 ? '11.5px' : '13px');
    this.profilePillText.setPosition(centerX, pillY);
    const pillW = Math.min(safeW, Math.max(190, this.profilePillText.width + 26));
    const pillH = isShort ? 22 : 26;
    this.profilePillBg.clear();
    this.profilePillBg.fillStyle(0x451a03, 0.84);
    this.profilePillBg.fillRoundedRect(centerX - pillW / 2, pillY - pillH / 2, pillW, pillH, 13);
    this.profilePillBg.lineStyle(2, 0xfbbf24, 1);
    this.profilePillBg.strokeRoundedRect(centerX - pillW / 2, pillY - pillH / 2, pillW, pillH, 13);

    const shipScale = Math.min(w, h) * (isPortrait ? 0.00074 : 0.00084);
    const islandScale = shipScale * 0.95;
    const shipH = 512 * shipScale;
    const islandH = 512 * islandScale;

    if (isPortrait) {
      const islandY = horizonY - islandH * 0.2;
      const shipY = horizonY - shipH * 0.15;
      this.island.setPosition(padLeft + safeW * 0.75, islandY).setScale(islandScale);
      this.ship.setPosition(padLeft + safeW * 0.27, shipY).setScale(shipScale);

      const btnScale = Math.min(1, Math.max(0.76, (safeW - 104) / 270));
      const btnY = h - padBottom - 34 * btnScale;
      const btnTop = btnY - 34 * btnScale;
      this.startBtn.setPosition(centerX, btnY);
      this.startBtn.setScale(btnScale);

      this.infoBtn.container.setVisible(false);
      this.infoCompactBtn.container.setVisible(true);
      this.infoCompactBtn.setScale(1).setPosition(w - padRight - 22, btnY);

      const seaBottom = Math.max(shipY + shipH * 0.48, islandY + islandH * 0.48);
      const availMid = Math.max(96, btnTop - seaBottom);
      const capScale = Math.min(Math.min(w, h) * 0.00076, (availMid + 16) / 410);
      const capY = btnTop - 4;
      this.josefine.setPosition(Math.max(padLeft + 42, padLeft + safeW * 0.2), capY).setScale(capScale);

      this.speechText.setFontSize(w < 360 ? '13px' : '14px');
      const maxBubbleW = Math.min(258, Math.max(185, safeW - 112));
      this.speechText.setWordWrapWidth(maxBubbleW - 24);
      const bw = Math.min(maxBubbleW, Math.max(185, this.speechText.width + 26));
      const bh = Math.max(66, this.speechText.height + 22);
      this.drawSpeechBubble(bw, bh);
      this.speechContainer.setPosition(
        Math.min(w - padRight - bw / 2, Math.max(this.josefine.container.x + bw / 2 + 44, padLeft + safeW * 0.64)),
        Math.min(btnTop - bh / 2 - 8, Math.max(seaBottom + bh / 2 + 6, (seaBottom + btnTop) / 2))
      );
    } else {
      const capScale = Math.min(w, h) * 0.00088;
      this.island.setPosition(w - padRight - safeW * 0.15, horizonY - islandH * 0.22).setScale(islandScale);
      this.ship.setPosition(centerX + safeW * 0.02, horizonY - shipH * 0.18).setScale(shipScale);
      this.josefine.setPosition(Math.max(padLeft + 46, padLeft + safeW * 0.12), h * 0.94 - safe.bottom * 0.4).setScale(capScale);

      this.speechText.setFontSize(`${isShort ? 13 : Math.max(14, Math.min(19, Math.round(w * 0.015)))}px`);
      const maxBubbleW = isShort ? Math.min(256, safeW * 0.32) : Math.min(330, safeW * 0.34);
      this.speechText.setWordWrapWidth(maxBubbleW - 26);
      const bw = Math.max(isShort ? 220 : 260, Math.min(maxBubbleW, this.speechText.width + 30));
      const bh = Math.max(isShort ? 58 : 78, this.speechText.height + 22);
      this.drawSpeechBubble(bw, bh);
      this.speechContainer.setPosition(
        isShort
          ? Math.min(padLeft + safeW * 0.32, this.josefine.container.x + bw * 0.52 + 24)
          : Math.min(padLeft + safeW * 0.35, this.josefine.container.x + bw * 0.55 + 24),
        Math.max(pillY + bh / 2 + 10, h * 0.43)
      );

      const startScale = Math.min(1.05, Math.max(0.75, Math.min(w / 960, h / 520)));
      const startY = Math.min(h - padBottom - 34 * startScale, h * 0.85);
      this.startBtn.setPosition(centerX + safeW * 0.02, startY);
      this.startBtn.setScale(startScale);

      const infoScale = Math.min(1, Math.max(0.85, hudScale));
      this.infoCompactBtn.container.setVisible(false);
      this.infoBtn.container.setVisible(true);
      this.infoBtn
        .setScale(infoScale)
        .setPosition(w - padRight - 40 * infoScale, Math.min(h - padBottom - 22 * infoScale, startY));
    }
  }

  private drawSpeechBubble(bw: number, bh: number): void {
    this.speechBg.clear();
    this.speechBg.fillStyle(0xfffbeb, 0.96);
    this.speechBg.fillRoundedRect(-bw / 2, -bh / 2, bw, bh, 18);
    this.speechBg.lineStyle(4, 0x451a03, 1);
    this.speechBg.strokeRoundedRect(-bw / 2, -bh / 2, bw, bh, 18);
    this.speechSpeakBtn.setScale(0.76).setPosition(bw / 2 - 4, bh / 2 - 4);
  }
}
