export type Language = 'de' | 'en';

export type ScreenState = 'title' | 'map' | 'shop' | 'playing' | 'victory' | 'gameover';

export type PlayMode = 'choice' | 'lock' | 'bonus' | 'cannon' | 'division';

export type BonusDifficultyId = 'easy' | 'medium' | 'hard' | 'legend';

export interface BonusDifficultyConfig {
  id: BonusDifficultyId;
  label: string;
  badgeText: string;
  wager: number;
  multiplier: number;
  payout: number;
  timeLimitSec: number;
  bonusTimePerCorrect: number;
  fillColor: number;
  borderColor: number;
  badgeColor: number;
}

export type WeatherType = 'sunny' | 'sunset' | 'mist' | 'storm' | 'night';

export interface LevelConfig {
  id: number;
  factor: number | null;
  title: string;
  subtitle: string;
  islandName: string;
}

export interface CargoItem {
  id: number; // Level ID that this cargo unlocks (2..10)
  name: string;
  description: string;
  price: number;
  iconFrame: number; // Frame index in cargo_items_4x4.png
}

export type CosmeticTarget = 'josefine' | 'parrot';

export type CosmeticSlot =
  | 'j_hat'
  | 'j_bandana'
  | 'j_neck'
  | 'j_cape'
  | 'j_hand'
  | 'j_boots'
  | 'p_hat'
  | 'p_scarf'
  | 'p_face'
  | 'p_wings'
  | 'p_tail';

export interface CosmeticItem {
  id: string;
  target: CosmeticTarget;
  slot: CosmeticSlot;
  name: string;
  description: string;
  price: number;
  bonusLevelId?: number; // Exclusive to Bonus-Insel of this level ID (cannot be bought in shop)
}

export interface StoryChapter {
  levelId: number;
  chapterTitle: string;
  introText: string;
  outroText: string;
}

export interface BonusStoryChapter {
  levelId: number;
  bonusIslandName: string;
  title: string;
  introText: string;
  outroText: string;
  timeLimitSec: number;
  questionCount: number;
}

export interface Question {
  a: number;
  b: number;
  answer: number;
  choices: number[];
}

export interface SaveData {
  schemaVersion: number;
  unlockedLevel: number;
  completedLevels: number[];
  purchasedCargo: number[];
  stars: Record<number, number>;
  lockCompletedLevels: number[];
  lockStars: Record<number, number>;
  cannonCompletedLevels: number[];
  cannonStars: Record<number, number>;
  bonusCompletedLevels: number[];
  bonusBestTimes: Record<number, number>;
  totalCoins: number;
  pirateName: string;
  muted: boolean;
  musicMuted: boolean;
  sfxMuted: boolean;
  ttsEnabled: boolean;
  ownedCosmetics: string[];
  equippedCosmetics: Partial<Record<CosmeticSlot, string>>;
  bottlesCollected: number;
  earnedDates: Record<string, string>;
  unlockedDivisionMissions: number[];
  completedDivisionMissions: number[];
  divisionStars: Record<number, number>;
  language?: Language;
}

export interface PirateProfile {
  id: string;
  name: string;
  updatedAt: number;
  save: SaveData;
}

export interface ProfilesBundle {
  schemaVersion: number;
  activeProfileId: string;
  profiles: PirateProfile[];
  musicMuted: boolean;
  sfxMuted: boolean;
  ttsEnabled: boolean;
  language?: Language;
}

export interface GameStateSnapshot {
  screen: ScreenState;
  language: Language;
  score: number;
  lives: number;
  currentLevel: number;
  questionIndex: number;
  totalQuestions: number;
  unlockedLevel: number;
  muted: boolean;
  musicMuted: boolean;
  sfxMuted: boolean;
  ttsSupported: boolean;
  ttsEnabled: boolean;
  musicTrack?: string | null;
  musicContext?: string;
  playMode: PlayMode;
  weather?: WeatherType;
  profileName: string;
  pirateName: string;
  currentEquation: string;
  typedAnswer?: string;
  storyPrompt?: string;
  storyIntroOpen?: boolean;
  bonusTimeRemaining?: number;
  bonusDifficulty?: BonusDifficultyId;
  bonusWager?: number;
  bonusCompletedLevels?: number[];
  cannonCompletedLevels?: number[];
  unlockedDivisionMissions?: number[];
  completedDivisionMissions?: number[];
  divisionMissionId?: number;
  treasureVaultOpen?: boolean;
  choices?: number[];
  equippedCosmetics?: string[];
  purchasedCargo?: number[];
  bottleAvailable?: boolean;
  bottleModalOpen?: boolean;
  bottlePos?: { x: number; y: number } | null;
  certificatesModalOpen?: boolean;
  infoModalOpen?: boolean;
  player: {
    x: number;
    y: number;
    progress: number;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  unlockAll(): void;
  startPlay(levelId: number, mode: PlayMode, bonusDifficulty?: BonusDifficultyId): void;
  startDivisionPlay?(missionId: number): void;
  openTreasureVault?(tab?: 'missions' | 'vault'): void;
  spawnBottleNow?(): void;
  openInfoModal?(): void;
  setLanguage?(lang: Language): void;
}

declare global {
  interface Window {
    game?: GameHandle;
    pillowfort?: {
      storage?: pillowfort.Storage;
      gamepad?: unknown;
      multiplayer?: unknown;
    };
  }
}
