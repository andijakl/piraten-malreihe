import { getLanguage, isEnglish } from './i18n';
import { formatPirateText } from './pirateName';
import { Question } from './types';

export interface DivisionMission {
  id: number;
  divisors: number[];
  divisorLabel: string;
  title: string;
  islandName: string;
  unlockCost: number;
  questionCount: number;
  introStory: string;
  outroStory: string;
  treasureName: string;
  treasureLore: string;
  treasureFrame: number;
  accentColor: string;
}

const DIVISION_MISSIONS_DE: DivisionMission[] = [
  {
    id: 1,
    divisors: [10],
    divisorLabel: 'Geteilt durch 10',
    title: 'Flug zur Sonnentempel-Insel',
    islandName: 'Sonnentempel-Insel',
    unlockCost: 25,
    questionCount: 8,
    introStory:
      'Piko breitet seine grünen Flügel aus und steigt hoch über das Archipel! In den Kronen der Sonnentempel-Insel glitzert das alte Sonnen-Amulett. Löse die 10er-Teilungsrätsel auf den fliegenden Runensteinen, damit sich das goldene Tempeltor öffnet!',
    outroStory:
      'Juhu! Piko landet elegant auf dem sonnigen Tempeldach und schnappt sich das strahlende Sonnen-Amulett für Josefines Schatzkammer!',
    treasureName: 'Goldenes Sonnen-Amulett',
    treasureLore: 'Ein warm leuchtendes Medaillon aus dem alten Sonnentempel, das jedem Entdecker den Weg durch die Wolken weist.',
    treasureFrame: 0,
    accentColor: '#f59e0b',
  },
  {
    id: 2,
    divisors: [5],
    divisorLabel: 'Geteilt durch 5',
    title: 'Über die Dschungel-Brücke',
    islandName: 'Smaragd-Dschungelruine',
    unlockCost: 40,
    questionCount: 8,
    introStory:
      'Zwischen hohen Wasserfällen und rankenden Lianen entdeckt Piko eine verborgene Dschungelruine! Auf fünf steinernen Säulen ruht ein uralter Hinweis. Teile fair durch 5, um Piko sicher durch die Baumwipfel zur Smaragd-Krone zu lotsen!',
    outroStory:
      'Bravourös geflogen! Zwischen Farnen und goldenen Blüten birgt Piko die funkelnde Smaragd-Krone und bringt sie stolz aufs Schiff!',
    treasureName: 'Smaragd-Krone',
    treasureLore: 'Aus glänzenden Dschungelblättern und Gold geflochten – das geheime Zeichen der alten Inselwächter.',
    treasureFrame: 1,
    accentColor: '#16a34a',
  },
  {
    id: 3,
    divisors: [2],
    divisorLabel: 'Geteilt durch 2',
    title: 'Rätsel der Zwillingsturm-Burg',
    islandName: 'Zwillingsturm-Burg',
    unlockCost: 55,
    questionCount: 8,
    introStory:
      'Auf einem steilen Felsen ragen zwei uralte Burgtürme in den Himmel! Piko kreist um die verwitterten Zinnen und erspäht im linken und rechten Turm geheimnisvolle Zahlentafeln. Halbiere jede Zahl genau durch 2, um den Kristall-Kompass zu finden!',
    outroStory:
      'Volltreffer! Die beiden Burgtore schwingen gleichzeitig auf, und Piko trägt den funkelnden Kristall-Kompass sicher durch die Lüfte!',
    treasureName: 'Kristall-Kompass',
    treasureLore: 'Sein gläserner Stern zeigt nicht nur nach Norden, sondern auch direkt zu vergessenen Inselschätzen.',
    treasureFrame: 2,
    accentColor: '#0284c7',
  },
  {
    id: 4,
    divisors: [3],
    divisorLabel: 'Geteilt durch 3',
    title: 'Geheimnis der Moos-Zitadelle',
    islandName: 'Moos-Zitadelle',
    unlockCost: 70,
    questionCount: 8,
    introStory:
      'Hoch über drei smaragdgrünen Hügeln thront die geheimnisvolle Moos-Zitadelle! Über den moosbewachsenen Mauern schweben drei Windböen mit alten Zahlen-Rätseln. Hilf Piko mit der 3er-Teilung, den Weg zum Sternen-Kelch zu entschlüsseln!',
    outroStory:
      'Fantastisch! Im sonnigen Burghof funkelt der goldene Sternen-Kelch – Piko hebt ihn vorsichtig mit den Krallen empor!',
    treasureName: 'Sternen-Kelch',
    treasureLore: 'Ein antiker Goldkelch mit einem achtzackigen Stern, der im Sonnenlicht wie tausend Funken glänzt.',
    treasureFrame: 3,
    accentColor: '#d97706',
  },
  {
    id: 5,
    divisors: [4],
    divisorLabel: 'Geteilt durch 4',
    title: 'Flug zur Windmühlen-Ruine',
    islandName: 'Vier-Winde-Burgruine',
    unlockCost: 85,
    questionCount: 8,
    introStory:
      'Vier kräftige Inselwinde wehen um die alte Burgruine auf der Klippe! Piko nutzt die Aufwinde für mutige Loopings und entdeckt eine verschlossene Schatzkammer. Löse die 4er-Divisionsaufgaben, um den Saphir-Burgschlüssel zu befreien!',
    outroStory:
      'Was für ein Flugkunststück! Der glitzernde Saphir-Burgschlüssel schwebt direkt in Pikos kleine Entdecker-Tasche!',
    treasureName: 'Saphir-Burgschlüssel',
    treasureLore: 'Ein meisterhaft geschmiedeter Schlüssel mit leuchtendem Saphir, der selbst die ältesten Burgtore öffnet.',
    treasureFrame: 4,
    accentColor: '#2563eb',
  },
  {
    id: 6,
    divisors: [6],
    divisorLabel: 'Geteilt durch 6',
    title: 'Schatzjagd an den Kristall-Klippen',
    islandName: 'Kristall-Klippen-Ruine',
    unlockCost: 100,
    questionCount: 8,
    introStory:
      'An den schimmernden Kristall-Klippen glänzen sechs steinerne Torbögen über dem türkisen Meer! Piko gleitet geschickt durch die Felsen und spürt eine seltene Rubin-Feder auf. Teile sicher durch 6, damit die Runensteine den Schatz freigeben!',
    outroStory:
      'Wunderbar gelöst! Hoch oben auf dem Klippenbogen erobert Piko die kostbare Rubin-Feder – ein echtes Prachtstück!',
    treasureName: 'Rubin-Feder',
    treasureLore: 'Eine in Gold gefasste Schmuckfeder mit tiefrotem Rubin, gefunden auf den höchsten Klippen des Archipels.',
    treasureFrame: 5,
    accentColor: '#e11d48',
  },
  {
    id: 7,
    divisors: [7, 8],
    divisorLabel: 'Geteilt durch 7 & 8',
    title: 'Über die Nebel-Festung',
    islandName: 'Wolken-Nebel-Festung',
    unlockCost: 120,
    questionCount: 8,
    introStory:
      'Zwischen weißen Wolkenbänken ragt die sagenumwobene Nebel-Festung empor! Piko zieht sein rotes Halstuch zurecht und fliegt mutig durch die goldenen Lichtstrahlen. Meistere die 7er- und 8er-Division, um die Perlen-Himmelslaterne zu bergen!',
    outroStory:
      'Sensationell! Die Perlen-Himmelslaterne erstrahlt warm im Sonnenlicht und leuchtet Piko den Weg zurück zu Josefine!',
    treasureName: 'Perlen-Himmelslaterne',
    treasureLore: 'Eine zarte goldene Himmelslaterne mit schimmernden Perlen, die selbst über den Wolken nie erlischt.',
    treasureFrame: 6,
    accentColor: '#0d9488',
  },
  {
    id: 8,
    divisors: [9, 6, 7, 8, 4, 3],
    divisorLabel: '9er & Meister-Teilung',
    title: 'Die Königsburg im Himmel',
    islandName: 'Himmels-Königsburg',
    unlockCost: 150,
    questionCount: 8,
    introStory:
      'Ganz am Ende des Archipels erhebt sich die legendäre Königsburg hoch über den Wolken! Hier wartet der größte Schatz aller Vogel-Missionen: das Archipel-Diadem! Zeige dein ganzes Divisions-Können mit der 9er-Reihe und gemischten Meister-Aufgaben!',
    outroStory:
      'Unglaublich! Piko kreist jubelnd um den höchsten Turm der Königsburg und bringt das königliche Archipel-Diadem sicher nach Hause!',
    treasureName: 'Archipel-Diadem',
    treasureLore: 'Das legendäre goldene Diadem mit Türkis-Edelsteinen – der höchste Ehrenschatz für wahre Divisions-Meister!',
    treasureFrame: 7,
    accentColor: '#9333ea',
  },
];

const DIVISION_MISSIONS_EN: DivisionMission[] = [
  {
    id: 1,
    divisors: [10],
    divisorLabel: 'Divide by 10',
    title: 'Flight to Sun Temple Isle',
    islandName: 'Sun Temple Isle',
    unlockCost: 25,
    questionCount: 8,
    introStory:
      'Piko spreads his green wings and soars high above the archipelago! Among the palms of Sun Temple Isle gleams the ancient Sun Amulet. Solve the divide-by-10 riddles on the floating rune stones to open the golden temple gate!',
    outroStory:
      'Hooray! Piko lands gracefully on the sunlit temple roof and claims the gleaming Sun Amulet for Josefine’s Treasure Vault!',
    treasureName: 'Golden Sun Amulet',
    treasureLore: 'A warm glowing medallion from the ancient Sun Temple that guides explorers through the clouds.',
    treasureFrame: 0,
    accentColor: '#f59e0b',
  },
  {
    id: 2,
    divisors: [5],
    divisorLabel: 'Divide by 5',
    title: 'Over the Jungle Bridge',
    islandName: 'Emerald Jungle Ruins',
    unlockCost: 40,
    questionCount: 8,
    introStory:
      'Between tall waterfalls and hanging vines, Piko spots a hidden jungle ruin! An ancient clue rests on five mossy stone pillars. Divide cleanly by 5 to guide Piko through the treetops to the Emerald Crown!',
    outroStory:
      'Brilliant flying! Amid ferns and golden blossoms, Piko lifts the sparkling Emerald Crown and carries it proudly back!',
    treasureName: 'Emerald Crown',
    treasureLore: 'Woven from gleaming jungle leaves and gold — the secret crest of the ancient island guardians.',
    treasureFrame: 1,
    accentColor: '#16a34a',
  },
  {
    id: 3,
    divisors: [2],
    divisorLabel: 'Divide by 2',
    title: 'Riddle of Twin Tower Keep',
    islandName: 'Twin Tower Keep',
    unlockCost: 55,
    questionCount: 8,
    introStory:
      'Two ancient stone towers rise high above a steep sea cliff! Piko circles the weathered battlements and spots carved number plaques on both towers. Halve each number by 2 to uncover the Crystal Compass!',
    outroStory:
      'Direct hit! Both castle gates swing open together, and Piko carries the glittering Crystal Compass safely through the sky!',
    treasureName: 'Crystal Compass',
    treasureLore: 'Its crystal star points not only north, but straight toward forgotten island treasures.',
    treasureFrame: 2,
    accentColor: '#0284c7',
  },
  {
    id: 4,
    divisors: [3],
    divisorLabel: 'Divide by 3',
    title: 'Secret of the Moss Citadel',
    islandName: 'Moss Citadel',
    unlockCost: 70,
    questionCount: 8,
    introStory:
      'High above three emerald hills stands the mysterious Moss Citadel! Three breezy updrafts carry old number riddles above the mossy castle walls. Help Piko divide by 3 to unlock the path to the Star Chalice!',
    outroStory:
      'Fantastic! In the sunny courtyard gleams the golden Star Chalice — Piko lifts it gently into the sky!',
    treasureName: 'Star Chalice',
    treasureLore: 'An antique golden goblet bearing an eight-pointed star that sparkles like sunlight on waves.',
    treasureFrame: 3,
    accentColor: '#d97706',
  },
  {
    id: 5,
    divisors: [4],
    divisorLabel: 'Divide by 4',
    title: 'Flight to the Windmill Ruins',
    islandName: 'Four-Wind Castle Ruins',
    unlockCost: 85,
    questionCount: 8,
    introStory:
      'Four lively island breezes swirl around the clifftop castle ruins! Piko rides the updrafts in daring loops and spots a locked treasure chamber. Solve the divide-by-4 riddles to free the Sapphire Castle Key!',
    outroStory:
      'What an aerial stunt! The glittering Sapphire Castle Key glides right into Piko’s little explorer satchel!',
    treasureName: 'Sapphire Castle Key',
    treasureLore: 'A masterfully forged key crowned with a bright sapphire that opens even the oldest castle vaults.',
    treasureFrame: 4,
    accentColor: '#2563eb',
  },
  {
    id: 6,
    divisors: [6],
    divisorLabel: 'Divide by 6',
    title: 'Treasure Hunt at Crystal Cliffs',
    islandName: 'Crystal Cliff Ruins',
    unlockCost: 100,
    questionCount: 8,
    introStory:
      'Along the shimmering Crystal Cliffs stand six stone arches overlooking the turquoise sea! Piko glides deftly through the rocks and spots a rare Ruby Feather. Divide by 6 so the rune stones release the treasure!',
    outroStory:
      'Wonderfully solved! High atop the cliff arch, Piko claims the precious Ruby Feather — a true masterpiece!',
    treasureName: 'Ruby Feather',
    treasureLore: 'A golden filigree feather set with a deep red ruby, discovered on the highest cliffs of the archipelago.',
    treasureFrame: 5,
    accentColor: '#e11d48',
  },
  {
    id: 7,
    divisors: [7, 8],
    divisorLabel: 'Divide by 7 & 8',
    title: 'Above the Mist Fortress',
    islandName: 'Cloud Mist Fortress',
    unlockCost: 120,
    questionCount: 8,
    introStory:
      'Between bright white cloud banks rises the fabled Mist Fortress! Piko adjusts his red bandana and flies boldly through the golden sunbeams. Master dividing by 7 and 8 to rescue the Pearl Sky Lantern!',
    outroStory:
      'Sensational! The Pearl Sky Lantern glows warmly in the sunlight and lights Piko’s flight back to Josefine!',
    treasureName: 'Pearl Sky Lantern',
    treasureLore: 'A delicate golden sky lantern inlaid with shimmering pearls that never dims above the clouds.',
    treasureFrame: 6,
    accentColor: '#0d9488',
  },
  {
    id: 8,
    divisors: [9, 6, 7, 8, 4, 3],
    divisorLabel: '÷ 9 & Master Mix',
    title: 'The Sky Crown Castle',
    islandName: 'Sky Crown Castle',
    unlockCost: 150,
    questionCount: 8,
    introStory:
      'At the far edge of the archipelago stands the legendary Sky Crown Castle above the clouds! Here awaits the grandest treasure of all flight missions: the Archipelago Diadem! Show your full division mastery with ÷ 9 and mixed challenges!',
    outroStory:
      'Incredible! Piko circles the highest castle tower in triumph and carries the royal Archipelago Diadem safely home!',
    treasureName: 'Archipelago Diadem',
    treasureLore: 'The legendary golden diadem adorned with turquoise gems — the highest honor for true division masters!',
    treasureFrame: 7,
    accentColor: '#9333ea',
  },
];

export function getDivisionMissions(): DivisionMission[] {
  const list = isEnglish() ? DIVISION_MISSIONS_EN : DIVISION_MISSIONS_DE;
  return list.map((m) => ({
    ...m,
    introStory: formatPirateText(m.introStory),
    outroStory: formatPirateText(m.outroStory),
  }));
}

export function getDivisionMissionById(id: number): DivisionMission {
  const list = getDivisionMissions();
  return list.find((m) => m.id === id) ?? list[0];
}

export function getDivisionSymbol(): string {
  return getLanguage() === 'en' ? '÷' : ':';
}

export function formatDivisionEquation(dividend: number, divisor: number, withQuestion = true): string {
  const sym = getDivisionSymbol();
  return withQuestion ? `${dividend} ${sym} ${divisor} = ?` : `${dividend} ${sym} ${divisor}`;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildDivisionChoices(answer: number): number[] {
  const candidates = new Set<number>();
  const offsets = [answer - 1, answer + 1, answer - 2, answer + 2, answer + 3, answer - 3, answer + 4, answer - 4];
  for (const val of shuffle(offsets)) {
    if (val >= 1 && val <= 12 && val !== answer) {
      candidates.add(val);
    }
    if (candidates.size >= 3) break;
  }
  let fallback = 1;
  while (candidates.size < 3) {
    if (fallback !== answer) candidates.add(fallback);
    fallback++;
  }
  return shuffle([answer, ...Array.from(candidates).slice(0, 3)]);
}

export function generateDivisionQuestions(mission: DivisionMission): Question[] {
  const count = mission.questionCount;
  const pairs: Array<{ dividend: number; divisor: number; quotient: number }> = [];
  const usedKeys = new Set<string>();

  if (mission.divisors.length === 1) {
    const d = mission.divisors[0];
    const quotients = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, count);
    for (const q of quotients) {
      pairs.push({ dividend: q * d, divisor: d, quotient: q });
    }
  } else {
    // Guarantee strong coverage of the primary divisor(s) (e.g. 9 in mission 8, 7 & 8 in mission 7)
    const primaryDivisor = mission.divisors[0];
    const primaryCount = mission.divisors.length === 2 ? Math.ceil(count / 2) : Math.ceil(count / 2);
    const primaryQs = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, primaryCount);
    for (const q of primaryQs) {
      const key = `${q * primaryDivisor}:${primaryDivisor}`;
      usedKeys.add(key);
      pairs.push({ dividend: q * primaryDivisor, divisor: primaryDivisor, quotient: q });
    }

    const otherDivisors = mission.divisors.slice(1);
    const pool: Array<{ dividend: number; divisor: number; quotient: number }> = [];
    for (const d of otherDivisors) {
      for (let q = 2; q <= 10; q++) {
        const key = `${q * d}:${d}`;
        if (!usedKeys.has(key)) {
          pool.push({ dividend: q * d, divisor: d, quotient: q });
        }
      }
    }
    for (const item of shuffle(pool)) {
      if (pairs.length >= count) break;
      pairs.push(item);
    }
  }

  return shuffle(pairs).map(({ dividend, divisor, quotient }) => ({
    a: dividend,
    b: divisor,
    answer: quotient,
    choices: buildDivisionChoices(quotient),
  }));
}

const FLIGHT_PROMPTS_DE: Array<(a: number, b: number, island: string) => string> = [
  (a, b, island) => `Piko entdeckt ${a} glitzernde Steine vor ${island} und teilt sie auf ${b} Säulen auf!`,
  (a, b) => `Über der alten Burgmauer liegen ${a} goldene Federn für ${b} Vogelnester – wie viele pro Nest?`,
  (a, b) => `Auf einer verwachsenen Dschungelbrücke teilt Piko ${a} alte Münzen gerecht durch ${b}!`,
  (a, b, island) => `Ein Windstoß wirbelt ${a} Runenblätter über ${island} in ${b} gleiche Stapel!`,
  (a, b) => `Am Burgtor leuchten ${a} Kristalle in ${b} gleichen Reihen – wie viele sind in jeder Reihe?`,
  (a, b) => `Piko zählt ${a} funkelnde Beeren für ${b} Dschungelfreunde – wie viele bekommt jeder?`,
  (a, b, island) => `Im alten Turm von ${island} warten ${a} Schatzkarten in ${b} gleich großen Bündeln!`,
  (a, b) => `Letzter Aufwind! Teile ${a} durch ${b}, damit sich die Schatzkammer der Ruine öffnet!`,
];

const FLIGHT_PROMPTS_EN: Array<(a: number, b: number, island: string) => string> = [
  (a, b, island) => `Piko spots ${a} glowing stones near ${island} and splits them across ${b} pillars!`,
  (a, b) => `Above the old castle wall lie ${a} golden feathers for ${b} nests — how many per nest?`,
  (a, b) => `On a leafy jungle bridge, Piko shares ${a} ancient coins fairly into ${b} piles!`,
  (a, b, island) => `A breeze swirls ${a} rune leaves over ${island} into ${b} equal stacks!`,
  (a, b) => `At the castle gate shine ${a} crystals in ${b} equal rows — how many in each row?`,
  (a, b) => `Piko counts ${a} bright berries for ${b} jungle friends — how many does each get?`,
  (a, b, island) => `Inside the old tower of ${island} wait ${a} map scrolls in ${b} equal bundles!`,
  (a, b) => `Final updraft! Divide ${a} by ${b} so the ruin’s treasure chamber swings open!`,
];

export function generateDivisionStoryPrompt(
  mission: DivisionMission,
  questionIndex: number,
  dividend: number,
  divisor: number
): string {
  const list = isEnglish() ? FLIGHT_PROMPTS_EN : FLIGHT_PROMPTS_DE;
  const fn = list[questionIndex % list.length];
  return fn(dividend, divisor, mission.islandName);
}

export function getDivisionPraiseMessages(): string[] {
  return isEnglish()
    ? [
        'Soaring high, Piko!',
        'Spot-on division!',
        'Updraft unlocked!',
        'Clever bird math!',
        'Brilliant flight!',
      ]
    : [
        'Hoch hinaus, Piko!',
        'Perfekt geteilt!',
        'Aufwind frei!',
        'Schlau gerechnet!',
        'Klasse geflogen!',
      ];
}

export function getDivisionEncourageMessages(): string[] {
  return isEnglish()
    ? [
        'Almost! Try another rune stone (+2 coins)!',
        'Close glide! Check the division once more!',
        'Oops! Piko circles back — try again!',
      ]
    : [
        'Fast! Probier einen anderen Runenstein (+2 Münzen)!',
        'Knapp daneben! Schau noch mal genau hin!',
        'Hoppla! Piko dreht eine Schleife – noch mal!',
      ];
}

export function getDivisionQuestionCoins(mistakes: number): number {
  if (mistakes >= 2) return 0;
  if (mistakes === 1) return 2;
  return 5;
}

export function getDivisionCompletionBonus(stars: number, missionId: number): number {
  const base = stars === 3 ? 16 : stars === 2 ? 10 : 6;
  return base + (missionId >= 7 ? 6 : 0);
}
