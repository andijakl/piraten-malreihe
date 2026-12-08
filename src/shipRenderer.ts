import Phaser from 'phaser';
import { gameState } from './gameState';

export interface ShipVisualOptions {
  animated?: boolean;
  depth?: number;
  showCannon?: boolean;
}

/**
 * Renders Josefine's pirate ship inside a normalized 512x512 coordinate space (origin 0.5, 0.5)
 * with every purchased cargo/ship upgrade (ids 2..10) visibly drawn on deck, hull, sails, and masts!
 */
export class ShipVisual {
  public readonly container: Phaser.GameObjects.Container;
  public readonly sprite: Phaser.GameObjects.Sprite | Phaser.GameObjects.Image;
  private readonly backGfx: Phaser.GameObjects.Graphics;
  private readonly frontGfx: Phaser.GameObjects.Graphics;
  private readonly cannonContainer?: Phaser.GameObjects.Container;
  private readonly sceneRef: Phaser.Scene;

  constructor(scene: Phaser.Scene, x: number, y: number, opts?: ShipVisualOptions) {
    this.sceneRef = scene;
    this.container = scene.add.container(x, y);
    if (opts?.depth !== undefined) {
      this.container.setDepth(opts.depth);
    }

    this.backGfx = scene.add.graphics();
    this.frontGfx = scene.add.graphics();

    if (opts?.animated === false) {
      this.sprite = scene.add.image(0, 0, 'pirate_ship').setOrigin(0.5);
    } else {
      const sp = scene.add.sprite(0, 0, 'ship_sail_sheet').setOrigin(0.5);
      sp.play('ship_sail');
      this.sprite = sp;
    }

    this.container.add([this.backGfx, this.sprite, this.frontGfx]);

    if (opts?.showCannon) {
      this.cannonContainer = scene.add.container(104, 134);
      const cannonGfx = scene.add.graphics();
      const outline = 0x1e293b;
      // Wooden carriage wheel
      cannonGfx.lineStyle(4, 0x451a03, 1);
      cannonGfx.fillStyle(0x92400e, 1);
      cannonGfx.fillRoundedRect(-24, 2, 42, 18, 5);
      cannonGfx.strokeRoundedRect(-24, 2, 42, 18, 5);
      cannonGfx.fillStyle(0x78350f, 1);
      cannonGfx.fillCircle(-12, 18, 12);
      cannonGfx.strokeCircle(-12, 18, 12);
      cannonGfx.fillCircle(10, 18, 12);
      cannonGfx.strokeCircle(10, 18, 12);
      // Heavy iron cannon barrel with golden brass bands
      cannonGfx.lineStyle(4, outline, 1);
      cannonGfx.fillStyle(0x334155, 1);
      cannonGfx.beginPath();
      cannonGfx.moveTo(-26, -12);
      cannonGfx.lineTo(44, -20);
      cannonGfx.lineTo(46, 2);
      cannonGfx.lineTo(-26, 6);
      cannonGfx.closePath();
      cannonGfx.fillPath();
      cannonGfx.strokePath();
      // Brass reinforcement rings & muzzle rim
      cannonGfx.fillStyle(0xfbbf24, 1);
      cannonGfx.fillRect(-10, -13, 8, 18);
      cannonGfx.fillRect(14, -16, 8, 19);
      cannonGfx.fillRoundedRect(40, -23, 10, 28, 4);
      cannonGfx.strokeRoundedRect(40, -23, 10, 28, 4);
      // Rear cascabel knob
      cannonGfx.fillStyle(0x475569, 1);
      cannonGfx.fillCircle(-30, -3, 7);
      cannonGfx.strokeCircle(-30, -3, 7);

      this.cannonContainer.add(cannonGfx);
      this.container.add(this.cannonContainer);
    }

    this.refreshUpgrades();
  }

  public getCannonMuzzleWorldPos(): { x: number; y: number } {
    const s = this.container.scaleX || 1;
    if (!this.cannonContainer) {
      return { x: this.container.x + 120 * s, y: this.container.y + 120 * s };
    }
    const rot = this.cannonContainer.rotation;
    const muzzleLocalX = 50;
    const muzzleLocalY = -9;
    const rx = muzzleLocalX * Math.cos(rot) - muzzleLocalY * Math.sin(rot);
    const ry = muzzleLocalX * Math.sin(rot) + muzzleLocalY * Math.cos(rot);
    return {
      x: this.container.x + (this.cannonContainer.x + rx) * s,
      y: this.container.y + (this.cannonContainer.y + ry) * s,
    };
  }

  public aimCannonAt(worldX: number, worldY: number): void {
    if (!this.cannonContainer) return;
    const s = this.container.scaleX || 1;
    const baseX = this.container.x + this.cannonContainer.x * s;
    const baseY = this.container.y + this.cannonContainer.y * s;
    const angle = Math.atan2(worldY - baseY, worldX - baseX);
    this.cannonContainer.rotation = Phaser.Math.Clamp(angle * 0.38, -0.35, 0.45);
  }

  public triggerCannonRecoil(): void {
    if (!this.cannonContainer) return;
    this.sceneRef.tweens.killTweensOf(this.cannonContainer);
    this.cannonContainer.x = 104;
    this.sceneRef.tweens.add({
      targets: this.cannonContainer,
      x: 84,
      duration: 75,
      yoyo: true,
      ease: 'Quad.easeOut',
    });
  }

  public setPosition(x: number, y: number): this {
    this.container.setPosition(x, y);
    return this;
  }

  public setScale(s: number): this {
    this.container.setScale(s);
    return this;
  }

  public setDisplaySize(w: number, h: number): this {
    const s = Math.min(w, h) / 512;
    this.container.setScale(s);
    return this;
  }

  public setVisible(v: boolean): this {
    this.container.setVisible(v);
    return this;
  }

  public get x(): number {
    return this.container.x;
  }

  public get y(): number {
    return this.container.y;
  }

  /**
   * Draws all purchased ship upgrades (ids 2..10) in 512x512 center-origin coordinates.
   */
  public refreshUpgrades(overridePurchased?: number[]): void {
    const purchased = new Set(overridePurchased ?? gameState.save.purchasedCargo);
    this.backGfx.clear();
    this.frontGfx.clear();

    const outline = 0x451a03;

    // id 4: Segeltuch -> Vibrant turquoise-and-gold pennant on rear mast + golden sail trim & ribbon
    if (purchased.has(4)) {
      // Fluttering royal blue & gold rear pennant
      this.backGfx.lineStyle(4, outline, 1);
      this.backGfx.fillStyle(0x0284c7, 1);
      this.backGfx.beginPath();
      this.backGfx.moveTo(-114, -52);
      this.backGfx.lineTo(-170, -64);
      this.backGfx.lineTo(-154, -48);
      this.backGfx.lineTo(-172, -32);
      this.backGfx.lineTo(-114, -36);
      this.backGfx.closePath();
      this.backGfx.fillPath();
      this.backGfx.strokePath();

      // Gold stripe on pennant
      this.backGfx.fillStyle(0xfbbf24, 1);
      this.backGfx.fillRect(-156, -51, 38, 6);

      // Decorative red & gold trim stripes on top sail & front jib sail
      this.frontGfx.lineStyle(4.5, 0xdc2626, 0.92);
      this.frontGfx.beginPath();
      this.frontGfx.moveTo(-36, -60);
      this.frontGfx.lineTo(28, -58);
      this.frontGfx.moveTo(64, -18);
      this.frontGfx.lineTo(132, 62);
      this.frontGfx.strokePath();

      this.frontGfx.lineStyle(3, 0xfbbf24, 1);
      this.frontGfx.beginPath();
      this.frontGfx.moveTo(-36, -54);
      this.frontGfx.lineTo(28, -52);
      this.frontGfx.moveTo(68, -8);
      this.frontGfx.lineTo(126, 62);
      this.frontGfx.strokePath();
    }

    // id 8: Fernrohr -> Wooden crow's nest lookout basket near top of mainmast + shiny brass spyglass!
    if (purchased.has(8)) {
      const cx = -14;
      const cy = -74;
      this.frontGfx.lineStyle(4, outline, 1);
      this.frontGfx.fillStyle(0x92400e, 1);
      this.frontGfx.fillRoundedRect(cx - 26, cy - 16, 52, 24, 6);
      this.frontGfx.strokeRoundedRect(cx - 26, cy - 16, 52, 24, 6);
      // Gold rim on crow's nest
      this.frontGfx.fillStyle(0xfbbf24, 1);
      this.frontGfx.fillRoundedRect(cx - 29, cy - 20, 58, 8, 4);
      this.frontGfx.strokeRoundedRect(cx - 29, cy - 20, 58, 8, 4);

      // Brass spyglass pointing forward-right
      this.frontGfx.fillStyle(0xf59e0b, 1);
      this.frontGfx.beginPath();
      this.frontGfx.moveTo(cx + 10, cy - 18);
      this.frontGfx.lineTo(cx + 46, cy - 30);
      this.frontGfx.lineTo(cx + 49, cy - 20);
      this.frontGfx.lineTo(cx + 13, cy - 9);
      this.frontGfx.closePath();
      this.frontGfx.fillPath();
      this.frontGfx.strokePath();
      this.frontGfx.fillStyle(0x7dd3fc, 1);
      this.frontGfx.fillCircle(cx + 48, cy - 25, 5);
    }

    // id 6: Planken & Hammer -> Reinforced dark-mahogany hull armor planks & shiny brass rivets along hull
    if (purchased.has(6)) {
      this.frontGfx.lineStyle(4, outline, 1);
      this.frontGfx.fillStyle(0x78350f, 1);
      this.frontGfx.beginPath();
      this.frontGfx.moveTo(-124, 152);
      this.frontGfx.lineTo(106, 152);
      this.frontGfx.lineTo(94, 174);
      this.frontGfx.lineTo(-118, 174);
      this.frontGfx.closePath();
      this.frontGfx.fillPath();
      this.frontGfx.strokePath();

      // Brass rivets
      this.frontGfx.fillStyle(0xfbbf24, 1);
      for (let rx = -104; rx <= 88; rx += 32) {
        this.frontGfx.fillCircle(rx, 163, 4.5);
        this.frontGfx.strokeCircle(rx, 163, 4.5);
      }
    }

    // id 3: Holz-Ruder -> Three sturdy carved wooden oars mounted along the hull side
    if (purchased.has(3)) {
      this.frontGfx.lineStyle(3.5, outline, 1);
      const oarXs = [-72, -16, 40];
      for (const ox of oarXs) {
        // Oar shaft going down-left into water
        this.frontGfx.fillStyle(0xd97706, 1);
        this.frontGfx.beginPath();
        this.frontGfx.moveTo(ox, 158);
        this.frontGfx.lineTo(ox - 24, 218);
        this.frontGfx.lineTo(ox - 14, 222);
        this.frontGfx.lineTo(ox + 9, 160);
        this.frontGfx.closePath();
        this.frontGfx.fillPath();
        this.frontGfx.strokePath();

        // Oar paddle blade
        this.frontGfx.fillStyle(0xb45309, 1);
        this.frontGfx.fillEllipse(ox - 22, 222, 20, 10);
        this.frontGfx.strokeEllipse(ox - 22, 222, 20, 10);

        // Brass oarlock
        this.frontGfx.fillStyle(0xfbbf24, 1);
        this.frontGfx.fillCircle(ox + 4, 159, 5);
        this.frontGfx.strokeCircle(ox + 4, 159, 5);
      }
    }

    // id 2: Proviantkiste -> Stacked crate of bright red apples & golden baguettes on the mid/fore deck
    if (purchased.has(2)) {
      const px = 78;
      const py = 128;
      this.frontGfx.lineStyle(3.5, outline, 1);
      // Apples & bread peeking out of crate
      this.frontGfx.fillStyle(0xef4444, 1);
      this.frontGfx.fillCircle(px - 10, py - 14, 9);
      this.frontGfx.strokeCircle(px - 10, py - 14, 9);
      this.frontGfx.fillCircle(px + 2, py - 16, 9);
      this.frontGfx.strokeCircle(px + 2, py - 16, 9);
      this.frontGfx.fillStyle(0xf59e0b, 1);
      this.frontGfx.fillEllipse(px + 14, py - 18, 12, 22);
      this.frontGfx.strokeEllipse(px + 14, py - 18, 12, 22);

      // Wooden crate box
      this.frontGfx.fillStyle(0xb45309, 1);
      this.frontGfx.fillRoundedRect(px - 22, py - 12, 46, 30, 5);
      this.frontGfx.strokeRoundedRect(px - 22, py - 12, 46, 30, 5);
      this.frontGfx.lineStyle(2.5, outline, 1);
      this.frontGfx.beginPath();
      this.frontGfx.moveTo(px - 22, py - 2);
      this.frontGfx.lineTo(px + 24, py - 2);
      this.frontGfx.moveTo(px - 22, py + 8);
      this.frontGfx.lineTo(px + 24, py + 8);
      this.frontGfx.strokePath();
    }

    // id 5: Goldkompass -> Gleaming golden binnacle compass stand on the stern deck
    if (purchased.has(5)) {
      const kx = -94;
      const ky = 118;
      this.frontGfx.lineStyle(3.5, outline, 1);
      this.frontGfx.fillStyle(0x92400e, 1);
      this.frontGfx.fillRoundedRect(kx - 10, ky - 4, 20, 22, 4);
      this.frontGfx.strokeRoundedRect(kx - 10, ky - 4, 20, 22, 4);
      this.frontGfx.fillStyle(0xfbbf24, 1);
      this.frontGfx.fillCircle(kx, ky - 14, 16);
      this.frontGfx.strokeCircle(kx, ky - 14, 16);
      this.frontGfx.fillStyle(0x38bdf8, 1);
      this.frontGfx.fillCircle(kx, ky - 14, 10);
      this.frontGfx.fillStyle(0xef4444, 1);
      this.frontGfx.fillTriangle(kx, ky - 22, kx - 4, ky - 14, kx + 4, ky - 14);
    }

    // id 7: Alte Seekarte -> Unfurled parchment map scroll on a stand at the stern railing
    if (purchased.has(7)) {
      const mx = -142;
      const my = 104;
      this.frontGfx.lineStyle(3.5, outline, 1);
      this.frontGfx.fillStyle(0xfef3c7, 1);
      this.frontGfx.fillRoundedRect(mx - 20, my - 18, 40, 28, 5);
      this.frontGfx.strokeRoundedRect(mx - 20, my - 18, 40, 28, 5);
      // Scroll rolls
      this.frontGfx.fillStyle(0xfde68a, 1);
      this.frontGfx.fillRoundedRect(mx - 24, my - 20, 8, 32, 4);
      this.frontGfx.strokeRoundedRect(mx - 24, my - 20, 8, 32, 4);
      this.frontGfx.fillRoundedRect(mx + 16, my - 20, 8, 32, 4);
      this.frontGfx.strokeRoundedRect(mx + 16, my - 20, 8, 32, 4);
      // Red X mark on map
      this.frontGfx.lineStyle(3, 0xef4444, 1);
      this.frontGfx.beginPath();
      this.frontGfx.moveTo(mx - 6, my - 10);
      this.frontGfx.lineTo(mx + 6, my + 2);
      this.frontGfx.moveTo(mx + 6, my - 10);
      this.frontGfx.lineTo(mx - 6, my + 2);
      this.frontGfx.strokePath();
    }

    // id 9: Sturmlaterne -> Warm glowing golden storm lanterns on bowsprit & stern!
    if (purchased.has(9)) {
      const lanterns = [
        { x: 194, y: 112 }, // hanging from bowsprit tip
        { x: -168, y: 116 }, // hanging from stern rail
      ];
      for (const l of lanterns) {
        // Soft warm glow halo
        this.frontGfx.fillStyle(0xfef08a, 0.34);
        this.frontGfx.fillCircle(l.x, l.y + 8, 28);
        this.frontGfx.fillStyle(0xfbbf24, 0.22);
        this.frontGfx.fillCircle(l.x, l.y + 8, 40);

        // Rope/chain
        this.frontGfx.lineStyle(3, outline, 1);
        this.frontGfx.beginPath();
        this.frontGfx.moveTo(l.x, l.y - 12);
        this.frontGfx.lineTo(l.x, l.y - 2);
        this.frontGfx.strokePath();

        // Lantern housing
        this.frontGfx.fillStyle(0xd97706, 1);
        this.frontGfx.fillRoundedRect(l.x - 11, l.y - 2, 22, 24, 5);
        this.frontGfx.strokeRoundedRect(l.x - 11, l.y - 2, 22, 24, 5);
        // Bright lantern flame glass
        this.frontGfx.fillStyle(0xfef08a, 1);
        this.frontGfx.fillRoundedRect(l.x - 7, l.y + 2, 14, 15, 3);
      }
    }

    // id 10: Eisenanker -> Heavy dark-iron anchor with thick chain at bow + golden figurehead crest!
    if (purchased.has(10)) {
      const ax = 136;
      const ay = 176;
      // Golden figurehead crest mounted right on bow prow
      this.frontGfx.lineStyle(3.5, outline, 1);
      this.frontGfx.fillStyle(0xfbbf24, 1);
      this.frontGfx.fillTriangle(148, 126, 174, 118, 160, 146);
      this.frontGfx.strokeTriangle(148, 126, 174, 118, 160, 146);
      this.frontGfx.fillStyle(0xef4444, 1);
      this.frontGfx.fillCircle(159, 129, 5);

      // Heavy iron chain & anchor
      this.frontGfx.lineStyle(4, 0x334155, 1);
      this.frontGfx.beginPath();
      this.frontGfx.moveTo(136, 148);
      this.frontGfx.lineTo(ax, ay - 12);
      this.frontGfx.strokePath();

      this.frontGfx.lineStyle(3.5, outline, 1);
      this.frontGfx.fillStyle(0x475569, 1);
      this.frontGfx.fillRect(ax - 4, ay - 16, 8, 34);
      this.frontGfx.strokeRect(ax - 4, ay - 16, 8, 34);
      this.frontGfx.fillRect(ax - 14, ay - 10, 28, 6);
      this.frontGfx.strokeRect(ax - 14, ay - 10, 28, 6);
      this.frontGfx.lineStyle(6, 0x334155, 1);
      this.frontGfx.beginPath();
      this.frontGfx.arc(ax, ay + 6, 18, 0.25, Math.PI - 0.25);
      this.frontGfx.strokePath();
      this.frontGfx.fillStyle(0x94a3b8, 1);
      this.frontGfx.fillCircle(ax, ay - 18, 6);
      this.frontGfx.strokeCircle(ax, ay - 18, 6);
    }
  }
}
