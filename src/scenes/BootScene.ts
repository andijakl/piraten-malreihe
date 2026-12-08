import Phaser from 'phaser';
import { audioManager } from '../audio';
import { gameState } from '../gameState';
import { loadSaveData, registerAutoSave } from '../platform';
import { FONT_DISPLAY } from '../uiHelpers';

export class BootScene extends Phaser.Scene {
  private fontsReady = false;
  private saveReady = false;
  private assetsReady = false;
  private launched = false;

  constructor() {
    super({ key: 'BootScene' });
  }

  public preload(): void {
    const { width, height } = this.scale;
    const cx = width / 2;
    const cy = height / 2;

    const bg = this.add.graphics();
    bg.fillGradientStyle(0x0284c7, 0x0284c7, 0x0e7490, 0x0e7490, 1);
    bg.fillRect(0, 0, width, height);

    const loadingText = this.add
      .text(cx, cy - 36, 'Das Piratenschiff wird beladen...', {
        fontFamily: FONT_DISPLAY,
        fontSize: '28px',
        color: '#fef3c7',
        stroke: '#451a03',
        strokeThickness: 6,
      })
      .setOrigin(0.5);

    const barW = Math.min(340, width * 0.72);
    const barH = 26;
    const barBg = this.add.graphics();
    barBg.fillStyle(0x451a03, 0.85);
    barBg.fillRoundedRect(cx - barW / 2, cy, barW, barH, 13);
    barBg.lineStyle(3, 0xfbbf24, 1);
    barBg.strokeRoundedRect(cx - barW / 2, cy, barW, barH, 13);

    const barFill = this.add.graphics();

    this.load.on('progress', (val: number) => {
      barFill.clear();
      barFill.fillStyle(0xfbbf24, 1);
      const fillW = Math.max(12, (barW - 8) * val);
      barFill.fillRoundedRect(cx - barW / 2 + 4, cy + 4, fillW, barH - 8, 9);
    });

    this.load.on('complete', () => {
      loadingText.setText('Leinen los!');
      this.assetsReady = true;
      this.tryLaunch();
    });

    // Backgrounds
    this.load.image('ocean_sky', 'assets/backgrounds/ocean_sky.png');
    this.load.image('treasure_map', 'assets/backgrounds/treasure_map.png');
    this.load.image('ocean_waves', 'assets/backgrounds/ocean_waves.png');

    // Static sprites
    this.load.image('josefine', 'assets/sprites/josefine.png');
    this.load.image('pirate_ship', 'assets/sprites/pirate_ship.png');
    this.load.image('treasure_island', 'assets/sprites/treasure_island.png');
    this.load.image('wooden_barrel', 'assets/sprites/wooden_barrel.png');
    this.load.image('gold_coin', 'assets/sprites/gold_coin.png');
    this.load.image('wood_plank_banner', 'assets/sprites/wood_plank_banner.png');
    this.load.image('star_badge', 'assets/sprites/star_badge.png');
    this.load.image('lock_icon', 'assets/sprites/lock_icon.png');
    this.load.image('map_island', 'assets/sprites/map_island.png');
    this.load.image('message_bottle', 'assets/sprites/message_bottle.png');

    // Spritesheets
    this.load.spritesheet('cargo_items', 'assets/sprites/cargo_items_4x4.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.spritesheet('treasure_chest', 'assets/sprites/treasure_chest_states_2x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.spritesheet('josefine_cheer_sheet', 'assets/sprites/josefine_cheer_8x4.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.spritesheet('ship_sail_sheet', 'assets/sprites/pirate_ship_sail_8x4.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.spritesheet('coin_spin_sheet', 'assets/sprites/gold_coin_spin_8x4.png', {
      frameWidth: 256,
      frameHeight: 256,
    });

    // Audio
    this.load.audio('pirate_theme', 'assets/audio/pirate_theme.mp3');
    this.load.audio('pirate_harbor', 'assets/audio/pirate_harbor.mp3');
    this.load.audio('pirate_market', 'assets/audio/pirate_market.mp3');
    this.load.audio('pirate_voyage', 'assets/audio/pirate_voyage.mp3');
    this.load.audio('pirate_puzzle', 'assets/audio/pirate_puzzle.mp3');
    this.load.audio('pirate_bonus', 'assets/audio/pirate_bonus.mp3');
    this.load.audio('sfx_click', 'assets/audio/sfx_click.wav');
    this.load.audio('sfx_click_2', 'assets/audio/sfx_click_2.wav');
    this.load.audio('sfx_click_3', 'assets/audio/sfx_click_3.wav');
    this.load.audio('sfx_correct', 'assets/audio/sfx_correct.wav');
    this.load.audio('sfx_correct_2', 'assets/audio/sfx_correct_2.wav');
    this.load.audio('sfx_correct_3', 'assets/audio/sfx_correct_3.wav');
    this.load.audio('sfx_wrong', 'assets/audio/sfx_wrong.wav');
    this.load.audio('sfx_wrong_2', 'assets/audio/sfx_wrong_2.wav');
    this.load.audio('sfx_wrong_3', 'assets/audio/sfx_wrong_3.wav');
    this.load.audio('sfx_cannon', 'assets/audio/sfx_cannon.wav');
    this.load.audio('sfx_cannon_2', 'assets/audio/sfx_cannon_2.wav');
    this.load.audio('sfx_cannon_3', 'assets/audio/sfx_cannon_3.wav');
    this.load.audio('sfx_splash_1', 'assets/audio/sfx_splash_1.wav');
    this.load.audio('sfx_splash_2', 'assets/audio/sfx_splash_2.wav');
    this.load.audio('sfx_coin_1', 'assets/audio/sfx_coin_1.wav');
    this.load.audio('sfx_coin_2', 'assets/audio/sfx_coin_2.wav');
    this.load.audio('sfx_coin_3', 'assets/audio/sfx_coin_3.wav');
    this.load.audio('sfx_purchase_1', 'assets/audio/sfx_purchase_1.wav');
    this.load.audio('sfx_purchase_2', 'assets/audio/sfx_purchase_2.wav');
    this.load.audio('sfx_fanfare', 'assets/audio/sfx_fanfare.wav');
    this.load.audio('sfx_fanfare_2', 'assets/audio/sfx_fanfare_2.wav');

    // Load fonts and save data concurrently
    if (document.fonts && document.fonts.ready) {
      Promise.race([
        document.fonts.ready,
        new Promise<void>((resolve) => setTimeout(resolve, 600)),
      ]).then(() => {
        this.fontsReady = true;
        this.tryLaunch();
      });
    } else {
      this.fontsReady = true;
    }

    loadSaveData().then((save) => {
      gameState.applyLoadedSave(save);
      registerAutoSave(() => gameState.save);
      this.saveReady = true;
      this.tryLaunch();
    });
  }

  public create(): void {
    this.createAnimations();
    this.assetsReady = true;
    this.tryLaunch();
  }

  private createAnimations(): void {
    if (!this.anims.exists('josefine_cheer')) {
      this.anims.create({
        key: 'josefine_cheer',
        frames: this.anims.generateFrameNumbers('josefine_cheer_sheet', { start: 0, end: 23 }),
        frameRate: 10,
        repeat: -1,
      });
    }
    if (!this.anims.exists('ship_sail')) {
      this.anims.create({
        key: 'ship_sail',
        frames: this.anims.generateFrameNumbers('ship_sail_sheet', { start: 0, end: 27 }),
        frameRate: 10,
        repeat: -1,
      });
    }
    if (!this.anims.exists('coin_spin')) {
      this.anims.create({
        key: 'coin_spin',
        frames: this.anims.generateFrameNumbers('coin_spin_sheet', { start: 0, end: 27 }),
        frameRate: 14,
        repeat: -1,
      });
    }
  }

  private tryLaunch(): void {
    if (this.launched || !this.assetsReady || !this.fontsReady || !this.saveReady) {
      return;
    }
    this.launched = true;
    this.scene.start('TitleScene');
  }
}
