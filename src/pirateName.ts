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
      /^(?:Kapitänin|Kapitän|Käpt[’']n|Piratin|Pirat|Seeräuberin|Seeräuber)\s+/i,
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
  return /[sßzx]$/i.test(n) ? `${n}’` : `${n}s`;
}

export function formatPirateText(text: string, name?: string): string {
  const n = sanitizePirateName(name ?? activePirateName);
  if (n === DEFAULT_PIRATE_NAME) {
    return text;
  }
  const poss = getPiratePossessive(n);
  return text
    .replace(/JOSEFINES/g, poss.toUpperCase())
    .replace(/JOSEFINE/g, n.toUpperCase())
    .replace(/Josefines/g, poss)
    .replace(/Josefine/g, n);
}
