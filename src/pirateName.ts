import { isEnglish } from './i18n';

export const DEFAULT_PIRATE_NAME = 'Josefine';

let activePirateName = DEFAULT_PIRATE_NAME;

export function sanitizePirateName(raw: unknown): string {
  if (typeof raw !== 'string') return DEFAULT_PIRATE_NAME;
  const cleaned = raw
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 20);
  return cleaned.length > 0 ? cleaned : DEFAULT_PIRATE_NAME;
}

export function derivePirateNameFromNickname(nickname: string): string {
  const cleaned = sanitizePirateName(nickname);
  const stripped = cleaned
    .replace(
      /^(?:Kapitänin|Kapitän|Käpt[’']n|Piratin|Pirat|Seeräuberin|Seeräuber|Captain|Capt\.?|Pirate|Buccaneer)\s+/i,
      ''
    )
    .trim();
  return stripped.length > 0 ? sanitizePirateName(stripped) : cleaned;
}

export function setActivePirateName(name: string): void {
  activePirateName = sanitizePirateName(name);
}

export function getPirateName(): string {
  return activePirateName;
}

export function getPiratePossessive(name?: string): string {
  const n = sanitizePirateName(name ?? activePirateName);
  if (isEnglish()) {
    return /s$/i.test(n) ? `${n}’` : `${n}’s`;
  }
  return /[sßzx]$/i.test(n) ? `${n}’` : `${n}s`;
}

export function formatPirateText(text: string, name?: string): string {
  const n = sanitizePirateName(name ?? activePirateName);
  if (n === DEFAULT_PIRATE_NAME) {
    return text;
  }
  const poss = getPiratePossessive(n);
  return text
    .replace(/JOSEFINE[’']S/g, poss.toUpperCase())
    .replace(/JOSEFINES/g, poss.toUpperCase())
    .replace(/JOSEFINE/g, n.toUpperCase())
    .replace(/Josefine[’']s/g, poss)
    .replace(/Josefines/g, poss)
    .replace(/Josefine/g, n);
}
