import Phaser from 'phaser';
import { audioManager } from './audio';
import { gameState } from './gameState';
import { getLanguage, Language, t } from './i18n';
import { ttsManager } from './tts';

export const FONT_DISPLAY = 'LilitaOne, VarelaRound, sans-serif';
export const FONT_BODY = 'VarelaRound, sans-serif';

export function getRenderDpr(): number {
  const raw = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
  return Math.max(1, Math.min(4, raw));
}

export function getTextResolution(): number {
  // Integer resolution >= dpr avoids fractional canvas truncation in Phaser Text.updateText()
  // while keeping UI typography razor-sharp at native smartphone DPI.
  return Math.max(1, Math.min(4, Math.ceil(getRenderDpr())));
}

export interface SafeAreaInsets {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

let safeAreaProbe: HTMLDivElement | null = null;

function ensureSafeAreaProbe(): HTMLDivElement | null {
  if (typeof document === 'undefined' || !document.body) return null;
  if (!safeAreaProbe || !safeAreaProbe.isConnected) {
    safeAreaProbe = document.createElement('div');
    safeAreaProbe.id = 'pf-safe-area-probe';
    safeAreaProbe.setAttribute('aria-hidden', 'true');
    safeAreaProbe.style.cssText = [
      'position:fixed',
      'top:0',
      'left:0',
      'width:0',
      'height:0',
      'visibility:hidden',
      'pointer-events:none',
      'padding-top:env(safe-area-inset-top, 0px)',
      'padding-right:env(safe-area-inset-right, 0px)',
      'padding-bottom:env(safe-area-inset-bottom, 0px)',
      'padding-left:env(safe-area-inset-left, 0px)',
    ].join(';');
    document.body.appendChild(safeAreaProbe);
  }
  return safeAreaProbe;
}

export function getSafeAreaInsets(): SafeAreaInsets {
  const probe = ensureSafeAreaProbe();
  if (!probe || typeof window === 'undefined') {
    return { top: 0, right: 0, bottom: 0, left: 0 };
  }
  const cs = window.getComputedStyle(probe);
  const rootCs = window.getComputedStyle(document.documentElement);
  const parsePx = (v: string) => {
    const n = parseFloat(v);
    return Number.isFinite(n) && n > 0 ? Math.round(n) : 0;
  };
  return {
    top: Math.max(parsePx(cs.paddingTop), parsePx(rootCs.getPropertyValue('--pf-safe-top'))),
    right: Math.max(parsePx(cs.paddingRight), parsePx(rootCs.getPropertyValue('--pf-safe-right'))),
    bottom: Math.max(parsePx(cs.paddingBottom), parsePx(rootCs.getPropertyValue('--pf-safe-bottom'))),
    left: Math.max(parsePx(cs.paddingLeft), parsePx(rootCs.getPropertyValue('--pf-safe-left'))),
  };
}

export function spawnSparkleBurst(
  scene: Phaser.Scene,
  x: number,
  y: number,
  options?: { depth?: number; count?: number; radius?: number; colors?: number[] }
): void {
  const depth = options?.depth ?? 55;
  const count = options?.count ?? 14;
  const radius = options?.radius ?? 76;
  const colors = options?.colors ?? [0xfef08a, 0xfbbf24, 0xffffff, 0x38bdf8, 0x4ade80];

  // Expanding golden ring pulse
  const ring = scene.add.graphics().setPosition(x, y).setDepth(depth);
  ring.lineStyle(4, 0xfef08a, 0.95);
  ring.strokeCircle(0, 0, 18);
  scene.tweens.add({
    targets: ring,
    scaleX: 3.1,
    scaleY: 3.1,
    alpha: 0,
    duration: 460,
    ease: 'Quad.easeOut',
    onComplete: () => ring.destroy(),
  });

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Phaser.Math.FloatBetween(-0.22, 0.22);
    const dist = Phaser.Math.FloatBetween(radius * 0.52, radius * 1.15);
    const col = colors[i % colors.length];
    const size = Phaser.Math.FloatBetween(5, 9);

    const star = scene.add.graphics().setPosition(x, y).setDepth(depth + 1);
    star.fillStyle(col, 1);
    // 4-point sparkle diamond
    star.fillTriangle(0, -size, size * 0.36, 0, -size * 0.36, 0);
    star.fillTriangle(0, size, size * 0.36, 0, -size * 0.36, 0);
    star.fillTriangle(-size, 0, 0, -size * 0.36, 0, size * 0.36);
    star.fillTriangle(size, 0, 0, -size * 0.36, 0, size * 0.36);

    scene.tweens.add({
      targets: star,
      x: x + Math.cos(angle) * dist,
      y: y + Math.sin(angle) * dist - 8,
      angle: Phaser.Math.Between(-90, 90),
      scaleX: 0.2,
      scaleY: 0.2,
      alpha: 0,
      duration: Phaser.Math.Between(420, 680),
      ease: 'Cubic.easeOut',
      onComplete: () => star.destroy(),
    });
  }
}

export interface ButtonHandle {
  container: Phaser.GameObjects.Container;
  setLabel: (text: string) => ButtonHandle;
  setPosition: (x: number, y: number) => ButtonHandle;
  setScale: (s: number) => ButtonHandle;
}

export function createPirateButton(
  scene: Phaser.Scene,
  x: number,
  y: number,
  width: number,
  height: number,
  label: string,
  onClick: () => void,
  options?: {
    fillColor?: number;
    borderColor?: number;
    highlightColor?: number;
    textColor?: string;
    fontSize?: number;
    depth?: number;
  }
): ButtonHandle {
  const fill = options?.fillColor ?? 0xf59e0b;
  const border = options?.borderColor ?? 0x451a03;
  const highlight = options?.highlightColor ?? 0xfde68a;
  const textColor = options?.textColor ?? '#451a03';
  const fontSize = options?.fontSize ?? Math.round(height * 0.45);

  const container = scene.add.container(x, y);
  container.setDepth(options?.depth ?? 30);

  const shadow = scene.add.graphics();
  shadow.fillStyle(0x291002, 0.42);
  shadow.fillRoundedRect(-width / 2, -height / 2 + 5, width, height, Math.min(20, height * 0.35));

  const bg = scene.add.graphics();
  const radius = Math.min(20, height * 0.35);
  bg.fillStyle(fill, 1);
  bg.fillRoundedRect(-width / 2, -height / 2, width, height, radius);
  bg.fillStyle(highlight, 0.35);
  bg.fillRoundedRect(-width / 2 + 5, -height / 2 + 4, width - 10, height * 0.38, Math.max(6, radius - 4));
  bg.lineStyle(4, border, 1);
  bg.strokeRoundedRect(-width / 2, -height / 2, width, height, radius);

  const txt = scene.add
    .text(0, 0, label, {
      fontFamily: FONT_DISPLAY,
      fontSize: `${fontSize}px`,
      color: textColor,
      align: 'center',
    })
    .setOrigin(0.5);

  container.add([shadow, bg, txt]);

  const hitZone = scene.add.zone(0, 0, width, height).setInteractive({ useHandCursor: true });
  container.add(hitZone);

  hitZone.on('pointerover', () => {
    scene.tweens.add({
      targets: container,
      scaleX: 1.05,
      scaleY: 1.05,
      duration: 90,
      ease: 'Back.easeOut',
    });
  });

  hitZone.on('pointerout', () => {
    scene.tweens.add({
      targets: container,
      scaleX: 1,
      scaleY: 1,
      duration: 100,
    });
  });

  hitZone.on('pointerdown', () => {
    container.setScale(0.95);
  });

  hitZone.on('pointerup', () => {
    container.setScale(1.03);
    audioManager.unlockAndStartMusic(scene);
    audioManager.playSfx(scene, 'sfx_click', 0.65);
    onClick();
  });

  const handle: ButtonHandle = {
    container,
    setLabel: (t: string) => {
      txt.setText(t);
      return handle;
    },
    setPosition: (nx: number, ny: number) => {
      container.setPosition(nx, ny);
      return handle;
    },
    setScale: (s: number) => {
      container.setScale(s);
      return handle;
    },
  };
  return handle;
}
export function createCoinBadge(scene: Phaser.Scene, x: number, y: number, depth = 30): {
  container: Phaser.GameObjects.Container;
  setCoins: (coins: number) => void;
} {
  const container = scene.add.container(x, y).setDepth(depth);
  const w = 130;
  const h = 44;

  const bg = scene.add.graphics();
  bg.fillStyle(0x451a03, 0.88);
  bg.fillRoundedRect(-w / 2, -h / 2, w, h, 22);
  bg.lineStyle(3, 0xfbbf24, 1);
  bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 22);

  const icon = scene.add.image(-w / 2 + 23, 0, 'gold_coin').setDisplaySize(30, 30);

  const txt = scene.add
    .text(14, 0, String(gameState.save.totalCoins), {
      fontFamily: FONT_DISPLAY,
      fontSize: '23px',
      color: '#fef08a',
    })
    .setOrigin(0.5);

  container.add([bg, icon, txt]);

  return {
    container,
    setCoins: (coins: number) => txt.setText(String(coins)),
  };
}

export interface AudioControlsHandle {
  container: Phaser.GameObjects.Container;
  width: number;
  refresh: () => void;
}

/**
 * Compact audio bar in top-right:
 * - When TTS is supported (width = 166): Musik, Effekte, Vorlesen
 * - When TTS is unsupported (width = 114): Musik, Effekte
 */
export function createAudioControls(
  scene: Phaser.Scene,
  x: number,
  y: number,
  depth = 30,
  options?: { onTtsToggle?: (enabled: boolean) => void }
): AudioControlsHandle {
  const container = scene.add.container(x, y).setDepth(depth);
  const showTts = ttsManager.isSupported();
  const btnW = showTts ? 52 : 54;
  const btnH = 44;
  const gap = showTts ? 5 : 6;
  const totalWidth = showTts ? btnW * 3 + gap * 2 : btnW * 2 + gap;

  const musicX = showTts ? -(btnW + gap) : -(btnW + gap) / 2;
  const sfxX = showTts ? 0 : (btnW + gap) / 2;
  const ttsX = btnW + gap;

  // Music button
  const musicGroup = scene.add.container(musicX, 0);
  const musicBg = scene.add.graphics();
  const musicIcon = scene.add.graphics();
  const musicLabel = scene.add
    .text(0, 13, 'Musik', {
      fontFamily: FONT_BODY,
      fontSize: '10px',
      fontStyle: 'bold',
      color: '#fef3c7',
    })
    .setOrigin(0.5);
  const musicZone = scene.add.zone(0, 0, btnW, btnH).setInteractive({ useHandCursor: true });
  musicGroup.add([musicBg, musicIcon, musicLabel, musicZone]);

  // SFX button
  const sfxGroup = scene.add.container(sfxX, 0);
  const sfxBg = scene.add.graphics();
  const sfxIcon = scene.add.graphics();
  const sfxLabel = scene.add
    .text(0, 13, 'Effekte', {
      fontFamily: FONT_BODY,
      fontSize: '10px',
      fontStyle: 'bold',
      color: '#fef3c7',
    })
    .setOrigin(0.5);
  const sfxZone = scene.add.zone(0, 0, btnW, btnH).setInteractive({ useHandCursor: true });
  sfxGroup.add([sfxBg, sfxIcon, sfxLabel, sfxZone]);

  // Optional Vorlesen (TTS) button
  let ttsGroup: Phaser.GameObjects.Container | undefined;
  let ttsBg: Phaser.GameObjects.Graphics | undefined;
  let ttsIcon: Phaser.GameObjects.Graphics | undefined;
  let ttsLabel: Phaser.GameObjects.Text | undefined;
  let ttsZone: Phaser.GameObjects.Zone | undefined;

  if (showTts) {
    ttsGroup = scene.add.container(ttsX, 0);
    ttsBg = scene.add.graphics();
    ttsIcon = scene.add.graphics();
    ttsLabel = scene.add
      .text(0, 13, 'Vorlesen', {
        fontFamily: FONT_BODY,
        fontSize: '9.5px',
        fontStyle: 'bold',
        color: '#fef3c7',
      })
      .setOrigin(0.5);
    ttsZone = scene.add.zone(0, 0, btnW, btnH).setInteractive({ useHandCursor: true });
    ttsGroup.add([ttsBg, ttsIcon, ttsLabel, ttsZone]);
  }

  const draw = () => {
    const musicMuted = audioManager.isMusicMuted();
    const sfxMuted = audioManager.isSfxMuted();

    musicLabel.setText(t('Musik', 'Music'));
    sfxLabel.setText(t('Effekte', 'SFX'));
    if (ttsLabel) {
      ttsLabel.setText(t('Vorlesen', 'Read'));
    }

    // Draw Musik button
    musicBg.clear();
    musicBg.fillStyle(musicMuted ? 0x78350f : 0x451a03, 0.9);
    musicBg.fillRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, 16);
    musicBg.lineStyle(2.5, musicMuted ? 0xfca5a5 : 0xfbbf24, 1);
    musicBg.strokeRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, 16);

    musicIcon.clear();
    const mColor = musicMuted ? 0xfca5a5 : 0xfef08a;
    musicIcon.fillStyle(mColor, 1);
    musicIcon.fillEllipse(-6, -1, 7, 5);
    musicIcon.fillEllipse(5, -3, 7, 5);
    musicIcon.fillRect(-4, -15, 2.5, 14);
    musicIcon.fillRect(7, -17, 2.5, 14);
    musicIcon.beginPath();
    musicIcon.lineStyle(3, mColor, 1);
    musicIcon.moveTo(-4, -15);
    musicIcon.lineTo(9.5, -17);
    musicIcon.strokePath();

    if (musicMuted) {
      musicIcon.lineStyle(2.8, 0xef4444, 1);
      musicIcon.beginPath();
      musicIcon.moveTo(-12, -16);
      musicIcon.lineTo(12, 2);
      musicIcon.strokePath();
      musicLabel.setColor('#fecaca');
    } else {
      musicLabel.setColor('#fef3c7');
    }

    // Draw Effekte button
    sfxBg.clear();
    sfxBg.fillStyle(sfxMuted ? 0x78350f : 0x451a03, 0.9);
    sfxBg.fillRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, 16);
    sfxBg.lineStyle(2.5, sfxMuted ? 0xfca5a5 : 0xfbbf24, 1);
    sfxBg.strokeRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, 16);

    sfxIcon.clear();
    const sColor = sfxMuted ? 0xfca5a5 : 0xfef08a;
    const sx = -4;
    const sy = -7;
    sfxIcon.fillStyle(sColor, 1);
    sfxIcon.fillRect(sx - 9, sy - 4, 5, 8);
    sfxIcon.fillTriangle(sx - 4, sy - 4, sx + 3, sy - 9, sx + 3, sy + 9);
    sfxIcon.fillTriangle(sx - 4, sy - 4, sx - 4, sy + 4, sx + 3, sy + 9);

    if (sfxMuted) {
      sfxIcon.lineStyle(2.6, 0xef4444, 1);
      sfxIcon.beginPath();
      sfxIcon.moveTo(sx + 6, sy - 5);
      sfxIcon.lineTo(sx + 13, sy + 5);
      sfxIcon.moveTo(sx + 13, sy - 5);
      sfxIcon.lineTo(sx + 6, sy + 5);
      sfxIcon.strokePath();
      sfxLabel.setColor('#fecaca');
    } else {
      sfxIcon.lineStyle(2, sColor, 1);
      sfxIcon.beginPath();
      sfxIcon.arc(sx + 4, sy, 4.5, -0.75, 0.75);
      sfxIcon.strokePath();
      sfxIcon.beginPath();
      sfxIcon.arc(sx + 4, sy, 8, -0.75, 0.75);
      sfxIcon.strokePath();
      sfxLabel.setColor('#fef3c7');
    }

    // Draw Vorlesen (TTS) button
    if (showTts && ttsBg && ttsIcon && ttsLabel) {
      const ttsOn = ttsManager.isEnabled();
      const speaking = ttsManager.isSpeaking();

      ttsBg.clear();
      ttsBg.fillStyle(speaking ? 0x0284c7 : ttsOn ? 0x15803d : 0x451a03, 0.92);
      ttsBg.fillRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, 16);
      ttsBg.lineStyle(2.5, speaking ? 0xfef08a : ttsOn ? 0x86efac : 0x94a3b8, 1);
      ttsBg.strokeRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, 16);

      ttsIcon.clear();
      const tColor = speaking ? 0xfef08a : ttsOn ? 0xffffff : 0xcbd5e1;
      // Speech bubble icon with sound wave
      ttsIcon.fillStyle(tColor, 1);
      ttsIcon.fillRoundedRect(-12, -16, 16, 12, 4);
      ttsIcon.fillTriangle(-8, -4, -3, -4, -10, 1);
      // Small dots inside bubble
      ttsIcon.fillStyle(speaking ? 0x0284c7 : ttsOn ? 0x15803d : 0x451a03, 1);
      ttsIcon.fillCircle(-8, -10, 1.4);
      ttsIcon.fillCircle(-4, -10, 1.4);
      ttsIcon.fillCircle(0, -10, 1.4);

      if (ttsOn || speaking) {
        ttsIcon.lineStyle(2, tColor, 1);
        ttsIcon.beginPath();
        ttsIcon.arc(5, -10, 4.2, -0.7, 0.7);
        ttsIcon.strokePath();
        ttsIcon.beginPath();
        ttsIcon.arc(5, -10, 7.6, -0.7, 0.7);
        ttsIcon.strokePath();
        ttsLabel.setColor('#ffffff');
      } else {
        ttsIcon.lineStyle(2.2, 0x94a3b8, 1);
        ttsIcon.beginPath();
        ttsIcon.moveTo(7, -14);
        ttsIcon.lineTo(13, -6);
        ttsIcon.moveTo(13, -14);
        ttsIcon.lineTo(7, -6);
        ttsIcon.strokePath();
        ttsLabel.setColor('#cbd5e1');
      }
    }
  };

  draw();

  musicZone.on('pointerover', () => musicGroup.setScale(1.06));
  musicZone.on('pointerout', () => musicGroup.setScale(1));
  musicZone.on('pointerup', () => {
    audioManager.toggleMusic(scene);
    gameState.syncSnapshotMeta();
    draw();
    audioManager.playSfx(scene, 'sfx_click', 0.6);
  });

  sfxZone.on('pointerover', () => sfxGroup.setScale(1.06));
  sfxZone.on('pointerout', () => sfxGroup.setScale(1));
  sfxZone.on('pointerup', () => {
    audioManager.toggleSfx(scene);
    gameState.syncSnapshotMeta();
    draw();
    audioManager.playSfx(scene, 'sfx_click', 0.6);
  });

  if (showTts && ttsGroup && ttsZone) {
    ttsZone.on('pointerover', () => ttsGroup!.setScale(1.06));
    ttsZone.on('pointerout', () => ttsGroup!.setScale(1));
    ttsZone.on('pointerup', () => {
      const next = ttsManager.toggle();
      gameState.syncSnapshotMeta();
      draw();
      audioManager.playSfx(scene, 'sfx_click', 0.6);
      options?.onTtsToggle?.(next);
    });
    const unsub = ttsManager.onStateChange(() => {
      if (scene.sys.isActive()) draw();
    });
    scene.events.once('shutdown', unsub);
    container.add([musicGroup, sfxGroup, ttsGroup]);
  } else {
    container.add([musicGroup, sfxGroup]);
  }

  return { container, width: totalWidth, refresh: draw };
}

export interface SpeakButtonHandle {
  container: Phaser.GameObjects.Container;
  setPosition: (x: number, y: number) => SpeakButtonHandle;
  setScale: (s: number) => SpeakButtonHandle;
  setVisible: (v: boolean) => SpeakButtonHandle;
  refresh: () => void;
}

/**
 * Compact Vorlesen / Stopp (Read / Stop) button for story modals, logbook, and mission cards.
 * Automatically hides itself if Web Speech API is not supported by the browser.
 */
export function createSpeakButton(
  scene: Phaser.Scene,
  x: number,
  y: number,
  depth: number,
  onClick: () => void,
  options?: { compact?: boolean }
): SpeakButtonHandle {
  const compact = Boolean(options?.compact);
  const w = compact ? 36 : 114;
  const h = compact ? 34 : 34;

  const container = scene.add.container(x, y).setDepth(depth);
  const supported = ttsManager.isSupported();
  container.setVisible(supported);

  const bg = scene.add.graphics();
  const icon = scene.add.graphics();
  const label = compact
    ? undefined
    : scene.add
        .text(11, 0, t('Vorlesen', 'Read'), {
          fontFamily: FONT_DISPLAY,
          fontSize: '15px',
          color: '#ffffff',
        })
        .setOrigin(0.5);
  const hitZone = scene.add.zone(0, 0, w, h).setInteractive({ useHandCursor: true });

  const draw = () => {
    if (!supported) return;
    const speaking = ttsManager.isSpeaking();
    const radius = compact ? 11 : 14;

    bg.clear();
    bg.fillStyle(speaking ? 0xdc2626 : 0x0284c7, 0.96);
    bg.fillRoundedRect(-w / 2, -h / 2, w, h, radius);
    bg.lineStyle(2.5, speaking ? 0xfecaca : 0x0c4a6e, 1);
    bg.strokeRoundedRect(-w / 2, -h / 2, w, h, radius);

    icon.clear();
    const ix = compact ? -2 : -39;
    if (speaking) {
      icon.fillStyle(0xffffff, 1);
      icon.fillRoundedRect(ix - 5, -6, 12, 12, 2);
      label?.setText(t('Stopp', 'Stop'));
    } else {
      icon.fillStyle(0xfef08a, 1);
      icon.fillRect(ix - 7, -4, 4.5, 8);
      icon.fillTriangle(ix - 2.5, -4, ix + 3.5, -8.5, ix + 3.5, 8.5);
      icon.fillTriangle(ix - 2.5, -4, ix - 2.5, 4, ix + 3.5, 8.5);
      icon.lineStyle(2, 0xfef08a, 1);
      icon.beginPath();
      icon.arc(ix + 4.5, 0, 4.2, -0.7, 0.7);
      icon.strokePath();
      icon.beginPath();
      icon.arc(ix + 4.5, 0, 7.2, -0.7, 0.7);
      icon.strokePath();
      label?.setText(t('Vorlesen', 'Read'));
    }
  };

  draw();

  if (supported) {
    hitZone.on('pointerover', () => container.setScale(container.scaleX * 1.06));
    hitZone.on('pointerout', () => {
      const base = (container.getData('baseScale') as number | undefined) ?? 1;
      container.setScale(base);
    });
    hitZone.on('pointerup', () => {
      const base = (container.getData('baseScale') as number | undefined) ?? 1;
      container.setScale(base);
      audioManager.playSfx(scene, 'sfx_click', 0.55);
      onClick();
    });

    const unsub = ttsManager.onStateChange(() => {
      if (scene.sys.isActive()) draw();
    });
    scene.events.once('shutdown', unsub);
  }

  container.add(label ? [bg, icon, label, hitZone] : [bg, icon, hitZone]);

  const handle: SpeakButtonHandle = {
    container,
    setPosition: (nx: number, ny: number) => {
      container.setPosition(nx, ny);
      return handle;
    },
    setScale: (s: number) => {
      container.setData('baseScale', s);
      container.setScale(s);
      return handle;
    },
    setVisible: (v: boolean) => {
      container.setVisible(supported && v);
      return handle;
    },
    refresh: draw,
  };
  return handle;
}

export function createProfileButton(
  scene: Phaser.Scene,
  x: number,
  y: number,
  depth: number,
  onClick: () => void
): ButtonHandle {
  return createPirateButton(scene, x, y, 96, 44, t('Profil', 'Profile'), onClick, {
    fillColor: 0x0f766e,
    highlightColor: 0x5eead4,
    borderColor: 0x134e4a,
    textColor: '#ffffff',
    fontSize: 19,
    depth,
  });
}

export function createInfoButton(
  scene: Phaser.Scene,
  x: number,
  y: number,
  depth: number,
  onClick: () => void,
  compact = false
): ButtonHandle {
  const width = compact ? 44 : 80;
  const label = compact ? 'i' : 'Info';
  return createPirateButton(scene, x, y, width, 44, label, onClick, {
    fillColor: 0xfef3c7,
    highlightColor: 0xffffff,
    borderColor: 0x78350f,
    textColor: '#451a03',
    fontSize: compact ? 22 : 18,
    depth,
  });
}

export interface LanguageToggleHandle {
  container: Phaser.GameObjects.Container;
  width: number;
  setPosition: (x: number, y: number) => LanguageToggleHandle;
  setScale: (s: number) => LanguageToggleHandle;
  refresh: () => void;
}

/**
 * Compact tactile [DE | EN] pirate language toggle pill (78 x 44).
 */
export function createLanguageToggleButton(
  scene: Phaser.Scene,
  x: number,
  y: number,
  depth: number,
  onToggle: (nextLang: Language) => void
): LanguageToggleHandle {
  const w = 78;
  const h = 44;
  const container = scene.add.container(x, y).setDepth(depth);
  const bg = scene.add.graphics();
  const activePill = scene.add.graphics();
  const deText = scene.add
    .text(-18, 0, 'DE', {
      fontFamily: FONT_DISPLAY,
      fontSize: '15px',
      color: '#451a03',
    })
    .setOrigin(0.5);
  const enText = scene.add
    .text(18, 0, 'EN', {
      fontFamily: FONT_DISPLAY,
      fontSize: '15px',
      color: '#fef3c7',
    })
    .setOrigin(0.5);
  const hitZone = scene.add.zone(0, 0, w, h).setInteractive({ useHandCursor: true });

  const draw = () => {
    const lang = getLanguage();
    bg.clear();
    bg.fillStyle(0x451a03, 0.9);
    bg.fillRoundedRect(-w / 2, -h / 2, w, h, 16);
    bg.lineStyle(2.5, 0xfbbf24, 1);
    bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 16);

    activePill.clear();
    activePill.fillStyle(0xf59e0b, 1);
    const pillX = lang === 'de' ? -w / 2 + 4 : 1;
    activePill.fillRoundedRect(pillX, -h / 2 + 4, w / 2 - 5, h - 8, 12);

    deText.setColor(lang === 'de' ? '#451a03' : '#fde68a');
    enText.setColor(lang === 'en' ? '#451a03' : '#fde68a');
  };

  draw();

  hitZone.on('pointerover', () => {
    const base = (container.getData('baseScale') as number | undefined) ?? 1;
    container.setScale(base * 1.05);
  });
  hitZone.on('pointerout', () => {
    const base = (container.getData('baseScale') as number | undefined) ?? 1;
    container.setScale(base);
  });
  hitZone.on('pointerup', () => {
    const base = (container.getData('baseScale') as number | undefined) ?? 1;
    container.setScale(base);
    audioManager.unlockAndStartMusic(scene);
    audioManager.playSfx(scene, 'sfx_click', 0.65);
    const next: Language = getLanguage() === 'de' ? 'en' : 'de';
    gameState.setAppLanguage(next);
    draw();
    onToggle(next);
  });

  container.add([bg, activePill, deText, enText, hitZone]);

  const handle: LanguageToggleHandle = {
    container,
    width: w,
    setPosition: (nx: number, ny: number) => {
      container.setPosition(nx, ny);
      return handle;
    },
    setScale: (s: number) => {
      container.setData('baseScale', s);
      container.setScale(s);
      return handle;
    },
    refresh: draw,
  };
  return handle;
}
