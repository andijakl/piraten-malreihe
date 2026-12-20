import { audioManager } from './audio';
import { getCosmeticById } from './cosmetics';
import { getLanguage, Language, setLanguage } from './i18n';
import { notifyMissionCompletedForBottle } from './messageBottle';
import { DEFAULT_PIRATE_NAME, getPirateName, setActivePirateName } from './pirateName';
import {
  DEFAULT_SAVE,
  getActiveProfile,
  getAudioPrefs,
  persistLanguagePref,
  persistSaveData,
  persistTtsPref,
} from './platform';
import { getCargoForLevel } from './story';
import { ttsManager } from './tts';
import { CargoItem, GameStateSnapshot, PlayMode, SaveData } from './types';

export interface NextCargoRequirement {
  nextLevelId: number;
  cargo: CargoItem;
  missingCoins: number;
  canAfford: boolean;
}

class GameRuntimeState {
  public save: SaveData = structuredClone(DEFAULT_SAVE);
  public activeLevelId = 1;
  public playMode: PlayMode = 'choice';
  public snapshot: GameStateSnapshot = {
    screen: 'title',
    language: getLanguage(),
    score: 0,
    lives: 3,
    currentLevel: 1,
    questionIndex: 0,
    totalQuestions: 10,
    unlockedLevel: 1,
    muted: false,
    musicMuted: false,
    sfxMuted: false,
    ttsSupported: ttsManager.isSupported(),
    ttsEnabled: false,
    playMode: 'choice',
    weather: 'sunny',
    profileName: DEFAULT_PIRATE_NAME,
    pirateName: DEFAULT_PIRATE_NAME,
    currentEquation: '',
    typedAnswer: '',
    storyPrompt: '',
    storyIntroOpen: false,
    equippedCosmetics: [],
    purchasedCargo: [],
    bonusCompletedLevels: [],
    cannonCompletedLevels: [],
    player: {
      x: 0,
      y: 0,
      progress: 0,
    },
  };

  public applyLoadedSave(save: SaveData): void {
    this.save = save;
    if (save.language === 'de' || save.language === 'en') {
      setLanguage(save.language);
    }
    setActivePirateName(this.save.pirateName);
    this.recomputeUnlockedLevel();
    audioManager.init(this.save);
    const audioPrefs = getAudioPrefs();
    ttsManager.init(audioPrefs.ttsEnabled, (nextEnabled) => {
      this.save.ttsEnabled = nextEnabled;
      persistTtsPref(nextEnabled);
      this.syncSnapshotMeta();
    });
    this.syncSnapshotMeta();
  }

  public setAppLanguage(lang: Language): Language {
    const clean = setLanguage(lang);
    this.save.language = clean;
    persistLanguagePref(clean);
    this.syncSnapshotMeta();
    return clean;
  }

  public syncSnapshotMeta(): void {
    setActivePirateName(this.save.pirateName);
    this.snapshot.language = getLanguage();
    this.snapshot.score = this.save.totalCoins;
    this.snapshot.unlockedLevel = this.save.unlockedLevel;
    this.snapshot.musicMuted = audioManager.isMusicMuted();
    this.snapshot.sfxMuted = audioManager.isSfxMuted();
    this.snapshot.muted = audioManager.isMuted();
    this.snapshot.ttsSupported = ttsManager.isSupported();
    this.snapshot.ttsEnabled = ttsManager.isEnabled();
    this.snapshot.musicTrack = audioManager.getCurrentTrack();
    this.snapshot.musicContext = audioManager.getCurrentContext();
    this.snapshot.playMode = this.playMode;
    this.snapshot.profileName = getActiveProfile().name;
    this.snapshot.pirateName = getPirateName();
    this.snapshot.purchasedCargo = [...this.save.purchasedCargo];
    this.snapshot.bonusCompletedLevels = [...this.save.bonusCompletedLevels];
    this.snapshot.cannonCompletedLevels = [...this.save.cannonCompletedLevels];
    this.snapshot.unlockedDivisionMissions = [...this.save.unlockedDivisionMissions];
    this.snapshot.completedDivisionMissions = [...this.save.completedDivisionMissions];
    this.snapshot.equippedCosmetics = Object.values(this.save.equippedCosmetics).filter(
      (v): v is string => typeof v === 'string'
    );
  }

  public isDivisionMissionUnlocked(missionId: number): boolean {
    return (
      this.save.unlockedDivisionMissions.includes(missionId) ||
      this.save.completedDivisionMissions.includes(missionId)
    );
  }

  public isDivisionMissionCompleted(missionId: number): boolean {
    return (
      this.save.completedDivisionMissions.includes(missionId) ||
      (this.save.divisionStars[missionId] ?? 0) > 0
    );
  }

  public getDivisionStars(missionId: number): number {
    return this.save.divisionStars[missionId] ?? 0;
  }

  public getFoundTreasuresCount(): number {
    return this.save.completedDivisionMissions.length;
  }

  public unlockDivisionMission(missionId: number, cost: number): boolean {
    if (this.isDivisionMissionUnlocked(missionId)) return true;
    const cleanCost = Math.max(0, Math.floor(cost));
    if (this.save.totalCoins < cleanCost) return false;
    this.save.totalCoins -= cleanCost;
    this.save.unlockedDivisionMissions.push(missionId);
    this.save.unlockedDivisionMissions.sort((a, b) => a - b);
    this.syncSnapshotMeta();
    persistSaveData(this.save);
    return true;
  }

  public markDivisionMissionCompleted(
    missionId: number,
    starsEarned: number
  ): { newlyFoundTreasure: boolean } {
    const newlyFoundTreasure = !this.save.completedDivisionMissions.includes(missionId);
    if (!this.save.unlockedDivisionMissions.includes(missionId)) {
      this.save.unlockedDivisionMissions.push(missionId);
      this.save.unlockedDivisionMissions.sort((a, b) => a - b);
    }
    if (newlyFoundTreasure) {
      this.save.completedDivisionMissions.push(missionId);
      this.save.completedDivisionMissions.sort((a, b) => a - b);
    }
    const prevStars = this.save.divisionStars[missionId] ?? 0;
    if (starsEarned > prevStars) {
      this.save.divisionStars[missionId] = starsEarned;
    }
    this.stampEarnedDate(`division_${missionId}`);
    notifyMissionCompletedForBottle();
    this.syncSnapshotMeta();
    persistSaveData(this.save);
    return { newlyFoundTreasure };
  }

  public isLevelCompleted(levelId: number): boolean {
    return this.save.completedLevels.includes(levelId) || (this.save.stars[levelId] ?? 0) > 0;
  }

  public isLockCompleted(levelId: number): boolean {
    return (
      this.save.lockCompletedLevels.includes(levelId) ||
      (this.save.lockStars[levelId] ?? 0) > 0
    );
  }

  public isCannonCompleted(levelId: number): boolean {
    return (
      this.save.cannonCompletedLevels.includes(levelId) ||
      (this.save.cannonStars[levelId] ?? 0) > 0
    );
  }

  public isBonusUnlocked(levelId: number): boolean {
    return levelId <= this.save.unlockedLevel;
  }

  public isBonusCompleted(levelId: number): boolean {
    return this.save.bonusCompletedLevels.includes(levelId);
  }

  public getBonusBestTime(levelId: number): number | undefined {
    return this.save.bonusBestTimes[levelId];
  }

  public isCargoPurchased(nextLevelId: number): boolean {
    if (nextLevelId <= 1) return true;
    return this.save.purchasedCargo.includes(nextLevelId);
  }

  private formatTodayGerman(): string {
    const d = new Date();
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    return `${dd}.${mm}.${yyyy}`;
  }

  private stampEarnedDate(key: string): void {
    if (!this.save.earnedDates) {
      this.save.earnedDates = {};
    }
    if (!this.save.earnedDates[key]) {
      this.save.earnedDates[key] = this.formatTodayGerman();
    }
  }

  public markLevelCompleted(levelId: number, starsEarned: number, mode: PlayMode = 'choice'): void {
    if (mode === 'bonus') {
      // Bonus islands are optional and do not alter main chapter completion/unlocking
      return;
    }

    if (!this.save.completedLevels.includes(levelId)) {
      this.save.completedLevels.push(levelId);
      this.save.completedLevels.sort((a, b) => a - b);
    }
    this.stampEarnedDate(`chapter_${levelId}`);
    if (levelId === 11) {
      this.stampEarnedDate('badge_finale');
    }

    const prevStars = this.save.stars[levelId] ?? 0;
    if (starsEarned > prevStars) {
      this.save.stars[levelId] = starsEarned;
    }

    const totalStars = Object.values(this.save.stars).reduce((a, b) => a + b, 0);
    if (totalStars >= 15) {
      this.stampEarnedDate('badge_stars');
    }

    if (mode === 'lock') {
      if (!this.save.lockCompletedLevels.includes(levelId)) {
        this.save.lockCompletedLevels.push(levelId);
        this.save.lockCompletedLevels.sort((a, b) => a - b);
      }
      this.stampEarnedDate('badge_lock');
      const prevLockStars = this.save.lockStars[levelId] ?? 0;
      if (starsEarned > prevLockStars) {
        this.save.lockStars[levelId] = starsEarned;
      }
    }

    if (mode === 'cannon') {
      if (!this.save.cannonCompletedLevels.includes(levelId)) {
        this.save.cannonCompletedLevels.push(levelId);
        this.save.cannonCompletedLevels.sort((a, b) => a - b);
      }
      this.stampEarnedDate('badge_cannon');
      const prevCannonStars = this.save.cannonStars[levelId] ?? 0;
      if (starsEarned > prevCannonStars) {
        this.save.cannonStars[levelId] = starsEarned;
      }
    }

    this.recomputeUnlockedLevel();
    notifyMissionCompletedForBottle();
    this.syncSnapshotMeta();
    persistSaveData(this.save);
  }

  public markBonusCompleted(
    levelId: number,
    elapsedSec: number,
    rewardCosmeticId?: string
  ): { newlyUnlockedReward: boolean; isNewRecord: boolean } {
    if (!this.save.bonusCompletedLevels.includes(levelId)) {
      this.save.bonusCompletedLevels.push(levelId);
      this.save.bonusCompletedLevels.sort((a, b) => a - b);
    }
    this.stampEarnedDate('badge_bonus');

    const cleanSec = Math.max(1, Math.round(elapsedSec));
    const prevBest = this.save.bonusBestTimes[levelId];
    const isNewRecord = prevBest === undefined || cleanSec < prevBest;
    if (isNewRecord) {
      this.save.bonusBestTimes[levelId] = cleanSec;
    }

    let newlyUnlockedReward = false;
    if (rewardCosmeticId) {
      const item = getCosmeticById(rewardCosmeticId);
      if (item && !this.isCosmeticOwned(item.id)) {
        this.save.ownedCosmetics.push(item.id);
        this.save.equippedCosmetics[item.slot] = item.id;
        newlyUnlockedReward = true;
      }
    }

    notifyMissionCompletedForBottle();
    this.syncSnapshotMeta();
    persistSaveData(this.save);
    return { newlyUnlockedReward, isNewRecord };
  }

  public recordBottleCollected(): void {
    const prev = Number.isFinite(this.save.bottlesCollected) ? this.save.bottlesCollected : 0;
    this.save.bottlesCollected = prev + 1;
    this.stampEarnedDate('badge_bottle');
    this.syncSnapshotMeta();
    persistSaveData(this.save);
  }

  public addBonusCoins(amount: number): number {
    const clean = Math.max(0, Math.floor(Number.isFinite(amount) ? amount : 0));
    if (clean > 0) {
      this.save.totalCoins += clean;
      this.syncSnapshotMeta();
      persistSaveData(this.save);
    }
    return this.save.totalCoins;
  }

  public deductCoins(amount: number): boolean {
    const clean = Math.max(0, Math.floor(Number.isFinite(amount) ? amount : 0));
    if (clean === 0) return true;
    if (this.save.totalCoins < clean) return false;
    this.save.totalCoins -= clean;
    this.syncSnapshotMeta();
    persistSaveData(this.save);
    return true;
  }

  public recomputeUnlockedLevel(): number {
    let unlocked = 1;
    for (let next = 2; next <= 10; next++) {
      if (this.isLevelCompleted(next - 1) && this.isCargoPurchased(next)) {
        unlocked = next;
      } else {
        break;
      }
    }
    if (unlocked === 10 && this.isLevelCompleted(10)) {
      unlocked = 11;
    }
    this.save.unlockedLevel = unlocked;
    this.snapshot.unlockedLevel = unlocked;
    return unlocked;
  }

  public getNextCargoRequirement(): NextCargoRequirement | null {
    const unlocked = this.recomputeUnlockedLevel();
    if (unlocked >= 10) return null;
    if (!this.isLevelCompleted(unlocked)) return null;

    const nextLevelId = unlocked + 1;
    if (this.isCargoPurchased(nextLevelId)) return null;

    const cargo = getCargoForLevel(nextLevelId);
    if (!cargo) return null;

    const missingCoins = Math.max(0, cargo.price - this.save.totalCoins);
    return {
      nextLevelId,
      cargo,
      missingCoins,
      canAfford: this.save.totalCoins >= cargo.price,
    };
  }

  public purchaseCargo(nextLevelId: number): boolean {
    const cargo = getCargoForLevel(nextLevelId);
    if (!cargo) return false;
    if (!this.isLevelCompleted(nextLevelId - 1)) return false;
    if (this.isCargoPurchased(nextLevelId)) return true;
    if (this.save.totalCoins < cargo.price) return false;

    this.save.totalCoins -= cargo.price;
    this.save.purchasedCargo.push(nextLevelId);
    this.save.purchasedCargo.sort((a, b) => a - b);
    this.recomputeUnlockedLevel();
    this.syncSnapshotMeta();
    persistSaveData(this.save);
    return true;
  }

  public isCosmeticOwned(id: string): boolean {
    return this.save.ownedCosmetics.includes(id);
  }

  public isCosmeticEquipped(id: string): boolean {
    const item = getCosmeticById(id);
    if (!item) return false;
    return this.save.equippedCosmetics[item.slot] === id;
  }

  public purchaseCosmetic(id: string): boolean {
    const item = getCosmeticById(id);
    if (!item) return false;
    if (item.bonusLevelId !== undefined) return false; // Exclusive to Bonus-Insel!
    if (this.isCosmeticOwned(id)) return true;
    if (this.save.totalCoins < item.price) return false;

    this.save.totalCoins -= item.price;
    this.save.ownedCosmetics.push(id);
    this.save.equippedCosmetics[item.slot] = id;
    this.syncSnapshotMeta();
    persistSaveData(this.save);
    return true;
  }

  public toggleEquipCosmetic(id: string): boolean {
    const item = getCosmeticById(id);
    if (!item || !this.isCosmeticOwned(id)) return false;

    if (this.save.equippedCosmetics[item.slot] === id) {
      delete this.save.equippedCosmetics[item.slot];
    } else {
      this.save.equippedCosmetics[item.slot] = id;
    }
    this.syncSnapshotMeta();
    persistSaveData(this.save);
    return true;
  }
}

export const gameState = new GameRuntimeState();
