export type Language = 'de' | 'en';

type LanguageListener = (lang: Language) => void;

export function detectBrowserLanguage(): Language {
  try {
    if (typeof navigator !== 'undefined') {
      const candidates: string[] = [];
      if (Array.isArray(navigator.languages)) {
        for (const l of navigator.languages) {
          if (typeof l === 'string' && l.trim()) candidates.push(l.trim().toLowerCase());
        }
      }
      if (typeof navigator.language === 'string' && navigator.language.trim()) {
        candidates.push(navigator.language.trim().toLowerCase());
      }
      if (candidates.length > 0) {
        return candidates[0].startsWith('de') ? 'de' : 'en';
      }
    }
  } catch {
    // Fallback to German if navigator is unavailable
  }
  return 'de';
}

let currentLanguage: Language = detectBrowserLanguage();
const listeners = new Set<LanguageListener>();

function syncDocumentMeta(lang: Language): void {
  try {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.title =
        lang === 'en'
          ? 'Pirate Times Tables – The Multiplication Adventure'
          : 'Piraten Malreihe – Das Einmaleins-Abenteuer';
    }
  } catch {
    // Ignore DOM errors in non-browser environments
  }
}

syncDocumentMeta(currentLanguage);

export function sanitizeLanguage(raw: unknown): Language | undefined {
  if (raw === 'de' || raw === 'en') return raw;
  return undefined;
}

export function getLanguage(): Language {
  return currentLanguage;
}

export function isEnglish(): boolean {
  return currentLanguage === 'en';
}

export function isGerman(): boolean {
  return currentLanguage === 'de';
}

export function t(de: string, en: string): string {
  return currentLanguage === 'en' ? en : de;
}

export function setLanguage(lang: Language): Language {
  const clean: Language = lang === 'en' ? 'en' : 'de';
  const changed = currentLanguage !== clean;
  currentLanguage = clean;
  syncDocumentMeta(clean);
  if (changed) {
    for (const listener of listeners) {
      try {
        listener(clean);
      } catch {
        // Ignore listener errors
      }
    }
  }
  return currentLanguage;
}

export function onLanguageChange(listener: LanguageListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
