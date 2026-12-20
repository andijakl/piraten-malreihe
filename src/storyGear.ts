import { isEnglish, t } from './i18n';
import { formatPirateText } from './pirateName';
import { GEAR_STORIES_EN } from './storyGearEn';
import { CosmeticSlot, PlayMode } from './types';

type EquippedMap = Partial<Record<CosmeticSlot, string>>;

interface GearStoryEntry {
  key: string;
  category: 'josefine' | 'parrot' | 'ship';
  /** Thematic tags to match against chapters/situations */
  tags: string[];
  /** Natural 1-sentence German addition for chapter/mission intro */
  intro: string;
  /** Natural 1-sentence German addition for victory/chapter outro */
  outro: string;
  /** Short punchy prefix for in-mission story prompts (keeps math numbers untouched) */
  promptPrefix: string;
  /** Very short praise remark for correct-answer bubbles */
  praise: string;
  /** Short title-screen speech line */
  titleLine: string;
}

const GEAR_STORIES: Record<string, GearStoryEntry> = {
  // --- Josefine's Cosmetics ---
  j_feather_hat: {
    key: 'j_feather_hat',
    category: 'josefine',
    tags: ['wind', 'race', 'captain', 'harbor'],
    intro: 'Die rote Prunkfeder an Josefines Hut wippt stolz im Seewind – jeder erkennt sofort die mutige Kapitänin!',
    outro: 'Zum Abschied schwenkt Josefine ihren Prunk-Federhut, und alle jubeln der stolzen Kapitänin zu!',
    promptPrefix: 'Mit wehender Prunkfeder am Hut zählt Josefine mit:',
    praise: 'Deine Prunkfeder wippt vor Freude!',
    titleLine: 'Ahoi! Mit meinem Prunk-Federhut sind Koko und ich bereit zur Schatzsuche!',
  },
  j_gold_hat: {
    key: 'j_gold_hat',
    category: 'josefine',
    tags: ['treasure', 'captain', 'cave', 'finale'],
    intro: 'Josefines Gold-Kapitänshut blitzt mit seinem Rubin-Anker im Licht und beeindruckt selbst die frechsten Meeresbewohner.',
    outro: 'Der Rubin an Josefines Gold-Kapitänshut funkelt im Siegeslicht wie ein echter Königsschatz!',
    promptPrefix: 'Ihr Gold-Kapitänshut glänzt in der Sonne:',
    praise: 'Dein Gold-Kapitänshut funkelt!',
    titleLine: 'Ahoi! Mit dem Gold-Kapitänshut finden Koko und ich jeden Schatz!',
  },
  j_legend_crown: {
    key: 'j_legend_crown',
    category: 'josefine',
    tags: ['treasure', 'captain', 'finale', 'night'],
    intro: 'Die legendäre Kronenschatz-Krone funkelt auf Josefines Hut – alle sieben Meere kennen ihre Einmaleins-Legende!',
    outro: 'Mit strahlender Kronenschatz-Krone feiert Josefine einen unvergesslichen Triumph!',
    promptPrefix: 'Die legendäre Kronenschatz-Krone leuchtet hell:',
    praise: 'Deine Kronenschatz-Krone strahlt!',
    titleLine: 'Ahoi! Mit der Kronenschatz-Krone sind Koko und ich wahre Legenden!',
  },
  j_star_bandana: {
    key: 'j_star_bandana',
    category: 'josefine',
    tags: ['wind', 'storm', 'night', 'race'],
    intro: 'Dank ihres Sternen-Bandanas flattert Josefine keine Strähne ins Gesicht, während die Goldsterne mutig funkeln.',
    outro: 'Die kleinen Goldsterne auf Josefines Sternen-Bandana scheinen vor Stolz noch heller zu leuchten!',
    promptPrefix: 'Das Sternen-Bandana sitzt fest im Wind:',
    praise: 'Dein Sternen-Bandana glitzert!',
    titleLine: 'Ahoi! Mit dem Sternen-Bandana segeln Koko und ich jedem Abenteuer entgegen!',
  },
  j_red_cape: {
    key: 'j_red_cape',
    category: 'josefine',
    tags: ['storm', 'wind', 'race', 'captain'],
    intro: 'Josefines roter Umhang weht heldenhaft im Fahrtwind und hält die salzige Gischt von ihr fern.',
    outro: 'Mit fliegendem rotem Umhang steht Josefine triumphierend am Bug – wie eine echte Piratenheldin!',
    promptPrefix: 'Ihr roter Umhang flattert mutig im Wind:',
    praise: 'Dein roter Umhang weht stolz!',
    titleLine: 'Ahoi! Im roten Piratenumhang gehen Koko und ich auf Schatzsuche!',
  },
  j_star_cape: {
    key: 'j_star_cape',
    category: 'josefine',
    tags: ['night', 'cave', 'lighthouse', 'finale'],
    intro: 'Die leuchtenden Goldsterne auf Josefines Sternen-Umhang schimmern geheimnisvoll und machen der ganzen Crew Mut.',
    outro: 'Im Abendglanz funkelt Josefines Sternen-Umhang mit dem Himmel um die Wette!',
    promptPrefix: 'Ihr Sternen-Umhang schimmert im Licht:',
    praise: 'Dein Sternen-Umhang leuchtet!',
    titleLine: 'Ahoi! Im Sternen-Umhang erleben Koko und ich magische Abenteuer!',
  },
  j_rainbow_cape: {
    key: 'j_rainbow_cape',
    category: 'josefine',
    tags: ['treasure', 'finale', 'jungle', 'captain'],
    intro: 'Alle staunen über Josefines sagenhaften Regenbogen-Umhang – damit kann heute gar nichts schiefgehen!',
    outro: 'Josefines Regenbogen-Umhang leuchtet in allen Farben und krönt diesen wunderbaren Sieg!',
    promptPrefix: 'Der Regenbogen-Umhang glänzt vor Glück:',
    praise: 'Champions-Power im Regenbogen-Umhang!',
    titleLine: 'Ahoi! Im legendären Regenbogen-Umhang erobern Koko und ich die Meere!',
  },
  j_spyglass: {
    key: 'j_spyglass',
    category: 'josefine',
    tags: ['lookout', 'reef', 'harbor', 'fog'],
    intro: 'Schon aus weiter Ferne hebt Josefine ihr Gold-Fernrohr ans Auge und erspäht jedes Riff und jeden Hinweis zuerst!',
    outro: 'Durch ihr Gold-Fernrohr entdeckt Josefine bereits am Horizont das nächste spannende Abenteuer!',
    promptPrefix: 'Durch ihr Gold-Fernrohr sieht Josefine es sofort:',
    praise: 'Adlerblick mit dem Gold-Fernrohr!',
    titleLine: 'Ahoi! Mit dem Gold-Fernrohr habe ich den Schatz schon im Blick!',
  },
  j_glow_spyglass: {
    key: 'j_glow_spyglass',
    category: 'josefine',
    tags: ['lookout', 'fog', 'night', 'cave', 'lighthouse'],
    intro: 'Der Sonnenkristall in Josefines Leucht-Fernrohr durchdringt selbst Nebel und Schatten und zeigt den Schatz glasklar!',
    outro: 'Mit einem letzten goldenen Aufblitzen weist das Leucht-Fernrohr schon Richtung nächster Insel!',
    promptPrefix: 'Das Leucht-Fernrohr strahlt hell voraus:',
    praise: 'Glasklar mit dem Leucht-Fernrohr!',
    titleLine: 'Ahoi! Mein Leucht-Fernrohr findet Schätze selbst im Nebel!',
  },
  j_compass: {
    key: 'j_compass',
    category: 'josefine',
    tags: ['fog', 'race', 'treasure', 'reef', 'jungle'],
    intro: 'Josefines Zauber-Kompass surrt leise in ihrer Hand und lenkt die Crew sicher durch Strömung und Nebel.',
    outro: 'Die Nadel des Zauber-Kompasses zittert fröhlich – genau dorthin, wo das nächste Gold wartet!',
    promptPrefix: 'Der Zauber-Kompass weist sicher den Kurs:',
    praise: 'Der Zauber-Kompass zeigt genau richtig!',
    titleLine: 'Ahoi! Unser Zauber-Kompass führt Koko und mich direkt zum Gold!',
  },
  j_compass_amulet: {
    key: 'j_compass_amulet',
    category: 'josefine',
    tags: ['fog', 'cave', 'night', 'treasure'],
    intro: 'An Josefines Hals glüht der Kompass-Anhänger warm auf und zeigt selbst in dunklen Passagen die richtige Richtung.',
    outro: 'Der Kompass-Anhänger schimmert golden auf Josefines Brust – ein echtes Glückszeichen!',
    promptPrefix: 'Der Kompass-Anhänger leuchtet warm auf:',
    praise: 'Dein Kompass-Anhänger führt dich sicher!',
    titleLine: 'Ahoi! Mit dem Kompass-Anhänger verlieren Koko und ich nie den Kurs!',
  },
  j_captain_scarf: {
    key: 'j_captain_scarf',
    category: 'josefine',
    tags: ['storm', 'wind', 'harbor', 'race'],
    intro: 'Gut eingewickelt in ihren türkis-goldenen Kapitäns-Schal trotzt Josefine Wind und kühler Gischt.',
    outro: 'Ihr Kapitäns-Schal flattert fröhlich in der Brise, während Josefine den Sieg feiert!',
    promptPrefix: 'Gut geschützt im Kapitäns-Schal:',
    praise: 'Schick und mutig im Kapitäns-Schal!',
    titleLine: 'Ahoi! Mit meinem Kapitäns-Schal trotzen Koko und ich jedem Wind!',
  },
  j_gold_boots: {
    key: 'j_gold_boots',
    category: 'josefine',
    tags: ['storm', 'jungle', 'reef', 'cave'],
    intro: 'In ihren schicken Kapitäns-Stiefeln hat Josefine selbst auf schwankenden Planken und glatten Steinen sicheren Halt!',
    outro: 'Mit stolzem Schritt in ihren Kapitäns-Stiefeln spaziert Josefine direkt zur Schatztruhe!',
    promptPrefix: 'Fester Stand in den Kapitäns-Stiefeln:',
    praise: 'Sichere Schritte in den Kapitäns-Stiefeln!',
    titleLine: 'Ahoi! In meinen Kapitäns-Stiefeln bin ich für jede Insel gerüstet!',
  },

  // --- Koko the Parrot's Cosmetics ---
  p_mini_hat: {
    key: 'p_mini_hat',
    category: 'parrot',
    tags: ['captain', 'harbor', 'race'],
    intro: 'Koko rückt seinen frechen Mini-Piratenhut zurecht und krächzt vergnügt: „Alle Mann an die Zahlen!“',
    outro: 'Koko salutiert stolz unter seinem Mini-Piratenhut und vollführt eine kleine Siegesrunde!',
    promptPrefix: 'Koko salutiert unter seinem Mini-Piratenhut:',
    praise: 'Koko lüftet stolz seinen Mini-Piratenhut!',
    titleLine: 'Ahoi! Koko trägt seinen Mini-Piratenhut – auf zur Schatzsuche!',
  },
  p_crown: {
    key: 'p_crown',
    category: 'parrot',
    tags: ['treasure', 'jungle', 'finale', 'captain'],
    intro: 'Mit seiner funkelnden goldenen Krone stolziert Koko wie ein kleiner König über die Reling und feuert alle an!',
    outro: 'Koko verbeugt sich majestätisch mit seiner goldenen Krone – ein wahrer Papageien-König!',
    promptPrefix: 'Koko blitzt mit seiner goldenen Krone:',
    praise: 'König Koko jubelt mit seiner Krone!',
    titleLine: 'Ahoi! König Koko mit seiner Goldkrone und ich suchen den Schatz!',
  },
  p_shell_crown: {
    key: 'p_shell_crown',
    category: 'parrot',
    tags: ['reef', 'harbor', 'treasure'],
    intro: 'Kokos schimmernde Muschel-Krone glitzert im Sonnenlicht und sorgt bei allen Meerestieren für bewundernde Blicke.',
    outro: 'Die Perle in Kokos Muschel-Krone funkelt, als wäre sie selbst ein Teil des Meeresschatzes!',
    promptPrefix: 'Kokos Muschel-Krone schimmert hell:',
    praise: 'Kokos Muschel-Krone funkelt vor Stolz!',
    titleLine: 'Ahoi! Mit Kokos Muschel-Krone sind wir echte Freunde der Meere!',
  },
  p_scarf: {
    key: 'p_scarf',
    category: 'parrot',
    tags: ['wind', 'storm', 'race'],
    intro: 'Kokos buntes Halstuch flattert munter im Fahrtwind, während der kleine Papagei eifrig vorausspäht.',
    outro: 'Mit wehendem buntem Halstuch dreht Koko einen fröhlichen Looping über dem Mast!',
    promptPrefix: 'Kokos buntes Halstuch flattert im Wind:',
    praise: 'Koko flattert fröhlich mit seinem Halstuch!',
    titleLine: 'Ahoi! Koko hat sein buntes Halstuch um – auf zur Schatzsuche!',
  },
  p_flower_lei: {
    key: 'p_flower_lei',
    category: 'parrot',
    tags: ['jungle', 'reef', 'harbor'],
    intro: 'Kokos duftende Blüten-Kette verbreitet sofort gute Laune und lockt neugierige Inselbewohner herbei!',
    outro: 'Ein paar bunte Blütenblätter wirbeln von Kokos Blüten-Kette wie echtes Konfetti durch die Luft!',
    promptPrefix: 'Kokos Blüten-Kette duftet nach Tropen:',
    praise: 'Koko tanzt mit seiner Blüten-Kette!',
    titleLine: 'Ahoi! Koko bringt mit seiner Blüten-Kette Tropen-Glück an Bord!',
  },
  p_eyepatch: {
    key: 'p_eyepatch',
    category: 'parrot',
    tags: ['captain', 'race', 'harbor'],
    intro: 'Koko zwinkert verwegen unter seiner Mini-Augenklappe hervor – ein echter kleiner Seebär!',
    outro: 'Mit seiner coolen Mini-Augenklappe krächzt Koko siegessicher: „Karr! Schatz gesichert!“',
    promptPrefix: 'Koko zwinkert mit seiner Augenklappe:',
    praise: 'Pirat Koko nickt anerkennend!',
    titleLine: 'Ahoi! Seebär Koko mit Augenklappe und ich sind bereit!',
  },
  p_coral_glasses: {
    key: 'p_coral_glasses',
    category: 'parrot',
    tags: ['lookout', 'reef', 'race', 'harbor'],
    intro: 'Selbst in der hellen Meeresgischt behält Koko dank seiner goldenen Sonnenbrille den vollen Durchblick!',
    outro: 'Koko schiebt seine coole Sonnenbrille zurecht und grinst wie ein echter Abenteuer-Profi!',
    promptPrefix: 'Koko behält mit seiner Sonnenbrille den Überblick:',
    praise: 'Cool gelöst! Koko nickt mit Sonnenbrille!',
    titleLine: 'Ahoi! Mit Kokos cooler Sonnenbrille übersehen wir kein Gold!',
  },
  p_gold_wings: {
    key: 'p_gold_wings',
    category: 'parrot',
    tags: ['lookout', 'treasure', 'night', 'cave'],
    intro: 'Kokos gold-türkise Schiller-Flügel glitzern hoch über dem Schiff und zeigen Josefine den besten Weg!',
    outro: 'Hoch am Himmel ziehen Kokos Schiller-Flügel einen funkelnden Bogen über der Insel!',
    promptPrefix: 'Kokos Schiller-Flügel glitzern hoch oben:',
    praise: 'Kokos Schiller-Flügel sprühen Glitzer!',
    titleLine: 'Ahoi! Kokos Schiller-Flügel leuchten uns den Weg zum Schatz!',
  },
  p_rainbow_feathers: {
    key: 'p_rainbow_feathers',
    category: 'parrot',
    tags: ['jungle', 'wind', 'finale', 'treasure'],
    intro: 'Mit seinen prächtigen Regenbogen-Federn zieht Koko eine bunte Spur über den Himmel und begeistert alle!',
    outro: 'Alle Tiere applaudieren, als Koko stolz seine bunten Regenbogen-Federn ausbreitet!',
    promptPrefix: 'Kokos Regenbogen-Federn leuchten bunt:',
    praise: 'Koko schlägt stolz die Regenbogen-Federn!',
    titleLine: 'Ahoi! Mit Kokos Regenbogen-Federn wird jede Fahrt ein Fest!',
  },
  p_star_tail: {
    key: 'p_star_tail',
    category: 'parrot',
    tags: ['night', 'fog', 'cave', 'lighthouse'],
    intro: 'Wie ein kleiner goldener Komet zieht Kokos Sternen-Schweif vor dem Bug her und erhellt den Weg!',
    outro: 'Kokos Sternen-Schweif hinterlässt eine funkelnde Glitzerspur über dem gesamten Hafen!',
    promptPrefix: 'Kokos Sternen-Schweif glitzert voraus:',
    praise: 'Kokos Sternen-Schweif funkt vor Freude!',
    titleLine: 'Ahoi! Kokos Sternen-Schweif leuchtet uns durch jedes Abenteuer!',
  },

  // --- Ship Upgrades (purchasedCargo ids 2..10, keyed as ship_2 .. ship_10) ---
  ship_2: {
    key: 'ship_2',
    category: 'ship',
    tags: ['storm', 'jungle', 'harbor'],
    intro: 'Gut gestärkt mit knackigen Äpfeln aus der vollen Proviantkiste an Deck packt die Crew das Abenteuer an!',
    outro: 'Zur Feier des Sieges teilen Josefine und Koko sich einen knackigen Apfel aus der Proviantkiste!',
    promptPrefix: 'Gut gestärkt aus der Proviantkiste:',
    praise: 'Proviant-Power an Bord!',
    titleLine: 'Ahoi! Unser Schiff ist voll beladen – hilfst du Koko und mir?',
  },
  ship_3: {
    key: 'ship_3',
    category: 'ship',
    tags: ['reef', 'jungle', 'race'],
    intro: 'Mit den kräftigen Holz-Rudern gleitet das Schiff selbst durch enge Kanäle und ruhige Buchten ganz mühelos!',
    outro: 'Mit kräftigen Schlägen der Holz-Ruder legt das Schiff perfekt am Strand an!',
    promptPrefix: 'Die starken Holz-Ruder ziehen kraftvoll an:',
    praise: 'Volle Kraft an den Holz-Rudern!',
    titleLine: 'Ahoi! Mit unseren Holz-Rudern erreichen wir jede geheime Bucht!',
  },
  ship_4: {
    key: 'ship_4',
    category: 'ship',
    tags: ['wind', 'race', 'harbor', 'finale'],
    intro: 'Das bunte Turbo-Segeltuch bläht sich prall im Wind und lässt das Schiff pfeilschnell über die Wellen fliegen!',
    outro: 'Mit flatterndem Turbo-Segeltuch rauscht Josefines Schiff wie ein Blitz ins Ziel!',
    promptPrefix: 'Das Turbo-Segeltuch gibt ordentlich Fahrt:',
    praise: 'Das Turbo-Segeltuch saust voran!',
    titleLine: 'Ahoi! Mit dem Turbo-Segeltuch fliegen wir über die Wellen!',
  },
  ship_5: {
    key: 'ship_5',
    category: 'ship',
    tags: ['fog', 'race', 'night', 'lighthouse'],
    intro: 'Auf dem Achterdeck leuchtet der Bord-Goldkompass und hält das Schiff zielsicher auf dem schnellsten Kurs.',
    outro: 'Der Bord-Goldkompass hat nicht einmal gezögert – Punktlandung genau am Ziel!',
    promptPrefix: 'Der Bord-Goldkompass hält sicher Kurs:',
    praise: 'Exakter Kurs dank Bord-Goldkompass!',
    titleLine: 'Ahoi! Unser Bord-Goldkompass kennt den Weg zu jedem Schatz!',
  },
  ship_6: {
    key: 'ship_6',
    category: 'ship',
    tags: ['storm', 'reef', 'cave'],
    intro: 'Die verstärkten Mahagoni-Planken am Rumpf halten jeder wilden Welle und spitzen Klippe spielend stand!',
    outro: 'Nicht ein einziger Kratzer! Die starken Schiffsplanken haben das Schiff sicher durch alles getragen.',
    promptPrefix: 'Die starken Schiffsplanken trotzen den Wellen:',
    praise: 'Stark wie unsere Schiffsplanken!',
    titleLine: 'Ahoi! Mit unseren starken Planken hält uns keine Welle auf!',
  },
  ship_7: {
    key: 'ship_7',
    category: 'ship',
    tags: ['jungle', 'treasure', 'cave', 'lookout'],
    intro: 'Die alte Seekarte am Heck liegt ausgerollt bereit und verrät Josefine jede geheime Abkürzung!',
    outro: 'Josefine zeichnet stolz ein weiteres goldenes Kreuz auf die alte Seekarte am Heck!',
    promptPrefix: 'Ein Blick auf die alte Seekarte hilft:',
    praise: 'Genau wie auf der alten Seekarte!',
    titleLine: 'Ahoi! Mit unserer alten Seekarte entdecken wir geheime Inseln!',
  },
  ship_8: {
    key: 'ship_8',
    category: 'ship',
    tags: ['lookout', 'harbor', 'reef', 'fog'],
    intro: 'Hoch oben im neuen Ausguck mit Messing-Fernrohr behält die Crew jeden Felsen und jedes Schiff im Blick!',
    outro: 'Vom hohen Ausguck ruft Koko vergnügt herunter: „Land und Schatz voraus, Kapitänin!“',
    promptPrefix: 'Vom hohen Schiffs-Ausguck entdeckt:',
    praise: 'Perfekter Überblick vom Ausguck!',
    titleLine: 'Ahoi! Vom neuen Ausguck sehen wir schon die Schatzinseln!',
  },
  ship_9: {
    key: 'ship_9',
    category: 'ship',
    tags: ['night', 'storm', 'cave', 'lighthouse', 'fog'],
    intro: 'Die warm glühenden Sturmlaternen an Bug und Heck tauchen selbst dunkle Wolken und Felsen in goldenes Licht!',
    outro: 'Im gemütlichen Schein der Sturmlaternen glitzert das eroberte Gold doppelt so schön!',
    promptPrefix: 'Im warmen Schein der Sturmlaternen:',
    praise: 'Hell wie unsere Sturmlaternen!',
    titleLine: 'Ahoi! Mit unseren Sturmlaternen strahlt das Schiff über das Meer!',
  },
  ship_10: {
    key: 'ship_10',
    category: 'ship',
    tags: ['finale', 'treasure', 'storm', 'harbor'],
    intro: 'Mit goldener Bug-Zier und dem schweren Eisenanker gleitet das prächtige Schiff majestätisch durch die Strömung!',
    outro: 'Rasselnd fällt der schwere Eisenanker ins Wasser – ein würdiger Triumph für das stolzeste Schiff der Meere!',
    promptPrefix: 'Goldene Bug-Zier voraus durch die Wellen:',
    praise: 'Felsenfest wie euer Eisenanker!',
    titleLine: 'Ahoi! Unser stolzes Flaggschiff ist komplett – auf ins Abenteuer!',
  },
};

/** Thematic tags per chapter (levels 1..10) so gear comments feel genuinely contextual */
const LEVEL_TAGS: Record<number, string[]> = {
  1: ['lookout', 'reef', 'captain'],
  2: ['storm', 'wind', 'reef'],
  3: ['jungle', 'reef', 'captain'],
  4: ['lighthouse', 'night', 'lookout'],
  5: ['race', 'fog', 'wind'],
  6: ['cave', 'night', 'treasure'],
  7: ['jungle', 'treasure', 'captain'],
  8: ['harbor', 'lookout', 'storm'],
  9: ['storm', 'night', 'cave'],
  10: ['finale', 'treasure', 'captain'],
  11: ['finale', 'treasure', 'night', 'captain'],
};

const BONUS_LEVEL_TAGS: Record<number, string[]> = {
  1: ['reef', 'lookout', 'wind'],
  2: ['reef', 'treasure', 'captain'],
  3: ['race', 'wind', 'harbor'],
  4: ['lighthouse', 'night', 'lookout'],
  5: ['wind', 'race', 'captain'],
  6: ['reef', 'cave', 'treasure'],
  7: ['jungle', 'captain', 'treasure'],
  8: ['fog', 'night', 'lookout'],
  9: ['cave', 'night', 'treasure'],
  10: ['finale', 'treasure', 'wind'],
  11: ['finale', 'treasure', 'night', 'captain'],
};

function localizeGearEntry(entry: GearStoryEntry): GearStoryEntry {
  if (!isEnglish()) return entry;
  const tr = GEAR_STORIES_EN[entry.key];
  if (!tr) return entry;
  return {
    ...entry,
    intro: tr.intro,
    outro: tr.outro,
    promptPrefix: tr.promptPrefix,
    praise: tr.praise,
    titleLine: tr.titleLine,
  };
}

/**
 * Collects all currently active gear story entries from Josefine, Koko, and the Ship.
 */
function getActiveGearEntries(
  equippedCosmetics: EquippedMap | undefined,
  purchasedCargo: number[] | undefined
): GearStoryEntry[] {
  const entries: GearStoryEntry[] = [];

  if (equippedCosmetics) {
    for (const id of Object.values(equippedCosmetics)) {
      if (id && GEAR_STORIES[id]) {
        entries.push(localizeGearEntry(GEAR_STORIES[id]));
      }
    }
  }

  if (purchasedCargo && purchasedCargo.length > 0) {
    // Sort highest upgrades first so newest ship upgrades feel prominent
    const sortedCargo = [...purchasedCargo].sort((a, b) => b - a);
    for (const cargoId of sortedCargo) {
      const key = `ship_${cargoId}`;
      if (GEAR_STORIES[key]) {
        entries.push(localizeGearEntry(GEAR_STORIES[key]));
      }
    }
  }

  return entries;
}

/**
 * Scores how well a gear item fits the current level/mode story theme.
 */
function pickBestGearEntry(
  entries: GearStoryEntry[],
  levelId: number,
  mode: PlayMode,
  avoidKey?: string,
  preferCategory?: 'josefine' | 'parrot' | 'ship'
): GearStoryEntry | null {
  if (entries.length === 0) return null;

  const tags =
    mode === 'bonus'
      ? BONUS_LEVEL_TAGS[levelId] ?? []
      : mode === 'cannon'
        ? ['night', 'storm', 'fog', 'lookout', 'captain']
        : LEVEL_TAGS[levelId] ?? [];
  let best: GearStoryEntry | null = null;
  let bestScore = -999;

  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    let score = 0;
    if (avoidKey && e.key === avoidKey) {
      score -= 50;
    }
    if (preferCategory && e.category === preferCategory) {
      score += 8;
    }
    for (let tIdx = 0; tIdx < tags.length; tIdx++) {
      if (e.tags.includes(tags[tIdx])) {
        score += 10 - tIdx * 2;
      }
    }
    // Slight deterministic variety by levelId
    if ((i + levelId) % entries.length === 0) {
      score += 2;
    }
    if (score > bestScore) {
      bestScore = score;
      best = e;
    }
  }

  return best;
}

export interface GearIntroResult {
  text: string;
  usedKey?: string;
}

/**
 * Appends a natural story reaction referencing equipped Josefine, Koko, or Ship gear
 * to a chapter / lock / bonus intro text.
 */
export function buildGearEnrichedIntro(
  baseIntro: string,
  levelId: number,
  mode: PlayMode,
  equippedCosmetics: EquippedMap | undefined,
  purchasedCargo: number[] | undefined
): GearIntroResult {
  const formattedBase = formatPirateText(baseIntro);
  const entries = getActiveGearEntries(equippedCosmetics, purchasedCargo);
  if (entries.length === 0) {
    return { text: formattedBase };
  }

  // Prefer Josefine or Parrot cosmetics first if equipped, otherwise Ship upgrades
  const hasCharacterCosmetic = entries.some((e) => e.category !== 'ship');
  const preferCat = hasCharacterCosmetic
    ? levelId % 2 === 0 && entries.some((e) => e.category === 'parrot')
      ? 'parrot'
      : 'josefine'
    : 'ship';

  const picked = pickBestGearEntry(entries, levelId, mode, undefined, preferCat);
  if (!picked) {
    return { text: formattedBase };
  }

  return {
    text: `${formattedBase}\n${formatPirateText(picked.intro)}`,
    usedKey: picked.key,
  };
}

/**
 * Appends a celebratory outro line referencing equipped gear (preferring a different item
 * than the one used in the intro when multiple items are equipped).
 */
export function buildGearEnrichedOutro(
  baseOutro: string,
  levelId: number,
  mode: PlayMode,
  equippedCosmetics: EquippedMap | undefined,
  purchasedCargo: number[] | undefined,
  avoidKey?: string
): string {
  const formattedBase = formatPirateText(baseOutro);
  const entries = getActiveGearEntries(equippedCosmetics, purchasedCargo);
  if (entries.length === 0) {
    return formattedBase;
  }

  // If the player has ship upgrades and intro used a character cosmetic (or vice versa), vary it!
  const avoidEntry = avoidKey ? GEAR_STORIES[avoidKey] : undefined;
  let preferCat: 'josefine' | 'parrot' | 'ship' | undefined;
  if (avoidEntry?.category === 'josefine') {
    preferCat = entries.some((e) => e.category === 'parrot')
      ? 'parrot'
      : entries.some((e) => e.category === 'ship')
        ? 'ship'
        : undefined;
  } else if (avoidEntry?.category === 'parrot') {
    preferCat = entries.some((e) => e.category === 'ship')
      ? 'ship'
      : entries.some((e) => e.category === 'josefine')
        ? 'josefine'
        : undefined;
  } else if (avoidEntry?.category === 'ship') {
    preferCat = entries.some((e) => e.category === 'josefine')
      ? 'josefine'
      : entries.some((e) => e.category === 'parrot')
        ? 'parrot'
        : undefined;
  }

  const picked = pickBestGearEntry(entries, levelId, mode, avoidKey, preferCat);
  if (!picked) {
    return formattedBase;
  }

  return `${formattedBase}\n${formatPirateText(picked.outro)}`;
}

/**
 * Weaves short equipped-gear flavor into selected in-mission story prompts
 * without modifying the multiplication numbers or making the prompt overly long.
 */
export function decorateStoryPromptWithGear(
  basePrompt: string,
  levelId: number,
  mode: PlayMode,
  questionIdx: number,
  equippedCosmetics: EquippedMap | undefined,
  purchasedCargo: number[] | undefined
): string {
  const formattedBase = formatPirateText(basePrompt);
  // Feature gear on questions 0, 3, 6, 9 so it feels noticeable without cluttering every single prompt
  if (questionIdx % 3 !== 0) {
    return formattedBase;
  }

  const entries = getActiveGearEntries(equippedCosmetics, purchasedCargo);
  if (entries.length === 0) {
    return formattedBase;
  }

  // Rotate preferred category across beats: 0 -> josefine, 3 -> parrot, 6 -> ship, 9 -> josefine
  const beatSlot = Math.floor(questionIdx / 3);
  const desiredOrder: Array<'josefine' | 'parrot' | 'ship'> = ['josefine', 'parrot', 'ship'];
  const preferredCat = desiredOrder[beatSlot % desiredOrder.length];

  const catMatches = entries.filter((e) => e.category === preferredCat);
  const pool = catMatches.length > 0 ? catMatches : entries;
  const picked =
    pickBestGearEntry(pool, levelId + beatSlot, mode) ?? pool[(levelId + beatSlot) % pool.length];

  if (!picked) {
    return formattedBase;
  }

  let cleanPrompt = formattedBase;
  if (mode === 'lock') {
    cleanPrompt = formattedBase.replace(
      /^(Zahlenschloss-Code:|Riegel knacken!|Geheimzahl gefragt:|Lock code:|Crack the bolt!|Secret number:)\s*/u,
      ''
    );
  }

  return `${formatPirateText(picked.promptPrefix)} ${cleanPrompt}`;
}

/**
 * Optional short gear praise remark for correct answers during a mission.
 */
export function getGearPraiseRemark(
  questionIdx: number,
  equippedCosmetics: EquippedMap | undefined,
  purchasedCargo: number[] | undefined
): string | null {
  // Show a gear remark on every other question (1, 3, 5, 7, 9) so it pairs nicely with prompt beats
  if (questionIdx % 2 === 0) {
    return null;
  }
  const entries = getActiveGearEntries(equippedCosmetics, purchasedCargo);
  if (entries.length === 0) {
    return null;
  }
  const picked = entries[Math.floor(questionIdx / 2) % entries.length];
  return picked?.praise ? formatPirateText(picked.praise) : null;
}

/**
 * Returns a tailored title-screen greeting when the pirate, Koko, or the ship has gear equipped.
 */
export function getGearTitleGreeting(
  equippedCosmetics: EquippedMap | undefined,
  purchasedCargo: number[] | undefined
): string {
  const entries = getActiveGearEntries(equippedCosmetics, purchasedCargo);
  if (entries.length === 0) {
    return formatPirateText(
      t(
        'Ahoi! Ich bin Kapitänin Josefine!\nHilfst du Koko und mir bei der Schatzsuche?',
        'Ahoy! I’m Captain Josefine!\nWill you help Koko and me hunt for treasure?'
      )
    );
  }
  // Prefer a Josefine or Koko cosmetic if equipped, otherwise the latest ship upgrade
  const best = entries.find((e) => e.category !== 'ship') ?? entries[0];
  return formatPirateText(best.titleLine);
}
