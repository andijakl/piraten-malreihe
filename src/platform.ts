import { getCosmeticById } from './cosmetics';
import {
  detectBrowserLanguage,
  getLanguage,
  Language,
  sanitizeLanguage,
  setLanguage,
  t,
} from './i18n';
import {
  DEFAULT_PIRATE_NAME,
  derivePirateNameFromNickname,
  sanitizePirateName,
} from './pirateName';
import { CosmeticSlot, PirateProfile, ProfilesBundle, SaveData } from './types';

const SAVE_KEY = 'piraten_malreihe_save_v1';
const PROFILES_KEY = 'piraten_malreihe_profiles_v1';
const AUDIO_KEY = 'piraten_malreihe_audio_v1';
const LANG_KEY = 'piraten_malreihe_lang_v1';
const DEFAULT_PROFILE_NAME = DEFAULT_PIRATE_NAME;
const memoryFallback = new Map<string, string>();

const VALID_SLOTS = new Set<CosmeticSlot>([
  'j_hat',
  'j_bandana',
  'j_neck',
  'j_cape',
  'j_hand',
  'j_boots',
  'p_hat',
  'p_scarf',
  'p_face',
  'p_wings',
  'p_tail',
]);

export const DEFAULT_SAVE: SaveData = {
  schemaVersion: 7,
  unlockedLevel: 1,
  completedLevels: [],
  purchasedCargo: [],
  stars: {},
  lockCompletedLevels: [],
  lockStars: {},
  cannonCompletedLevels: [],
  cannonStars: {},
  bonusCompletedLevels: [],
  bonusBestTimes: {},
  totalCoins: 0,
  pirateName: DEFAULT_PIRATE_NAME,
  muted: false,
  musicMuted: false,
  sfxMuted: false,
  ttsEnabled: false,
  ownedCosmetics: [],
  equippedCosmetics: {},
  bottlesCollected: 0,
  earnedDates: {},
  unlockedDivisionMissions: [],
  completedDivisionMissions: [],
  divisionStars: {},
};

let profilesBundle: ProfilesBundle = {
  schemaVersion: 1,
  activeProfileId: 'pirat_1',
  profiles: [
    {
      id: 'pirat_1',
      name: DEFAULT_PROFILE_NAME,
      updatedAt: Date.now(),
      save: structuredClone(DEFAULT_SAVE),
    },
  ],
  musicMuted: false,
  sfxMuted: false,
  ttsEnabled: false,
};

function sanitizeProfileName(raw: unknown): string {
  if (typeof raw !== 'string') return DEFAULT_PROFILE_NAME;
  const cleaned = raw
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 22);
  return cleaned.length > 0 ? cleaned : DEFAULT_PROFILE_NAME;
}

export function sanitizeSave(raw: unknown): SaveData {
  if (!raw || typeof raw !== 'object') {
    return structuredClone(DEFAULT_SAVE);
  }
  const obj = raw as Record<string, unknown>;
  const unlockedRaw = Number(obj.unlockedLevel);
  let unlockedLevel =
    Number.isFinite(unlockedRaw) && unlockedRaw >= 1 && unlockedRaw <= 11
      ? Math.floor(unlockedRaw)
      : 1;

  const coinsRaw = Number(obj.totalCoins);
  const totalCoins = Number.isFinite(coinsRaw) && coinsRaw >= 0 ? Math.floor(coinsRaw) : 0;

  const stars: Record<number, number> = {};
  if (obj.stars && typeof obj.stars === 'object') {
    for (const [k, v] of Object.entries(obj.stars as Record<string, unknown>)) {
      const lvl = Number(k);
      const st = Number(v);
      if (Number.isFinite(lvl) && lvl >= 1 && lvl <= 11 && Number.isFinite(st) && st >= 1 && st <= 3) {
        stars[lvl] = Math.floor(st);
      }
    }
  }

  const lockStars: Record<number, number> = {};
  if (obj.lockStars && typeof obj.lockStars === 'object') {
    for (const [k, v] of Object.entries(obj.lockStars as Record<string, unknown>)) {
      const lvl = Number(k);
      const st = Number(v);
      if (Number.isFinite(lvl) && lvl >= 1 && lvl <= 11 && Number.isFinite(st) && st >= 1 && st <= 3) {
        lockStars[lvl] = Math.floor(st);
      }
    }
  }

  const completedSet = new Set<number>();
  if (Array.isArray(obj.completedLevels)) {
    for (const item of obj.completedLevels) {
      const lvl = Number(item);
      if (Number.isFinite(lvl) && lvl >= 1 && lvl <= 11) {
        completedSet.add(Math.floor(lvl));
      }
    }
  }
  for (const lvlStr of Object.keys(stars)) {
    completedSet.add(Number(lvlStr));
  }
  if (!Array.isArray(obj.completedLevels)) {
    for (let l = 1; l < unlockedLevel; l++) {
      completedSet.add(l);
    }
  }

  const lockCompletedSet = new Set<number>();
  if (Array.isArray(obj.lockCompletedLevels)) {
    for (const item of obj.lockCompletedLevels) {
      const lvl = Number(item);
      if (Number.isFinite(lvl) && lvl >= 1 && lvl <= 11) {
        lockCompletedSet.add(Math.floor(lvl));
        completedSet.add(Math.floor(lvl));
      }
    }
  }
  for (const lvlStr of Object.keys(lockStars)) {
    const lvl = Number(lvlStr);
    lockCompletedSet.add(lvl);
    completedSet.add(lvl);
    if ((lockStars[lvl] ?? 0) > (stars[lvl] ?? 0)) {
      stars[lvl] = lockStars[lvl];
    }
  }

  const cannonStars: Record<number, number> = {};
  if (obj.cannonStars && typeof obj.cannonStars === 'object') {
    for (const [k, v] of Object.entries(obj.cannonStars as Record<string, unknown>)) {
      const lvl = Number(k);
      const st = Number(v);
      if (Number.isFinite(lvl) && lvl >= 1 && lvl <= 11 && Number.isFinite(st) && st >= 1 && st <= 3) {
        cannonStars[lvl] = Math.floor(st);
      }
    }
  }

  const cannonCompletedSet = new Set<number>();
  if (Array.isArray(obj.cannonCompletedLevels)) {
    for (const item of obj.cannonCompletedLevels) {
      const lvl = Number(item);
      if (Number.isFinite(lvl) && lvl >= 1 && lvl <= 11) {
        cannonCompletedSet.add(Math.floor(lvl));
        completedSet.add(Math.floor(lvl));
      }
    }
  }
  for (const lvlStr of Object.keys(cannonStars)) {
    const lvl = Number(lvlStr);
    cannonCompletedSet.add(lvl);
    completedSet.add(lvl);
    if ((cannonStars[lvl] ?? 0) > (stars[lvl] ?? 0)) {
      stars[lvl] = cannonStars[lvl];
    }
  }

  const bonusCompletedSet = new Set<number>();
  if (Array.isArray(obj.bonusCompletedLevels)) {
    for (const item of obj.bonusCompletedLevels) {
      const lvl = Number(item);
      if (Number.isFinite(lvl) && lvl >= 1 && lvl <= 11) {
        bonusCompletedSet.add(Math.floor(lvl));
      }
    }
  }

  const bonusBestTimes: Record<number, number> = {};
  if (obj.bonusBestTimes && typeof obj.bonusBestTimes === 'object') {
    for (const [k, v] of Object.entries(obj.bonusBestTimes as Record<string, unknown>)) {
      const lvl = Number(k);
      const sec = Number(v);
      if (Number.isFinite(lvl) && lvl >= 1 && lvl <= 11 && Number.isFinite(sec) && sec > 0) {
        bonusBestTimes[lvl] = Math.floor(sec);
        bonusCompletedSet.add(lvl);
      }
    }
  }

  const cargoSet = new Set<number>();
  if (Array.isArray(obj.purchasedCargo)) {
    for (const item of obj.purchasedCargo) {
      const id = Number(item);
      if (Number.isFinite(id) && id >= 2 && id <= 10) {
        cargoSet.add(Math.floor(id));
      }
    }
  } else if (unlockedLevel > 1) {
    for (let id = 2; id <= Math.min(10, unlockedLevel); id++) {
      cargoSet.add(id);
    }
  }

  let computedUnlocked = 1;
  for (let next = 2; next <= 10; next++) {
    if (completedSet.has(next - 1) && cargoSet.has(next)) {
      computedUnlocked = next;
    } else {
      break;
    }
  }
  if (computedUnlocked === 10 && completedSet.has(10)) {
    computedUnlocked = 11;
  }
  unlockedLevel = Math.max(1, computedUnlocked);

  const ownedSet = new Set<string>();
  if (Array.isArray(obj.ownedCosmetics)) {
    for (const item of obj.ownedCosmetics) {
      if (typeof item === 'string' && getCosmeticById(item)) {
        ownedSet.add(item);
      }
    }
  }

  const equippedCosmetics: Partial<Record<CosmeticSlot, string>> = {};
  if (obj.equippedCosmetics && typeof obj.equippedCosmetics === 'object') {
    for (const [slotRaw, itemId] of Object.entries(obj.equippedCosmetics as Record<string, unknown>)) {
      const slot = slotRaw as CosmeticSlot;
      if (VALID_SLOTS.has(slot) && typeof itemId === 'string' && ownedSet.has(itemId)) {
        const meta = getCosmeticById(itemId);
        if (meta && meta.slot === slot) {
          equippedCosmetics[slot] = itemId;
        }
      }
    }
  }

  const bottlesRaw = Number(obj.bottlesCollected);
  const bottlesCollected =
    Number.isFinite(bottlesRaw) && bottlesRaw >= 0 ? Math.floor(bottlesRaw) : 0;

  const earnedDates: Record<string, string> = {};
  if (obj.earnedDates && typeof obj.earnedDates === 'object') {
    for (const [k, v] of Object.entries(obj.earnedDates as Record<string, unknown>)) {
      if (typeof k === 'string' && k.length <= 32 && typeof v === 'string' && v.length <= 24) {
        earnedDates[k] = v;
      }
    }
  }

  const divisionStars: Record<number, number> = {};
  if (obj.divisionStars && typeof obj.divisionStars === 'object') {
    for (const [k, v] of Object.entries(obj.divisionStars as Record<string, unknown>)) {
      const mid = Number(k);
      const st = Number(v);
      if (Number.isFinite(mid) && mid >= 1 && mid <= 8 && Number.isFinite(st) && st >= 1 && st <= 3) {
        divisionStars[Math.floor(mid)] = Math.floor(st);
      }
    }
  }

  const completedDivisionSet = new Set<number>();
  if (Array.isArray(obj.completedDivisionMissions)) {
    for (const item of obj.completedDivisionMissions) {
      const mid = Number(item);
      if (Number.isFinite(mid) && mid >= 1 && mid <= 8) {
        completedDivisionSet.add(Math.floor(mid));
      }
    }
  }
  for (const midStr of Object.keys(divisionStars)) {
    completedDivisionSet.add(Number(midStr));
  }

  const unlockedDivisionSet = new Set<number>(completedDivisionSet);
  if (Array.isArray(obj.unlockedDivisionMissions)) {
    for (const item of obj.unlockedDivisionMissions) {
      const mid = Number(item);
      if (Number.isFinite(mid) && mid >= 1 && mid <= 8) {
        unlockedDivisionSet.add(Math.floor(mid));
      }
    }
  }

  const legacyMuted = Boolean(obj.muted);
  const musicMuted = typeof obj.musicMuted === 'boolean' ? obj.musicMuted : legacyMuted;
  const sfxMuted = typeof obj.sfxMuted === 'boolean' ? obj.sfxMuted : legacyMuted;
  const ttsEnabled = typeof obj.ttsEnabled === 'boolean' ? obj.ttsEnabled : false;
  const pirateName = sanitizePirateName(obj.pirateName);
  const language = sanitizeLanguage(obj.language);

  return {
    schemaVersion: 8,
    unlockedLevel,
    completedLevels: Array.from(completedSet).sort((a, b) => a - b),
    purchasedCargo: Array.from(cargoSet).sort((a, b) => a - b),
    stars,
    lockCompletedLevels: Array.from(lockCompletedSet).sort((a, b) => a - b),
    lockStars,
    cannonCompletedLevels: Array.from(cannonCompletedSet).sort((a, b) => a - b),
    cannonStars,
    bonusCompletedLevels: Array.from(bonusCompletedSet).sort((a, b) => a - b),
    bonusBestTimes,
    totalCoins,
    pirateName,
    muted: musicMuted && sfxMuted,
    musicMuted,
    sfxMuted,
    ttsEnabled,
    ownedCosmetics: Array.from(ownedSet),
    equippedCosmetics,
    bottlesCollected,
    earnedDates,
    unlockedDivisionMissions: Array.from(unlockedDivisionSet).sort((a, b) => a - b),
    completedDivisionMissions: Array.from(completedDivisionSet).sort((a, b) => a - b),
    divisionStars,
    language,
  };
}

function readLocalKey(key: string): unknown {
  try {
    const str = window.localStorage.getItem(key);
    if (str) return JSON.parse(str);
  } catch {
    // Sandboxed iframe throws SecurityError on localStorage
  }
  const mem = memoryFallback.get(key);
  if (!mem) return null;
  try {
    return JSON.parse(mem);
  } catch {
    return null;
  }
}

function writeLocalKey(key: string, value: unknown): void {
  const serialized = JSON.stringify(value);
  memoryFallback.set(key, serialized);
  try {
    window.localStorage.setItem(key, serialized);
  } catch {
    // Ignore SecurityError in sandboxed iframes
  }
}

async function readBridgeOrLocal<T>(key: string): Promise<T | null> {
  const storage = window.pillowfort?.storage;
  if (storage) {
    try {
      const raw = await Promise.race([
        storage.get<T>(key, undefined),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 350)),
      ]);
      if (raw !== null && raw !== undefined) return raw;
    } catch {
      // Fall through to localStorage / memory
    }
  }
  return readLocalKey(key) as T | null;
}

function writeBridgeAndLocal(key: string, value: unknown): void {
  writeLocalKey(key, value);
  const storage = window.pillowfort?.storage;
  if (storage) {
    storage.set(key, value).catch(() => {});
  }
}

function sanitizeBundle(
  raw: unknown,
  legacySave: SaveData | null,
  audioRaw: unknown,
  langRaw: unknown
): ProfilesBundle {
  const audioObj = audioRaw && typeof audioRaw === 'object' ? (audioRaw as Record<string, unknown>) : null;
  const savedLangKey = sanitizeLanguage(
    typeof langRaw === 'string'
      ? langRaw
      : langRaw && typeof langRaw === 'object'
        ? (langRaw as Record<string, unknown>).language
        : undefined
  );

  if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    const rawProfiles = Array.isArray(obj.profiles) ? obj.profiles : [];
    const seenIds = new Set<string>();
    const profiles: PirateProfile[] = [];

    for (let i = 0; i < rawProfiles.length; i++) {
      const item = rawProfiles[i];
      if (!item || typeof item !== 'object') continue;
      const p = item as Record<string, unknown>;
      let id = typeof p.id === 'string' && p.id.trim() ? p.id.trim().slice(0, 40) : `pirat_${i + 1}`;
      while (seenIds.has(id)) {
        id = `${id}_${i}`;
      }
      seenIds.add(id);
      const name = sanitizeProfileName(p.name);
      const updatedAt = Number.isFinite(Number(p.updatedAt)) ? Number(p.updatedAt) : Date.now();
      const save = sanitizeSave(p.save);
      profiles.push({ id, name, updatedAt, save });
    }

    if (profiles.length > 0) {
      const activeId =
        typeof obj.activeProfileId === 'string' && profiles.some((p) => p.id === obj.activeProfileId)
          ? obj.activeProfileId
          : profiles[0].id;
      const active = profiles.find((p) => p.id === activeId) ?? profiles[0];
      const musicMuted =
        typeof audioObj?.musicMuted === 'boolean'
          ? audioObj.musicMuted
          : typeof obj.musicMuted === 'boolean'
            ? obj.musicMuted
            : active.save.musicMuted;
      const sfxMuted =
        typeof audioObj?.sfxMuted === 'boolean'
          ? audioObj.sfxMuted
          : typeof obj.sfxMuted === 'boolean'
            ? obj.sfxMuted
            : active.save.sfxMuted;
      const ttsEnabled =
        typeof audioObj?.ttsEnabled === 'boolean'
          ? audioObj.ttsEnabled
          : typeof obj.ttsEnabled === 'boolean'
            ? obj.ttsEnabled
            : active.save.ttsEnabled;
      const resolvedLang: Language =
        active.save.language ??
        sanitizeLanguage(obj.language) ??
        savedLangKey ??
        detectBrowserLanguage();

      active.save.musicMuted = musicMuted;
      active.save.sfxMuted = sfxMuted;
      active.save.muted = musicMuted && sfxMuted;
      active.save.ttsEnabled = ttsEnabled;
      active.save.language = resolvedLang;

      return {
        schemaVersion: 1,
        activeProfileId: activeId,
        profiles,
        musicMuted,
        sfxMuted,
        ttsEnabled,
        language: resolvedLang,
      };
    }
  }

  const baseSave = legacySave ? sanitizeSave(legacySave) : structuredClone(DEFAULT_SAVE);
  const musicMuted = typeof audioObj?.musicMuted === 'boolean' ? audioObj.musicMuted : baseSave.musicMuted;
  const sfxMuted = typeof audioObj?.sfxMuted === 'boolean' ? audioObj.sfxMuted : baseSave.sfxMuted;
  const ttsEnabled = typeof audioObj?.ttsEnabled === 'boolean' ? audioObj.ttsEnabled : baseSave.ttsEnabled;
  const resolvedLang: Language = baseSave.language ?? savedLangKey ?? detectBrowserLanguage();
  baseSave.musicMuted = musicMuted;
  baseSave.sfxMuted = sfxMuted;
  baseSave.muted = musicMuted && sfxMuted;
  baseSave.ttsEnabled = ttsEnabled;
  baseSave.language = resolvedLang;

  return {
    schemaVersion: 1,
    activeProfileId: 'pirat_1',
    profiles: [
      {
        id: 'pirat_1',
        name: DEFAULT_PROFILE_NAME,
        updatedAt: Date.now(),
        save: baseSave,
      },
    ],
    musicMuted,
    sfxMuted,
    ttsEnabled,
    language: resolvedLang,
  };
}

function persistBundle(): void {
  const active = getActiveProfile();
  const lang = active.save.language ?? profilesBundle.language ?? getLanguage();
  active.save.musicMuted = profilesBundle.musicMuted;
  active.save.sfxMuted = profilesBundle.sfxMuted;
  active.save.muted = profilesBundle.musicMuted && profilesBundle.sfxMuted;
  active.save.ttsEnabled = profilesBundle.ttsEnabled;
  active.save.language = lang;
  profilesBundle.language = lang;
  writeBridgeAndLocal(PROFILES_KEY, profilesBundle);
  writeBridgeAndLocal(SAVE_KEY, active.save);
  writeBridgeAndLocal(AUDIO_KEY, {
    musicMuted: profilesBundle.musicMuted,
    sfxMuted: profilesBundle.sfxMuted,
    ttsEnabled: profilesBundle.ttsEnabled,
  });
  writeBridgeAndLocal(LANG_KEY, { language: lang });
}

export async function loadSaveData(): Promise<SaveData> {
  const [rawBundle, rawLegacy, rawAudio, rawLang] = await Promise.all([
    readBridgeOrLocal<unknown>(PROFILES_KEY),
    readBridgeOrLocal<unknown>(SAVE_KEY),
    readBridgeOrLocal<unknown>(AUDIO_KEY),
    readBridgeOrLocal<unknown>(LANG_KEY),
  ]);

  const legacySave = rawLegacy ? sanitizeSave(rawLegacy) : null;
  profilesBundle = sanitizeBundle(rawBundle, legacySave, rawAudio, rawLang);
  const active = getActiveProfile();
  const resolvedLang = active.save.language ?? profilesBundle.language ?? detectBrowserLanguage();
  setLanguage(resolvedLang);
  active.save.language = resolvedLang;
  profilesBundle.language = resolvedLang;
  persistBundle();
  return structuredClone(active.save);
}

export function persistSaveData(data: SaveData): void {
  const clean = sanitizeSave(data);
  clean.musicMuted = profilesBundle.musicMuted;
  clean.sfxMuted = profilesBundle.sfxMuted;
  clean.muted = profilesBundle.musicMuted && profilesBundle.sfxMuted;
  clean.ttsEnabled = profilesBundle.ttsEnabled;
  clean.language = clean.language ?? profilesBundle.language ?? getLanguage();

  const active = getActiveProfile();
  active.save = clean;
  active.updatedAt = Date.now();
  persistBundle();
}

export function persistAudioPrefs(musicMuted: boolean, sfxMuted: boolean): void {
  profilesBundle.musicMuted = Boolean(musicMuted);
  profilesBundle.sfxMuted = Boolean(sfxMuted);
  persistBundle();
}

export function persistTtsPref(ttsEnabled: boolean): void {
  profilesBundle.ttsEnabled = Boolean(ttsEnabled);
  persistBundle();
}

export function persistLanguagePref(lang: Language): void {
  const clean: Language = lang === 'en' ? 'en' : 'de';
  profilesBundle.language = clean;
  const active = getActiveProfile();
  active.save.language = clean;
  active.updatedAt = Date.now();
  persistBundle();
}

export function getAudioPrefs(): { musicMuted: boolean; sfxMuted: boolean; ttsEnabled: boolean } {
  return {
    musicMuted: profilesBundle.musicMuted,
    sfxMuted: profilesBundle.sfxMuted,
    ttsEnabled: profilesBundle.ttsEnabled,
  };
}

export function getProfilesState(): { activeProfileId: string; profiles: PirateProfile[] } {
  return {
    activeProfileId: profilesBundle.activeProfileId,
    profiles: profilesBundle.profiles.map((p) => ({
      id: p.id,
      name: p.name,
      updatedAt: p.updatedAt,
      save: structuredClone(p.save),
    })),
  };
}

export function getActiveProfile(): PirateProfile {
  const found = profilesBundle.profiles.find((p) => p.id === profilesBundle.activeProfileId);
  if (found) return found;
  profilesBundle.activeProfileId = profilesBundle.profiles[0].id;
  return profilesBundle.profiles[0];
}

export function createProfile(nickname: string): PirateProfile {
  const name = sanitizeProfileName(nickname);
  const id = `pirat_${Date.now().toString(36)}_${Math.floor(Math.random() * 1000)}`;
  const save = structuredClone(DEFAULT_SAVE);
  save.pirateName = derivePirateNameFromNickname(name);
  save.musicMuted = profilesBundle.musicMuted;
  save.sfxMuted = profilesBundle.sfxMuted;
  save.muted = save.musicMuted && save.sfxMuted;
  save.ttsEnabled = profilesBundle.ttsEnabled;
  save.language = getLanguage();

  const profile: PirateProfile = {
    id,
    name,
    updatedAt: Date.now(),
    save,
  };

  profilesBundle.profiles.push(profile);
  profilesBundle.activeProfileId = id;
  persistBundle();
  return structuredClone(profile);
}

export function switchProfile(profileId: string): SaveData | null {
  const target = profilesBundle.profiles.find((p) => p.id === profileId);
  if (!target) return null;
  profilesBundle.activeProfileId = target.id;
  target.save.musicMuted = profilesBundle.musicMuted;
  target.save.sfxMuted = profilesBundle.sfxMuted;
  target.save.muted = profilesBundle.musicMuted && profilesBundle.sfxMuted;
  target.save.ttsEnabled = profilesBundle.ttsEnabled;
  const targetLang = target.save.language ?? profilesBundle.language ?? getLanguage();
  target.save.language = targetLang;
  profilesBundle.language = targetLang;
  setLanguage(targetLang);
  persistBundle();
  return structuredClone(target.save);
}

export function renameActiveProfile(nickname: string): PirateProfile {
  const active = getActiveProfile();
  active.name = sanitizeProfileName(nickname);
  active.updatedAt = Date.now();
  persistBundle();
  return structuredClone(active);
}

export function updateActivePirateName(pirateNameRaw: string): PirateProfile {
  const active = getActiveProfile();
  const prevPirateName = sanitizePirateName(active.save.pirateName);
  const nextPirateName = sanitizePirateName(pirateNameRaw);
  active.save.pirateName = nextPirateName;

  // Keep profile display name aligned if it was using the default or previous pirate name
  const lowerActive = active.name.trim().toLowerCase();
  const prevLower = prevPirateName.toLowerCase();
  if (
    lowerActive === 'kapitän josefine' ||
    lowerActive === 'kapitänin josefine' ||
    lowerActive === 'captain josefine' ||
    lowerActive === prevLower ||
    lowerActive === `kapitän ${prevLower}` ||
    lowerActive === `kapitänin ${prevLower}` ||
    lowerActive === `captain ${prevLower}`
  ) {
    active.name = nextPirateName;
  }

  active.updatedAt = Date.now();
  persistBundle();
  return structuredClone(active);
}

export function deleteProfile(profileId: string): boolean {
  if (profilesBundle.profiles.length <= 1) return false;
  const idx = profilesBundle.profiles.findIndex((p) => p.id === profileId);
  if (idx < 0) return false;
  profilesBundle.profiles.splice(idx, 1);
  if (profilesBundle.activeProfileId === profileId) {
    profilesBundle.activeProfileId = profilesBundle.profiles[0].id;
  }
  persistBundle();
  return true;
}

function utf8ToBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToUtf8(b64: string): string {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function exportProfileCode(profile?: PirateProfile): string {
  const target = profile ?? getActiveProfile();
  const cleanSave = sanitizeSave(target.save);
  const payload = {
    v: 1,
    name: sanitizeProfileName(target.name),
    pirateName: cleanSave.pirateName,
    save: cleanSave,
  };
  return `PIRAT1:${utf8ToBase64(JSON.stringify(payload))}`;
}

export function importProfileCode(
  rawCode: string
): { ok: true; profile: PirateProfile; save: SaveData } | { ok: false; error: string } {
  const trimmed = rawCode.trim();
  if (!trimmed) {
    return {
      ok: false,
      error: t(
        'Bitte füge zuerst einen Speicher-Code ein.',
        'Please paste a save code first.'
      ),
    };
  }

  const b64 = trimmed.startsWith('PIRAT1:') ? trimmed.slice(7).trim() : trimmed;
  let parsed: unknown;
  try {
    const json = base64ToUtf8(b64);
    parsed = JSON.parse(json);
  } catch {
    return {
      ok: false,
      error: t(
        'Ungültiger Speicher-Code! Bitte prüfe, ob der ganze Code kopiert wurde.',
        'Invalid save code! Please make sure the entire code was copied.'
      ),
    };
  }

  if (!parsed || typeof parsed !== 'object') {
    return {
      ok: false,
      error: t(
        'Speicher-Code konnte nicht gelesen werden.',
        'Could not read the save code.'
      ),
    };
  }

  const obj = parsed as Record<string, unknown>;
  const rawSave = obj.save && typeof obj.save === 'object' ? obj.save : obj;
  const saveObj = rawSave as Record<string, unknown>;
  const hasKnownFields =
    'unlockedLevel' in saveObj ||
    'totalCoins' in saveObj ||
    'completedLevels' in saveObj ||
    'stars' in saveObj;

  if (!hasKnownFields) {
    return {
      ok: false,
      error: t(
        'Dieser Code gehört nicht zu Piraten Malreihe.',
        'This code does not belong to Pirate Times Tables.'
      ),
    };
  }

  const importedName = sanitizeProfileName(obj.name ?? getActiveProfile().name);
  const cleanSave = sanitizeSave(rawSave);
  if (typeof saveObj.pirateName === 'string' && saveObj.pirateName.trim()) {
    cleanSave.pirateName = sanitizePirateName(saveObj.pirateName);
  } else if (typeof obj.pirateName === 'string' && obj.pirateName.trim()) {
    cleanSave.pirateName = sanitizePirateName(obj.pirateName);
  } else if (typeof obj.name === 'string' && obj.name.trim()) {
    cleanSave.pirateName = derivePirateNameFromNickname(importedName);
  }
  cleanSave.musicMuted = profilesBundle.musicMuted;
  cleanSave.sfxMuted = profilesBundle.sfxMuted;
  cleanSave.muted = profilesBundle.musicMuted && profilesBundle.sfxMuted;
  cleanSave.ttsEnabled = profilesBundle.ttsEnabled;
  cleanSave.language = cleanSave.language ?? getLanguage();

  // If a profile with this exact nickname exists, update it; otherwise create a new profile
  const existing = profilesBundle.profiles.find(
    (p) => p.name.toLowerCase() === importedName.toLowerCase()
  );

  let resultProfile: PirateProfile;
  if (existing) {
    existing.name = importedName;
    existing.save = cleanSave;
    existing.updatedAt = Date.now();
    profilesBundle.activeProfileId = existing.id;
    resultProfile = existing;
  } else {
    const id = `pirat_${Date.now().toString(36)}_${Math.floor(Math.random() * 1000)}`;
    resultProfile = {
      id,
      name: importedName,
      updatedAt: Date.now(),
      save: cleanSave,
    };
    profilesBundle.profiles.push(resultProfile);
    profilesBundle.activeProfileId = id;
  }

  persistBundle();
  return {
    ok: true,
    profile: structuredClone(resultProfile),
    save: structuredClone(resultProfile.save),
  };
}

export function registerAutoSave(getSave: () => SaveData): () => void {
  const storage = window.pillowfort?.storage;
  if (storage?.onAutoSave) {
    return storage.onAutoSave(
      () => {
        const clean = sanitizeSave(getSave());
        const lang = clean.language ?? profilesBundle.language ?? getLanguage();
        clean.musicMuted = profilesBundle.musicMuted;
        clean.sfxMuted = profilesBundle.sfxMuted;
        clean.muted = profilesBundle.musicMuted && profilesBundle.sfxMuted;
        clean.ttsEnabled = profilesBundle.ttsEnabled;
        clean.language = lang;
        profilesBundle.language = lang;
        const active = getActiveProfile();
        active.save = clean;
        active.updatedAt = Date.now();
        writeLocalKey(PROFILES_KEY, profilesBundle);
        writeLocalKey(SAVE_KEY, clean);
        writeLocalKey(LANG_KEY, { language: lang });
        return {
          [PROFILES_KEY]: profilesBundle,
          [SAVE_KEY]: clean,
          [AUDIO_KEY]: {
            musicMuted: profilesBundle.musicMuted,
            sfxMuted: profilesBundle.sfxMuted,
            ttsEnabled: profilesBundle.ttsEnabled,
          },
          [LANG_KEY]: { language: lang },
        };
      },
      { intervalMs: 10000 }
    );
  }
  return () => {};
}
