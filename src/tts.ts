type StateListener = () => void;

function detectTtsSupport(): boolean {
  try {
    return (
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof window.speechSynthesis?.speak === 'function' &&
      typeof window.speechSynthesis?.cancel === 'function' &&
      typeof window.SpeechSynthesisUtterance === 'function'
    );
  } catch {
    return false;
  }
}

export function formatTextForGermanSpeech(raw: string): string {
  return raw
    .replace(/[★☆✓✔✕✖⏳☀🌙⛈🌫🌅🔊🔇⏹]/g, ' ')
    .replace(/(\d+)\s*[×x*]\s*(\d+)\s*=\s*\?/g, '$1 mal $2 ist gleich wie viel?')
    .replace(/(\d+)\s*[×x*]\s*(\d+)\s*=/g, '$1 mal $2 ist gleich')
    .replace(/(\d+)\s*[×x*]\s*(\d+)/g, '$1 mal $2')
    .replace(/\s*[–—]\s*/g, ', ')
    .replace(/\n+/g, '. ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function formatEquationForSpeech(a: number, b: number): string {
  return `${a} mal ${b}`;
}

export function scoreGermanVoice(voice: SpeechSynthesisVoice): number {
  const lang = (voice.lang || '').replace('_', '-').toLowerCase();
  if (!lang.startsWith('de')) return -1;

  const name = (voice.name || '').toLowerCase();
  let score = lang === 'de-de' ? 30 : lang === 'de' ? 20 : 10;

  if (/(espeak|mbrola|festival|pico|flite|compact)/i.test(name)) {
    score -= 60;
  } else if (!voice.localService) {
    score += 12;
  }

  if (name.includes('natural')) score += 50;
  if (/(neural|wavenet|premium|enhanced|erweitert)/i.test(name)) score += 45;
  if (name.includes('google')) score += 40;
  if (name.includes('online')) score += 25;
  if (name.includes('microsoft')) score += 15;
  if (/(apple|siri)/i.test(name)) score += 15;
  if (/(katja|amala|conrad|killian|seraphina|florian|anna|helena|petra|stefan|hedda|markus|vicki|yannick)/i.test(name)) {
    score += 20;
  }
  if (voice.default) score += 2;

  return Math.max(0, score);
}

class TextToSpeechController {
  private readonly supported: boolean;
  private enabled = false;
  private speaking = false;
  private preferredVoice: SpeechSynthesisVoice | null = null;
  private preferredVoiceHighQuality = false;
  private listeners = new Set<StateListener>();
  private persistCallback?: (enabled: boolean) => void;

  constructor() {
    this.supported = detectTtsSupport();
    if (this.supported) {
      this.refreshVoices();
      try {
        window.speechSynthesis.addEventListener?.('voiceschanged', () => {
          this.refreshVoices();
        });
      } catch {
        // Ignore older browsers without EventTarget on speechSynthesis
      }
    }
  }

  public isSupported(): boolean {
    return this.supported;
  }

  public isEnabled(): boolean {
    return this.supported && this.enabled;
  }

  public isSpeaking(): boolean {
    return this.supported && this.speaking;
  }

  public init(enabled: boolean, onPersist?: (next: boolean) => void): void {
    this.persistCallback = onPersist;
    this.enabled = this.supported ? Boolean(enabled) : false;
    this.notify();
  }

  public setEnabled(enabled: boolean): boolean {
    if (!this.supported) {
      this.enabled = false;
      return false;
    }
    this.enabled = Boolean(enabled);
    if (!this.enabled) {
      this.stop();
    }
    this.persistCallback?.(this.enabled);
    this.notify();
    return this.enabled;
  }

  public toggle(): boolean {
    return this.setEnabled(!this.enabled);
  }

  public onStateChange(listener: StateListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public speak(rawText: string, options?: { force?: boolean }): boolean {
    if (!this.supported) return false;
    if (!options?.force && !this.enabled) return false;

    const clean = formatTextForGermanSpeech(rawText);
    if (!clean) return false;

    this.stop();

    try {
      this.refreshVoices();
      const utterance = new window.SpeechSynthesisUtterance(clean);
      utterance.lang = this.preferredVoice?.lang || 'de-DE';
      if (this.preferredVoice) {
        utterance.voice = this.preferredVoice;
      }
      utterance.rate = this.preferredVoiceHighQuality ? 0.98 : 0.94;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      utterance.onstart = () => {
        this.speaking = true;
        this.notify();
      };
      utterance.onend = () => {
        this.speaking = false;
        this.notify();
      };
      utterance.onerror = () => {
        this.speaking = false;
        this.notify();
      };

      this.speaking = true;
      this.notify();
      window.speechSynthesis.speak(utterance);
      return true;
    } catch {
      this.speaking = false;
      this.notify();
      return false;
    }
  }

  public speakOrStop(rawText: string): boolean {
    if (!this.supported) return false;
    if (this.speaking) {
      this.stop();
      return false;
    }
    return this.speak(rawText, { force: true });
  }

  public stop(): void {
    if (!this.supported) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speech cancellation errors
    }
    if (this.speaking) {
      this.speaking = false;
      this.notify();
    }
  }

  private refreshVoices(): void {
    if (!this.supported) return;
    try {
      const voices = window.speechSynthesis.getVoices?.() ?? [];
      if (voices.length === 0) return;

      let bestVoice: SpeechSynthesisVoice | null = null;
      let bestScore = -Infinity;

      for (const voice of voices) {
        const s = scoreGermanVoice(voice);
        if (s >= 0 && s > bestScore) {
          bestScore = s;
          bestVoice = voice;
        }
      }

      if (bestVoice) {
        this.preferredVoice = bestVoice;
        this.preferredVoiceHighQuality = bestScore >= 45;
      }
    } catch {
      // Ignore voice enumeration errors
    }
  }

  private notify(): void {
    for (const listener of this.listeners) {
      try {
        listener();
      } catch {
        // Ignore listener errors
      }
    }
  }
}

export const ttsManager = new TextToSpeechController();
