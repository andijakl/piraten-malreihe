import { isEnglish, t } from './i18n';
import { getLevels } from './levels';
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

function formatTodayDate(): string {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return isEnglish() ? `${mm}/${dd}/${yyyy}` : `${dd}.${mm}.${yyyy}`;
}

function formatStoredDate(raw: string): string {
  if (!isEnglish()) return raw;
  const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(raw.trim());
  if (m) {
    return `${m[2]}/${m[1]}/${m[3]}`;
  }
  return raw;
}

function getDateFor(save: SaveData, id: string): string {
  const stored = save.earnedDates?.[id];
  return stored && stored.trim().length > 0 ? formatStoredDate(stored) : formatTodayDate();
}

interface ChapterHonorMeta {
  honorTitle: string;
  honorTitleEn: string;
  dedication: string;
  dedicationEn: string;
  sealText: string;
  sealTextEn: string;
  spritePath: string;
  spriteHalf?: 'right';
}

const CHAPTER_HONORS: Record<number, ChapterHonorMeta> = {
  1: {
    honorTitle: 'Seefahrerin der Zehner-Bucht',
    honorTitleEn: 'Voyager of Tenfold Bay',
    dedication:
      'hat die 10er-Reihe in der Zehner-Bucht gemeistert und die kleine Meeresschildkröte mutig gerettet!',
    dedicationEn:
      'mastered the 10× table in Tenfold Bay and bravely rescued the little sea turtle!',
    sealText: '10er',
    sealTextEn: '10×',
    spritePath: 'assets/sprites/map_island.png',
  },
  2: {
    honorTitle: 'Sturmbezwingerin vom Fünfer-Riff',
    honorTitleEn: 'Storm Tamer of Five-Star Reef',
    dedication:
      'hat die 5er-Reihe am Fünfer-Riff geknackt und gemeinsam mit Oktopus Oskar die Schatzkisten geborgen!',
    dedicationEn:
      'cracked the 5× table at Five-Star Reef and rescued the sunken treasure chests with Oscar the Octopus!',
    sealText: '5er',
    sealTextEn: '5×',
    spritePath: 'assets/sprites/map_island.png',
  },
  3: {
    honorTitle: 'Kompass-Retterin der Zweier-Lagune',
    honorTitleEn: 'Compass Hero of Twin Lagoon',
    dedication:
      'hat die 2er-Reihe in der Zweier-Lagune gemeistert und den Kompass vom frechen Äffchen Bongo zurückgeholt!',
    dedicationEn:
      'mastered the 2× table in Twin Lagoon and won the compass back from cheeky monkey Bongo!',
    sealText: '2er',
    sealTextEn: '2×',
    spritePath: 'assets/sprites/map_island.png',
  },
  4: {
    honorTitle: 'Leuchtturm-Wächterin der Dreier-Insel',
    honorTitleEn: 'Lighthouse Keeper of Triple Isle',
    dedication:
      'hat die 3er-Reihe auf der Dreier-Insel gelöst und das goldene Leuchtfeuer über dem Meer entzündet!',
    dedicationEn:
      'solved the 3× table on Triple Isle and lit the golden lighthouse beacon across the sea!',
    sealText: '3er',
    sealTextEn: '3×',
    spritePath: 'assets/sprites/map_island.png',
  },
  5: {
    honorTitle: 'Wettrennen-Siegerin vom Vierer-Kap',
    honorTitleEn: 'Race Champion of Four-Wind Cape',
    dedication:
      'hat die 4er-Reihe am Vierer-Kap bezwungen und das große Nebel-Wettrennen gegen Käpt’n Krabbelbart gewonnen!',
    dedicationEn:
      'conquered the 4× table at Four-Wind Cape and won the great fog race against Captain Scuttlebeard!',
    sealText: '4er',
    sealTextEn: '4×',
    spritePath: 'assets/sprites/map_island.png',
  },
  6: {
    honorTitle: 'Kristall-Entdeckerin vom Sechser-Atoll',
    honorTitleEn: 'Crystal Explorer of Six-Gem Atoll',
    dedication:
      'hat die 6er-Reihe im Sechser-Atoll bravourös gelöst und die leuchtende Kristallhöhle erkundet!',
    dedicationEn:
      'brilliantly solved the 6× table at Six-Gem Atoll and explored the glowing crystal cave!',
    sealText: '6er',
    sealTextEn: '6×',
    spritePath: 'assets/sprites/map_island.png',
  },
  7: {
    honorTitle: 'Tempel-Forscherin der Siebener-Küste',
    honorTitleEn: 'Temple Explorer of Seven-Palm Coast',
    dedication:
      'hat die 7er-Reihe an der Siebener-Küste gemeistert und das alte Steintor des Dschungeltempels geöffnet!',
    dedicationEn:
      'mastered the 7× table on Seven-Palm Coast and opened the ancient stone gate of the jungle temple!',
    sealText: '7er',
    sealTextEn: '7×',
    spritePath: 'assets/sprites/map_island.png',
  },
  8: {
    honorTitle: 'Delfin-Retterin vom Achter-Hafen',
    honorTitleEn: 'Dolphin Rescuer of Eight-Bell Harbor',
    dedication:
      'hat die 8er-Reihe im Achter-Hafen sicher gerechnet und den kleinen Delfin aus dem Netz befreit!',
    dedicationEn:
      'confidently solved the 8× table at Eight-Bell Harbor and freed the little dolphin from the net!',
    sealText: '8er',
    sealTextEn: '8×',
    spritePath: 'assets/sprites/map_island.png',
  },
  9: {
    honorTitle: 'Runen-Meisterin am Neuner-Felsen',
    honorTitleEn: 'Rune Master of Nine-Crag Rocks',
    dedication:
      'hat die 9er-Reihe am Neuner-Felsen bei Blitz und Donner gelöst und alle goldenen Runen erweckt!',
    dedicationEn:
      'solved the 9× table at Nine-Crag Rocks through thunder and lightning and awakened all golden runes!',
    sealText: '9er',
    sealTextEn: '9×',
    spritePath: 'assets/sprites/map_island.png',
  },
  10: {
    honorTitle: 'Heldin der Goldschatz-Insel',
    honorTitleEn: 'Hero of Gold Treasure Isle',
    dedication:
      'hat das Schatz-Finale auf der Goldschatz-Insel bestanden und die legendäre Regenbogen-Schatztruhe geöffnet!',
    dedicationEn:
      'triumphed in the Treasure Finale on Gold Treasure Isle and opened the legendary Rainbow Treasure Chest!',
    sealText: 'SCHATZ',
    sealTextEn: 'GOLD',
    spritePath: 'assets/sprites/treasure_island.png',
  },
  11: {
    honorTitle: 'Legende der Kronenschatz-Insel',
    honorTitleEn: 'Legend of Crown Treasure Isle',
    dedication:
      'hat im Großen Finale alle Einmaleins-Reihen von 1er bis 10er gemeistert und die Krone der sieben Meere errungen!',
    dedicationEn:
      'mastered every times table from 1× to 10× in the Grand Finale and claimed the Crown of the Seven Seas!',
    sealText: 'KRONE',
    sealTextEn: 'CROWN',
    spritePath: 'assets/sprites/treasure_chest_states_2x1.png',
    spriteHalf: 'right',
  },
};

export function getChapterCertificates(): CertificateDefinition[] {
  const en = isEnglish();
  return getLevels().map((lvl) => {
    const honor = CHAPTER_HONORS[lvl.id];
    const isFinale = lvl.id === 11;
    return {
      id: `chapter_${lvl.id}`,
      kind: 'chapter' as const,
      levelId: lvl.id,
      badgeLabel: isFinale
        ? en
          ? 'Chapter 11 · Finale'
          : 'Kapitel 11 · Finale'
        : en
          ? `Chapter ${lvl.id}`
          : `Kapitel ${lvl.id}`,
      title: lvl.title,
      subtitle: lvl.islandName,
      honorTitle: en ? honor.honorTitleEn : honor.honorTitle,
      dedicationTemplate: en ? honor.dedicationEn : honor.dedication,
      lockedHint: en
        ? `Complete Chapter ${lvl.id} (${lvl.title}) on the treasure map.`
        : `Schließe Kapitel ${lvl.id} (${lvl.title}) auf der Schatzkarte ab.`,
      spritePath: honor.spritePath,
      spriteHalf: honor.spriteHalf,
      theme: isFinale ? 'finale' : 'parchment',
      downloadFilename: en
        ? `pirate-certificate-chapter-${lvl.id}.png`
        : `piraten-urkunde-kapitel-${lvl.id}.png`,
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
        if (save.lockCompletedLevels.includes(lvl.id))
          extraBadges.push(t('Zahlenschloss ✓', 'Number Lock ✓'));
        if (save.cannonCompletedLevels.includes(lvl.id))
          extraBadges.push(t('Kanone ✓', 'Cannon ✓'));
        if (save.bonusCompletedLevels.includes(lvl.id))
          extraBadges.push(t('Bonus-Insel ✓', 'Bonus Island ✓'));

        const milestoneText = unlocked
          ? t(
              `${stars} von 3 Sternen${extraBadges.length > 0 ? ` · ${extraBadges.join(' · ')}` : ''}`,
              `${stars} of 3 Stars${extraBadges.length > 0 ? ` · ${extraBadges.join(' · ')}` : ''}`
            )
          : t(`Noch gesperrt · ${lvl.subtitle}`, `Still locked · ${lvl.subtitle}`);

        return {
          unlocked,
          stars: unlocked ? stars : 0,
          milestoneText,
          extraBadges,
          sealText: isEnglish() ? honor.sealTextEn : honor.sealText,
          earnedDate: getDateFor(save, `chapter_${lvl.id}`),
        };
      },
    };
  });
}

export function getSpecialBadges(): CertificateDefinition[] {
  const en = isEnglish();
  return [
    {
      id: 'badge_finale',
      kind: 'badge',
      badgeLabel: en ? 'Grand Finale' : 'Großes Finale',
      title: en ? 'Crown Treasure Legend' : 'Kronenschatz-Legende',
      subtitle: en ? 'Chapter 11 Badge' : 'Kapitel 11 Abzeichen',
      honorTitle: en ? 'Grand Captain of the Crown Treasure' : 'Großkapitänin des Kronenschatzes',
      dedicationTemplate: en
        ? 'conquered all 11 chapters and claimed the legendary Golden Crown Treasure of the seven seas!'
        : 'hat alle 11 Kapitel bezwungen und den sagenhaften Goldenen Kronenschatz der sieben Meere gehoben!',
      lockedHint: en
        ? 'Master Chapter 11 on Crown Treasure Isle.'
        : 'Meistere Kapitel 11 auf der Kronenschatz-Insel.',
      spritePath: 'assets/sprites/treasure_chest_states_2x1.png',
      spriteHalf: 'right',
      theme: 'finale',
      downloadFilename: en
        ? 'pirate-badge-crown-legend.png'
        : 'piraten-abzeichen-kronenschatz-legende.png',
      evaluate: (save: SaveData): CertificateStatus => {
        const unlocked =
          save.completedLevels.includes(11) || (save.stars[11] ?? 0) > 0;
        const stars = Math.max(unlocked ? 1 : 0, save.stars[11] ?? 0);
        return {
          unlocked,
          stars: unlocked ? stars : 0,
          milestoneText: unlocked
            ? t(
                `Alle 11 Kapitel & Großes Finale gemeistert (${stars}/3 ★)`,
                `All 11 Chapters & Grand Finale mastered (${stars}/3 ★)`
              )
            : t(
                `${save.completedLevels.length} / 11 Kapitel abgeschlossen`,
                `${save.completedLevels.length} / 11 Chapters completed`
              ),
          extraBadges: unlocked
            ? [t('Kronenschatz', 'Crown Treasure'), t('1er–10er Reihen', '1×–10× Tables')]
            : [],
          sealText: t('LEGENDE', 'LEGEND'),
          earnedDate: getDateFor(save, 'badge_finale'),
        };
      },
    },
    {
      id: 'badge_bonus',
      kind: 'badge',
      badgeLabel: en ? 'Time Trial' : 'Zeit-Abenteuer',
      title: en ? 'Bonus Island Master' : 'Bonus-Insel-Meister',
      subtitle: en ? 'Speed Math Badge' : 'Schnellrechner-Abzeichen',
      honorTitle: en ? 'Lightning-Fast Bonus Island Master' : 'Blitzschnelle Bonus-Insel-Meisterin',
      dedicationTemplate: en
        ? 'bravely raced against the hourglass and claimed secret treasures on Bonus Island!'
        : 'hat mutig gegen die Sanduhr gerechnet und geheime Schätze auf der Bonus-Insel erobert!',
      lockedHint: en
        ? 'Complete at least one Bonus Island against the clock.'
        : 'Meistere mindestens eine Bonus-Insel auf Zeit.',
      spritePath: 'assets/sprites/treasure_island.png',
      theme: 'bonus',
      downloadFilename: en
        ? 'pirate-badge-bonus-master.png'
        : 'piraten-abzeichen-bonus-insel-meister.png',
      evaluate: (save: SaveData): CertificateStatus => {
        const count = save.bonusCompletedLevels.length;
        const unlocked = count >= 1;
        return {
          unlocked,
          milestoneText: unlocked
            ? t(
                `${count} / 11 Bonus-Inseln auf Zeit gemeistert`,
                `${count} / 11 Bonus Islands beat the clock`
              )
            : t('0 / 11 Bonus-Inseln gemeistert', '0 / 11 Bonus Islands completed'),
          extraBadges:
            count >= 11
              ? [t('Alle 11 Bonus-Inseln!', 'All 11 Bonus Islands!')]
              : count >= 5
                ? [t('Tempo-Profi', 'Speed Pro')]
                : [],
          sealText: `${Math.max(1, count)}/11`,
          earnedDate: getDateFor(save, 'badge_bonus'),
        };
      },
    },
    {
      id: 'badge_cannon',
      kind: 'badge',
      badgeLabel: en ? 'Storm Voyage' : 'Sturm-Fahrt',
      title: en ? 'Storm Cannon Captain' : 'Sturm-Kanonen-Kapitän',
      subtitle: en ? 'Cannon Voyage Badge' : 'Kanonen-Fahrt Abzeichen',
      honorTitle: en ? 'Sharpshooting Storm Cannon Captain' : 'Treffsichere Sturm-Kanonen-Kapitänin',
      dedicationTemplate: en
        ? 'aimed at the right number buoys through a raging pirate storm and hit the target!'
        : 'hat im tobenden Piraten-Sturm die richtigen Zahlen-Ziele anvisiert und zielsicher getroffen!',
      lockedHint: en
        ? 'Win at least one Cannon Voyage in the storm.'
        : 'Gewinne mindestens eine Kanonen-Fahrt im Sturm.',
      spritePath: 'assets/sprites/pirate_ship.png',
      theme: 'cannon',
      downloadFilename: en
        ? 'pirate-badge-storm-cannon-captain.png'
        : 'piraten-abzeichen-sturm-kanonen-kapitaen.png',
      evaluate: (save: SaveData): CertificateStatus => {
        const count = save.cannonCompletedLevels.length;
        const unlocked = count >= 1;
        return {
          unlocked,
          milestoneText: unlocked
            ? t(
                `${count} / 11 Kanonen-Fahrten im Sturm gewonnen`,
                `${count} / 11 Storm Cannon Voyages won`
              )
            : t('0 / 11 Kanonen-Fahrten gewonnen', '0 / 11 Cannon Voyages won'),
          extraBadges:
            count >= 11
              ? [t('Sturm-Legende!', 'Storm Legend!')]
              : count >= 5
                ? [t('Meister-Schützin', 'Master Gunner')]
                : [],
          sealText: t('STURM', 'STORM'),
          earnedDate: getDateFor(save, 'badge_cannon'),
        };
      },
    },
    {
      id: 'badge_bottle',
      kind: 'badge',
      badgeLabel: en ? 'Secret Find' : 'Geheimfund',
      title: en ? 'Bottle Mail Explorer' : 'Flaschenpost-Entdecker',
      subtitle: en ? 'Treasure Hunt at Sea' : 'Schatzsuche auf See',
      honorTitle: en ? 'Eagle-Eyed Bottle Mail Explorer' : 'Adleräugige Flaschenpost-Entdeckerin',
      dedicationTemplate: en
        ? 'fished a sparkling secret message in a bottle from the wide ocean waves with Koko!'
        : 'hat mit Kokos Hilfe eine glitzernde geheime Flaschenpost aus den weiten Wellen gefischt!',
      lockedHint: en
        ? 'Fish a secret message in a bottle from the ocean on the treasure map.'
        : 'Fische eine geheime Flaschenpost aus dem Meer auf der Schatzkarte.',
      spritePath: 'assets/sprites/message_bottle.png',
      theme: 'bottle',
      downloadFilename: en
        ? 'pirate-badge-bottle-explorer.png'
        : 'piraten-abzeichen-flaschenpost-entdecker.png',
      evaluate: (save: SaveData): CertificateStatus => {
        const count = Math.max(save.bottlesCollected ?? 0, getBottlesCollectedCount());
        const unlocked = count >= 1;
        return {
          unlocked,
          milestoneText: unlocked
            ? t(
                `${count} geheime ${count === 1 ? 'Flaschenpost' : 'Flaschenposten'} entdeckt`,
                `${count} secret ${count === 1 ? 'bottle message' : 'bottle messages'} found`
              )
            : t('Noch keine Flaschenpost entdeckt', 'No bottle mail found yet'),
          extraBadges: count >= 5 ? [t('Meeres-Spürnase', 'Sea Sleuth')] : [],
          sealText: t('FUND', 'FIND'),
          earnedDate: getDateFor(save, 'badge_bottle'),
        };
      },
    },
    {
      id: 'badge_lock',
      kind: 'badge',
      badgeLabel: en ? 'Code Cracker' : 'Zahlen-Knacker',
      title: en ? 'Number Lock Pro' : 'Zahlenschloss-Profi',
      subtitle: en ? 'Mental Math Challenge' : 'Freies Kopfrechnen',
      honorTitle: en ? 'Master Number Lock Cracker' : 'Meisterhafte Zahlenschloss-Knackerin',
      dedicationTemplate: en
        ? 'cracked a heavy pirate combination lock completely from memory without multiple choice!'
        : 'hat ein schweres Piraten-Zahlenschloss ganz ohne Antwort-Auswahl im Kopf geknackt!',
      lockedHint: en
        ? 'Crack at least one Number Lock using the number pad.'
        : 'Knacke mindestens ein Zahlenschloss mit der Zifferntastatur.',
      spritePath: 'assets/sprites/lock_icon.png',
      theme: 'lock',
      downloadFilename: en
        ? 'pirate-badge-number-lock-pro.png'
        : 'piraten-abzeichen-zahlenschloss-profi.png',
      evaluate: (save: SaveData): CertificateStatus => {
        const count = save.lockCompletedLevels.length;
        const unlocked = count >= 1;
        return {
          unlocked,
          milestoneText: unlocked
            ? t(
                `${count} / 11 Zahlenschlösser geknackt`,
                `${count} / 11 Number Locks cracked`
              )
            : t('0 / 11 Zahlenschlösser geknackt', '0 / 11 Number Locks cracked'),
          extraBadges:
            count >= 11
              ? [t('Alle 11 Schlösser!', 'All 11 Locks!')]
              : count >= 5
                ? [t('Kopfrechen-Ass', 'Mental Math Ace')]
                : [],
          sealText: t('PROFI', 'PRO'),
          earnedDate: getDateFor(save, 'badge_lock'),
        };
      },
    },
    {
      id: 'badge_stars',
      kind: 'badge',
      badgeLabel: en ? 'Star Treasure' : 'Sternen-Schatz',
      title: en ? 'Master of the Stars' : 'Schatzmeister der Sterne',
      subtitle: en ? '15+ Stars Collected' : '15+ Sterne gesammelt',
      honorTitle: en ? 'Radiant Master of the Stars' : 'Strahlende Schatzmeisterin der Sterne',
      dedicationTemplate: en
        ? 'collected a dazzling hoard of golden pirate stars across the seven seas!'
        : 'hat über die sieben Meere hinweg besonders viele goldene Piraten-Sterne gesammelt!',
      lockedHint: en
        ? 'Collect at least 15 stars across your island adventures.'
        : 'Sammle mindestens 15 Sterne auf deinen Insel-Abenteuern.',
      spritePath: 'assets/sprites/star_badge.png',
      theme: 'stars',
      downloadFilename: en
        ? 'pirate-badge-star-master.png'
        : 'piraten-abzeichen-schatzmeister-sterne.png',
      evaluate: (save: SaveData): CertificateStatus => {
        const totalStars = Object.values(save.stars).reduce((sum, s) => sum + s, 0);
        const unlocked = totalStars >= 15;
        return {
          unlocked,
          stars: totalStars >= 33 ? 3 : totalStars >= 24 ? 2 : unlocked ? 1 : 0,
          milestoneText: t(
            `${totalStars} / 33 Sterne gesammelt`,
            `${totalStars} / 33 Stars collected`
          ),
          extraBadges: totalStars >= 33 ? [t('Alle 33 Sterne!', 'All 33 Stars!')] : [],
          sealText: `${totalStars}★`,
          earnedDate: getDateFor(save, 'badge_stars'),
        };
      },
    },
  ];
}

export function getAllCertificates(): CertificateDefinition[] {
  return [...getChapterCertificates(), ...getSpecialBadges()];
}

export function getDedicationText(cert: CertificateDefinition): string {
  return formatPirateText(cert.dedicationTemplate);
}

export function getUnlockedCertificateCount(save: SaveData): { unlocked: number; total: number } {
  const all = getAllCertificates();
  let unlocked = 0;
  for (const cert of all) {
    if (cert.evaluate(save).unlocked) {
      unlocked += 1;
    }
  }
  return { unlocked, total: all.length };
}
