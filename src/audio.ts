import Phaser from 'phaser';
import { getAudioPrefs, persistAudioPrefs } from './platform';
import { SaveData } from './types';

export type MusicTrackKey =
  | 'pirate_theme'
  | 'pirate_harbor'
  | 'pirate_market'
  | 'pirate_voyage'
  | 'pirate_puzzle'
  | 'pirate_bonus';

export type MusicContext = 'title' | 'map' | 'shop' | 'voyage' | 'lock' | 'bonus' | 'cannon';

interface VolumeSound extends Phaser.Sound.BaseSound {
  volume?: number;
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

const BGM_TARGET_VOLUME = 0.32;
const CROSSFADE_MS = 850;
const QUICK_FADE_IN_MS = 380;
const INSTANT_SWITCH_THRESHOLD_MS = 250;
const CONTEXT_ROTATE_MIN_PLAY_MS = 4000;
const MIN_ROTATABLE_TRACK_SECONDS = 2.0;

const CONTEXT_PLAYLISTS: Record<MusicContext, MusicTrackKey[]> = {
  title: ['pirate_theme', 'pirate_harbor', 'pirate_market'],
  map: ['pirate_harbor', 'pirate_theme', 'pirate_market'],
  shop: ['pirate_market', 'pirate_harbor', 'pirate_theme'],
  voyage: ['pirate_voyage', 'pirate_puzzle', 'pirate_harbor', 'pirate_theme'],
  lock: ['pirate_puzzle', 'pirate_voyage', 'pirate_theme', 'pirate_harbor'],
  bonus: ['pirate_bonus', 'pirate_voyage', 'pirate_market'],
  cannon: ['pirate_voyage', 'pirate_bonus', 'pirate_theme'],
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

  private contextIndices: Record<MusicContext, number> = {
    title: 0,
    map: 0,
    shop: 0,
    voyage: 0,
    lock: 0,
    bonus: 0,
    cannon: 0,
  };

  private activeFades: ActiveFade[] = [];
  private fadeTimerId?: number;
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

  public setContext(scene: Phaser.Scene, context: MusicContext): void {
    this.bindSceneRefs(scene);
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

    const targetKey = this.pickTrackForContext(context, false);
    if (!targetKey) return;

    if (this.currentBgm && this.currentTrackKey === targetKey) {
      if (this.currentBgm.isPaused) {
        this.resumeCurrentBgm();
      } else if (!this.currentBgm.isPlaying) {
        this.playTrack(targetKey, QUICK_FADE_IN_MS);
      }
      return;
    }

    if (
      prevContext === context &&
      this.currentBgm &&
      this.currentBgm.isPlaying &&
      this.currentTrackKey &&
      CONTEXT_PLAYLISTS[context].includes(this.currentTrackKey)
    ) {
      return;
    }

    const elapsedSinceStart = performance.now() - this.trackStartedAt;
    if (this.currentBgm && elapsedSinceStart < INSTANT_SWITCH_THRESHOLD_MS) {
      this.stopAndDestroySound(this.currentBgm);
      this.currentBgm = undefined;
      this.currentTrackKey = null;
      this.playTrack(targetKey, QUICK_FADE_IN_MS);
    } else {
      this.playTrack(targetKey, CROSSFADE_MS);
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
        this.stopAllFadingOutSounds();
        if (this.currentBgm) {
          this.removeFadeForSound(this.currentBgm);
          if (this.currentBgm.isPlaying) {
            this.currentBgm.pause();
          }
        }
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
        this.stopAllFadingOutSounds();
        if (this.currentBgm) {
          this.removeFadeForSound(this.currentBgm);
          if (this.currentBgm.isPlaying) {
            this.currentBgm.pause();
          }
        }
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

  private pickTrackForContext(context: MusicContext, advance: boolean): MusicTrackKey | null {
    const list = CONTEXT_PLAYLISTS[context];
    if (!list || list.length === 0) return null;

    if (advance) {
      this.contextIndices[context] = (this.contextIndices[context] + 1) % list.length;
    }

    const startIdx = this.contextIndices[context] % list.length;
    for (let offset = 0; offset < list.length; offset++) {
      const idx = (startIdx + offset) % list.length;
      const candidate = list[idx];
      if (!this.audioCache || this.audioCache.exists(candidate)) {
        if (
          advance &&
          list.length > 1 &&
          candidate === this.currentTrackKey &&
          offset < list.length - 1
        ) {
          continue;
        }
        this.contextIndices[context] = idx;
        return candidate;
      }
    }
    return null;
  }

  private playTrack(key: MusicTrackKey, fadeInMs: number): void {
    if (!this.soundManager || (this.audioCache && !this.audioCache.exists(key))) {
      return;
    }

    const prevBgm = this.currentBgm;
    if (prevBgm) {
      this.detachCompleteListener(prevBgm);
      this.removeFadeForSound(prevBgm);
      if (prevBgm.isPlaying) {
        const curVol = this.getSoundVolume(prevBgm);
        this.enqueueFade(prevBgm, curVol, 0, Math.min(fadeInMs, CROSSFADE_MS), true);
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
    const isTinyStub =
      typeof nextBgm.totalDuration === 'number' &&
      nextBgm.totalDuration > 0 &&
      nextBgm.totalDuration < MIN_ROTATABLE_TRACK_SECONDS;

    if (isTinyStub && typeof nextBgm.setLoop === 'function') {
      nextBgm.setLoop(true);
    }

    this.currentBgm = nextBgm;
    this.currentTrackKey = key;
    this.trackStartedAt = performance.now();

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
  }

  private onCurrentTrackCompleted(): void {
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
    this.ensureFadeTimer();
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
    if (this.activeFades.length === 0) {
      this.clearFadeTimer();
    }
  }

  private ensureFadeTimer(): void {
    if (this.fadeTimerId !== undefined) return;
    this.fadeTimerId = window.setInterval(() => this.tickFades(), 25);
  }

  private clearFadeTimer(): void {
    if (this.fadeTimerId !== undefined) {
      window.clearInterval(this.fadeTimerId);
      this.fadeTimerId = undefined;
    }
  }

  private tickFades(): void {
    const now = performance.now();
    const remaining: ActiveFade[] = [];

    for (const fade of this.activeFades) {
      const t = Math.min(1, Math.max(0, (now - fade.startTime) / fade.durationMs));
      const vol = fade.from + (fade.to - fade.from) * t;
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
    if (this.activeFades.length === 0) {
      this.clearFadeTimer();
    }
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
