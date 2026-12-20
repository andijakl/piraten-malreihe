import { getLanguage, isEnglish, Language } from './i18n';
import { LEVELS } from './levels';
import { formatPirateText } from './pirateName';

export type BottleMathOperation = 'multiply' | 'divide';

export interface BottleRiddleEncounter {
  kind: 'riddle';
  operation: BottleMathOperation;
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

export function getOperationSymbol(
  operation: BottleMathOperation,
  lang: Language = getLanguage()
): string {
  if (operation === 'divide') {
    return lang === 'en' ? '÷' : ':';
  }
  return '×';
}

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

const RIDDLE_INTROS_EN: Array<{ title: string; text: string }> = [
  {
    title: 'Secret Number Riddle!',
    text: 'Koko fishes a sparkling message in a bottle from the waves! Inside is a little pirate riddle for Josefine:',
  },
  {
    title: 'Captain Goldbeard’s Note!',
    text: 'Josefine carefully pulls out the cork. Inside is a gleaming math puzzle with a golden reward:',
  },
  {
    title: 'Bottle Mail from the Reef!',
    text: '“Squawk! A treasure message!” Koko cries excitedly. Solve the secret times-table riddle for extra gold coins:',
  },
  {
    title: 'The Sea Turtle’s Riddle!',
    text: 'An old glass bottle drifts past! Rolled up inside is a tricky pirate question waiting for Josefine and Koko:',
  },
];

const DIVISION_RIDDLE_INTROS: Array<{ title: string; text: string }> = [
  {
    title: 'Piraten-Teilungs-Rätsel!',
    text: 'Koko fischt eine glitzernde Flaschenpost aus den Wellen! Auf dem Pergament steht eine faire Schatz-Teilungs-Aufgabe für Josefine:',
  },
  {
    title: 'Käpt’n Goldbarts Zettel!',
    text: 'Josefine zieht vorsichtig den Korken heraus. Darin steckt eine knifflige Geteilt-Aufgabe mit Gold-Belohnung:',
  },
  {
    title: 'Flaschenpost vom Riff!',
    text: '„Krächz! Eine Schatz-Nachricht!“, ruft Koko aufgeregt. Löse das geheime Teilungs-Rätsel für extra Goldmünzen:',
  },
  {
    title: 'Rätsel der Meeres-Schildkröte!',
    text: 'Eine alte Glasflasche treibt vorbei! Auf dem gerollten Papier wartet eine spannende Teilungs-Frage auf Josefine und Koko:',
  },
];

const DIVISION_RIDDLE_INTROS_EN: Array<{ title: string; text: string }> = [
  {
    title: 'Pirate Division Riddle!',
    text: 'Koko fishes a sparkling message in a bottle from the waves! Inside is a fair treasure-sharing riddle for Josefine:',
  },
  {
    title: 'Captain Goldbeard’s Note!',
    text: 'Josefine carefully pulls out the cork. Inside is a tricky division puzzle with a golden reward:',
  },
  {
    title: 'Bottle Mail from the Reef!',
    text: '“Squawk! A treasure message!” Koko cries excitedly. Solve the secret division riddle for extra gold coins:',
  },
  {
    title: 'The Sea Turtle’s Riddle!',
    text: 'An old glass bottle drifts past! Rolled up inside is an exciting sharing question waiting for Josefine and Koko:',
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

const TREASURE_FINDS_EN: Array<{ title: string; text: string }> = [
  {
    title: 'Sunken Coin Pouch!',
    text: 'A little velvet pouch was tied to the bottle’s red string! Koko deftly tugs it open and shiny gold coins roll across the deck — what a lucky find for Josefine!',
  },
  {
    title: 'Note from an Old Captain!',
    text: '“Ahoy, brave crew!” the parchment reads. “Whoever finds this bottle may keep my secret supply treasure!” Underneath gleam real pirate gold coins for Josefine and Koko!',
  },
  {
    title: 'Koko’s Eagle Eyes!',
    text: 'Koko flutters around in excitement: “Squawk! Gold! Gold!” Hidden doubloons sparkled at the bottom of the bottle in the sunlight. Josefine tucks the shiny find safely into the chest!',
  },
  {
    title: 'A Thank-You from the Deep!',
    text: 'The little sea turtle from Tenfold Bay sent Josefine a mysterious message in a bottle! Nestled among colorful shells are glittering gold coins as a thank-you.',
  },
  {
    title: 'Shimmering Star Bottle!',
    text: 'As Josefine pops the cork, the scent of ocean air and adventure drifts out. A tiny treasure map sparkles on the note — and tucked right inside the neck is a stack of gold coins!',
  },
  {
    title: 'Bottle Mail from the Lighthouse!',
    text: 'The friendly lighthouse keeper sends Josefine and Koko a cheerful greeting across the waves: “For your brave voyage, here is a fair tailwind and a handful of gold coins!”',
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

function buildDivisionChoices(answer: number, divisor: number): number[] {
  const candidates = new Set<number>();
  const nearOffsets = [
    answer - 1,
    answer + 1,
    answer - 2,
    answer + 2,
    answer + 3,
    answer - 3,
    divisor,
    answer + 4,
    answer - 4,
  ];

  for (const val of shuffle(nearOffsets)) {
    if (val >= 1 && val !== answer && Number.isInteger(val)) {
      candidates.add(val);
    }
    if (candidates.size >= 3) break;
  }

  let fallback = 1;
  while (candidates.size < 3) {
    if (fallback !== answer) {
      candidates.add(fallback);
    }
    fallback += 1;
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

const DIVISION_RIDDLE_CHANCE = 0.45;

export function createBottleEncounter(
  unlockedLevel: number,
  forcedKind?: 'riddle' | 'treasure',
  forcedOperation?: BottleMathOperation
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
    const operation: BottleMathOperation =
      forcedOperation ?? (Math.random() < DIVISION_RIDDLE_CHANCE ? 'divide' : 'multiply');
    const factors = getUnlockedFactors(unlockedLevel);
    const factor = factors[Math.floor(Math.random() * factors.length)];

    let a: number;
    let b: number;
    let answer: number;
    let choices: number[];
    let intros: Array<{ title: string; text: string }>;

    if (operation === 'divide') {
      const multiplier = 1 + Math.floor(Math.random() * 10); // 1..10
      const product = factor * multiplier;
      const divideByFactor = Math.random() < 0.55;
      a = product;
      b = divideByFactor ? factor : multiplier;
      answer = divideByFactor ? multiplier : factor;
      choices = buildDivisionChoices(answer, b);
      intros = isEnglish() ? DIVISION_RIDDLE_INTROS_EN : DIVISION_RIDDLE_INTROS;
    } else {
      a = 2 + Math.floor(Math.random() * 9); // 2..10
      b = factor;
      answer = a * b;
      choices = buildBottleChoices(a, b, answer);
      intros = isEnglish() ? RIDDLE_INTROS_EN : RIDDLE_INTROS;
    }

    const introIdx = pickNonRepeatingIndex(intros.length, lastRiddleIntroIdx);
    lastRiddleIntroIdx = introIdx;
    const intro = intros[introIdx];
    const rewardOptions = [15, 20, 25];
    const rewardCoins = rewardOptions[Math.floor(Math.random() * rewardOptions.length)];

    return {
      kind: 'riddle',
      operation,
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

  const finds = isEnglish() ? TREASURE_FINDS_EN : TREASURE_FINDS;
  const treasureIdx = pickNonRepeatingIndex(finds.length, lastTreasureIdx);
  lastTreasureIdx = treasureIdx;
  const find = finds[treasureIdx];
  const rewardOptions = [10, 12, 15, 18, 20];
  const rewardCoins = rewardOptions[Math.floor(Math.random() * rewardOptions.length)];

  return {
    kind: 'treasure',
    title: find.title,
    storyText: formatPirateText(find.text),
    rewardCoins,
  };
}
