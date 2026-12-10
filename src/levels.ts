import { BonusDifficultyConfig, BonusDifficultyId, LevelConfig, PlayMode, Question } from './types';

export const MAX_LEVEL = 11;

export const LEVELS: LevelConfig[] = [
  { id: 1, factor: 10, title: '10er-Reihe', subtitle: '1 × 10 bis 10 × 10', islandName: 'Zehner-Bucht' },
  { id: 2, factor: 5, title: '5er-Reihe', subtitle: '1 × 5 bis 10 × 5', islandName: 'Fünfer-Riff' },
  { id: 3, factor: 2, title: '2er-Reihe', subtitle: '1 × 2 bis 10 × 2', islandName: 'Zweier-Lagune' },
  { id: 4, factor: 3, title: '3er-Reihe', subtitle: '1 × 3 bis 10 × 3', islandName: 'Dreier-Insel' },
  { id: 5, factor: 4, title: '4er-Reihe', subtitle: '1 × 4 bis 10 × 4', islandName: 'Vierer-Kap' },
  { id: 6, factor: 6, title: '6er-Reihe', subtitle: '1 × 6 bis 10 × 6', islandName: 'Sechser-Atoll' },
  { id: 7, factor: 7, title: '7er-Reihe', subtitle: '1 × 7 bis 10 × 7', islandName: 'Siebener-Küste' },
  { id: 8, factor: 8, title: '8er-Reihe', subtitle: '1 × 8 bis 10 × 8', islandName: 'Achter-Hafen' },
  { id: 9, factor: 9, title: '9er-Reihe', subtitle: '1 × 9 bis 10 × 9', islandName: 'Neuner-Felsen' },
  { id: 10, factor: null, title: 'Schatz-Finale', subtitle: 'Gemischte Aufgaben', islandName: 'Goldschatz-Insel' },
  { id: 11, factor: null, title: 'Großes Finale', subtitle: 'Alle Reihen (1er–10er)', islandName: 'Kronenschatz-Insel' },
];

export const PRAISE_MESSAGES: string[] = [
  'Super gemacht!',
  'Volltreffer!',
  'Richtig, Kapitänin!',
  'Klasse gelöst!',
  'Prima!',
  'Stark gerechnet!',
  'Genau richtig!',
];

export const ENCOURAGE_MESSAGES: string[] = [
  'Knapp daneben! Noch +2 Münzen möglich!',
  'Fast! Versuch es noch mal (+2 Münzen)!',
  'Hoppla! Schau noch mal hin (+2 Münzen)!',
];

export function getQuestionCoins(mode: PlayMode, mistakes: number): number {
  if (mistakes >= 2) return 0;
  if (mistakes === 1) return 2;
  return mode === 'lock' || mode === 'cannon' ? 5 : 4;
}

export function getCompletionBonusCoins(mode: PlayMode, stars: number, levelId?: number): number {
  const finaleExtra = levelId === MAX_LEVEL ? 15 : 0;
  if (mode === 'lock' || mode === 'cannon') {
    return (stars === 3 ? 15 : stars === 2 ? 10 : 5) + finaleExtra;
  }
  if (mode === 'bonus') {
    return (stars === 3 ? 12 : stars === 2 ? 8 : 4) + finaleExtra;
  }
  return (stars === 3 ? 10 : stars === 2 ? 6 : 4) + finaleExtra;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildChoices(a: number, b: number, answer: number): number[] {
  const candidates = new Set<number>();

  // Plausible multiplication distractors
  const neighborOffsets = [
    (a - 1) * b,
    (a + 1) * b,
    a * Math.max(1, b - 1),
    a * (b + 1),
    answer + 2,
    answer - 2,
    answer + 5,
    answer - 5,
    answer + 10,
    answer - 10,
    answer + 1,
    answer - 1,
  ];

  for (const val of shuffle(neighborOffsets)) {
    if (val > 0 && val !== answer && Number.isInteger(val)) {
      candidates.add(val);
    }
    if (candidates.size >= 3) break;
  }

  let fallbackOffset = 3;
  while (candidates.size < 3) {
    const cand = answer + fallbackOffset;
    if (cand > 0 && cand !== answer) {
      candidates.add(cand);
    }
    fallbackOffset = fallbackOffset > 0 ? -fallbackOffset : -fallbackOffset + 1;
  }

  return shuffle([answer, ...Array.from(candidates).slice(0, 3)]);
}

export function generateQuestionsForLevel(level: LevelConfig): Question[] {
  const pairs: Array<[number, number]> = [];

  if (level.factor !== null) {
    const multipliers = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    for (const m of multipliers) {
      pairs.push([m, level.factor]);
    }
  } else if (level.id === MAX_LEVEL) {
    // Großes Finale (Kapitel 11): Alle Einmaleins-Reihen von 1er bis 10er vereint!
    // Guaranteed one task from EVERY table 1..10 in shuffled order.
    const tables = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    const multipliers = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10, 1]);
    for (let i = 0; i < tables.length; i++) {
      const f = tables[i];
      const m = f === 1 ? Math.max(2, multipliers[i]) : multipliers[i];
      pairs.push([m, f]);
    }
  } else {
    // Schatz-Finale (Kapitel 10): 10 diverse mixed tasks across tables 2..10
    const allFacts: Array<[number, number]> = [];
    for (const f of [2, 3, 4, 5, 6, 7, 8, 9, 10]) {
      for (let m = 2; m <= 10; m++) {
        allFacts.push([m, f]);
      }
    }
    const picked = shuffle(allFacts).slice(0, 10);
    pairs.push(...picked);
  }

  return pairs.map(([a, b]) => {
    const answer = a * b;
    return {
      a,
      b,
      answer,
      choices: buildChoices(a, b, answer),
    };
  });
}

export function generateQuestionsForBonusLevel(level: LevelConfig, count = 8): Question[] {
  const pairs: Array<[number, number]> = [];

  if (level.factor !== null) {
    const multipliers = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, count);
    for (const m of multipliers) {
      pairs.push([m, level.factor]);
    }
  } else if (level.id === MAX_LEVEL) {
    const tables = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, count);
    const multipliers = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10, 1]);
    for (let i = 0; i < tables.length; i++) {
      const f = tables[i];
      const m = f === 1 ? Math.max(2, multipliers[i]) : multipliers[i];
      pairs.push([m, f]);
    }
  } else {
    const allFacts: Array<[number, number]> = [];
    for (const f of [2, 3, 4, 5, 6, 7, 8, 9, 10]) {
      for (let m = 2; m <= 10; m++) {
        allFacts.push([m, f]);
      }
    }
    const picked = shuffle(allFacts).slice(0, count);
    pairs.push(...picked);
  }

  return pairs.map(([a, b]) => {
    const answer = a * b;
    return {
      a,
      b,
      answer,
      choices: buildChoices(a, b, answer),
    };
  });
}

export const BONUS_DIFFICULTIES: BonusDifficultyConfig[] = [
  {
    id: 'easy',
    label: 'Leicht',
    badgeText: 'Kostenlos',
    wager: 0,
    multiplier: 1,
    payout: 0,
    timeLimitSec: 90,
    bonusTimePerCorrect: 3,
    fillColor: 0xdcfce7,
    borderColor: 0x16a34a,
    badgeColor: 0x15803d,
  },
  {
    id: 'medium',
    label: 'Mittel',
    badgeText: '2× Gewinn',
    wager: 10,
    multiplier: 2,
    payout: 20,
    timeLimitSec: 65,
    bonusTimePerCorrect: 2,
    fillColor: 0xe0f2fe,
    borderColor: 0x0284c7,
    badgeColor: 0x0369a1,
  },
  {
    id: 'hard',
    label: 'Schwer',
    badgeText: '3× Gewinn',
    wager: 25,
    multiplier: 3,
    payout: 75,
    timeLimitSec: 45,
    bonusTimePerCorrect: 1,
    fillColor: 0xffedd5,
    borderColor: 0xd97706,
    badgeColor: 0xb45309,
  },
  {
    id: 'legend',
    label: 'Piraten-Legende',
    badgeText: '4× Gewinn',
    wager: 50,
    multiplier: 4,
    payout: 200,
    timeLimitSec: 35,
    bonusTimePerCorrect: 0,
    fillColor: 0xffe4e6,
    borderColor: 0xe11d48,
    badgeColor: 0xbe123c,
  },
];

export function getBonusDifficulty(id?: BonusDifficultyId): BonusDifficultyConfig {
  return BONUS_DIFFICULTIES.find((d) => d.id === id) ?? BONUS_DIFFICULTIES[0];
}

export function getBonusTimeLimit(level: LevelConfig, difficultyId?: BonusDifficultyId): number {
  if (difficultyId) {
    return getBonusDifficulty(difficultyId).timeLimitSec;
  }
  return level.factor === null ? 105 : 90;
}

export function calculateStars(firstTryCorrect: number, totalQuestions: number): number {
  if (totalQuestions <= 0) return 1;
  const ratio = firstTryCorrect / totalQuestions;
  if (ratio >= 0.85) return 3;
  if (ratio >= 0.55) return 2;
  return 1;
}
