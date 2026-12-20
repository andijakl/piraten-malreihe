import Phaser from 'phaser';
import { audioManager } from '../audio';
import { drawCosmeticIcon, getCosmeticItems, JosefineVisual } from '../cosmetics';
import { gameState } from '../gameState';
import { t } from '../i18n';
import { getLevels } from '../levels';
import { formatPirateText, getPirateName, getPiratePossessive } from '../pirateName';
import { ShipVisual } from '../shipRenderer';
import { getBonusStories, getCargoItems } from '../story';
import { ttsManager } from '../tts';
import { CosmeticItem } from '../types';
import {
  AudioControlsHandle,
  ButtonHandle,
  createAudioControls,
  createCoinBadge,
  createPirateButton,
  FONT_BODY,
  FONT_DISPLAY,
  getSafeAreaInsets,
  spawnSparkleBurst,
} from '../uiHelpers';

type ShopTab = 'josefine' | 'parrot' | 'ship';

interface ShopCardRow {
  container: Phaser.GameObjects.Container;
  bg: Phaser.GameObjects.Graphics;
  iconBg: Phaser.GameObjects.Graphics;
  cosmeticIcon: Phaser.GameObjects.Graphics;
  cargoIcon: Phaser.GameObjects.Sprite;
  nameText: Phaser.GameObjects.Text;
  descText: Phaser.GameObjects.Text;
  actionBg: Phaser.GameObjects.Graphics;
  actionText: Phaser.GameObjects.Text;
  actionZone: Phaser.GameObjects.Zone;
  onAction?: () => void;
}

export class ShopScene extends Phaser.Scene {
  private returnTo: 'TitleScene' | 'MapScene' = 'MapScene';
  private activeTab: ShopTab = 'josefine';
  private pageIndex = 0;
  private transitionStarted = false;

  private bg!: Phaser.GameObjects.Image;
  private waves!: Phaser.GameObjects.TileSprite;

  // Header
  private backBtn!: ButtonHandle;
  private titlePill!: Phaser.GameObjects.Graphics;
  private titleText!: Phaser.GameObjects.Text;
  private coinBadge!: { container: Phaser.GameObjects.Container; setCoins: (n: number) => void };
  private audioControls!: AudioControlsHandle;

  // Preview panel (left / top)
  private previewPanel!: Phaser.GameObjects.Graphics;
  private previewLabel!: Phaser.GameObjects.Text;
  private previewSubLabel!: Phaser.GameObjects.Text;
  private previewJosefine!: JosefineVisual;
  private previewShip!: ShipVisual;
  private replayHintText!: Phaser.GameObjects.Text;

  // Catalog panel (right / bottom)
  private catalogPanel!: Phaser.GameObjects.Graphics;
  private tabBtns: Record<ShopTab, ButtonHandle> = {} as Record<ShopTab, ButtonHandle>;
  private cards: ShopCardRow[] = [];
  private prevPageBtn!: ButtonHandle;
  private nextPageBtn!: ButtonHandle;
  private pageText!: Phaser.GameObjects.Text;

  // Toast
  private toastContainer!: Phaser.GameObjects.Container;
  private toastBg!: Phaser.GameObjects.Graphics;
  private toastText!: Phaser.GameObjects.Text;
  private toastTimer?: Phaser.Time.TimerEvent;

  private readonly itemsPerPage = 4;

  constructor() {
    super({ key: 'ShopScene' });
  }

  public init(data?: { returnTo?: 'TitleScene' | 'MapScene'; tab?: ShopTab }): void {
    this.returnTo = data?.returnTo ?? 'MapScene';
    this.activeTab = data?.tab ?? 'josefine';
    this.pageIndex = 0;
    this.transitionStarted = false;
    this.cards = [];

    gameState.snapshot.screen = 'shop';
    gameState.syncSnapshotMeta();
  }

  public create(): void {
    this.bg = this.add.image(0, 0, 'ocean_sky').setOrigin(0.5).setDepth(0);
    this.waves = this.add.tileSprite(0, 0, 1280, 140, 'ocean_waves').setOrigin(0.5, 1).setDepth(2);

    this.backBtn = createPirateButton(
      this,
      0,
      0,
      116,
      44,
      t('Zurück', 'Back'),
      () => {
        if (this.transitionStarted) return;
        this.transitionStarted = true;
        this.scene.start(this.returnTo);
      },
      {
        fillColor: 0xd97706,
        highlightColor: 0xfde68a,
        borderColor: 0x451a03,
        textColor: '#ffffff',
        fontSize: 19,
        depth: 30,
      }
    );

    this.titlePill = this.add.graphics().setDepth(25);
    this.titleText = this.add
      .text(0, 0, t('PIRATEN-LADEN', 'PIRATE SHOP'), {
        fontFamily: FONT_DISPLAY,
        fontSize: '28px',
        color: '#fef08a',
        stroke: '#451a03',
        strokeThickness: 6,
      })
      .setOrigin(0.5)
      .setDepth(26);

    this.coinBadge = createCoinBadge(this, 0, 0, 30);
    this.audioControls = createAudioControls(this, 0, 0, 30);

    // Preview panel
    this.previewPanel = this.add.graphics().setDepth(10);
    this.previewLabel = this.add
      .text(0, 0, t(`Kapitänin ${getPirateName()} & Koko`, `Captain ${getPirateName()} & Koko`), {
        fontFamily: FONT_DISPLAY,
        fontSize: '20px',
        color: '#451a03',
        align: 'center',
      })
      .setOrigin(0.5)
      .setDepth(12);

    this.previewSubLabel = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '13px',
        color: '#78350f',
        fontStyle: 'bold',
        align: 'center',
      })
      .setOrigin(0.5)
      .setDepth(12);

    this.previewJosefine = new JosefineVisual(this, 0, 0, {
      mode: 'static',
      anchorBottom: false,
      depth: 13,
    });
    this.previewShip = new ShipVisual(this, 0, 0, { animated: true, depth: 13 });

    this.replayHintText = this.add
      .text(
        0,
        0,
        t('Tipp: Spiele Level noch mal für extra Gold!', 'Tip: Replay levels to earn extra gold!'),
        {
          fontFamily: FONT_BODY,
          fontSize: '13px',
          color: '#15803d',
          fontStyle: 'bold',
          align: 'center',
        }
      )
      .setOrigin(0.5)
      .setDepth(12);

    // Catalog panel
    this.catalogPanel = this.add.graphics().setDepth(10);

    const makeTab = (tab: ShopTab, label: string, color: number, border: number, highlight: number) =>
      createPirateButton(
        this,
        0,
        0,
        130,
        42,
        label,
        () => {
          if (this.activeTab !== tab) {
            this.activeTab = tab;
            this.pageIndex = 0;
            this.refreshShop();
            this.applyLayout(this.scale.width, this.scale.height);
          }
        },
        {
          fillColor: color,
          borderColor: border,
          highlightColor: highlight,
          textColor: '#ffffff',
          fontSize: label.length > 12 ? 14 : 17,
          depth: 22,
        }
      );

    this.tabBtns = {
      josefine: makeTab('josefine', getPirateName(), 0xe11d48, 0x881337, 0xfda4af),
      parrot: makeTab('parrot', t('Papagei Koko', 'Parrot Koko'), 0x16a34a, 0x14532d, 0x86efac),
      ship: makeTab('ship', t('Schiff', 'Ship'), 0x0284c7, 0x0c4a6e, 0x7dd3fc),
    };

    for (let i = 0; i < this.itemsPerPage; i++) {
      const container = this.add.container(0, 0).setDepth(18);
      const bg = this.add.graphics();
      const iconBg = this.add.graphics();
      const cosmeticIcon = this.add.graphics();
      const cargoIcon = this.add.sprite(0, 0, 'cargo_items', 0).setOrigin(0.5);

      const nameText = this.add
        .text(0, 0, '', {
          fontFamily: FONT_DISPLAY,
          fontSize: '18px',
          color: '#451a03',
        })
        .setOrigin(0, 0.5);

      const descText = this.add
        .text(0, 0, '', {
          fontFamily: FONT_BODY,
          fontSize: '13px',
          color: '#78350f',
          fontStyle: 'bold',
        })
        .setOrigin(0, 0.5);

      const actionBg = this.add.graphics();
      const actionText = this.add
        .text(0, 0, '', {
          fontFamily: FONT_DISPLAY,
          fontSize: '16px',
          color: '#ffffff',
          align: 'center',
        })
        .setOrigin(0.5);

      const actionZone = this.add.zone(0, 0, 110, 44).setInteractive({ useHandCursor: true });

      const row: ShopCardRow = {
        container,
        bg,
        iconBg,
        cosmeticIcon,
        cargoIcon,
        nameText,
        descText,
        actionBg,
        actionText,
        actionZone,
      };

      actionZone.on('pointerover', () => {
        if (row.onAction) {
          actionBg.setAlpha(0.9);
        }
      });
      actionZone.on('pointerout', () => {
        actionBg.setAlpha(1);
      });
      actionZone.on('pointerup', () => {
        if (row.onAction) {
          audioManager.unlockAndStartMusic(this);
          row.onAction();
        }
      });

      container.add([bg, iconBg, cosmeticIcon, cargoIcon, nameText, descText, actionBg, actionText, actionZone]);
      this.cards.push(row);
    }

    this.prevPageBtn = createPirateButton(
      this,
      0,
      0,
      62,
      40,
      '<',
      () => {
        if (this.pageIndex > 0) {
          this.pageIndex--;
          this.refreshShop();
          this.applyLayout(this.scale.width, this.scale.height);
        }
      },
      {
        fillColor: 0xd97706,
        highlightColor: 0xfde68a,
        borderColor: 0x451a03,
        textColor: '#ffffff',
        fontSize: 20,
        depth: 22,
      }
    );

    this.nextPageBtn = createPirateButton(
      this,
      0,
      0,
      62,
      40,
      '>',
      () => {
        const total = this.getTotalPages();
        if (this.pageIndex < total - 1) {
          this.pageIndex++;
          this.refreshShop();
          this.applyLayout(this.scale.width, this.scale.height);
        }
      },
      {
        fillColor: 0xd97706,
        highlightColor: 0xfde68a,
        borderColor: 0x451a03,
        textColor: '#ffffff',
        fontSize: 20,
        depth: 22,
      }
    );

    this.pageText = this.add
      .text(0, 0, 'Seite 1 / 2', {
        fontFamily: FONT_DISPLAY,
        fontSize: '17px',
        color: '#451a03',
      })
      .setOrigin(0.5)
      .setDepth(22);

    this.toastContainer = this.add.container(0, 0).setDepth(60).setAlpha(0);
    this.toastBg = this.add.graphics();
    this.toastText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '15px',
        color: '#ffffff',
        fontStyle: 'bold',
        align: 'center',
        wordWrap: { width: 320 },
      })
      .setOrigin(0.5);
    this.toastContainer.add([this.toastBg, this.toastText]);

    this.refreshShop();

    const onResize = (size: Phaser.Structs.Size) => {
      this.applyLayout(size.width, size.height);
    };
    this.scale.on('resize', onResize);
    this.events.once('shutdown', () => {
      this.scale.off('resize', onResize);
      ttsManager.stop();
    });

    this.applyLayout(this.scale.width, this.scale.height);
    audioManager.setContext(this, 'shop');
  }

  public update(_time: number, delta: number): void {
    this.waves.tilePositionX += delta * 0.04;
  }

  private getItemsForTab(): CosmeticItem[] {
    const items = getCosmeticItems();
    if (this.activeTab === 'josefine') {
      return items.filter((c) => c.target === 'josefine');
    }
    if (this.activeTab === 'parrot') {
      return items.filter((c) => c.target === 'parrot');
    }
    return [];
  }

  private getTotalPages(): number {
    const count = this.activeTab === 'ship' ? getCargoItems().length : this.getItemsForTab().length;
    return Math.max(1, Math.ceil(count / this.itemsPerPage));
  }

  private refreshShop(): void {
    this.coinBadge.setCoins(gameState.save.totalCoins);
    this.previewJosefine.refreshEquipment();
    this.previewShip.refreshUpgrades();

    const showShip = this.activeTab === 'ship';
    this.previewJosefine.setVisible(!showShip);
    this.previewShip.setVisible(showShip);

    if (showShip) {
      const cargoItems = getCargoItems();
      const ownedCount = gameState.save.purchasedCargo.length;
      this.previewLabel.setText(
        t(`${getPiratePossessive()} Piratenschiff`, `${getPiratePossessive()} Pirate Ship`)
      );
      this.previewSubLabel.setText(
        t(
          `${ownedCount} von ${cargoItems.length} Verbesserungen an Bord`,
          `${ownedCount} of ${cargoItems.length} upgrades on board`
        )
      );
    } else if (this.activeTab === 'parrot') {
      this.previewLabel.setText(t('Papagei Koko', 'Parrot Koko'));
      const eqCount = Object.keys(gameState.save.equippedCosmetics).filter((k) => k.startsWith('p_')).length;
      this.previewSubLabel.setText(
        eqCount === 1
          ? t('1 Accessoire angelegt', '1 accessory equipped')
          : eqCount > 1
            ? t(`${eqCount} Accessoires angelegt`, `${eqCount} accessories equipped`)
            : t('Wähle schicke Piraten-Dinge für Koko!', 'Pick cool pirate gear for Koko!')
      );
    } else {
      this.previewLabel.setText(t(`Kapitänin ${getPirateName()}`, `Captain ${getPirateName()}`));
      const eqCount = Object.keys(gameState.save.equippedCosmetics).filter((k) => k.startsWith('j_')).length;
      this.previewSubLabel.setText(
        eqCount === 1
          ? t('1 Ausrüstung angelegt', '1 item equipped')
          : eqCount > 1
            ? t(`${eqCount} Ausrüstungen angelegt`, `${eqCount} items equipped`)
            : t(
                `Mach ${getPirateName()} bereit für die Schatzsuche!`,
                `Get ${getPirateName()} ready for the treasure hunt!`
              )
      );
    }

    // Highlight active tab
    (Object.keys(this.tabBtns) as ShopTab[]).forEach((tab) => {
      this.tabBtns[tab].container.setAlpha(tab === this.activeTab ? 1 : 0.72);
    });

    const totalPages = this.getTotalPages();
    this.pageIndex = Phaser.Math.Clamp(this.pageIndex, 0, totalPages - 1);
    this.pageText.setText(t(`Seite ${this.pageIndex + 1} / ${totalPages}`, `Page ${this.pageIndex + 1} / ${totalPages}`));
    this.prevPageBtn.container.setAlpha(this.pageIndex > 0 ? 1 : 0.45);
    this.nextPageBtn.container.setAlpha(this.pageIndex < totalPages - 1 ? 1 : 0.45);
  }

  private showToast(msg: string): void {
    this.toastText.setWordWrapWidth(Math.min(460, Math.max(220, this.scale.width - 64)));
    this.toastText.setText(msg);
    const tw = Math.min(this.scale.width - 28, this.toastText.width + 34);
    const th = Math.max(42, this.toastText.height + 18);
    this.toastBg.clear();
    this.toastBg.fillStyle(0x451a03, 0.95);
    this.toastBg.fillRoundedRect(-tw / 2, -th / 2, tw, th, 14);
    this.toastBg.lineStyle(3, 0xfbbf24, 1);
    this.toastBg.strokeRoundedRect(-tw / 2, -th / 2, tw, th, 14);

    this.toastContainer.setAlpha(1);
    this.toastTimer?.remove();
    this.toastTimer = this.time.delayedCall(2400, () => {
      this.tweens.add({ targets: this.toastContainer, alpha: 0, duration: 240 });
    });
  }

  private playPurchaseCelebration(row: ShopCardRow, itemName: string, isShip: boolean): void {
    audioManager.playSfx(this, 'sfx_purchase', 0.84);

    // 1. Coin badge pulse
    this.tweens.killTweensOf(this.coinBadge.container);
    const badgeScale = this.coinBadge.container.scaleX || 1;
    this.tweens.add({
      targets: this.coinBadge.container,
      scaleX: badgeScale * 1.16,
      scaleY: badgeScale * 1.16,
      duration: 150,
      yoyo: true,
      ease: 'Back.easeOut',
    });

    // 2. Purchased card pop & golden highlight flash
    this.tweens.killTweensOf(row.container);
    row.container.setScale(1);
    this.tweens.add({
      targets: row.container,
      scaleX: 1.045,
      scaleY: 1.045,
      duration: 160,
      yoyo: true,
      ease: 'Back.easeOut',
    });

    const cardW = row.bg.getData('cardW') as number | undefined;
    const cardH = row.bg.getData('cardH') as number | undefined;
    if (cardW && cardH) {
      const flash = this.add.graphics().setPosition(row.container.x, row.container.y).setDepth(24);
      flash.fillStyle(0xfef08a, 0.42);
      flash.fillRoundedRect(-cardW / 2, -cardH / 2, cardW, cardH, 14);
      flash.lineStyle(4, 0xfbbf24, 1);
      flash.strokeRoundedRect(-cardW / 2, -cardH / 2, cardW, cardH, 14);
      this.tweens.add({
        targets: flash,
        alpha: 0,
        scaleX: 1.03,
        scaleY: 1.05,
        duration: 460,
        ease: 'Quad.easeOut',
        onComplete: () => flash.destroy(),
      });
    }

    // 3. Sparkles on the purchased icon & action button
    const iconWorldX = row.container.x + row.cosmeticIcon.x;
    const iconWorldY = row.container.y;
    spawnSparkleBurst(this, iconWorldX, iconWorldY, { depth: 36, count: 10, radius: 46 });

    const btnWorldX = row.container.x + row.actionZone.x;
    spawnSparkleBurst(this, btnWorldX, row.container.y, { depth: 36, count: 8, radius: 40 });

    // 4. Preview figure (Ship or Josefine & Koko) joyful bounce + sparkle burst + floating badge
    const previewContainer = isShip ? this.previewShip.container : this.previewJosefine.container;
    this.tweens.killTweensOf(previewContainer);
    const pScale = previewContainer.scaleX || 1;
    const pBaseY = previewContainer.y;
    this.tweens.add({
      targets: previewContainer,
      scaleX: pScale * 1.12,
      scaleY: pScale * 1.12,
      y: pBaseY - 10,
      duration: 180,
      yoyo: true,
      ease: 'Back.easeOut',
    });

    spawnSparkleBurst(this, previewContainer.x, pBaseY - 10, {
      depth: 38,
      count: 16,
      radius: 88,
      colors: [0xfef08a, 0xfbbf24, 0x22c55e, 0x38bdf8, 0xffffff],
    });

    const popLabel = this.add
      .text(previewContainer.x, pBaseY - 24, `★ ${itemName}! ★`, {
        fontFamily: FONT_DISPLAY,
        fontSize: '20px',
        color: '#fef08a',
        stroke: '#451a03',
        strokeThickness: 5,
        align: 'center',
      })
      .setOrigin(0.5)
      .setDepth(42)
      .setScale(0.6);

    this.tweens.add({
      targets: popLabel,
      y: pBaseY - 74,
      scaleX: 1.08,
      scaleY: 1.08,
      duration: 240,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.tweens.add({
          targets: popLabel,
          y: pBaseY - 94,
          alpha: 0,
          duration: 620,
          delay: 320,
          ease: 'Quad.easeIn',
          onComplete: () => popLabel.destroy(),
        });
      },
    });
  }

  private applyLayout(w: number, h: number): void {
    const pad = Math.max(10, Math.round(Math.min(w, h) * 0.02));
    const safe = getSafeAreaInsets();
    const padLeft = pad + safe.left;
    const padRight = pad + safe.right;
    const padTop = pad + safe.top;
    const padBottom = pad + safe.bottom;
    const safeW = Math.max(240, w - padLeft - padRight);
    const centerX = padLeft + safeW / 2;

    const isNarrow = w < 720;
    const isPortrait = w < h * 0.98;
    const isShort = h < 480;

    // Sky & Waves
    const bgScale = Math.max(w / 2048, h / 1024);
    this.bg.setPosition(w / 2, h / 2).setScale(bgScale);

    const waveScale = Math.max(0.2, Math.min(0.32, h / 2100));
    this.waves.setPosition(w / 2, h + 6);
    this.waves.setSize(w / waveScale + 64, 640);
    this.waves.tilePositionY = 384;
    this.waves.setScale(waveScale);

    // Top HUD
    const audioW = this.audioControls.width;
    const neededHudW = 116 + 130 + audioW + (isNarrow ? 24 : 330);
    const hudScale = Math.min(isShort ? 0.82 : isNarrow ? 0.88 : 1, Math.max(0.62, safeW / neededHudW));
    const hudY = padTop + 22;
    this.backBtn.setScale(hudScale).setPosition(padLeft + 58 * hudScale, hudY);
    this.audioControls.container
      .setScale(hudScale)
      .setPosition(w - padRight - (audioW / 2) * hudScale, hudY);
    this.coinBadge.container
      .setScale(hudScale)
      .setPosition(w - padRight - (audioW + 71) * hudScale, hudY);

    const pillW = Math.min(safeW, isNarrow ? 280 : 300);
    const pillH = isShort ? 42 : 46;
    const pillY = isNarrow ? padTop + 68 : padTop + 24;
    this.titlePill.clear();
    this.titlePill.fillStyle(0x451a03, 0.9);
    this.titlePill.fillRoundedRect(centerX - pillW / 2, pillY - pillH / 2, pillW, pillH, 16);
    this.titlePill.lineStyle(3, 0xfbbf24, 1);
    this.titlePill.strokeRoundedRect(centerX - pillW / 2, pillY - pillH / 2, pillW, pillH, 16);
    this.titleText.setPosition(centerX, pillY).setFontSize(isNarrow ? '21px' : '25px');

    const topAreaBottom = pillY + pillH / 2 + 10;
    const contentH = h - topAreaBottom - padBottom;

    let prevX: number;
    let prevY: number;
    let prevW: number;
    let prevH: number;
    let catX: number;
    let catY: number;
    let catW: number;
    let catH: number;

    if (isPortrait) {
      prevW = Math.min(safeW, 520);
      prevH = Math.max(155, Math.min(220, contentH * 0.34));
      prevX = centerX;
      prevY = topAreaBottom + prevH / 2;

      catW = prevW;
      catH = Math.max(250, contentH - prevH - 10);
      catX = centerX;
      catY = prevY + prevH / 2 + 10 + catH / 2;
    } else {
      const totalW = Math.min(safeW, 1120);
      const startX = padLeft + (safeW - totalW) / 2;
      prevW = Math.round(totalW * 0.36);
      catW = totalW - prevW - 14;
      prevH = contentH;
      catH = contentH;
      prevX = startX + prevW / 2;
      prevY = topAreaBottom + prevH / 2;
      catX = startX + prevW + 14 + catW / 2;
      catY = prevY;
    }

    // Draw Preview Panel
    this.previewPanel.clear();
    this.previewPanel.fillStyle(0xfffbeb, 0.94);
    this.previewPanel.fillRoundedRect(prevX - prevW / 2, prevY - prevH / 2, prevW, prevH, 22);
    this.previewPanel.lineStyle(4, 0x78350f, 1);
    this.previewPanel.strokeRoundedRect(prevX - prevW / 2, prevY - prevH / 2, prevW, prevH, 22);

    if (isPortrait) {
      const charSize = Math.min(prevH - 30, prevW * 0.4);
      this.previewJosefine.setPosition(prevX - prevW * 0.25, prevY + 4).setDisplaySize(charSize, charSize);
      this.previewShip.setPosition(prevX - prevW * 0.25, prevY + 4).setDisplaySize(charSize * 1.08, charSize * 1.08);
      const tx = prevX + prevW * 0.19;
      this.previewLabel
        .setPosition(tx, prevY - 26)
        .setFontSize('17px')
        .setWordWrapWidth(prevW * 0.5);
      this.previewSubLabel
        .setPosition(tx, prevY + 6)
        .setFontSize('12.5px')
        .setWordWrapWidth(prevW * 0.5);
      this.replayHintText
        .setPosition(tx, prevY + 38)
        .setFontSize('11.5px')
        .setWordWrapWidth(prevW * 0.5);
    } else {
      this.previewLabel
        .setPosition(prevX, prevY - prevH / 2 + 28)
        .setFontSize(isShort ? '17px' : '21px')
        .setWordWrapWidth(prevW - 24);
      this.previewSubLabel
        .setPosition(prevX, prevY - prevH / 2 + 54)
        .setFontSize(isShort ? '12px' : '14px')
        .setWordWrapWidth(prevW - 24);

      const charSize = Math.min(prevW - 36, prevH - 125);
      const charY = prevY + 8;
      this.previewJosefine.setPosition(prevX, charY).setDisplaySize(charSize, charSize);
      this.previewShip.setPosition(prevX, charY).setDisplaySize(charSize * 1.05, charSize * 1.05);

      this.replayHintText
        .setPosition(prevX, prevY + prevH / 2 - 24)
        .setFontSize(isShort ? '11.5px' : '13.5px')
        .setWordWrapWidth(prevW - 28);
    }

    // Draw Catalog Panel
    this.catalogPanel.clear();
    this.catalogPanel.fillStyle(0xfffbeb, 0.96);
    this.catalogPanel.fillRoundedRect(catX - catW / 2, catY - catH / 2, catW, catH, 22);
    this.catalogPanel.lineStyle(4, 0x78350f, 1);
    this.catalogPanel.strokeRoundedRect(catX - catW / 2, catY - catH / 2, catW, catH, 22);

    // Tabs row
    const tabY = catY - catH / 2 + 32;
    const tabScale = Math.min(1, (catW - 36) / 420);
    const tabStep = (catW - 28) / 3;
    this.tabBtns.josefine.setScale(tabScale).setPosition(catX - tabStep, tabY);
    this.tabBtns.parrot.setScale(tabScale).setPosition(catX, tabY);
    this.tabBtns.ship.setScale(tabScale).setPosition(catX + tabStep, tabY);

    // Pagination row at bottom of catalog
    const footerY = catY + catH / 2 - 28;
    const navScale = Math.min(0.92, (catW - 40) / 280);
    this.prevPageBtn.setScale(navScale).setPosition(catX - 96 * navScale, footerY);
    this.pageText.setPosition(catX, footerY).setFontSize(isPortrait ? '15px' : '17px');
    this.nextPageBtn.setScale(navScale).setPosition(catX + 96 * navScale, footerY);

    // Populate and lay out the 4 cards cleanly
    const listTop = tabY + 30;
    const listBottom = footerY - 26;
    const listH = Math.max(160, listBottom - listTop);
    const gapY = 8;
    const cardH = Math.floor((listH - gapY * (this.itemsPerPage - 1)) / this.itemsPerPage);
    const cardW = catW - 28;

    this.layoutCards(catX, listTop, cardW, cardH, gapY);
    this.toastContainer.setPosition(centerX, pillY);
  }

  private layoutCards(catX: number, listTop: number, cardW: number, cardH: number, gapY: number): void {
    const startIdx = this.pageIndex * this.itemsPerPage;

    if (this.activeTab === 'ship') {
      const levels = getLevels();
      const slice = getCargoItems().slice(startIdx, startIdx + this.itemsPerPage);
      this.cards.forEach((row, i) => {
        const cargo = slice[i];
        if (!cargo) {
          row.container.setVisible(false);
          row.onAction = undefined;
          return;
        }
        row.container.setVisible(true);
        const cy = listTop + cardH / 2 + i * (cardH + gapY);
        const owned = gameState.isCargoPurchased(cargo.id);
        const prevCompleted = gameState.isLevelCompleted(cargo.id - 1);
        const canBuyNow = !owned && prevCompleted && gameState.save.totalCoins >= cargo.price;
        const lvl = levels.find((l) => l.id === cargo.id);

        this.renderCardShell(row, catX, cy, cardW, cardH, owned ? 0xecfdf5 : 0xfef3c7, owned ? 0x16a34a : 0xd97706);

        row.cosmeticIcon.setVisible(false);
        row.cargoIcon.setVisible(true);
        row.cargoIcon.setFrame(cargo.iconFrame);
        const iconSize = Math.min(48, cardH - 12);
        row.cargoIcon.setDisplaySize(iconSize, iconSize);

        row.nameText.setText(t(`${cargo.name} (Kap. ${cargo.id})`, `${cargo.name} (Ch. ${cargo.id})`));
        row.descText.setText(cargo.description);
        this.alignCardTexts(row);

        if (owned) {
          this.setCardAction(row, cardW, t('An Bord ✓', 'On Board ✓'), 0x16a34a, 0x14532d, undefined);
        } else if (prevCompleted) {
          const btnFill = canBuyNow ? 0x22c55e : 0xf59e0b;
          const btnBorder = canBuyNow ? 0x14532d : 0x78350f;
          this.setCardAction(row, cardW, `${cargo.price} Gold`, btnFill, btnBorder, () => {
            if (gameState.purchaseCargo(cargo.id)) {
              this.refreshShop();
              this.applyLayout(this.scale.width, this.scale.height);
              this.playPurchaseCelebration(row, cargo.name, true);
              this.showToast(
                t(
                  `${cargo.name} gekauft und sichtbar am Schiff montiert!`,
                  `Bought ${cargo.name} and mounted it on your ship!`
                )
              );
            } else {
              const missing = cargo.price - gameState.save.totalCoins;
              audioManager.playSfx(this, 'sfx_wrong', 0.5);
              this.showToast(
                t(
                  `Es fehlen noch ${missing} Münzen! Spiele ein Level noch mal.`,
                  `You need ${missing} more coins! Replay a level to earn more.`
                )
              );
            }
          });
        } else {
          this.setCardAction(
            row,
            cardW,
            t(`Ab Kap. ${cargo.id - 1}`, `From Ch. ${cargo.id - 1}`),
            0x64748b,
            0x334155,
            () => {
              audioManager.playSfx(this, 'sfx_wrong', 0.5);
              this.showToast(
                t(
                  `Schaffe zuerst Kapitel ${cargo.id - 1} für ${lvl?.islandName ?? 'diese Ladung'}!`,
                  `Complete Chapter ${cargo.id - 1} first to unlock ${lvl?.islandName ?? 'this cargo'}!`
                )
              );
            }
          );
        }
      });
      return;
    }

    const items = this.getItemsForTab();
    const slice = items.slice(startIdx, startIdx + this.itemsPerPage);

    this.cards.forEach((row, i) => {
      const item = slice[i];
      if (!item) {
        row.container.setVisible(false);
        row.onAction = undefined;
        return;
      }
      row.container.setVisible(true);
      const cy = listTop + cardH / 2 + i * (cardH + gapY);
      const owned = gameState.isCosmeticOwned(item.id);
      const equipped = gameState.isCosmeticEquipped(item.id);
      const isBonusExclusive = item.bonusLevelId !== undefined;

      const cardBg = equipped ? 0xdcfce7 : owned ? 0xe0f2fe : isBonusExclusive ? 0xf3e8ff : 0xfef3c7;
      const cardBorder = equipped ? 0x16a34a : owned ? 0x0284c7 : isBonusExclusive ? 0x7c3aed : 0xd97706;
      this.renderCardShell(row, catX, cy, cardW, cardH, cardBg, cardBorder);

      row.cargoIcon.setVisible(false);
      row.cosmeticIcon.setVisible(true);
      const iconSize = Math.min(48, cardH - 14);
      drawCosmeticIcon(row.cosmeticIcon, item.id, iconSize);

      row.nameText.setText(isBonusExclusive ? `★\u00a0${item.name}` : item.name);
      row.descText.setText(formatPirateText(item.description));
      this.alignCardTexts(row);

      if (equipped) {
        this.setCardAction(row, cardW, t('Angelegt ✓', 'Equipped ✓'), 0x16a34a, 0x14532d, () => {
          gameState.toggleEquipCosmetic(item.id);
          audioManager.playSfx(this, 'sfx_click', 0.65);
          this.refreshShop();
          this.applyLayout(this.scale.width, this.scale.height);
          this.showToast(t(`${item.name} abgelegt.`, `Unequipped ${item.name}.`));
        });
      } else if (owned) {
        this.setCardAction(row, cardW, t('Anlegen', 'Equip'), 0x0284c7, 0x0c4a6e, () => {
          gameState.toggleEquipCosmetic(item.id);
          audioManager.playSfx(this, 'sfx_click', 0.7);
          this.refreshShop();
          this.applyLayout(this.scale.width, this.scale.height);
          this.showToast(t(`${item.name} angelegt!`, `Equipped ${item.name}!`));
        });
      } else if (isBonusExclusive) {
        this.setCardAction(
          row,
          cardW,
          t(`Bonus-Insel ${item.bonusLevelId}`, `Bonus Island ${item.bonusLevelId}`),
          0x7c3aed,
          0x4c1d95,
          () => {
            audioManager.playSfx(this, 'sfx_click', 0.6);
            const bStory = getBonusStories().find((b) => b.levelId === item.bonusLevelId);
            const bName = bStory
              ? bStory.bonusIslandName
              : t(`Bonus-Insel ${item.bonusLevelId}`, `Bonus Island ${item.bonusLevelId}`);
            this.showToast(
              t(
                `Exklusiv! Gewinne die Bonus-Insel „${bName}“ (Insel ${item.bonusLevelId}).`,
                `Exclusive! Win the Bonus Island “${bName}” (Island ${item.bonusLevelId}).`
              )
            );
          }
        );
      } else {
        const canAfford = gameState.save.totalCoins >= item.price;
        this.setCardAction(
          row,
          cardW,
          `${item.price} Gold`,
          canAfford ? 0x22c55e : 0xf59e0b,
          canAfford ? 0x14532d : 0x78350f,
          () => {
            if (gameState.purchaseCosmetic(item.id)) {
              this.refreshShop();
              this.applyLayout(this.scale.width, this.scale.height);
              this.playPurchaseCelebration(row, item.name, false);
              this.showToast(
                t(
                  `${item.name} gekauft und gleich angelegt!`,
                  `Bought and equipped ${item.name}!`
                )
              );
            } else {
              const missing = item.price - gameState.save.totalCoins;
              audioManager.playSfx(this, 'sfx_wrong', 0.5);
              this.showToast(
                t(
                  `Es fehlen noch ${missing} Goldmünzen – spiele ein Level noch mal!`,
                  `You need ${missing} more gold coins — replay a level!`
                )
              );
            }
          }
        );
      }
    });
  }

  private renderCardShell(
    row: ShopCardRow,
    cx: number,
    cy: number,
    w: number,
    h: number,
    fillColor: number,
    borderColor: number
  ): void {
    row.container.setPosition(cx, cy);
    row.bg.setData('cardW', w);
    row.bg.setData('cardH', h);
    row.bg.clear();
    row.bg.fillStyle(fillColor, 1);
    row.bg.fillRoundedRect(-w / 2, -h / 2, w, h, 14);
    row.bg.lineStyle(2.5, borderColor, 1);
    row.bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 14);

    const iconBoxSize = Math.min(54, h - 10);
    const iconX = -w / 2 + iconBoxSize * 0.5 + 10;
    row.iconBg.clear();
    row.iconBg.fillStyle(0xfffbeb, 1);
    row.iconBg.fillRoundedRect(iconX - iconBoxSize / 2, -iconBoxSize / 2, iconBoxSize, iconBoxSize, 12);
    row.iconBg.lineStyle(2, 0x78350f, 0.8);
    row.iconBg.strokeRoundedRect(iconX - iconBoxSize / 2, -iconBoxSize / 2, iconBoxSize, iconBoxSize, 12);

    row.cosmeticIcon.setPosition(iconX, 0);
    row.cargoIcon.setPosition(iconX, 0);

    const btnW = Math.min(118, Math.max(94, w * 0.24));
    const textLeft = iconX + iconBoxSize / 2 + 12;
    const textRight = w / 2 - btnW - 18;
    const availW = Math.max(100, textRight - textLeft);

    const isCompact = h < 66 || w < 380;
    row.nameText
      .setFontSize(isCompact ? '14.5px' : '17px')
      .setWordWrapWidth(availW);
    row.descText
      .setFontSize(isCompact ? '11px' : '13px')
      .setWordWrapWidth(availW);
    row.container.setData('cardTextLayout', { textLeft, availW, h, isCompact });
  }

  private alignCardTexts(row: ShopCardRow): void {
    const meta = row.container.getData('cardTextLayout') as
      | { textLeft: number; availW: number; h: number; isCompact: boolean }
      | undefined;
    if (!meta) return;
    let nameSize = meta.isCompact ? 14.5 : 17;
    row.nameText.setFontSize(`${nameSize}px`);
    while (row.nameText.height > (meta.isCompact ? 22 : 25) && nameSize > 11.5) {
      nameSize -= 0.5;
      row.nameText.setFontSize(`${nameSize}px`);
    }
    let descSize = meta.isCompact ? 11 : 13;
    row.descText.setFontSize(`${descSize}px`);
    while (row.nameText.height + 3 + row.descText.height > meta.h - 8 && descSize > 9.5) {
      descSize -= 0.5;
      row.descText.setFontSize(`${descSize}px`);
    }
    const gap = 3;
    const totalH = row.nameText.height + gap + row.descText.height;
    const topY = -totalH / 2;
    row.nameText.setPosition(meta.textLeft, topY + row.nameText.height / 2);
    row.descText.setPosition(meta.textLeft, topY + row.nameText.height + gap + row.descText.height / 2);
  }

  private setCardAction(
    row: ShopCardRow,
    cardW: number,
    label: string,
    fill: number,
    border: number,
    onAction?: () => void
  ): void {
    row.onAction = onAction;
    const btnW = Math.min(118, Math.max(94, cardW * 0.24));
    const btnH = 40;
    const bx = cardW / 2 - btnW / 2 - 10;

    row.actionBg.clear();
    row.actionBg.fillStyle(fill, 1);
    row.actionBg.fillRoundedRect(bx - btnW / 2, -btnH / 2, btnW, btnH, 12);
    row.actionBg.lineStyle(2.5, border, 1);
    row.actionBg.strokeRoundedRect(bx - btnW / 2, -btnH / 2, btnW, btnH, 12);

    row.actionText.setPosition(bx, 0).setText(label);
    let btnFontSize = label.length > 11 ? 13 : label.length > 9 ? 14 : 15;
    row.actionText.setFontSize(`${btnFontSize}px`);
    while (row.actionText.width > btnW - 10 && btnFontSize > 10) {
      btnFontSize -= 0.5;
      row.actionText.setFontSize(`${btnFontSize}px`);
    }
    row.actionZone.setPosition(bx, 0).setSize(btnW, btnH);
  }
}
