import Phaser from 'phaser';
import { getAudioPrefs, persistAudioPrefs } from './platform';
import { SaveData } from './types';

export type MusicTrackKey =
  | 'pirate_theme'
  | 'pirate_harbor'
  | 'pirate_market'
  | 'pirate_voyage'
  | 'pirate_puzzle'
  | 'pirate_bonus'
  | 'pirate_shanty'
  | 'pirate_storm'
  | 'pirate_lagoon'
  | 'pirate_tavern'
  | 'pirate_compass'
  | 'pirate_victory'
  | 'piko_flight'
  | 'piko_ruins';

export type MusicContext =
  | 'title'
  | 'map'
  | 'shop'
  | 'voyage'
  | 'lock'
  | 'bonus'
  | 'cannon'
  | 'piko'
  | 'victory';

interface VolumeSound extends Phaser.Sound.BaseSound {
  volume?: number;
  seek?: number;
  setVolume?: (value: number) => this;
  setLoop?: (value: boolean) => this;
}

interface ActiveFade {
  sound: VolumeSound;
  from: number;
  to: number;
  startTime: number;
  durationMs: number;
  stopOnComplete: boolean;
}

interface PendingTransition {
  targetContext: MusicContext;
  targetKey: MusicTrackKey;
  triggerAtMs: number;
  fadeMs: number;
}

interface TrackMeta {
  bpm: number;
  beatsPerBar: number;
}

const BGM_TARGET_VOLUME = 0.32;
const CONTEXT_CROSSFADE_MS = 1600;
const END_CROSSFADE_MS = 1800;
const END_CROSSFADE_S = END_CROSSFADE_MS / 1000;
const END_FINISH_WINDOW_S = 5.0;
const MAX_CONTEXT_WAIT_S = 3.6;
const QUICK_FADE_IN_MS = 450;
const CONTEXT_ROTATE_MIN_PLAY_MS = 6000;
const MIN_ROTATABLE_TRACK_SECONDS = 2.0;
const MONITOR_INTERVAL_MS = 35;

const TRACK_META: Record<MusicTrackKey, TrackMeta> = {
  pirate_theme: { bpm: 112.3, beatsPerBar: 4 },
  pirate_harbor: { bpm: 107.7, beatsPerBar: 4 },
  pirate_market: { bpm: 103.4, beatsPerBar: 4 },
  pirate_voyage: { bpm: 117.5, beatsPerBar: 4 },
  pirate_puzzle: { bpm: 112.3, beatsPerBar: 4 },
  pirate_bonus: { bpm: 129.2, beatsPerBar: 4 },
  pirate_shanty: { bpm: 112.3, beatsPerBar: 6 },
  pirate_storm: { bpm: 129.2, beatsPerBar: 4 },
  pirate_lagoon: { bpm: 117.5, beatsPerBar: 4 },
  pirate_tavern: { bpm: 107.7, beatsPerBar: 4 },
  pirate_compass: { bpm: 103.4, beatsPerBar: 4 },
  pirate_victory: { bpm: 117.5, beatsPerBar: 4 },
  piko_flight: { bpm: 120.0, beatsPerBar: 4 },
  piko_ruins: { bpm: 114.0, beatsPerBar: 4 },
};

const TRACK_URLS: Record<MusicTrackKey, string> = {
  pirate_theme: 'assets/audio/pirate_theme.mp3',
  pirate_harbor: 'assets/audio/pirate_harbor.mp3',
  pirate_market: 'assets/audio/pirate_market.mp3',
  pirate_voyage: 'assets/audio/pirate_voyage.mp3',
  pirate_puzzle: 'assets/audio/pirate_puzzle.mp3',
  pirate_bonus: 'assets/audio/pirate_bonus.mp3',
  pirate_shanty: 'assets/audio/pirate_shanty.mp3',
  pirate_storm: 'assets/audio/pirate_storm.mp3',
  pirate_lagoon: 'assets/audio/pirate_lagoon.mp3',
  pirate_tavern: 'assets/audio/pirate_tavern.mp3',
  pirate_compass: 'assets/audio/pirate_compass.mp3',
  pirate_victory: 'assets/audio/pirate_victory.mp3',
  piko_flight: 'assets/audio/piko_flight.mp3',
  piko_ruins: 'assets/audio/piko_ruins.mp3',
};

const CONTEXT_PLAYLISTS: Record<MusicContext, MusicTrackKey[]> = {
  title: ['pirate_theme', 'pirate_shanty', 'pirate_harbor'],
  map: ['pirate_harbor', 'pirate_shanty', 'pirate_theme', 'pirate_lagoon'],
  shop: ['pirate_tavern', 'pirate_market', 'pirate_harbor'],
  voyage: ['pirate_voyage', 'pirate_shanty', 'pirate_theme', 'pirate_compass'],
  lock: ['pirate_compass', 'pirate_puzzle', 'pirate_voyage'],
  bonus: ['pirate_lagoon', 'pirate_bonus', 'pirate_shanty', 'pirate_victory'],
  cannon: ['pirate_storm', 'pirate_voyage', 'pirate_bonus'],
  piko: ['piko_flight', 'piko_ruins'],
  victory: ['pirate_victory', 'pirate_shanty', 'pirate_theme'],
};

export type SfxKey =
  | 'sfx_click'
  | 'sfx_correct'
  | 'sfx_wrong'
  | 'sfx_cannon'
  | 'sfx_splash'
  | 'sfx_coin'
  | 'sfx_purchase'
  | 'sfx_fanfare';

const SFX_VARIANTS: Record<SfxKey, string[]> = {
  sfx_click: ['sfx_click', 'sfx_click_2', 'sfx_click_3'],
  sfx_correct: ['sfx_correct', 'sfx_correct_2', 'sfx_correct_3'],
  sfx_wrong: ['sfx_wrong', 'sfx_wrong_2', 'sfx_wrong_3'],
  sfx_cannon: ['sfx_cannon', 'sfx_cannon_2', 'sfx_cannon_3'],
  sfx_splash: ['sfx_splash_1', 'sfx_splash_2'],
  sfx_coin: ['sfx_coin_1', 'sfx_coin_2', 'sfx_coin_3'],
  sfx_purchase: ['sfx_purchase_1', 'sfx_purchase_2'],
  sfx_fanfare: ['sfx_fanfare', 'sfx_fanfare_2'],
};

const RATE_VARIATION_KEYS = new Set<SfxKey>(['sfx_click', 'sfx_coin', 'sfx_splash', 'sfx_cannon']);

class AudioController {
  private soundManager?: Phaser.Sound.BaseSoundManager;
  private audioCache?: Phaser.Cache.BaseCache;
  private currentBgm?: VolumeSound;
  private currentTrackKey: MusicTrackKey | null = null;
  private currentContext: MusicContext = 'title';
  private trackStartedAt = 0;
  private isCurrentTrackTinyStub = false;
  private endCrossfadeTriggered = false;
  private pendingTransition: PendingTransition | null = null;
  private recentTracks: MusicTrackKey[] = [];

  private contextIndices: Record<MusicContext, number> = {
    title: 0,
    map: 0,
    shop: 0,
    voyage: 0,
    lock: 0,
    bonus: 0,
    cannon: 0,
    piko: 0,
    victory: 0,
  };

  private activeFades: ActiveFade[] = [];
  private monitorTimerId?: number;
  private completeHandlers = new WeakMap<VolumeSound, () => void>();
  private lastSfxVariant: Partial<Record<SfxKey, string>> = {};

  private saveRef?: SaveData;
  private musicMuted = false;
  private sfxMuted = false;
  private unlocked = false;

  public init(saveData: SaveData): void {
    this.saveRef = saveData;
    const prefs = getAudioPrefs();
    this.musicMuted = prefs.musicMuted;
    this.sfxMuted = prefs.sfxMuted;
    saveData.musicMuted = this.musicMuted;
    saveData.sfxMuted = this.sfxMuted;
    saveData.muted = this.musicMuted && this.sfxMuted;
  }

  public isMusicMuted(): boolean {
    return this.musicMuted;
  }

  public isSfxMuted(): boolean {
    return this.sfxMuted;
  }

  public isMuted(): boolean {
    return this.musicMuted && this.sfxMuted;
  }

  public getCurrentTrack(): MusicTrackKey | null {
    return this.currentTrackKey;
  }

  public getCurrentContext(): MusicContext {
    return this.currentContext;
  }

  private bindSceneRefs(scene: Phaser.Scene): void {
    this.soundManager = scene.sound;
    this.audioCache = scene.cache.audio;
  }

  private ensureAudioContext(scene: Phaser.Scene): void {
    this.bindSceneRefs(scene);
    this.unlocked = true;
    try {
      if (scene.sound && 'context' in scene.sound) {
        const ctx = (scene.sound as Phaser.Sound.WebAudioSoundManager).context;
        if (ctx && ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
      }
    } catch {
      // Ignore audio failures in headless/restricted environments
    }
  }

  private preloadMissingTracks(scene: Phaser.Scene, priorityContext: MusicContext): void {
    try {
      if (!scene.load || !scene.cache?.audio || scene.load.isLoading()) return;

      const priorityList = CONTEXT_PLAYLISTS[priorityContext] ?? [];
      const allKeys = Object.keys(TRACK_URLS) as MusicTrackKey[];
      const ordered: MusicTrackKey[] = [
        ...priorityList,
        ...allKeys.filter((k) => !priorityList.includes(k)),
      ];

      let queued = 0;
      for (const key of ordered) {
        if (!scene.cache.audio.exists(key)) {
          scene.load.audio(key, TRACK_URLS[key]);
          queued++;
          if (queued >= 3) break;
        }
      }

      if (queued > 0) {
        scene.load.once('complete', () => {
          if (scene.sys && scene.sys.isActive()) {
            this.preloadMissingTracks(scene, this.currentContext);
          }
        });
        scene.load.start();
      }
    } catch {
      // Ignore background preload errors in restricted environments
    }
  }

  public setContext(scene: Phaser.Scene, context: MusicContext): void {
    this.bindSceneRefs(scene);
    this.preloadMissingTracks(scene, context);
    const prevContext = this.currentContext;

    if (prevContext !== context && this.currentBgm && this.currentBgm.isPlaying) {
      const elapsed = performance.now() - this.trackStartedAt;
      if (elapsed >= CONTEXT_ROTATE_MIN_PLAY_MS) {
        const prevList = CONTEXT_PLAYLISTS[prevContext];
        this.contextIndices[prevContext] = (this.contextIndices[prevContext] + 1) % prevList.length;
      }
    }

    this.currentContext = context;

    if (this.musicMuted || !this.unlocked) {
      this.pendingTransition = null;
      if (prevContext !== context && this.currentBgm) {
        const list = CONTEXT_PLAYLISTS[context];
        if (!this.currentTrackKey || !list.includes(this.currentTrackKey)) {
          this.stopAndDestroySound(this.currentBgm);
          this.currentBgm = undefined;
          this.currentTrackKey = null;
        }
      }
      return;
    }

    const newPlaylist = CONTEXT_PLAYLISTS[context];

    // If the currently playing song already fits the new context, let it finish naturally
    // without cutting or crossfading mid-song.
    if (
      this.currentBgm &&
      this.currentTrackKey &&
      newPlaylist.includes(this.currentTrackKey)
    ) {
      this.pendingTransition = null;
      if (this.currentBgm.isPaused) {
        this.resumeCurrentBgm();
      } else if (!this.currentBgm.isPlaying) {
        this.playTrack(this.currentTrackKey, QUICK_FADE_IN_MS);
      }
      return;
    }

    const targetKey = this.pickTrackForContext(context, false);
    if (!targetKey) return;

    // If nothing is currently playing, start immediately with a gentle fade-in.
    if (!this.currentBgm || !this.currentBgm.isPlaying) {
      this.pendingTransition = null;
      this.playTrack(targetKey, QUICK_FADE_IN_MS);
      return;
    }

    // If a tiny test stub is active or the previous track literally just started (<350ms, still fading in),
    // switch right away instead of holding on a barely-started track.
    const elapsedSinceStart = performance.now() - this.trackStartedAt;
    if (this.isCurrentTrackTinyStub || elapsedSinceStart < 350) {
      this.pendingTransition = null;
      this.stopAndDestroySound(this.currentBgm);
      this.currentBgm = undefined;
      this.currentTrackKey = null;
      this.playTrack(targetKey, QUICK_FADE_IN_MS);
      return;
    }

    // Schedule the context crossfade for the next clean musical phrase/bar boundary
    // (or let the current song finish naturally if it is already in its final seconds).
    const delayMs = this.computeNextBoundaryDelayMs();
    if (delayMs <= 60) {
      this.pendingTransition = null;
      this.playTrack(targetKey, CONTEXT_CROSSFADE_MS);
    } else {
      this.pendingTransition = {
        targetContext: context,
        targetKey,
        triggerAtMs: performance.now() + delayMs,
        fadeMs: CONTEXT_CROSSFADE_MS,
      };
      this.ensureMonitorTimer();
    }
  }

  public unlockAndStartMusic(scene: Phaser.Scene): void {
    this.ensureAudioContext(scene);
    if (this.musicMuted) return;

    try {
      if (this.currentBgm) {
        if (this.currentBgm.isPaused) {
          this.resumeCurrentBgm();
          return;
        }
        if (this.currentBgm.isPlaying) {
          return;
        }
      }
      const key = this.pickTrackForContext(this.currentContext, false);
      if (key) {
        this.playTrack(key, QUICK_FADE_IN_MS);
      }
    } catch {
      // Ignore audio failures in headless/restricted environments
    }
  }

  public toggleMusic(scene: Phaser.Scene): boolean {
    this.musicMuted = !this.musicMuted;
    this.syncSaveFlags();
    persistAudioPrefs(this.musicMuted, this.sfxMuted);

    try {
      if (this.musicMuted) {
        this.pendingTransition = null;
        this.stopAllFadingOutSounds();
        if (this.currentBgm) {
          this.removeFadeForSound(this.currentBgm);
          if (this.currentBgm.isPlaying) {
            this.currentBgm.pause();
          }
        }
        this.maybeClearMonitorTimer();
      } else {
        this.unlockAndStartMusic(scene);
      }
    } catch {
      // Ignore
    }
    return this.musicMuted;
  }

  public toggleSfx(scene: Phaser.Scene): boolean {
    this.sfxMuted = !this.sfxMuted;
    this.syncSaveFlags();
    persistAudioPrefs(this.musicMuted, this.sfxMuted);

    if (!this.sfxMuted) {
      this.ensureAudioContext(scene);
    }
    return this.sfxMuted;
  }

  public toggleMute(scene: Phaser.Scene): boolean {
    const nextMuted = !(this.musicMuted && this.sfxMuted);
    this.musicMuted = nextMuted;
    this.sfxMuted = nextMuted;
    this.syncSaveFlags();
    persistAudioPrefs(this.musicMuted, this.sfxMuted);

    try {
      if (this.musicMuted) {
        this.pendingTransition = null;
        this.stopAllFadingOutSounds();
        if (this.currentBgm) {
          this.removeFadeForSound(this.currentBgm);
          if (this.currentBgm.isPlaying) {
            this.currentBgm.pause();
          }
        }
        this.maybeClearMonitorTimer();
      } else {
        this.unlockAndStartMusic(scene);
      }
    } catch {
      // Ignore
    }
    return this.isMuted();
  }

  private syncSaveFlags(): void {
    if (this.saveRef) {
      this.saveRef.musicMuted = this.musicMuted;
      this.saveRef.sfxMuted = this.sfxMuted;
      this.saveRef.muted = this.musicMuted && this.sfxMuted;
    }
  }

  private pickSfxVariant(scene: Phaser.Scene, key: SfxKey): string | null {
    const candidates = (SFX_VARIANTS[key] ?? [key]).filter((k) => scene.cache.audio.exists(k));
    if (candidates.length === 0) return null;
    if (candidates.length === 1) {
      this.lastSfxVariant[key] = candidates[0];
      return candidates[0];
    }
    const prev = this.lastSfxVariant[key];
    const pool = prev ? candidates.filter((k) => k !== prev) : candidates;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    this.lastSfxVariant[key] = chosen;
    return chosen;
  }

  public playSfx(scene: Phaser.Scene, key: SfxKey, volume = 0.7): void {
    if (this.sfxMuted) return;
    if (!this.unlocked) {
      this.ensureAudioContext(scene);
    }
    try {
      const variant = this.pickSfxVariant(scene, key);
      if (variant) {
        const rate = RATE_VARIATION_KEYS.has(key) ? 0.96 + Math.random() * 0.08 : 1;
        scene.sound.play(variant, { volume, rate });
      }
    } catch {
      // Ignore
    }
  }

  private getWebAudioContext(scene: Phaser.Scene): AudioContext | null {
    try {
      if (scene.sound && 'context' in scene.sound) {
        const ctx = (scene.sound as Phaser.Sound.WebAudioSoundManager).context;
        if (ctx && ctx.state !== 'closed') {
          if (ctx.state === 'suspended') {
            ctx.resume().catch(() => {});
          }
          return ctx;
        }
      }
    } catch {
      // Ignore in restricted/headless environments
    }
    return null;
  }

  private createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
    const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  /**
   * Rich procedural Web Audio API sound effect for opening a treasure chest ("Schatztruhe"),
   * cracking a chest padlock ("Zahlenschloss"), or claiming a treasure reward.
   * Respects the separate "Effekte" (sfxMuted) toggle.
   */
  public playChestOpenSfx(
    scene: Phaser.Scene,
    style: 'chest' | 'lock' | 'reward' = 'chest',
    volume = 0.82
  ): void {
    if (this.sfxMuted) return;
    if (!this.unlocked) {
      this.ensureAudioContext(scene);
    }

    const ctx = this.getWebAudioContext(scene);
    if (!ctx) {
      this.playSfx(scene, style === 'chest' ? 'sfx_fanfare' : 'sfx_coin', volume * 0.8);
      return;
    }

    try {
      const now = ctx.currentTime + 0.008;
      const master = ctx.createGain();
      master.gain.setValueAtTime(Math.max(0.05, Math.min(1, volume)) * 0.44, now);
      master.connect(ctx.destination);

      // Subtle musical key variation so repeated openings stay fresh
      const transposeChoices = [1.0, 1.05946, 1.12246]; // C, C#, D
      const rootMult = transposeChoices[Math.floor(Math.random() * transposeChoices.length)];

      // 1. Brass latch snap + wooden lid creak (for chest and lock)
      if (style === 'chest' || style === 'lock') {
        // Metallic latch click
        const latchOsc = ctx.createOscillator();
        const latchGain = ctx.createGain();
        latchOsc.type = 'triangle';
        latchOsc.frequency.setValueAtTime(1420 * rootMult, now);
        latchOsc.frequency.exponentialRampToValueAtTime(2280 * rootMult, now + 0.042);
        latchGain.gain.setValueAtTime(0.0001, now);
        latchGain.gain.linearRampToValueAtTime(0.45, now + 0.004);
        latchGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
        latchOsc.connect(latchGain);
        latchGain.connect(master);
        latchOsc.start(now);
        latchOsc.stop(now + 0.06);

        // Short filtered click transient
        const clickSrc = ctx.createBufferSource();
        clickSrc.buffer = this.createNoiseBuffer(ctx, 0.045);
        const clickFilter = ctx.createBiquadFilter();
        clickFilter.type = 'bandpass';
        clickFilter.frequency.setValueAtTime(2400, now);
        clickFilter.Q.setValueAtTime(2.5, now);
        const clickGain = ctx.createGain();
        clickGain.gain.setValueAtTime(0.32, now);
        clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
        clickSrc.connect(clickFilter);
        clickFilter.connect(clickGain);
        clickGain.connect(master);
        clickSrc.start(now);
      }

      if (style === 'chest') {
        // Warm wooden chest lid creak sweeping upward
        const creakStart = now + 0.025;
        const creakOsc = ctx.createOscillator();
        const creakFilter = ctx.createBiquadFilter();
        const creakGain = ctx.createGain();
        creakOsc.type = 'sawtooth';
        creakOsc.frequency.setValueAtTime(190, creakStart);
        creakOsc.frequency.exponentialRampToValueAtTime(340, creakStart + 0.11);
        creakOsc.frequency.exponentialRampToValueAtTime(260, creakStart + 0.17);

        creakFilter.type = 'bandpass';
        creakFilter.frequency.setValueAtTime(520, creakStart);
        creakFilter.frequency.exponentialRampToValueAtTime(980, creakStart + 0.14);
        creakFilter.Q.setValueAtTime(4.5, creakStart);

        creakGain.gain.setValueAtTime(0.0001, creakStart);
        creakGain.gain.linearRampToValueAtTime(0.24, creakStart + 0.03);
        creakGain.gain.exponentialRampToValueAtTime(0.0001, creakStart + 0.175);

        creakOsc.connect(creakFilter);
        creakFilter.connect(creakGain);
        creakGain.connect(master);
        creakOsc.start(creakStart);
        creakOsc.stop(creakStart + 0.185);
      }

      // 2. Sparkling golden coin & gem clink cascade
      const coinStart = style === 'chest' ? now + 0.11 : now + 0.04;
      const coinCount = style === 'chest' ? 6 : style === 'reward' ? 5 : 3;
      for (let i = 0; i < coinCount; i++) {
        const t = coinStart + i * 0.048 + Math.random() * 0.012;
        const baseFreq = (2550 + i * 240 + Math.random() * 220) * rootMult;
        const cOsc = ctx.createOscillator();
        const cGain = ctx.createGain();
        cOsc.type = 'sine';
        cOsc.frequency.setValueAtTime(baseFreq, t);
        cOsc.frequency.exponentialRampToValueAtTime(baseFreq * 1.06, t + 0.075);

        cGain.gain.setValueAtTime(0.0001, t);
        cGain.gain.linearRampToValueAtTime(0.18, t + 0.005);
        cGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);

        cOsc.connect(cGain);
        cGain.connect(master);
        cOsc.start(t);
        cOsc.stop(t + 0.12);
      }

      // 3. Shimmering treasure bell/harp arpeggio fanfare
      // Major-9th sparkling intervals: C5, E5, G5, B5, C6, D6, E6, G6
      const notes =
        style === 'chest'
          ? [523.25, 659.25, 783.99, 1046.5, 1174.66, 1318.51, 1567.98]
          : style === 'reward'
            ? [587.33, 739.99, 880.0, 1174.66, 1479.98]
            : [523.25, 659.25, 783.99, 1046.5];

      const arpStart = style === 'chest' ? now + 0.12 : now + 0.05;
      const stepSec = style === 'chest' ? 0.068 : 0.058;

      notes.forEach((freq, idx) => {
        const t = arpStart + idx * stepSec;
        const isFinal = idx === notes.length - 1;
        const f = freq * rootMult * (0.996 + Math.random() * 0.008);
        const decay = isFinal ? 0.68 : 0.36;

        // Warm fundamental bell
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t);

        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(isFinal ? 0.34 : 0.25, t + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + decay);

        osc.connect(gain);
        gain.connect(master);
        osc.start(t);
        osc.stop(t + decay + 0.02);

        // Sparkling 2nd harmonic shimmer overtone
        const shim = ctx.createOscillator();
        const shimGain = ctx.createGain();
        shim.type = 'triangle';
        shim.frequency.setValueAtTime(f * 2, t);

        shimGain.gain.setValueAtTime(0.0001, t);
        shimGain.gain.linearRampToValueAtTime(isFinal ? 0.13 : 0.085, t + 0.008);
        shimGain.gain.exponentialRampToValueAtTime(0.0001, t + decay * 0.72);

        shim.connect(shimGain);
        shimGain.connect(master);
        shim.start(t);
        shim.stop(t + decay * 0.75 + 0.02);
      });
    } catch {
      // Ignore Web Audio scheduling errors in restricted environments
    }
  }

  /**
   * Playful, shimmering Web Audio API sound effect for opening a bottle mail ("Flaschenpost"):
   * hollow cork "POP!" + delicate glass/sea-foam sparkle + aquatic harp chime arpeggio.
   * Respects the separate "Effekte" (sfxMuted) toggle.
   */
  public playBottleOpenSfx(
    scene: Phaser.Scene,
    style: 'open' | 'reward' = 'open',
    volume = 0.8
  ): void {
    if (this.sfxMuted) return;
    if (!this.unlocked) {
      this.ensureAudioContext(scene);
    }

    const ctx = this.getWebAudioContext(scene);
    if (!ctx) {
      this.playSfx(scene, 'sfx_coin', volume * 0.8);
      return;
    }

    try {
      const now = ctx.currentTime + 0.008;
      const master = ctx.createGain();
      master.gain.setValueAtTime(Math.max(0.05, Math.min(1, volume)) * 0.44, now);
      master.connect(ctx.destination);

      const pitchVar = 0.96 + Math.random() * 0.08;

      if (style === 'open') {
        // 1. Hollow cork "POP!" (upward resonant pitch sweep)
        const popOsc = ctx.createOscillator();
        const popGain = ctx.createGain();
        popOsc.type = 'sine';
        popOsc.frequency.setValueAtTime(175 * pitchVar, now);
        popOsc.frequency.exponentialRampToValueAtTime(720 * pitchVar, now + 0.036);
        popOsc.frequency.exponentialRampToValueAtTime(480 * pitchVar, now + 0.095);

        popGain.gain.setValueAtTime(0.0001, now);
        popGain.gain.linearRampToValueAtTime(0.68, now + 0.008);
        popGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);

        popOsc.connect(popGain);
        popGain.connect(master);
        popOsc.start(now);
        popOsc.stop(now + 0.11);

        // Air-puff / sea-foam mist right after the cork pops
        const puffStart = now + 0.022;
        const puffSrc = ctx.createBufferSource();
        puffSrc.buffer = this.createNoiseBuffer(ctx, 0.12);
        const puffFilter = ctx.createBiquadFilter();
        puffFilter.type = 'bandpass';
        puffFilter.frequency.setValueAtTime(1850, puffStart);
        puffFilter.frequency.exponentialRampToValueAtTime(3600, puffStart + 0.1);
        puffFilter.Q.setValueAtTime(1.8, puffStart);
        const puffGain = ctx.createGain();
        puffGain.gain.setValueAtTime(0.0001, puffStart);
        puffGain.gain.linearRampToValueAtTime(0.24, puffStart + 0.014);
        puffGain.gain.exponentialRampToValueAtTime(0.0001, puffStart + 0.11);

        puffSrc.connect(puffFilter);
        puffFilter.connect(puffGain);
        puffGain.connect(master);
        puffSrc.start(puffStart);

        // Delicate glass bottle rim ring
        const glassOsc = ctx.createOscillator();
        const glassGain = ctx.createGain();
        glassOsc.type = 'sine';
        glassOsc.frequency.setValueAtTime(1760 * pitchVar, now + 0.03);
        glassGain.gain.setValueAtTime(0.0001, now + 0.03);
        glassGain.gain.linearRampToValueAtTime(0.16, now + 0.038);
        glassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
        glassOsc.connect(glassGain);
        glassGain.connect(master);
        glassOsc.start(now + 0.03);
        glassOsc.stop(now + 0.25);
      }

      // 2. Shimmering ocean-harp / starlight glissando
      // Bright nautical G-major-7 / Lydian sparkle
      const notes =
        style === 'open'
          ? [783.99, 987.77, 1174.66, 1479.98, 1567.98, 1975.53]
          : [783.99, 987.77, 1174.66, 1567.98, 1975.53, 2349.32];

      const arpStart = style === 'open' ? now + 0.075 : now + 0.02;
      const stepSec = 0.056;

      notes.forEach((freq, idx) => {
        const t = arpStart + idx * stepSec;
        const isFinal = idx === notes.length - 1;
        const f = freq * pitchVar;
        const decay = isFinal ? 0.62 : 0.34;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t);

        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(isFinal ? 0.3 : 0.22, t + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + decay);

        osc.connect(gain);
        gain.connect(master);
        osc.start(t);
        osc.stop(t + decay + 0.02);

        // Soft crystal overtone
        const over = ctx.createOscillator();
        const overGain = ctx.createGain();
        over.type = 'triangle';
        over.frequency.setValueAtTime(f * 2, t);
        overGain.gain.setValueAtTime(0.0001, t);
        overGain.gain.linearRampToValueAtTime(isFinal ? 0.1 : 0.065, t + 0.006);
        overGain.gain.exponentialRampToValueAtTime(0.0001, t + decay * 0.65);

        over.connect(overGain);
        overGain.connect(master);
        over.start(t);
        over.stop(t + decay * 0.68 + 0.02);
      });
    } catch {
      // Ignore Web Audio scheduling errors in restricted environments
    }
  }

  private pickTrackForContext(context: MusicContext, advance: boolean): MusicTrackKey | null {
    const list = CONTEXT_PLAYLISTS[context];
    if (!list || list.length === 0) return null;

    if (advance) {
      this.contextIndices[context] = (this.contextIndices[context] + 1) % list.length;
    }

    const startIdx = this.contextIndices[context] % list.length;

    // First pass: prefer an available track that is not currently playing and not recently played.
    for (let offset = 0; offset < list.length; offset++) {
      const idx = (startIdx + offset) % list.length;
      const candidate = list[idx];
      if (!this.audioCache || this.audioCache.exists(candidate)) {
        if (
          list.length > 1 &&
          (candidate === this.currentTrackKey ||
            (advance && this.recentTracks.includes(candidate))) &&
          offset < list.length - 1
        ) {
          continue;
        }
        this.contextIndices[context] = idx;
        return candidate;
      }
    }

    // Second pass: any available track that differs from the current track if possible.
    for (let offset = 0; offset < list.length; offset++) {
      const idx = (startIdx + offset) % list.length;
      const candidate = list[idx];
      if (!this.audioCache || this.audioCache.exists(candidate)) {
        if (list.length > 1 && candidate === this.currentTrackKey && offset < list.length - 1) {
          continue;
        }
        this.contextIndices[context] = idx;
        return candidate;
      }
    }

    return null;
  }

  private recordRecentTrack(key: MusicTrackKey): void {
    this.recentTracks = [key, ...this.recentTracks.filter((k) => k !== key)].slice(0, 2);
  }

  private getTrackDurationSec(sound: VolumeSound): number {
    if (
      typeof sound.totalDuration === 'number' &&
      Number.isFinite(sound.totalDuration) &&
      sound.totalDuration > 0
    ) {
      return sound.totalDuration;
    }
    return 0;
  }

  private getTrackPositionSec(sound: VolumeSound): number {
    if (typeof sound.seek === 'number' && Number.isFinite(sound.seek) && sound.seek > 0) {
      return sound.seek;
    }
    return Math.max(0, (performance.now() - this.trackStartedAt) / 1000);
  }

  private computeNextBoundaryDelayMs(): number {
    if (!this.currentBgm || !this.currentTrackKey) return 0;

    const posSec = this.getTrackPositionSec(this.currentBgm);
    const durSec = this.getTrackDurationSec(this.currentBgm);

    // If the song is already close to its natural ending, let it finish cleanly up to its outro.
    if (durSec >= MIN_ROTATABLE_TRACK_SECONDS) {
      const remaining = durSec - posSec;
      if (remaining <= END_FINISH_WINDOW_S) {
        const untilOutro = Math.max(0, remaining - END_CROSSFADE_S);
        return Math.round(untilOutro * 1000);
      }
    }

    const meta = TRACK_META[this.currentTrackKey] ?? { bpm: 112, beatsPerBar: 4 };
    const barSec = (60 / meta.bpm) * meta.beatsPerBar;
    const phraseSec = meta.beatsPerBar >= 6 ? barSec : barSec * 2;

    const minLead = 0.18;
    const nextPhrase = Math.ceil((posSec + minLead) / phraseSec) * phraseSec;
    const waitForPhrase = nextPhrase - posSec;

    if (waitForPhrase <= MAX_CONTEXT_WAIT_S) {
      return Math.round(waitForPhrase * 1000);
    }

    const nextBar = Math.ceil((posSec + minLead) / barSec) * barSec;
    const waitForBar = Math.min(MAX_CONTEXT_WAIT_S, Math.max(minLead, nextBar - posSec));
    return Math.round(waitForBar * 1000);
  }

  private playTrack(key: MusicTrackKey, fadeInMs: number): void {
    if (!this.soundManager || (this.audioCache && !this.audioCache.exists(key))) {
      return;
    }

    this.pendingTransition = null;
    this.endCrossfadeTriggered = false;

    const prevBgm = this.currentBgm;
    if (prevBgm) {
      this.detachCompleteListener(prevBgm);
      this.removeFadeForSound(prevBgm);
      if (prevBgm.isPlaying) {
        const curVol = this.getSoundVolume(prevBgm);
        this.enqueueFade(prevBgm, curVol, 0, Math.min(fadeInMs, END_CROSSFADE_MS), true);
      } else {
        this.stopAndDestroySound(prevBgm);
      }
      this.currentBgm = undefined;
    }

    const nextBgm = this.soundManager.add(key, {
      loop: false,
      volume: 0,
    }) as VolumeSound;

    // Headless test harnesses stub MP3s to ~0.1s; loop tiny stubs instead of spin-cycling tracks every 100ms.
    const durSec = this.getTrackDurationSec(nextBgm);
    const isTinyStub = durSec > 0 && durSec < MIN_ROTATABLE_TRACK_SECONDS;

    if (isTinyStub && typeof nextBgm.setLoop === 'function') {
      nextBgm.setLoop(true);
    }

    this.currentBgm = nextBgm;
    this.currentTrackKey = key;
    this.trackStartedAt = performance.now();
    this.isCurrentTrackTinyStub = isTinyStub;
    this.recordRecentTrack(key);

    if (!isTinyStub) {
      const onComplete = () => {
        if (this.currentBgm !== nextBgm) return;
        this.onCurrentTrackCompleted();
      };
      this.completeHandlers.set(nextBgm, onComplete);
      nextBgm.once('complete', onComplete);
    }

    nextBgm.play();
    this.enqueueFade(nextBgm, 0, BGM_TARGET_VOLUME, fadeInMs, false);
    this.ensureMonitorTimer();
  }

  private onCurrentTrackCompleted(): void {
    this.pendingTransition = null;
    this.endCrossfadeTriggered = false;

    if (this.currentBgm) {
      this.detachCompleteListener(this.currentBgm);
      this.removeFadeForSound(this.currentBgm);
      try {
        this.currentBgm.destroy();
      } catch {
        // Ignore
      }
      this.currentBgm = undefined;
    }

    if (this.musicMuted || !this.unlocked) {
      this.maybeClearMonitorTimer();
      return;
    }

    const nextKey = this.pickTrackForContext(this.currentContext, true);
    if (nextKey) {
      this.playTrack(nextKey, QUICK_FADE_IN_MS);
    }
  }

  private resumeCurrentBgm(): void {
    if (!this.currentBgm) return;
    this.removeFadeForSound(this.currentBgm);
    this.setSoundVolume(this.currentBgm, 0);
    this.currentBgm.resume();
    this.enqueueFade(this.currentBgm, 0, BGM_TARGET_VOLUME, QUICK_FADE_IN_MS, false);
    this.ensureMonitorTimer();
  }

  private enqueueFade(
    sound: VolumeSound,
    from: number,
    to: number,
    durationMs: number,
    stopOnComplete: boolean
  ): void {
    this.removeFadeForSound(sound);
    if (durationMs <= 0) {
      this.setSoundVolume(sound, to);
      if (stopOnComplete) {
        this.stopAndDestroySound(sound);
      }
      return;
    }

    this.setSoundVolume(sound, from);
    this.activeFades.push({
      sound,
      from,
      to,
      startTime: performance.now(),
      durationMs,
      stopOnComplete,
    });
    this.ensureMonitorTimer();
  }

  private removeFadeForSound(sound: VolumeSound): void {
    this.activeFades = this.activeFades.filter((f) => f.sound !== sound);
  }

  private stopAllFadingOutSounds(): void {
    const toStop = this.activeFades.filter((f) => f.stopOnComplete).map((f) => f.sound);
    this.activeFades = this.activeFades.filter((f) => !f.stopOnComplete);
    for (const s of toStop) {
      this.stopAndDestroySound(s);
    }
    this.maybeClearMonitorTimer();
  }

  private ensureMonitorTimer(): void {
    if (this.monitorTimerId !== undefined) return;
    this.monitorTimerId = window.setInterval(() => this.tickMonitor(), MONITOR_INTERVAL_MS);
  }

  private maybeClearMonitorTimer(): void {
    const needsMonitor =
      this.activeFades.length > 0 ||
      this.pendingTransition !== null ||
      (this.currentBgm !== undefined &&
        this.currentBgm.isPlaying &&
        !this.isCurrentTrackTinyStub &&
        !this.musicMuted);

    if (!needsMonitor && this.monitorTimerId !== undefined) {
      window.clearInterval(this.monitorTimerId);
      this.monitorTimerId = undefined;
    }
  }

  private tickMonitor(): void {
    const now = performance.now();

    // 1. Advance equal-power volume fades
    if (this.activeFades.length > 0) {
      const remaining: ActiveFade[] = [];
      for (const fade of this.activeFades) {
        const t = Math.min(1, Math.max(0, (now - fade.startTime) / fade.durationMs));
        // Equal-power cosine/sine curve keeps perceived loudness smooth during crossfades
        const ease =
          fade.to > fade.from
            ? Math.sin(t * Math.PI * 0.5)
            : 1 - Math.cos(t * Math.PI * 0.5);
        const vol = fade.from + (fade.to - fade.from) * ease;
        try {
          this.setSoundVolume(fade.sound, vol);
        } catch {
          continue;
        }

        if (t >= 1) {
          if (fade.stopOnComplete) {
            this.stopAndDestroySound(fade.sound);
          }
        } else {
          remaining.push(fade);
        }
      }
      this.activeFades = remaining;
    }

    // 2. Execute any phrase-aligned pending context transition once its downbeat arrives
    if (this.pendingTransition && now >= this.pendingTransition.triggerAtMs) {
      const pending = this.pendingTransition;
      this.pendingTransition = null;
      if (!this.musicMuted && this.unlocked && this.currentContext === pending.targetContext) {
        this.playTrack(pending.targetKey, pending.fadeMs);
        return;
      }
    }

    // 3. Natural end-of-track seamless outro crossfade (let each song finish its full length)
    if (
      this.currentBgm &&
      this.currentBgm.isPlaying &&
      !this.isCurrentTrackTinyStub &&
      !this.endCrossfadeTriggered &&
      !this.musicMuted &&
      this.unlocked
    ) {
      const durSec = this.getTrackDurationSec(this.currentBgm);
      if (durSec >= MIN_ROTATABLE_TRACK_SECONDS + END_CROSSFADE_S) {
        const posSec = this.getTrackPositionSec(this.currentBgm);
        const remainingSec = durSec - posSec;
        if (remainingSec <= END_CROSSFADE_S && remainingSec > 0.05) {
          this.endCrossfadeTriggered = true;
          this.pendingTransition = null;
          const nextKey = this.pickTrackForContext(this.currentContext, true);
          if (nextKey) {
            this.playTrack(nextKey, END_CROSSFADE_MS);
            return;
          }
        }
      }
    }

    this.maybeClearMonitorTimer();
  }

  private detachCompleteListener(sound: VolumeSound): void {
    const handler = this.completeHandlers.get(sound);
    if (handler) {
      try {
        sound.off('complete', handler);
      } catch {
        // Ignore
      }
      this.completeHandlers.delete(sound);
    }
  }

  private stopAndDestroySound(sound: VolumeSound): void {
    this.detachCompleteListener(sound);
    this.removeFadeForSound(sound);
    try {
      if (sound.isPlaying || sound.isPaused) {
        sound.stop();
      }
    } catch {
      // Ignore
    }
    try {
      sound.destroy();
    } catch {
      // Ignore
    }
  }

  private getSoundVolume(sound: VolumeSound): number {
    return typeof sound.volume === 'number' ? sound.volume : BGM_TARGET_VOLUME;
  }

  private setSoundVolume(sound: VolumeSound, value: number): void {
    const clamped = Math.max(0, Math.min(1, value));
    if (typeof sound.setVolume === 'function') {
      sound.setVolume(clamped);
    } else if ('volume' in sound) {
      sound.volume = clamped;
    }
  }
}

export const audioManager = new AudioController();
