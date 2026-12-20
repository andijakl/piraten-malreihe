import { getLanguage, Language, onLanguageChange } from './i18n';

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

export type MathOperation = 'multiply' | 'divide';

export function formatTextForSpeech(raw: string, lang: Language = getLanguage()): string {
  const stripped = raw.replace(/[★☆✓✔✕✖⏳☀🌙⛈🌫🌅🔊🔇⏹]/g, ' ');
  if (lang === 'en') {
    return stripped
      .replace(/(\d+)\s*[×x*]\s*(\d+)\s*=\s*\?/g, '$1 times $2 equals what?')
      .replace(/(\d+)\s*[×x*]\s*(\d+)\s*=/g, '$1 times $2 equals')
      .replace(/(\d+)\s*[×x*]\s*(\d+)/g, '$1 times $2')
      .replace(/(\d+)(?:\s*÷\s*|\s+:\s+)(\d+)\s*=\s*\?/g, '$1 divided by $2 equals what?')
      .replace(/(\d+)(?:\s*÷\s*|\s+:\s+)(\d+)\s*=/g, '$1 divided by $2 equals')
      .replace(/(\d+)(?:\s*÷\s*|\s+:\s+)(\d+)/g, '$1 divided by $2')
      .replace(/\s*[–—]\s*/g, ', ')
      .replace(/\n+/g, '. ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  return stripped
    .replace(/(\d+)\s*[×x*]\s*(\d+)\s*=\s*\?/g, '$1 mal $2 ist gleich wie viel?')
    .replace(/(\d+)\s*[×x*]\s*(\d+)\s*=/g, '$1 mal $2 ist gleich')
    .replace(/(\d+)\s*[×x*]\s*(\d+)/g, '$1 mal $2')
    .replace(/(\d+)(?:\s*÷\s*|\s+:\s+)(\d+)\s*=\s*\?/g, '$1 geteilt durch $2 ist gleich wie viel?')
    .replace(/(\d+)(?:\s*÷\s*|\s+:\s+)(\d+)\s*=/g, '$1 geteilt durch $2 ist gleich')
    .replace(/(\d+)(?:\s*÷\s*|\s+:\s+)(\d+)/g, '$1 geteilt durch $2')
    .replace(/\s*[–—]\s*/g, ', ')
    .replace(/\n+/g, '. ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function formatTextForGermanSpeech(raw: string): string {
  return formatTextForSpeech(raw, 'de');
}

export function formatEquationForSpeech(
  a: number,
  b: number,
  lang: Language = getLanguage(),
  operation: MathOperation = 'multiply'
): string {
  if (operation === 'divide') {
    return lang === 'en' ? `${a} divided by ${b}` : `${a} geteilt durch ${b}`;
  }
  return lang === 'en' ? `${a} times ${b}` : `${a} mal ${b}`;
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

export function scoreEnglishVoice(voice: SpeechSynthesisVoice): number {
  const lang = (voice.lang || '').replace('_', '-').toLowerCase();
  if (!lang.startsWith('en')) return -1;

  const name = (voice.name || '').toLowerCase();
  let score = lang === 'en-us' || lang === 'en-gb' ? 30 : lang === 'en' ? 20 : 12;

  if (/(espeak|mbrola|festival|pico|flite|compact)/i.test(name)) {
    score -= 60;
  } else if (!voice.localService) {
    score += 12;
  }

  if (name.includes('natural')) score += 50;
  if (/(neural|wavenet|premium|enhanced)/i.test(name)) score += 45;
  if (name.includes('google')) score += 40;
  if (name.includes('online')) score += 25;
  if (name.includes('microsoft')) score += 15;
  if (/(apple|siri)/i.test(name)) score += 15;
  if (/(samantha|aria|jenny|guy|davis|sonia|libby|ryan|karen|daniel|moira|tessa|serena|martha|ava|allison|susan|zoe|emma|olivia)/i.test(name)) {
    score += 20;
  }
  if (voice.default) score += 2;

  return Math.max(0, score);
}

class TextToSpeechController {
  private readonly supported: boolean;
  private enabled = false;
  private speaking = false;
  private preferredVoiceByLang: Record<Language, SpeechSynthesisVoice | null> = {
    de: null,
    en: null,
  };
  private preferredHighQualityByLang: Record<Language, boolean> = {
    de: false,
    en: false,
  };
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
      onLanguageChange(() => {
        this.stop();
        this.refreshVoices();
      });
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

    const lang = getLanguage();
    const clean = formatTextForSpeech(rawText, lang);
    if (!clean) return false;

    this.stop();

    try {
      this.refreshVoices();
      const voice = this.preferredVoiceByLang[lang];
      const highQuality = this.preferredHighQualityByLang[lang];
      const utterance = new window.SpeechSynthesisUtterance(clean);
      utterance.lang = voice?.lang || (lang === 'en' ? 'en-US' : 'de-DE');
      if (voice) {
        utterance.voice = voice;
      }
      utterance.rate = highQuality ? 0.98 : 0.94;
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

      let bestDe: SpeechSynthesisVoice | null = null;
      let bestDeScore = -Infinity;
      let bestEn: SpeechSynthesisVoice | null = null;
      let bestEnScore = -Infinity;

      for (const voice of voices) {
        const sDe = scoreGermanVoice(voice);
        if (sDe >= 0 && sDe > bestDeScore) {
          bestDeScore = sDe;
          bestDe = voice;
        }
        const sEn = scoreEnglishVoice(voice);
        if (sEn >= 0 && sEn > bestEnScore) {
          bestEnScore = sEn;
          bestEn = voice;
        }
      }

      if (bestDe) {
        this.preferredVoiceByLang.de = bestDe;
        this.preferredHighQualityByLang.de = bestDeScore >= 45;
      }
      if (bestEn) {
        this.preferredVoiceByLang.en = bestEn;
        this.preferredHighQualityByLang.en = bestEnScore >= 45;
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
