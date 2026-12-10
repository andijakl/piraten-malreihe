import Phaser from 'phaser';

export interface TreasureCelebrationOptions {
  depth?: number;
  intensity?: 'medium' | 'high';
  radius?: number;
}

export interface BottleCelebrationOptions {
  depth?: number;
  variant?: 'open' | 'reward';
  radius?: number;
}

const GOLD_STAR_COLORS = [0xfef08a, 0xfbbf24, 0xfde047, 0xffffff, 0xf59e0b];
const GEM_COLORS: Array<{ body: number; highlight: number; edge: number }> = [
  { body: 0xf43f5e, highlight: 0xfecdd3, edge: 0x9f1239 }, // Ruby
  { body: 0x34d399, highlight: 0xd1fae5, edge: 0x065f46 }, // Emerald
  { body: 0x38bdf8, highlight: 0xe0f2fe, edge: 0x075985 }, // Sapphire
  { body: 0xc084fc, highlight: 0xf3e8ff, edge: 0x6b21a8 }, // Amethyst
  { body: 0xfbbf24, highlight: 0xfef9c3, edge: 0x92400e }, // Topaz
];
const BOTTLE_SPARKLE_COLORS = [0xfef08a, 0xffffff, 0x7dd3fc, 0x38bdf8, 0xfbbf24, 0x6ee7b7];

function isSceneAlive(scene: Phaser.Scene): boolean {
  return Boolean(scene && scene.sys && scene.sys.isActive());
}

function drawFourPointStar(gfx: Phaser.GameObjects.Graphics, size: number, color: number): void {
  const inner = size * 0.34;
  gfx.fillStyle(color, 1);
  gfx.fillTriangle(0, -size, inner, 0, -inner, 0);
  gfx.fillTriangle(0, size, inner, 0, -inner, 0);
  gfx.fillTriangle(-size, 0, 0, -inner, 0, inner);
  gfx.fillTriangle(size, 0, 0, -inner, 0, inner);
  // Crisp bright center core
  gfx.fillStyle(0xffffff, 0.9);
  gfx.fillCircle(0, 0, Math.max(1.4, size * 0.22));
}

function drawFivePointStar(gfx: Phaser.GameObjects.Graphics, outerR: number, color: number): void {
  const innerR = outerR * 0.44;
  const pts: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push({ x: Math.cos(angle) * r, y: Math.sin(angle) * r });
  }
  gfx.fillStyle(color, 1);
  gfx.beginPath();
  gfx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) {
    gfx.lineTo(pts[i].x, pts[i].y);
  }
  gfx.closePath();
  gfx.fillPath();
  gfx.lineStyle(1.2, 0xffffff, 0.75);
  gfx.strokePath();
}

function drawFacetedGem(
  gfx: Phaser.GameObjects.Graphics,
  size: number,
  palette: { body: number; highlight: number; edge: number }
): void {
  const w = size * 0.78;
  const h = size;
  gfx.fillStyle(palette.body, 1);
  gfx.beginPath();
  gfx.moveTo(0, -h);
  gfx.lineTo(w, -h * 0.24);
  gfx.lineTo(w * 0.62, h);
  gfx.lineTo(-w * 0.62, h);
  gfx.lineTo(-w, -h * 0.24);
  gfx.closePath();
  gfx.fillPath();

  // Upper bright facet
  gfx.fillStyle(palette.highlight, 0.85);
  gfx.fillTriangle(0, -h * 0.86, w * 0.66, -h * 0.22, -w * 0.66, -h * 0.22);

  // Subtle dark border for readability on light parchment modals
  gfx.lineStyle(1.4, palette.edge, 0.9);
  gfx.beginPath();
  gfx.moveTo(0, -h);
  gfx.lineTo(w, -h * 0.24);
  gfx.lineTo(w * 0.62, h);
  gfx.lineTo(-w * 0.62, h);
  gfx.lineTo(-w, -h * 0.24);
  gfx.closePath();
  gfx.strokePath();
}

function drawGlowMote(gfx: Phaser.GameObjects.Graphics, radius: number, color: number): void {
  gfx.fillStyle(color, 0.25);
  gfx.fillCircle(0, 0, radius * 2.1);
  gfx.fillStyle(color, 0.65);
  gfx.fillCircle(0, 0, radius * 1.15);
  gfx.fillStyle(0xffffff, 0.95);
  gfx.fillCircle(0, 0, radius * 0.52);
}

function drawSeaBubble(gfx: Phaser.GameObjects.Graphics, radius: number): void {
  gfx.fillStyle(0x7dd3fc, 0.22);
  gfx.fillCircle(0, 0, radius);
  gfx.lineStyle(1.8, 0xe0f2fe, 0.88);
  gfx.strokeCircle(0, 0, radius);
  // Crisp specular glint
  gfx.fillStyle(0xffffff, 0.92);
  gfx.fillCircle(-radius * 0.34, -radius * 0.34, Math.max(1.3, radius * 0.25));
}

function spawnRadialGlowAndRings(
  scene: Phaser.Scene,
  x: number,
  y: number,
  depth: number,
  primaryColor: number,
  secondaryColor: number,
  maxRadius: number
): void {
  // Warm radial glow bloom
  const glow = scene.add.graphics().setPosition(x, y).setDepth(depth);
  glow.fillStyle(primaryColor, 0.34);
  glow.fillCircle(0, 0, 28);
  glow.fillStyle(0xffffff, 0.36);
  glow.fillCircle(0, 0, 14);
  glow.setScale(0.35);

  scene.tweens.add({
    targets: glow,
    scaleX: Math.max(2.2, maxRadius / 34),
    scaleY: Math.max(2.2, maxRadius / 34),
    alpha: 0,
    duration: 520,
    ease: 'Quad.easeOut',
    onComplete: () => glow.destroy(),
  });

  // Two staggered expanding shimmer rings
  const ringConfigs = [
    { color: primaryColor, lineW: 4, delay: 0, targetScale: 3.4, duration: 500 },
    { color: secondaryColor, lineW: 2.8, delay: 95, targetScale: 4.1, duration: 560 },
  ];
  for (const cfg of ringConfigs) {
    const ring = scene.add.graphics().setPosition(x, y).setDepth(depth + 1);
    ring.lineStyle(cfg.lineW, cfg.color, 0.95);
    ring.strokeCircle(0, 0, 18);
    ring.setScale(0.45);
    scene.tweens.add({
      targets: ring,
      scaleX: cfg.targetScale,
      scaleY: cfg.targetScale,
      alpha: 0,
      delay: cfg.delay,
      duration: cfg.duration,
      ease: 'Cubic.easeOut',
      onComplete: () => ring.destroy(),
    });
  }
}

function spawnCoinFountain(
  scene: Phaser.Scene,
  x: number,
  y: number,
  depth: number,
  count: number,
  spreadX: number,
  riseY: number
): void {
  const hasAnimSheet = scene.textures.exists('coin_spin_sheet') && scene.anims.exists('coin_spin');
  const hasStaticCoin = scene.textures.exists('gold_coin');
  if (!hasAnimSheet && !hasStaticCoin) return;

  for (let i = 0; i < count; i++) {
    const delay = i * 38;
    const coinSize = Phaser.Math.Between(20, 28);
    const startX = x + Phaser.Math.FloatBetween(-12, 12);
    const startY = y + Phaser.Math.FloatBetween(-8, 6);
    const dx = Phaser.Math.FloatBetween(-spreadX, spreadX);
    const peakY = startY - Phaser.Math.FloatBetween(riseY * 0.65, riseY);
    const endY = startY + Phaser.Math.FloatBetween(10, 42);
    const upDur = Phaser.Math.Between(270, 380);
    const downDur = Phaser.Math.Between(320, 440);

    const coin = hasAnimSheet
      ? scene.add.sprite(startX, startY, 'coin_spin_sheet').setDisplaySize(coinSize, coinSize)
      : scene.add.image(startX, startY, 'gold_coin').setDisplaySize(coinSize, coinSize);

    coin.setDepth(depth).setAlpha(0);
    if (hasAnimSheet && coin instanceof Phaser.GameObjects.Sprite) {
      coin.play('coin_spin');
    }

    // Horizontal motion across full arc
    scene.tweens.add({
      targets: coin,
      x: startX + dx,
      delay,
      duration: upDur + downDur,
      ease: 'Sine.easeOut',
    });

    // Vertical parabolic pop up then gravity fall
    scene.tweens.add({
      targets: coin,
      y: peakY,
      alpha: 1,
      delay,
      duration: upDur,
      ease: 'Quad.easeOut',
      onComplete: () => {
        if (!coin.active) return;
        scene.tweens.add({
          targets: coin,
          y: endY,
          alpha: 0,
          duration: downDur,
          ease: 'Quad.easeIn',
          onComplete: () => coin.destroy(),
        });
      },
    });
  }
}

function spawnDriftingMotes(
  scene: Phaser.Scene,
  x: number,
  y: number,
  depth: number,
  count: number,
  spreadX: number,
  riseY: number,
  colors: number[],
  includeBubbles: boolean
): void {
  for (let i = 0; i < count; i++) {
    const startX = x + Phaser.Math.FloatBetween(-spreadX * 0.48, spreadX * 0.48);
    const startY = y + Phaser.Math.FloatBetween(-16, 16);
    const isBubble = includeBubbles && i % 3 === 0;
    const radius = isBubble ? Phaser.Math.FloatBetween(4.5, 8.5) : Phaser.Math.FloatBetween(2.8, 5.2);

    const mote = scene.add.graphics().setPosition(startX, startY).setDepth(depth);
    if (isBubble) {
      drawSeaBubble(mote, radius);
    } else {
      drawGlowMote(mote, radius, colors[i % colors.length]);
    }
    mote.setAlpha(0);

    const delay = Phaser.Math.Between(30, 260);
    const dur = Phaser.Math.Between(760, 1260);
    const driftX = Phaser.Math.FloatBetween(-26, 26);
    const travelY = Phaser.Math.FloatBetween(riseY * 0.55, riseY * 1.15);

    scene.tweens.add({
      targets: mote,
      x: startX + driftX,
      y: startY - travelY,
      scaleX: isBubble ? 1.15 : 0.35,
      scaleY: isBubble ? 1.15 : 0.35,
      delay,
      duration: dur,
      ease: 'Sine.easeOut',
      onComplete: () => mote.destroy(),
    });

    // Smooth fade-in then twinkle-out
    scene.tweens.add({
      targets: mote,
      alpha: 0.95,
      delay,
      duration: Math.round(dur * 0.24),
      ease: 'Quad.easeOut',
      onComplete: () => {
        if (!mote.active) return;
        scene.tweens.add({
          targets: mote,
          alpha: 0,
          duration: Math.round(dur * 0.74),
          ease: 'Sine.easeIn',
        });
      },
    });
  }
}

/**
 * Celebratory, HiDPI-crisp sparkling burst for opening a treasure chest ("Schatztruhe")
 * or unlocking a treasure padlock ("Zahlenschloss").
 * All particle objects are strictly non-interactive and auto-destroyed.
 */
export function spawnTreasureChestCelebration(
  scene: Phaser.Scene,
  x: number,
  y: number,
  options?: TreasureCelebrationOptions
): void {
  if (!isSceneAlive(scene)) return;

  const intensity = options?.intensity ?? 'high';
  const depth = options?.depth ?? 56;
  const radius = options?.radius ?? (intensity === 'high' ? 112 : 82);

  spawnRadialGlowAndRings(scene, x, y, depth, 0xfef08a, 0xfbbf24, radius);

  const starCount = intensity === 'high' ? 22 : 14;
  const gemCount = intensity === 'high' ? 8 : 5;
  const coinCount = intensity === 'high' ? 6 : 3;
  const moteCount = intensity === 'high' ? 14 : 9;

  // 1. Golden 4-point and 5-point sparkling stars bursting outward
  for (let i = 0; i < starCount; i++) {
    const angle = (Math.PI * 2 * i) / starCount + Phaser.Math.FloatBetween(-0.18, 0.18);
    const dist = Phaser.Math.FloatBetween(radius * 0.45, radius * 1.18);
    const color = GOLD_STAR_COLORS[i % GOLD_STAR_COLORS.length];
    const size = Phaser.Math.FloatBetween(5.5, 10.5);

    const star = scene.add.graphics().setPosition(x, y).setDepth(depth + 2);
    if (i % 3 === 0) {
      drawFivePointStar(star, size, color);
    } else {
      drawFourPointStar(star, size, color);
    }

    const dur = Phaser.Math.Between(520, 860);
    scene.tweens.add({
      targets: star,
      x: x + Math.cos(angle) * dist,
      y: y + Math.sin(angle) * dist - 18,
      angle: Phaser.Math.Between(-150, 150),
      scaleX: 0.15,
      scaleY: 0.15,
      alpha: 0,
      duration: dur,
      ease: 'Cubic.easeOut',
      onComplete: () => star.destroy(),
    });
  }

  // 2. Faceted pirate gems arcing upward out of the chest
  for (let i = 0; i < gemCount; i++) {
    const palette = GEM_COLORS[i % GEM_COLORS.length];
    const size = Phaser.Math.FloatBetween(6.5, 9.5);
    const gem = scene.add.graphics().setPosition(x, y).setDepth(depth + 3);
    drawFacetedGem(gem, size, palette);

    const dx = Phaser.Math.FloatBetween(-radius * 0.95, radius * 0.95);
    const peakY = y - Phaser.Math.FloatBetween(radius * 0.62, radius * 1.12);
    const endY = y + Phaser.Math.FloatBetween(12, 48);
    const upDur = Phaser.Math.Between(280, 390);
    const downDur = Phaser.Math.Between(340, 480);

    scene.tweens.add({
      targets: gem,
      x: x + dx,
      angle: Phaser.Math.Between(-220, 220),
      duration: upDur + downDur,
      ease: 'Sine.easeOut',
    });

    scene.tweens.add({
      targets: gem,
      y: peakY,
      duration: upDur,
      ease: 'Quad.easeOut',
      onComplete: () => {
        if (!gem.active) return;
        scene.tweens.add({
          targets: gem,
          y: endY,
          scaleX: 0.3,
          scaleY: 0.3,
          alpha: 0,
          duration: downDur,
          ease: 'Quad.easeIn',
          onComplete: () => gem.destroy(),
        });
      },
    });
  }

  // 3. Mini spinning gold coin fountain
  spawnCoinFountain(scene, x, y, depth + 4, coinCount, radius * 0.85, radius * 0.95);

  // 4. Rising glowing golden motes
  spawnDriftingMotes(
    scene,
    x,
    y,
    depth + 2,
    moteCount,
    radius * 0.9,
    radius * 1.05,
    [0xfef08a, 0xfbbf24, 0xffffff],
    false
  );

  // 5. Secondary twinkling shimmer wave for full chest openings
  if (intensity === 'high') {
    scene.time.delayedCall(150, () => {
      if (!isSceneAlive(scene)) return;
      for (let i = 0; i < 12; i++) {
        const angle = Phaser.Math.FloatBetween(0, Math.PI * 2);
        const dist = Phaser.Math.FloatBetween(radius * 0.35, radius * 0.95);
        const star = scene.add
          .graphics()
          .setPosition(x + Phaser.Math.FloatBetween(-14, 14), y - 6)
          .setDepth(depth + 3);
        drawFourPointStar(star, Phaser.Math.FloatBetween(4.5, 8.5), GOLD_STAR_COLORS[i % GOLD_STAR_COLORS.length]);
        scene.tweens.add({
          targets: star,
          x: x + Math.cos(angle) * dist,
          y: y + Math.sin(angle) * dist - 22,
          angle: Phaser.Math.Between(-120, 120),
          scaleX: 0.1,
          scaleY: 0.1,
          alpha: 0,
          duration: Phaser.Math.Between(480, 740),
          ease: 'Quad.easeOut',
          onComplete: () => star.destroy(),
        });
      }
    });
  }
}

/**
 * Celebratory, HiDPI-crisp sparkling burst for opening a bottle mail ("Flaschenpost")
 * on the ocean map or claiming its treasure/riddle reward.
 * All particle objects are strictly non-interactive and auto-destroyed.
 */
export function spawnBottleOpenCelebration(
  scene: Phaser.Scene,
  x: number,
  y: number,
  options?: BottleCelebrationOptions
): void {
  if (!isSceneAlive(scene)) return;

  const variant = options?.variant ?? 'open';
  const depth = options?.depth ?? 62;
  const radius = options?.radius ?? (variant === 'reward' ? 104 : 88);

  const primaryRing = variant === 'reward' ? 0xfef08a : 0x38bdf8;
  const secondaryRing = variant === 'reward' ? 0x38bdf8 : 0xfef08a;
  spawnRadialGlowAndRings(scene, x, y, depth, primaryRing, secondaryRing, radius);

  const starCount = variant === 'reward' ? 20 : 16;
  const moteCount = variant === 'reward' ? 14 : 12;

  // 1. Nautical-gold sparkling stars & 4-point twinkles
  for (let i = 0; i < starCount; i++) {
    const angle = (Math.PI * 2 * i) / starCount + Phaser.Math.FloatBetween(-0.2, 0.2);
    const dist = Phaser.Math.FloatBetween(radius * 0.42, radius * 1.16);
    const color = BOTTLE_SPARKLE_COLORS[i % BOTTLE_SPARKLE_COLORS.length];
    const size = Phaser.Math.FloatBetween(5, 9.5);

    const star = scene.add.graphics().setPosition(x, y).setDepth(depth + 2);
    if (i % 4 === 0) {
      drawFivePointStar(star, size, color);
    } else {
      drawFourPointStar(star, size, color);
    }

    scene.tweens.add({
      targets: star,
      x: x + Math.cos(angle) * dist,
      y: y + Math.sin(angle) * dist - 16,
      angle: Phaser.Math.Between(-130, 130),
      scaleX: 0.15,
      scaleY: 0.15,
      alpha: 0,
      duration: Phaser.Math.Between(500, 820),
      ease: 'Cubic.easeOut',
      onComplete: () => star.destroy(),
    });
  }

  // 2. Iridescent sea bubbles + glowing starlight motes floating upward
  spawnDriftingMotes(
    scene,
    x,
    y,
    depth + 2,
    moteCount,
    radius * 0.9,
    radius * 1.08,
    [0xfef08a, 0x7dd3fc, 0xffffff, 0x6ee7b7],
    true
  );

  // 3. Coins & gems fountain when opening / claiming bottle reward
  const gemCount = variant === 'reward' ? 6 : 3;
  const coinCount = variant === 'reward' ? 5 : 2;
  for (let i = 0; i < gemCount; i++) {
    const palette = GEM_COLORS[(i + 2) % GEM_COLORS.length];
    const gem = scene.add.graphics().setPosition(x, y).setDepth(depth + 3);
    drawFacetedGem(gem, Phaser.Math.FloatBetween(5.5, 8.5), palette);

    const dx = Phaser.Math.FloatBetween(-radius * 0.85, radius * 0.85);
    const peakY = y - Phaser.Math.FloatBetween(radius * 0.55, radius * 0.98);
    const endY = y + Phaser.Math.FloatBetween(8, 36);
    const upDur = Phaser.Math.Between(260, 360);
    const downDur = Phaser.Math.Between(300, 420);

    scene.tweens.add({
      targets: gem,
      x: x + dx,
      angle: Phaser.Math.Between(-180, 180),
      duration: upDur + downDur,
      ease: 'Sine.easeOut',
    });
    scene.tweens.add({
      targets: gem,
      y: peakY,
      duration: upDur,
      ease: 'Quad.easeOut',
      onComplete: () => {
        if (!gem.active) return;
        scene.tweens.add({
          targets: gem,
          y: endY,
          scaleX: 0.25,
          scaleY: 0.25,
          alpha: 0,
          duration: downDur,
          ease: 'Quad.easeIn',
          onComplete: () => gem.destroy(),
        });
      },
    });
  }

  spawnCoinFountain(scene, x, y, depth + 4, coinCount, radius * 0.78, radius * 0.86);
}
