import { LEVELS } from './levels';
import { formatPirateText } from './pirateName';

export interface BottleRiddleEncounter {
  kind: 'riddle';
  title: string;
  introText: string;
  a: number;
  b: number;
  answer: number;
  choices: number[];
  rewardCoins: number;
  consolationCoins: number;
}

export interface BottleTreasureEncounter {
  kind: 'treasure';
  title: string;
  storyText: string;
  rewardCoins: number;
}

export type BottleEncounter = BottleRiddleEncounter | BottleTreasureEncounter;

const RIDDLE_INTROS: Array<{ title: string; text: string }> = [
  {
    title: 'Geheimes Zahlen-Rätsel!',
    text: 'Koko fischt eine glitzernde Flaschenpost aus den Wellen! Auf dem Pergament steht ein kleines Piraten-Rätsel für Josefine:',
  },
  {
    title: 'Käpt’n Goldbarts Zettel!',
    text: 'Josefine zieht vorsichtig den Korken heraus. Darin steckt eine funkelnde Rechen-Aufgabe mit Gold-Belohnung:',
  },
  {
    title: 'Flaschenpost vom Riff!',
    text: '„Krächz! Eine Schatz-Nachricht!“, ruft Koko aufgeregt. Löse das geheime Einmaleins-Rätsel für extra Goldmünzen:',
  },
  {
    title: 'Rätsel der Meeres-Schildkröte!',
    text: 'Eine alte Glasflasche treibt vorbei! Auf dem gerollten Papier wartet eine knifflige Piraten-Frage auf Josefine und Koko:',
  },
];

const TREASURE_FINDS: Array<{ title: string; text: string }> = [
  {
    title: 'Versunkener Münzbeutel!',
    text: 'An der roten Schnur der Flaschenpost hing ein kleiner Samtbeutel! Koko zupft ihn geschickt auf und lauter blanke Goldmünzen kullern über das Deck – was für ein Glücksfund für Josefine!',
  },
  {
    title: 'Gruß vom alten Kapitän!',
    text: '„Ahoi, tapfere Crew!“, steht auf dem Pergament. „Wer diese Flasche findet, darf meinen geheimen Proviant-Schatz behalten!“ Darunter glitzern echte Piraten-Goldmünzen für Josefine und Koko!',
  },
  {
    title: 'Kokos Adleraugen!',
    text: 'Koko flattert begeistert im Kreis: „Krächz, Gold! Gold!“ Im Flaschenboden funkelten verborgene Dublonen im Sonnenlicht. Josefine verstaut den glänzenden Fund sicher in der Schatztruhe!',
  },
  {
    title: 'Dankeschön aus der Tiefe!',
    text: 'Die kleine Meeresschildkröte aus der Zehner-Bucht hat Josefine eine geheimnisvolle Flaschenpost geschickt! Zwischen bunten Muscheln liegen funkelnde Goldmünzen als Dankeschön.',
  },
  {
    title: 'Schimmernde Sternen-Flasche!',
    text: 'Als Josefine den Korken öffnet, duftet es nach Meer und Abenteuer. Auf dem Zettel glitzert eine kleine Schatzkarte – und direkt im Flaschenhals klemmte ein Stapel goldener Münzen!',
  },
  {
    title: 'Flaschenpost vom Leuchtturm!',
    text: 'Der freundliche Leuchtturmwärter schickt Josefine und Koko einen fröhlichen Gruß über die Wellen: „Für eure mutige Reise gibt es heute extra Rückenwind und eine Handvoll Goldmünzen!“',
  },
];

const INITIAL_SPAWN_DELAY_MIN_MS = 45000;
const INITIAL_SPAWN_DELAY_MAX_MS = 75000;
const POST_COLLECT_COOLDOWN_MIN_MS = 120000;
const POST_COLLECT_COOLDOWN_MAX_MS = 180000;
const POST_MISSION_MIN_SINCE_COLLECT_MS = 60000;
const POST_MISSION_SPAWN_CHANCE = 0.3;
const POST_MISSION_DELAY_MIN_MS = 3500;
const POST_MISSION_DELAY_MAX_MS = 7500;
const POST_MISSION_COOLDOWN_SHAVE_MS = 15000;

let nextEligibleAtMs = 0;
let lastCollectedAtMs = 0;
let initialized = false;
let collectedCount = 0;
let lastKind: 'riddle' | 'treasure' | null = null;
let sameKindStreak = 0;
let lastRiddleIntroIdx = -1;
let lastTreasureIdx = -1;

function randomMs(minMs: number, maxMs: number): number {
  return minMs + Math.floor(Math.random() * (maxMs - minMs + 1));
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildBottleChoices(a: number, b: number, answer: number): number[] {
  const candidates = new Set<number>();
  const neighborOffsets = [
    (a - 1) * b,
    (a + 1) * b,
    a * Math.max(1, b - 1),
    a * (b + 1),
    answer + b,
    answer - b,
    answer + 2,
    answer - 2,
    answer + 5,
    answer - 5,
    answer + 10,
    answer - 10,
  ];

  for (const val of shuffle(neighborOffsets)) {
    if (val > 0 && val !== answer && Number.isInteger(val)) {
      candidates.add(val);
    }
    if (candidates.size >= 3) break;
  }

  let offset = 3;
  while (candidates.size < 3) {
    const cand = answer + offset;
    if (cand > 0 && cand !== answer) {
      candidates.add(cand);
    }
    offset = offset > 0 ? -offset : -offset + 1;
  }

  return shuffle([answer, ...Array.from(candidates).slice(0, 3)]);
}

function getUnlockedFactors(unlockedLevel: number): number[] {
  const maxUnlocked = Math.max(1, Math.floor(unlockedLevel));
  if (maxUnlocked >= 10) {
    return [2, 3, 4, 5, 6, 7, 8, 9, 10];
  }
  const factors: number[] = [];
  for (const lvl of LEVELS) {
    if (lvl.id <= maxUnlocked && lvl.factor !== null) {
      factors.push(lvl.factor);
    }
  }
  return factors.length > 0 ? factors : [10];
}

function pickNonRepeatingIndex(length: number, lastIdx: number): number {
  if (length <= 1) return 0;
  let idx = Math.floor(Math.random() * length);
  if (idx === lastIdx) {
    idx = (idx + 1 + Math.floor(Math.random() * (length - 1))) % length;
  }
  return idx;
}

export function getBottleRemainingCooldownMs(now = Date.now()): number {
  if (!initialized) {
    initialized = true;
    nextEligibleAtMs = now + randomMs(INITIAL_SPAWN_DELAY_MIN_MS, INITIAL_SPAWN_DELAY_MAX_MS);
  }
  return Math.max(0, nextEligibleAtMs - now);
}

export function markBottleCollected(now = Date.now()): void {
  initialized = true;
  collectedCount += 1;
  lastCollectedAtMs = now;
  nextEligibleAtMs = now + randomMs(POST_COLLECT_COOLDOWN_MIN_MS, POST_COLLECT_COOLDOWN_MAX_MS);
}

export function notifyMissionCompletedForBottle(now = Date.now()): void {
  if (!initialized) {
    initialized = true;
    nextEligibleAtMs = now + randomMs(INITIAL_SPAWN_DELAY_MIN_MS, INITIAL_SPAWN_DELAY_MAX_MS);
  }
  // Occasionally let a fresh Flaschenpost drift in after a completed mission,
  // but keep it rare so it feels like a special surprise on the ocean map.
  const longEnoughSinceLast =
    lastCollectedAtMs === 0 || now - lastCollectedAtMs >= POST_MISSION_MIN_SINCE_COLLECT_MS;
  if (longEnoughSinceLast && Math.random() < POST_MISSION_SPAWN_CHANCE) {
    nextEligibleAtMs = Math.min(
      nextEligibleAtMs,
      now + randomMs(POST_MISSION_DELAY_MIN_MS, POST_MISSION_DELAY_MAX_MS)
    );
  } else if (nextEligibleAtMs > now + POST_MISSION_COOLDOWN_SHAVE_MS) {
    nextEligibleAtMs -= POST_MISSION_COOLDOWN_SHAVE_MS;
  }
}

export function getBottlesCollectedCount(): number {
  return collectedCount;
}

export function forceBottleReadyNow(now = Date.now()): void {
  initialized = true;
  nextEligibleAtMs = now;
}

export function createBottleEncounter(
  unlockedLevel: number,
  forcedKind?: 'riddle' | 'treasure'
): BottleEncounter {
  let kind: 'riddle' | 'treasure';
  if (forcedKind) {
    kind = forcedKind;
  } else if (lastKind === null) {
    // First bottle is 60% riddle, 40% treasure for immediate fun variety
    kind = Math.random() < 0.6 ? 'riddle' : 'treasure';
  } else if (sameKindStreak >= 2) {
    kind = lastKind === 'riddle' ? 'treasure' : 'riddle';
  } else {
    // Alternate with a light random chance
    kind = Math.random() < 0.68 ? (lastKind === 'riddle' ? 'treasure' : 'riddle') : lastKind;
  }

  if (kind === lastKind) {
    sameKindStreak += 1;
  } else {
    lastKind = kind;
    sameKindStreak = 1;
  }

  if (kind === 'riddle') {
    const factors = getUnlockedFactors(unlockedLevel);
    const b = factors[Math.floor(Math.random() * factors.length)];
    const a = 2 + Math.floor(Math.random() * 9); // 2..10
    const answer = a * b;
    const choices = buildBottleChoices(a, b, answer);
    const introIdx = pickNonRepeatingIndex(RIDDLE_INTROS.length, lastRiddleIntroIdx);
    lastRiddleIntroIdx = introIdx;
    const intro = RIDDLE_INTROS[introIdx];
    const rewardOptions = [15, 20, 25];
    const rewardCoins = rewardOptions[Math.floor(Math.random() * rewardOptions.length)];

    return {
      kind: 'riddle',
      title: intro.title,
      introText: formatPirateText(intro.text),
      a,
      b,
      answer,
      choices,
      rewardCoins,
      consolationCoins: 5,
    };
  }

  const treasureIdx = pickNonRepeatingIndex(TREASURE_FINDS.length, lastTreasureIdx);
  lastTreasureIdx = treasureIdx;
  const find = TREASURE_FINDS[treasureIdx];
  const rewardOptions = [10, 12, 15, 18, 20];
  const rewardCoins = rewardOptions[Math.floor(Math.random() * rewardOptions.length)];

  return {
    kind: 'treasure',
    title: find.title,
    storyText: formatPirateText(find.text),
    rewardCoins,
  };
}
