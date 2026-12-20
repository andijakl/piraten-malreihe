import Phaser from 'phaser';
import { t } from './i18n';
import { PlayMode, WeatherType } from './types';

interface StarDot {
  rx: number; // 0..1 relative x
  ry: number; // 0..0.46 relative y (upper sky)
  radius: number;
  phase: number;
  speed: number;
}

interface MistBand {
  x: number;
  yRatio: number; // relative to horizon band
  width: number;
  height: number;
  speed: number;
  alpha: number;
  isForeground: boolean;
}

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
}

interface WeatherProfile {
  bgTint: [number, number, number];
  waveTint: [number, number, number];
  skyWashColor: number;
  skyWashAlpha: number;
  sunsetAlpha: number;
  nightAlpha: number;
  mistAlpha: number;
  rainAlpha: number;
  lanternAlpha: number;
  waveSpeedMult: number;
}

const WEATHER_PROFILES: Record<WeatherType, WeatherProfile> = {
  sunny: {
    bgTint: [255, 255, 255],
    waveTint: [255, 255, 255],
    skyWashColor: 0x000000,
    skyWashAlpha: 0,
    sunsetAlpha: 0,
    nightAlpha: 0,
    mistAlpha: 0,
    rainAlpha: 0,
    lanternAlpha: 0,
    waveSpeedMult: 1.0,
  },
  sunset: {
    bgTint: [255, 200, 155],
    waveTint: [255, 190, 145],
    skyWashColor: 0xf97316,
    skyWashAlpha: 0.24,
    sunsetAlpha: 1,
    nightAlpha: 0,
    mistAlpha: 0.14,
    rainAlpha: 0,
    lanternAlpha: 0.25,
    waveSpeedMult: 0.95,
  },
  mist: {
    bgTint: [216, 232, 242],
    waveTint: [198, 222, 236],
    skyWashColor: 0xcbd5e1,
    skyWashAlpha: 0.22,
    sunsetAlpha: 0,
    nightAlpha: 0,
    mistAlpha: 1,
    rainAlpha: 0,
    lanternAlpha: 0.35,
    waveSpeedMult: 0.82,
  },
  storm: {
    bgTint: [108, 134, 170],
    waveTint: [100, 130, 166],
    skyWashColor: 0x0f172a,
    skyWashAlpha: 0.46,
    sunsetAlpha: 0,
    nightAlpha: 0,
    mistAlpha: 0.45,
    rainAlpha: 1,
    lanternAlpha: 0.92,
    waveSpeedMult: 1.85,
  },
  night: {
    bgTint: [82, 102, 158],
    waveTint: [92, 118, 168],
    skyWashColor: 0x0b1128,
    skyWashAlpha: 0.52,
    sunsetAlpha: 0,
    nightAlpha: 1,
    mistAlpha: 0.32,
    rainAlpha: 0,
    lanternAlpha: 1,
    waveSpeedMult: 1.1,
  },
};

export function getWeatherLabel(weather: WeatherType): string {
  switch (weather) {
    case 'sunny':
      return t('Sonnenschein', 'Sunny');
    case 'sunset':
      return t('Sonnenuntergang', 'Sunset');
    case 'mist':
      return t('Leichter Nebel', 'Light Mist');
    case 'storm':
      return t('Sturmregen', 'Stormy Rain');
    case 'night':
      return t('Sternennacht', 'Starry Night');
  }
}

export function getWeatherBadgeColors(weather: WeatherType): {
  bg: number;
  border: number;
  text: string;
  icon: string;
} {
  switch (weather) {
    case 'sunny':
      return { bg: 0x0284c7, border: 0xfef08a, text: '#fef9c3', icon: '☀' };
    case 'sunset':
      return { bg: 0x9a3412, border: 0xfdba74, text: '#ffedd5', icon: '☀' };
    case 'mist':
      return { bg: 0x334155, border: 0xcbd5e1, text: '#f1f5f9', icon: '☁' };
    case 'storm':
      return { bg: 0x1e293b, border: 0x38bdf8, text: '#e0f2fe', icon: '⚡' };
    case 'night':
      return { bg: 0x1e1b4b, border: 0xfde68a, text: '#fef3c7', icon: '☾' };
  }
}

/**
 * Determines the weather for a given level, mode, and question index.
 * Bright sunny weather is the standard default for normal missions,
 * with occasional gentle story-aligned shifts (sunset, light mist, brief storm).
 * Cannon mode always plays in dramatic night or stormy weather.
 */
export function getWeatherForQuestion(
  levelId: number,
  mode: PlayMode,
  questionIndex: number
): WeatherType {
  if (mode === 'cannon') {
    // Odd levels: Starry Night (with brief mid-voyage mist/storm drama)
    // Even levels: Stormy Rain (clearing into starry night or peaking in storm)
    if (levelId % 2 === 1) {
      if (questionIndex >= 4 && questionIndex <= 6) {
        return levelId >= 5 ? 'storm' : 'mist';
      }
      return 'night';
    } else {
      if (questionIndex >= 7 && levelId < 10) {
        return 'night';
      }
      return 'storm';
    }
  }

  if (mode === 'bonus') {
    // Bonus islands stay bright & sunny by default, with thematic exceptions
    if (levelId === 4) return 'sunset';
    if (levelId === 8) return questionIndex >= 1 && questionIndex <= 6 ? 'mist' : 'sunny';
    if (levelId === 9) return 'night';
    return 'sunny';
  }

  // Normal missions ('choice' and 'lock'): Sunny is the standard!
  switch (levelId) {
    case 1:
    case 3:
    case 6:
    case 8:
      return 'sunny';
    case 2:
      // Kapitel 2: Tropensturm und Oktopus Oskar ("Die Sonne bricht durch!")
      if (questionIndex >= 2 && questionIndex <= 6) return 'storm';
      if (questionIndex === 1) return 'mist';
      return 'sunny';
    case 4:
      // Kapitel 4: Leuchtturm bei Sonnenuntergang
      return questionIndex >= 1 ? 'sunset' : 'sunny';
    case 5:
      // Kapitel 5: Wettrennen durch den Seenebel
      if (questionIndex >= 2 && questionIndex <= 7) return 'mist';
      return 'sunny';
    case 7:
      // Kapitel 7: Sunny start, warm golden sunset in second half
      return questionIndex >= 6 ? 'sunset' : 'sunny';
    case 9:
      // Kapitel 9: Donner und Runen am Neuner-Felsen
      if (questionIndex >= 2 && questionIndex <= 7) return 'storm';
      if (questionIndex >= 8) return 'sunset';
      return 'mist';
    case 10:
      // Kapitel 10: Sunny voyage, golden sunset finale
      return questionIndex >= 7 ? 'sunset' : 'sunny';
    case 11:
      // Kapitel 11: Das Große Finale – golden sunset shifting into magical starry night
      return questionIndex >= 6 ? 'night' : 'sunset';
    default:
      return 'sunny';
  }
}

function rgbToHex(r: number, g: number, b: number): number {
  const cr = Math.max(0, Math.min(255, Math.round(r)));
  const cg = Math.max(0, Math.min(255, Math.round(g)));
  const cb = Math.max(0, Math.min(255, Math.round(b)));
  return (cr << 16) | (cg << 8) | cb;
}

/**
 * Dynamic atmospheric weather renderer for PlayScene.
 * Smoothly blends tints, sky overlays, sun/moon/stars, drifting mist,
 * animated rain, gentle lightning flashes, and warm ship lantern glow.
 */
export class WeatherSystem {
  private readonly scene: Phaser.Scene;
  private readonly skyGfx: Phaser.GameObjects.Graphics;
  private readonly seaMistGfx: Phaser.GameObjects.Graphics;
  private readonly lanternGfx: Phaser.GameObjects.Graphics;
  private readonly rainGfx: Phaser.GameObjects.Graphics;
  private readonly lightningGfx: Phaser.GameObjects.Graphics;

  private targetWeather: WeatherType = 'sunny';
  private width = 1280;
  private height = 720;
  private horizonY = 380;

  // Smoothly interpolated live parameters
  private curBgRgb: [number, number, number] = [255, 255, 255];
  private curWaveRgb: [number, number, number] = [255, 255, 255];
  private curSunset = 0;
  private curNight = 0;
  private curMist = 0;
  private curRain = 0;
  private curLantern = 0;
  private curWaveSpeed = 1.0;

  // Lightning state (gentle, kid-friendly)
  private lightningCooldown = 4.2;
  private lightningAlpha = 0;

  // Particle pools
  private readonly stars: StarDot[] = [];
  private readonly mistBands: MistBand[] = [];
  private readonly rainDrops: RainDrop[] = [];

  constructor(scene: Phaser.Scene, initialWeather: WeatherType = 'sunny') {
    this.scene = scene;
    this.skyGfx = scene.add.graphics().setDepth(1);
    this.seaMistGfx = scene.add.graphics().setDepth(3);
    this.lanternGfx = scene.add.graphics().setDepth(6);
    this.rainGfx = scene.add.graphics().setDepth(21);
    this.lightningGfx = scene.add.graphics().setDepth(22);

    this.initPools();
    this.setWeather(initialWeather, true);
  }

  private initPools(): void {
    // Deterministic-ish starry sky spread across upper sky
    for (let i = 0; i < 46; i++) {
      this.stars.push({
        rx: (i * 0.173 + 0.04 + ((i * 37) % 19) * 0.004) % 0.96 + 0.02,
        ry: ((i * 0.137 + 0.05) % 0.42) + 0.03,
        radius: i % 5 === 0 ? 2.4 : i % 3 === 0 ? 1.8 : 1.3,
        phase: i * 0.9,
        speed: 1.6 + (i % 4) * 0.65,
      });
    }

    // Soft drifting mist layers
    for (let i = 0; i < 12; i++) {
      const isFg = i >= 8;
      this.mistBands.push({
        x: (i / 12) * 1400,
        yRatio: isFg ? 0.55 + (i - 8) * 0.1 : -0.05 + (i % 4) * 0.14,
        width: isFg ? 260 + (i % 3) * 70 : 220 + (i % 4) * 85,
        height: isFg ? 34 + (i % 2) * 14 : 26 + (i % 3) * 12,
        speed: (isFg ? 24 : 14) + (i % 4) * 5,
        alpha: isFg ? 0.11 : 0.16,
        isForeground: isFg,
      });
    }

    // Slanted rain streaks
    for (let i = 0; i < 72; i++) {
      this.rainDrops.push({
        x: Math.random() * 1400,
        y: Math.random() * 800,
        len: 14 + (i % 5) * 4,
        speed: 440 + (i % 6) * 55,
        alpha: 0.25 + (i % 4) * 0.11,
      });
    }
  }

  public getWeather(): WeatherType {
    return this.targetWeather;
  }

  public getWaveSpeedMultiplier(): number {
    return this.curWaveSpeed;
  }

  public setWeather(weather: WeatherType, immediate = false): void {
    this.targetWeather = weather;
    if (immediate) {
      const p = WEATHER_PROFILES[weather];
      this.curBgRgb = [...p.bgTint];
      this.curWaveRgb = [...p.waveTint];
      this.curSunset = p.sunsetAlpha;
      this.curNight = p.nightAlpha;
      this.curMist = p.mistAlpha;
      this.curRain = p.rainAlpha;
      this.curLantern = p.lanternAlpha;
      this.curWaveSpeed = p.waveSpeedMult;
    }
  }

  public resize(width: number, height: number, horizonY: number): void {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.horizonY = horizonY;
  }

  public update(
    time: number,
    delta: number,
    bg: Phaser.GameObjects.Image,
    waves: Phaser.GameObjects.TileSprite,
    shipX: number,
    shipY: number,
    shipSize: number,
    hasStormLantern: boolean
  ): void {
    const dt = Math.min(0.1, delta / 1000);
    const lerpRate = Math.min(1, dt * 2.2);
    const target = WEATHER_PROFILES[this.targetWeather];

    for (let i = 0; i < 3; i++) {
      this.curBgRgb[i] += (target.bgTint[i] - this.curBgRgb[i]) * lerpRate;
      this.curWaveRgb[i] += (target.waveTint[i] - this.curWaveRgb[i]) * lerpRate;
    }
    this.curSunset += (target.sunsetAlpha - this.curSunset) * lerpRate;
    this.curNight += (target.nightAlpha - this.curNight) * lerpRate;
    this.curMist += (target.mistAlpha - this.curMist) * lerpRate;
    this.curRain += (target.rainAlpha - this.curRain) * lerpRate;
    this.curLantern += (target.lanternAlpha - this.curLantern) * lerpRate;
    this.curWaveSpeed += (target.waveSpeedMult - this.curWaveSpeed) * lerpRate;

    // Apply smooth tint to sky & ocean waves
    const isNearWhiteBg =
      this.curBgRgb[0] > 253 && this.curBgRgb[1] > 253 && this.curBgRgb[2] > 253;
    if (isNearWhiteBg) {
      bg.clearTint();
    } else {
      bg.setTint(rgbToHex(this.curBgRgb[0], this.curBgRgb[1], this.curBgRgb[2]));
    }

    const isNearWhiteWave =
      this.curWaveRgb[0] > 253 && this.curWaveRgb[1] > 253 && this.curWaveRgb[2] > 253;
    if (isNearWhiteWave) {
      waves.clearTint();
    } else {
      waves.setTint(rgbToHex(this.curWaveRgb[0], this.curWaveRgb[1], this.curWaveRgb[2]));
    }

    // Gentle lightning timer during storms
    if (this.curRain > 0.55) {
      this.lightningCooldown -= dt;
      if (this.lightningCooldown <= 0) {
        this.lightningAlpha = 0.22;
        this.lightningCooldown = Phaser.Math.FloatBetween(4.5, 8.5);
      }
    }
    if (this.lightningAlpha > 0) {
      this.lightningAlpha = Math.max(0, this.lightningAlpha - dt * 1.15);
    }

    this.drawSkyLayer(time);
    this.drawSeaMistLayer(dt, time);
    this.drawShipLantern(time, shipX, shipY, shipSize, hasStormLantern);
    this.drawRainAndForegroundMist(dt);
    this.drawLightning();
  }

  private drawSkyLayer(time: number): void {
    this.skyGfx.clear();
    const w = this.width;
    const h = this.height;
    const hy = Math.min(h * 0.72, Math.max(h * 0.28, this.horizonY));

    // Sunset warm golden-orange sky & glowing sun
    if (this.curSunset > 0.02) {
      const a = this.curSunset;
      this.skyGfx.fillGradientStyle(0x9a3412, 0x9a3412, 0xfb923c, 0xf59e0b, 0.24 * a, 0.24 * a, 0.34 * a, 0.34 * a);
      this.skyGfx.fillRect(0, 0, w, hy + 40);

      // Glowing setting sun on left-center horizon
      const sunX = w * 0.76;
      const sunY = hy - Math.min(48, h * 0.08);
      const sunR = Math.min(54, Math.min(w, h) * 0.085);
      this.skyGfx.fillStyle(0xfef08a, 0.16 * a);
      this.skyGfx.fillCircle(sunX, sunY, sunR * 2.4);
      this.skyGfx.fillStyle(0xfdba74, 0.28 * a);
      this.skyGfx.fillCircle(sunX, sunY, sunR * 1.55);
      this.skyGfx.fillStyle(0xfef3c7, 0.88 * a);
      this.skyGfx.fillCircle(sunX, sunY, sunR);
    }

    // Night & Storm atmospheric dark sky wash
    const darkSkyAlpha = Math.max(this.curNight * 0.56, this.curRain * 0.44);
    if (darkSkyAlpha > 0.02) {
      const topCol = this.curNight > this.curRain ? 0x090d24 : 0x0f172a;
      const botCol = this.curNight > this.curRain ? 0x1e2959 : 0x1e3a5f;
      this.skyGfx.fillGradientStyle(
        topCol,
        topCol,
        botCol,
        botCol,
        darkSkyAlpha,
        darkSkyAlpha,
        darkSkyAlpha * 0.72,
        darkSkyAlpha * 0.72
      );
      this.skyGfx.fillRect(0, 0, w, h);
    }

    // Twinkling stars & crescent moon in Starry Night
    if (this.curNight > 0.12) {
      const na = this.curNight;
      const tSec = time * 0.001;
      for (const s of this.stars) {
        const twinkle = 0.45 + 0.55 * Math.sin(tSec * s.speed + s.phase);
        this.skyGfx.fillStyle(0xfef9c3, na * twinkle * 0.9);
        this.skyGfx.fillCircle(s.rx * w, s.ry * h, s.radius);
      }

      // Glowing crescent moon in top-right sky
      const moonX = w * 0.82;
      const moonY = Math.max(96, h * 0.17);
      const moonR = Math.min(34, Math.min(w, h) * 0.052);
      this.skyGfx.fillStyle(0xfef08a, 0.11 * na);
      this.skyGfx.fillCircle(moonX, moonY, moonR * 2.5);
      this.skyGfx.fillStyle(0xfef3c7, 0.2 * na);
      this.skyGfx.fillCircle(moonX, moonY, moonR * 1.55);
      this.skyGfx.fillStyle(0xfef9c3, 0.94 * na);
      this.skyGfx.fillCircle(moonX, moonY, moonR);
      // Crescent cutout matching night sky tone
      this.skyGfx.fillStyle(0x131b3d, 0.86 * na);
      this.skyGfx.fillCircle(moonX + moonR * 0.36, moonY - moonR * 0.16, moonR * 0.82);
    }

    // Storm clouds across top horizon
    if (this.curRain > 0.08) {
      const ra = this.curRain;
      const drift = (time * 0.012) % (w + 260);
      this.skyGfx.fillStyle(0x1e293b, 0.46 * ra);
      for (let i = 0; i < 6; i++) {
        const cx = ((i * (w / 4.5) + drift) % (w + 260)) - 130;
        const cy = 48 + (i % 3) * 28;
        this.skyGfx.fillEllipse(cx, cy, 240, 74);
        this.skyGfx.fillEllipse(cx + 75, cy + 12, 180, 56);
      }
    }
  }

  private drawSeaMistLayer(dt: number, time: number): void {
    this.seaMistGfx.clear();
    const w = this.width;
    const h = this.height;
    const hy = Math.min(h * 0.72, Math.max(h * 0.28, this.horizonY));

    // Golden sunset shimmer on the sea
    if (this.curSunset > 0.04) {
      const a = this.curSunset;
      const sunX = w * 0.76;
      const tSec = time * 0.0022;
      for (let i = 0; i < 7; i++) {
        const py = hy + 18 + i * 24;
        if (py > h) break;
        const shimmerW = Math.max(24, (130 - i * 12) + Math.sin(tSec + i * 1.3) * 16);
        this.seaMistGfx.fillStyle(0xfde68a, (0.28 - i * 0.03) * a);
        this.seaMistGfx.fillRoundedRect(sunX - shimmerW / 2, py, shimmerW, 7, 4);
      }
    }

    // Silver-blue moon shimmer on night sea
    if (this.curNight > 0.25) {
      const a = this.curNight;
      const moonX = w * 0.82;
      const tSec = time * 0.0018;
      for (let i = 0; i < 6; i++) {
        const py = hy + 22 + i * 26;
        if (py > h) break;
        const shimmerW = Math.max(18, (88 - i * 9) + Math.sin(tSec + i * 1.4) * 12);
        this.seaMistGfx.fillStyle(0xe0f2fe, (0.18 - i * 0.022) * a);
        this.seaMistGfx.fillRoundedRect(moonX - shimmerW / 2, py, shimmerW, 5, 3);
      }
    }

    // Soft drifting mist layers over the sea
    if (this.curMist > 0.02) {
      const ma = this.curMist;
      const mistColor = this.curNight > 0.5 ? 0x94a3b8 : 0xf1f5f9;
      for (const band of this.mistBands) {
        if (band.isForeground) continue;
        band.x += band.speed * dt;
        if (band.x - band.width * 0.6 > w) {
          band.x = -band.width * 0.6;
        }
        const by = hy + band.yRatio * (h - hy);
        this.seaMistGfx.fillStyle(mistColor, band.alpha * ma);
        this.seaMistGfx.fillEllipse(band.x, by, band.width, band.height);
        this.seaMistGfx.fillEllipse(
          band.x + band.width * 0.26,
          by - band.height * 0.2,
          band.width * 0.68,
          band.height * 0.85
        );
      }
    }
  }

  private drawShipLantern(
    time: number,
    shipX: number,
    shipY: number,
    shipSize: number,
    hasStormLantern: boolean
  ): void {
    this.lanternGfx.clear();
    if (this.curLantern < 0.04) return;

    const pulse = 0.92 + 0.08 * Math.sin(time * 0.006);
    const strength = this.curLantern * (hasStormLantern ? 1.2 : 0.95) * pulse;
    const lx = shipX + shipSize * 0.26;
    const ly = shipY + shipSize * 0.06;
    const baseR = Math.max(38, shipSize * 0.56);

    this.lanternGfx.fillStyle(0xf59e0b, Math.min(0.24, 0.16 * strength));
    this.lanternGfx.fillCircle(lx, ly, baseR * 1.45);
    this.lanternGfx.fillStyle(0xfef08a, Math.min(0.36, 0.24 * strength));
    this.lanternGfx.fillCircle(lx, ly, baseR * 0.82);
    this.lanternGfx.fillStyle(0xfef9c3, Math.min(0.85, 0.65 * strength));
    this.lanternGfx.fillCircle(lx, ly, Math.max(5, shipSize * 0.06));
  }

  private drawRainAndForegroundMist(dt: number): void {
    this.rainGfx.clear();
    const w = this.width;
    const h = this.height;

    // Gentle foreground mist puffs
    if (this.curMist > 0.25) {
      const ma = (this.curMist - 0.25) / 0.75;
      const mistColor = this.curNight > 0.5 ? 0xcbd5e1 : 0xf8fafc;
      for (const band of this.mistBands) {
        if (!band.isForeground) continue;
        band.x += band.speed * dt;
        if (band.x - band.width * 0.6 > w) {
          band.x = -band.width * 0.6;
        }
        const by = h * band.yRatio;
        this.rainGfx.fillStyle(mistColor, band.alpha * ma * 0.75);
        this.rainGfx.fillEllipse(band.x, by, band.width, band.height);
      }
    }

    // Animated diagonal rain streaks
    if (this.curRain > 0.03) {
      const ra = this.curRain;
      for (const drop of this.rainDrops) {
        drop.x -= drop.speed * 0.26 * dt;
        drop.y += drop.speed * dt;
        if (drop.y > h + 24 || drop.x < -30) {
          drop.x = Math.random() * (w + 180);
          drop.y = -Math.random() * 140 - 12;
        }
        this.rainGfx.lineStyle(1.8, 0xe0f2fe, drop.alpha * ra);
        this.rainGfx.beginPath();
        this.rainGfx.moveTo(drop.x, drop.y);
        this.rainGfx.lineTo(drop.x - drop.len * 0.26, drop.y + drop.len);
        this.rainGfx.strokePath();
      }
    }
  }

  private drawLightning(): void {
    this.lightningGfx.clear();
    if (this.lightningAlpha <= 0.005) return;
    this.lightningGfx.fillStyle(0xe0f2fe, this.lightningAlpha);
    this.lightningGfx.fillRect(0, 0, this.width, this.height);
  }
}
