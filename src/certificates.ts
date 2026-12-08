import { LEVELS } from './levels';
import { getBottlesCollectedCount } from './messageBottle';
import { formatPirateText } from './pirateName';
import { SaveData } from './types';

export type CertificateKind = 'chapter' | 'badge';

export type CertificateTheme = 'parchment' | 'finale' | 'bonus' | 'cannon' | 'bottle' | 'lock' | 'stars';

export interface CertificateStatus {
  unlocked: boolean;
  stars?: number;
  milestoneText: string;
  extraBadges: string[];
  sealText: string;
  earnedDate: string;
}

export interface CertificateDefinition {
  id: string;
  kind: CertificateKind;
  levelId?: number;
  badgeLabel: string;
  title: string;
  subtitle: string;
  honorTitle: string;
  dedicationTemplate: string;
  lockedHint: string;
  spritePath: string;
  spriteHalf?: 'left' | 'right';
  theme: CertificateTheme;
  downloadFilename: string;
  evaluate: (save: SaveData) => CertificateStatus;
}

function formatTodayGerman(): string {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
}

function getDateFor(save: SaveData, id: string): string {
  const stored = save.earnedDates?.[id];
  return stored && stored.trim().length > 0 ? stored : formatTodayGerman();
}

const CHAPTER_HONORS: Record<
  number,
  { honorTitle: string; dedication: string; sealText: string; spritePath: string; spriteHalf?: 'right' }
> = {
  1: {
    honorTitle: 'Seefahrerin der Zehner-Bucht',
    dedication:
      'hat die 10er-Reihe in der Zehner-Bucht gemeistert und die kleine Meeresschildkröte mutig gerettet!',
    sealText: '10er',
    spritePath: 'assets/sprites/map_island.png',
  },
  2: {
    honorTitle: 'Sturmbezwingerin vom Fünfer-Riff',
    dedication:
      'hat die 5er-Reihe am Fünfer-Riff geknackt und gemeinsam mit Oktopus Oskar die Schatzkisten geborgen!',
    sealText: '5er',
    spritePath: 'assets/sprites/map_island.png',
  },
  3: {
    honorTitle: 'Kompass-Retterin der Zweier-Lagune',
    dedication:
      'hat die 2er-Reihe in der Zweier-Lagune gemeistert und den Kompass vom frechen Äffchen Bongo zurückgeholt!',
    sealText: '2er',
    spritePath: 'assets/sprites/map_island.png',
  },
  4: {
    honorTitle: 'Leuchtturm-Wächterin der Dreier-Insel',
    dedication:
      'hat die 3er-Reihe auf der Dreier-Insel gelöst und das goldene Leuchtfeuer über dem Meer entzündet!',
    sealText: '3er',
    spritePath: 'assets/sprites/map_island.png',
  },
  5: {
    honorTitle: 'Wettrennen-Siegerin vom Vierer-Kap',
    dedication:
      'hat die 4er-Reihe am Vierer-Kap bezwungen und das große Nebel-Wettrennen gegen Käpt’n Krabbelbart gewonnen!',
    sealText: '4er',
    spritePath: 'assets/sprites/map_island.png',
  },
  6: {
    honorTitle: 'Kristall-Entdeckerin vom Sechser-Atoll',
    dedication:
      'hat die 6er-Reihe im Sechser-Atoll bravourös gelöst und die leuchtende Kristallhöhle erkundet!',
    sealText: '6er',
    spritePath: 'assets/sprites/map_island.png',
  },
  7: {
    honorTitle: 'Tempel-Forscherin der Siebener-Küste',
    dedication:
      'hat die 7er-Reihe an der Siebener-Küste gemeistert und das alte Steintor des Dschungeltempels geöffnet!',
    sealText: '7er',
    spritePath: 'assets/sprites/map_island.png',
  },
  8: {
    honorTitle: 'Delfin-Retterin vom Achter-Hafen',
    dedication:
      'hat die 8er-Reihe im Achter-Hafen sicher gerechnet und den kleinen Delfin aus dem Netz befreit!',
    sealText: '8er',
    spritePath: 'assets/sprites/map_island.png',
  },
  9: {
    honorTitle: 'Runen-Meisterin am Neuner-Felsen',
    dedication:
      'hat die 9er-Reihe am Neuner-Felsen bei Blitz und Donner gelöst und alle goldenen Runen erweckt!',
    sealText: '9er',
    spritePath: 'assets/sprites/map_island.png',
  },
  10: {
    honorTitle: 'Heldin der Goldschatz-Insel',
    dedication:
      'hat das Schatz-Finale auf der Goldschatz-Insel bestanden und die legendäre Regenbogen-Schatztruhe geöffnet!',
    sealText: 'SCHATZ',
    spritePath: 'assets/sprites/treasure_island.png',
  },
  11: {
    honorTitle: 'Legende der Kronenschatz-Insel',
    dedication:
      'hat im Großen Finale alle Einmaleins-Reihen von 1er bis 10er gemeistert und die Krone der sieben Meere errungen!',
    sealText: 'KRONE',
    spritePath: 'assets/sprites/treasure_chest_states_2x1.png',
    spriteHalf: 'right',
  },
};

export const CHAPTER_CERTIFICATES: CertificateDefinition[] = LEVELS.map((lvl) => {
  const honor = CHAPTER_HONORS[lvl.id];
  const isFinale = lvl.id === 11;
  return {
    id: `chapter_${lvl.id}`,
    kind: 'chapter',
    levelId: lvl.id,
    badgeLabel: isFinale ? 'Kapitel 11 · Finale' : `Kapitel ${lvl.id}`,
    title: lvl.title,
    subtitle: lvl.islandName,
    honorTitle: honor.honorTitle,
    dedicationTemplate: honor.dedication,
    lockedHint: `Schließe Kapitel ${lvl.id} (${lvl.title}) auf der Schatzkarte ab.`,
    spritePath: honor.spritePath,
    spriteHalf: honor.spriteHalf,
    theme: isFinale ? 'finale' : 'parchment',
    downloadFilename: `piraten-urkunde-kapitel-${lvl.id}.png`,
    evaluate: (save: SaveData): CertificateStatus => {
      const unlocked =
        save.completedLevels.includes(lvl.id) || (save.stars[lvl.id] ?? 0) > 0;
      const stars = Math.max(
        unlocked ? 1 : 0,
        save.stars[lvl.id] ?? 0,
        save.lockStars[lvl.id] ?? 0,
        save.cannonStars[lvl.id] ?? 0
      );
      const extraBadges: string[] = [];
      if (save.lockCompletedLevels.includes(lvl.id)) extraBadges.push('Zahlenschloss ✓');
      if (save.cannonCompletedLevels.includes(lvl.id)) extraBadges.push('Kanone ✓');
      if (save.bonusCompletedLevels.includes(lvl.id)) extraBadges.push('Bonus-Insel ✓');

      const milestoneText = unlocked
        ? `${stars} von 3 Sternen${extraBadges.length > 0 ? ` · ${extraBadges.join(' · ')}` : ''}`
        : `Noch gesperrt · ${lvl.subtitle}`;

      return {
        unlocked,
        stars: unlocked ? stars : 0,
        milestoneText,
        extraBadges,
        sealText: honor.sealText,
        earnedDate: getDateFor(save, `chapter_${lvl.id}`),
      };
    },
  };
});

export const SPECIAL_BADGES: CertificateDefinition[] = [
  {
    id: 'badge_finale',
    kind: 'badge',
    badgeLabel: 'Großes Finale',
    title: 'Kronenschatz-Legende',
    subtitle: 'Kapitel 11 Abzeichen',
    honorTitle: 'Großkapitänin des Kronenschatzes',
    dedicationTemplate:
      'hat alle 11 Kapitel bezwungen und den sagenhaften Goldenen Kronenschatz der sieben Meere gehoben!',
    lockedHint: 'Meistere Kapitel 11 auf der Kronenschatz-Insel.',
    spritePath: 'assets/sprites/treasure_chest_states_2x1.png',
    spriteHalf: 'right',
    theme: 'finale',
    downloadFilename: 'piraten-abzeichen-kronenschatz-legende.png',
    evaluate: (save: SaveData): CertificateStatus => {
      const unlocked =
        save.completedLevels.includes(11) || (save.stars[11] ?? 0) > 0;
      const stars = Math.max(unlocked ? 1 : 0, save.stars[11] ?? 0);
      return {
        unlocked,
        stars: unlocked ? stars : 0,
        milestoneText: unlocked
          ? `Alle 11 Kapitel & Großes Finale gemeistert (${stars}/3 ★)`
          : `${save.completedLevels.length} / 11 Kapitel abgeschlossen`,
        extraBadges: unlocked ? ['Kronenschatz', '1er–10er Reihen'] : [],
        sealText: 'LEGENDE',
        earnedDate: getDateFor(save, 'badge_finale'),
      };
    },
  },
  {
    id: 'badge_bonus',
    kind: 'badge',
    badgeLabel: 'Zeit-Abenteuer',
    title: 'Bonus-Insel-Meister',
    subtitle: 'Schnellrechner-Abzeichen',
    honorTitle: 'Blitzschnelle Bonus-Insel-Meisterin',
    dedicationTemplate:
      'hat mutig gegen die Sanduhr gerechnet und geheime Schätze auf der Bonus-Insel erobert!',
    lockedHint: 'Meistere mindestens eine Bonus-Insel auf Zeit.',
    spritePath: 'assets/sprites/treasure_island.png',
    theme: 'bonus',
    downloadFilename: 'piraten-abzeichen-bonus-insel-meister.png',
    evaluate: (save: SaveData): CertificateStatus => {
      const count = save.bonusCompletedLevels.length;
      const unlocked = count >= 1;
      return {
        unlocked,
        milestoneText: unlocked
          ? `${count} / 11 Bonus-Inseln auf Zeit gemeistert`
          : '0 / 11 Bonus-Inseln gemeistert',
        extraBadges: count >= 11 ? ['Alle 11 Bonus-Inseln!'] : count >= 5 ? ['Tempo-Profi'] : [],
        sealText: `${Math.max(1, count)}/11`,
        earnedDate: getDateFor(save, 'badge_bonus'),
      };
    },
  },
  {
    id: 'badge_cannon',
    kind: 'badge',
    badgeLabel: 'Sturm-Fahrt',
    title: 'Sturm-Kanonen-Kapitän',
    subtitle: 'Kanonen-Fahrt Abzeichen',
    honorTitle: 'Treffsichere Sturm-Kanonen-Kapitänin',
    dedicationTemplate:
      'hat im tobenden Piraten-Sturm die richtigen Zahlen-Ziele anvisiert und zielsicher getroffen!',
    lockedHint: 'Gewinne mindestens eine Kanonen-Fahrt im Sturm.',
    spritePath: 'assets/sprites/pirate_ship.png',
    theme: 'cannon',
    downloadFilename: 'piraten-abzeichen-sturm-kanonen-kapitaen.png',
    evaluate: (save: SaveData): CertificateStatus => {
      const count = save.cannonCompletedLevels.length;
      const unlocked = count >= 1;
      return {
        unlocked,
        milestoneText: unlocked
          ? `${count} / 11 Kanonen-Fahrten im Sturm gewonnen`
          : '0 / 11 Kanonen-Fahrten gewonnen',
        extraBadges: count >= 11 ? ['Sturm-Legende!'] : count >= 5 ? ['Meister-Schützin'] : [],
        sealText: 'STURM',
        earnedDate: getDateFor(save, 'badge_cannon'),
      };
    },
  },
  {
    id: 'badge_bottle',
    kind: 'badge',
    badgeLabel: 'Geheimfund',
    title: 'Flaschenpost-Entdecker',
    subtitle: 'Schatzsuche auf See',
    honorTitle: 'Adleräugige Flaschenpost-Entdeckerin',
    dedicationTemplate:
      'hat mit Kokos Hilfe eine glitzernde geheime Flaschenpost aus den weiten Wellen gefischt!',
    lockedHint: 'Fische eine geheime Flaschenpost aus dem Meer auf der Schatzkarte.',
    spritePath: 'assets/sprites/message_bottle.png',
    theme: 'bottle',
    downloadFilename: 'piraten-abzeichen-flaschenpost-entdecker.png',
    evaluate: (save: SaveData): CertificateStatus => {
      const count = Math.max(save.bottlesCollected ?? 0, getBottlesCollectedCount());
      const unlocked = count >= 1;
      return {
        unlocked,
        milestoneText: unlocked
          ? `${count} geheime ${count === 1 ? 'Flaschenpost' : 'Flaschenposten'} entdeckt`
          : 'Noch keine Flaschenpost entdeckt',
        extraBadges: count >= 5 ? ['Meeres-Spürnase'] : [],
        sealText: 'FUND',
        earnedDate: getDateFor(save, 'badge_bottle'),
      };
    },
  },
  {
    id: 'badge_lock',
    kind: 'badge',
    badgeLabel: 'Zahlen-Knacker',
    title: 'Zahlenschloss-Profi',
    subtitle: 'Freies Kopfrechnen',
    honorTitle: 'Meisterhafte Zahlenschloss-Knackerin',
    dedicationTemplate:
      'hat ein schweres Piraten-Zahlenschloss ganz ohne Antwort-Auswahl im Kopf geknackt!',
    lockedHint: 'Knacke mindestens ein Zahlenschloss mit der Zifferntastatur.',
    spritePath: 'assets/sprites/lock_icon.png',
    theme: 'lock',
    downloadFilename: 'piraten-abzeichen-zahlenschloss-profi.png',
    evaluate: (save: SaveData): CertificateStatus => {
      const count = save.lockCompletedLevels.length;
      const unlocked = count >= 1;
      return {
        unlocked,
        milestoneText: unlocked
          ? `${count} / 11 Zahlenschlösser geknackt`
          : '0 / 11 Zahlenschlösser geknackt',
        extraBadges: count >= 11 ? ['Alle 11 Schlösser!'] : count >= 5 ? ['Kopfrechen-Ass'] : [],
        sealText: 'PROFI',
        earnedDate: getDateFor(save, 'badge_lock'),
      };
    },
  },
  {
    id: 'badge_stars',
    kind: 'badge',
    badgeLabel: 'Sternen-Schatz',
    title: 'Schatzmeister der Sterne',
    subtitle: '15+ Sterne gesammelt',
    honorTitle: 'Strahlende Schatzmeisterin der Sterne',
    dedicationTemplate:
      'hat über die sieben Meere hinweg besonders viele goldene Piraten-Sterne gesammelt!',
    lockedHint: 'Sammle mindestens 15 Sterne auf deinen Insel-Abenteuern.',
    spritePath: 'assets/sprites/star_badge.png',
    theme: 'stars',
    downloadFilename: 'piraten-abzeichen-schatzmeister-sterne.png',
    evaluate: (save: SaveData): CertificateStatus => {
      const totalStars = Object.values(save.stars).reduce((sum, s) => sum + s, 0);
      const unlocked = totalStars >= 15;
      return {
        unlocked,
        stars: totalStars >= 33 ? 3 : totalStars >= 24 ? 2 : unlocked ? 1 : 0,
        milestoneText: `${totalStars} / 33 Sterne gesammelt`,
        extraBadges: totalStars >= 33 ? ['Alle 33 Sterne!'] : [],
        sealText: `${totalStars}★`,
        earnedDate: getDateFor(save, 'badge_stars'),
      };
    },
  },
];

export const ALL_CERTIFICATES: CertificateDefinition[] = [
  ...CHAPTER_CERTIFICATES,
  ...SPECIAL_BADGES,
];

export function getDedicationText(cert: CertificateDefinition): string {
  return formatPirateText(cert.dedicationTemplate);
}

export function getUnlockedCertificateCount(save: SaveData): { unlocked: number; total: number } {
  let unlocked = 0;
  for (const cert of ALL_CERTIFICATES) {
    if (cert.evaluate(save).unlocked) {
      unlocked += 1;
    }
  }
  return { unlocked, total: ALL_CERTIFICATES.length };
}
