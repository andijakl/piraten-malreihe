import { isEnglish } from './i18n';
import { formatPirateText } from './pirateName';
import {
  BONUS_QUESTION_BEATS_EN,
  BONUS_STORIES_EN,
  CARGO_ITEMS_EN,
  LEVEL_STORY_BEATS_EN,
  LOCK_STORY_INTROS_EN,
  STORY_CHAPTERS_EN,
} from './storyEn';
import { BonusStoryChapter, CargoItem, StoryChapter } from './types';

export const CARGO_ITEMS: CargoItem[] = [
  {
    id: 2,
    name: 'Proviantkiste',
    description: 'Knackige Äpfel und frisches Brot für die stürmische Fahrt zum Fünfer-Riff',
    price: 45,
    iconFrame: 0,
  },
  {
    id: 3,
    name: 'Holz-Ruder',
    description: 'Kräftige Ruder für die stillen Mangroven-Kanäle der Zweier-Lagune',
    price: 65,
    iconFrame: 1,
  },
  {
    id: 4,
    name: 'Segeltuch',
    description: 'Bunt gestreiftes Turbo-Segel für rasanten Wind zur Dreier-Insel',
    price: 80,
    iconFrame: 2,
  },
  {
    id: 5,
    name: 'Goldkompass',
    description: 'Leuchtender Kompass für das Wettrennen durch den Nebel am Vierer-Kap',
    price: 95,
    iconFrame: 4,
  },
  {
    id: 6,
    name: 'Planken & Hammer',
    description: 'Starke Schiffsplanken für die Riff-Passage zum Sechser-Atoll',
    price: 110,
    iconFrame: 5,
  },
  {
    id: 7,
    name: 'Alte Seekarte',
    description: 'Geheime Schatzkarte zum verborgenen Dschungeltempel an der Siebener-Küste',
    price: 125,
    iconFrame: 6,
  },
  {
    id: 8,
    name: 'Fernrohr',
    description: 'Messing-Ausguck und Fernrohr für die steilen Klippen vor dem Achter-Hafen',
    price: 140,
    iconFrame: 8,
  },
  {
    id: 9,
    name: 'Sturmlaterne',
    description: 'Leuchtet golden durch Gewitter und dunkle Höhlen am Neuner-Felsen',
    price: 160,
    iconFrame: 9,
  },
  {
    id: 10,
    name: 'Eisenanker',
    description: 'Schwerer Eisenanker mit goldener Bug-Zier für die große Goldschatz-Insel',
    price: 180,
    iconFrame: 10,
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    levelId: 1,
    chapterTitle: 'Kapitel 1: Die geheimnisvolle Flaschenpost',
    introText:
      'Am Strand der Zehner-Bucht glitzert etwas im Sand: eine alte Flaschenpost mit geheimer Schatzschrift! Plötzlich raschelt es im Seegras – eine kleine Meeresschildkröte hat sich in einem Netz verheddert. Josefine und Papagei Koko retten sie gemeinsam und folgen ihrer Spur durch die steigende Flut!',
    outroText:
      'Juhu! Die kleine Schildkröte schwimmt glücklich davon und zeigt Josefine das funkelnde Riff-Tor. Doch die nächste Seereise wird lang und hungrige Piraten brauchen dringend eine volle Proviantkiste an Deck!',
  },
  {
    levelId: 2,
    chapterTitle: 'Kapitel 2: Tropensturm und Oktopus Oskar',
    introText:
      'Kaum sticht das Schiff in See, ziehen dunkle Wolken über dem Fünfer-Riff auf! Hohe Wellen schaukeln das Deck, und plötzlich greifen acht riesige Tentakel nach dem Ruder – doch zum Glück ist es der freundliche Riesen-Oktopus Oskar! Er will Josefine helfen, versunkene Schatzkisten vor dem Sturm zu retten.',
    outroText:
      'Was für ein Ritt durch die Wellen! Oskar winkt mit allen acht Armen zum Abschied. Vor der stillen Zweier-Lagune schläft der Wind jedoch völlig ein – ohne kräftige Holz-Ruder kommt das Schiff nicht weiter!',
  },
  {
    levelId: 3,
    chapterTitle: 'Kapitel 3: Der freche Kompass-Dieb',
    introText:
      'Leise gleitet das Schiff in die türkisblaue Zweier-Lagune. Als Josefine kurz wegschaut, flitzt das freche Äffchen Bongo aus den Palmen, schnappt sich ihren Kompass und klettert lachend auf eine Hängebrücke! Jetzt beginnt eine wilde Verfolgungsjagd über Wackelbrücken und durch geheimnisvolle Muschelhöhlen.',
    outroText:
      'Geschafft! Für ein paar leckere Bananen gibt Bongo den Kompass wieder her und zeigt auf einen fernen Lichtblitz am Horizont. Für das weite Meer zur Dreier-Insel braucht Josefine jetzt ein großes, neues Segeltuch!',
  },
  {
    levelId: 4,
    chapterTitle: 'Kapitel 4: Das Rätsel des erloschenen Leuchtturms',
    introText:
      'Bei Sonnenuntergang erreicht das Schiff die Dreier-Insel, doch hoch oben ist der alte Leuchtturm plötzlich stockdunkel! Ein Schwarm leuchtender Quallen tanzt um den Bug, während gefährliche Strudel brodeln. Josefine muss die steile Wendeltreppe hinaufklettern und das Leuchtfeuer im 3er-Takt wieder entzünden!',
    outroText:
      'Wusch! Ein goldener Lichtstrahl fegt über das Meer und beruhigt die Strudel! Doch am Vierer-Kap lauert schon das nächste Abenteuer: Im dichten Seenebel fordert ein Rivale Josefine zum Wettrennen heraus – sie braucht einen Goldkompass!',
  },
  {
    levelId: 5,
    chapterTitle: 'Kapitel 5: Wettrennen gegen Käpt’n Krabbelbart',
    introText:
      'Aus der Nebelwand am Vierer-Kap taucht plötzlich das Schiff von Käpt’n Krabbelbart auf! „Wer zuerst die Bucht erreicht, bekommt den goldenen Hinweis!“, ruft er frech und setzt alle Segel. Mit dem leuchtenden Goldkompass steuert Josefine durch enge Felsenkanäle und tosende Wellen!',
    outroText:
      'Mit wehenden Flaggen schießt Josefine als Erste ins Ziel! Käpt’n Krabbelbart staunt mit offenem Mund. Eine freche Welle hat aber an der Reling gekratzt – mit Planken und Hammer macht Josefine das Schiff wieder stark für das Sechser-Atoll!',
  },
  {
    levelId: 6,
    chapterTitle: 'Kapitel 6: Die leuchtende Kristallhöhle',
    introText:
      'Frisch repariert steuert Josefine ins Sechser-Atoll – und entdeckt hinter einem Wasserfall eine verborgene, blau funkelnde Kristallhöhle! Lustige Schatzkrabben klappern mit ihren Scheren und versperren die glitzernden Steinbrücken. Nur wer ihre kniffligen 6er-Rätsel löst, darf zum geheimen Höhlenausgang!',
    outroText:
      'Die Kristalle klingen wie Zauberglocken, und die Krabben verbeugen sich ehrfürchtig! Im Höhlenlicht findet Josefine einen Hinweis auf einen alten Dschungeltempel – dafür braucht sie unbedingt die alte Seekarte!',
  },
  {
    levelId: 7,
    chapterTitle: 'Kapitel 7: Der Dschungeltempel der Siebener-Küste',
    introText:
      'Die alte Seekarte führt durch dichte Palmenwälder zur Siebener-Küste, wo ein überwucherter Steintempel wartet! Koko flattert aufgeregt mit seinen bunten Papageien-Freunden voraus, während geheime Steinräder knirschen. Mit jedem gelösten Rätsel rückt ein großes Steintor ein Stück weiter auf!',
    outroText:
      'Rumpel! Das Tempeltor schwingt auf und enthüllt den sicheren Kurs zum Achter-Hafen! Davor ragen jedoch messerscharfe Klippen aus dem Wasser – für den Ausguck braucht Josefine jetzt ein gutes Fernrohr!',
  },
  {
    levelId: 8,
    chapterTitle: 'Kapitel 8: Rettung in der Hafenbucht',
    introText:
      'Schon vom Ausguck erkennt Josefine Aufregung vor dem Achter-Hafen: Ein kleiner Delfin hat sich draußen bei den Klippen in alten Fischernetzen verheddert! Gemeinsam mit den Hafen-Matrosen spannt Josefine Taue, zählt Knoten ab und eilt mit dem Beiboot zur Rettung.',
    outroText:
      'Der kleine Delfin springt fröhlich hoch in die Luft und spritzt Josefine nass! Als Dank zeigt er ihr die geheime Passage zu den dunklen Neuner-Felsen. Weil dort selbst am Tag kaum Sonne scheint, braucht das Schiff eine helle Sturmlaterne!',
  },
  {
    levelId: 9,
    chapterTitle: 'Kapitel 9: Donner und Runen am Neuner-Felsen',
    introText:
      'Blitze zucken über den schwarzen Neuner-Felsen, während der Donner grollt! Im warmen Schein der Sturmlaterne leuchten an den steilen Felswänden geheimnisvolle goldene Runen auf. Jede richtig gerechnete 9er-Aufgabe lässt eine neue Fackel aufflammen und öffnet das letzte Meerestor!',
    outroText:
      'Mit einem gewaltigen Rumoren teilen sich die Felsen – vor Josefine glitzert im Sonnenlicht die sagenhafte Goldschatz-Insel! Für die letzte Landung in der starken Strömung fehlt nur noch ein schwerer Eisenanker!',
  },
  {
    levelId: 10,
    chapterTitle: 'Kapitel 10: Das Geheimnis der Goldschatz-Insel',
    introText:
      'Der Eisenanker rasselt ins klare Wasser! Josefine und Koko wandern über einen Dschungelpfad bis in das Herz der Goldschatz-Insel. Dort bewacht ein riesiges, klackerndes Steinschloss die legendäre Regenbogen-Schatztruhe – jetzt gilt es, alle Einmaleins-Reihen zu meistern!',
    outroText:
      'KLACK – ZISCH – HURRA! Die riesige Schatztruhe springt auf und überschüttet Josefine und Koko mit funkelnden Goldmünzen! Ganz unten liegt eine goldene Sternenkarte – sie führt zum legendären Kronenschatz im Großen Finale!',
  },
  {
    levelId: 11,
    chapterTitle: 'Kapitel 11: Das Große Finale – Der Kronenschatz',
    introText:
      'Die goldene Sternenkarte weist Josefine und Koko den Weg hinaus zur sagenhaften Kronenschatz-Insel! Dort wartet der legendäre Goldene Piratenschatz – die strahlende Krone der sieben Meere. Alle Einmaleins-Reihen von der 1er- bis zur 10er-Reihe vereinen sich jetzt zur letzten großen Prüfung!',
    outroText:
      'FANFARE – GLITZERREGEN – TRIUMPH! Die goldene Schatzkammer öffnet sich und die legendäre Piratenkrone der sieben Meere schwebt im Sternenlicht empor! Alle Freunde – Schildkröte, Oskar, Bongo, Finni und die Hafen-Matrosen – jubeln Josefine und Koko zu: Ihr seid die ungeschlagenen Einmaleins-Legenden!',
  },
];

export function getCargoItems(): CargoItem[] {
  return isEnglish() ? CARGO_ITEMS_EN : CARGO_ITEMS;
}

export function getCargoForLevel(nextLevelId: number): CargoItem | undefined {
  return getCargoItems().find((c) => c.id === nextLevelId);
}

export function getStoryForLevel(levelId: number): StoryChapter {
  const list = isEnglish() ? STORY_CHAPTERS_EN : STORY_CHAPTERS;
  const base = list.find((s) => s.levelId === levelId) ?? list[0];
  return {
    ...base,
    chapterTitle: formatPirateText(base.chapterTitle),
    introText: formatPirateText(base.introText),
    outroText: formatPirateText(base.outroText),
  };
}

interface StoryTemplate {
  singular: (b: number) => string;
  plural: (a: number, b: number) => string;
}

const LEVEL_STORY_BEATS: Record<number, StoryTemplate[]> = {
  1: [
    {
      singular: (b) => `Am Strand findet Josefine 1 Flaschenpost mit ${b} geheimen Zeichen.`,
      plural: (a, b) => `Am Strand entdeckt Josefine ${a} geheime Flaschen mit je ${b} Schatzzeichen.`,
    },
    {
      singular: (b) => `1 kleine Schildkröte steckt unter ${b} dicken Algensträngen fest!`,
      plural: (a, b) => `${a} Algennetze halten die Schildkröte mit je ${b} Knoten fest!`,
    },
    {
      singular: (b) => `Josefine löst 1 Schnur mit ${b} Muschelknoten, um ihr zu helfen.`,
      plural: (a, b) => `Josefine löst ${a} Schnüre mit je ${b} Knoten – gleich ist sie frei!`,
    },
    {
      singular: (b) => `Die Schildkröte schwimmt voran und zeigt 1 Spur aus ${b} Goldmuscheln.`,
      plural: (a, b) => `Die Schildkröte zeigt ${a} leuchtende Spuren aus je ${b} Goldmuscheln.`,
    },
    {
      singular: (b) => `Die Flut steigt schnell! 1 Welle trägt ${b} glitzernde Seesterne herbei.`,
      plural: (a, b) => `Die Flut steigt! ${a} hohe Wellen tragen je ${b} Seesterne an Bord.`,
    },
    {
      singular: (b) => `Koko flattert zum Ausguck und zählt 1 Schwarm von ${b} Möwen.`,
      plural: (a, b) => `Koko zählt über den Klippen ${a} Möwenschwärme mit je ${b} Vögeln.`,
    },
    {
      singular: (b) => `In 1 versteckten Felsspalte funkeln ${b} alte Piratentaler.`,
      plural: (a, b) => `In ${a} Felsspalten funkeln je ${b} echte Piratentaler!`,
    },
    {
      singular: (b) => `1 Holzbrücke über die Bucht braucht ${b} neue Bretter zum Überqueren.`,
      plural: (a, b) => `${a} Holzstege in der Bucht bestehen aus je ${b} stabilen Brettern.`,
    },
    {
      singular: (b) => `Vor dem Riff-Tor leuchtet 1 Stein mit ${b} goldenen Runen.`,
      plural: (a, b) => `Vor dem Riff-Tor leuchten ${a} Steine mit je ${b} goldenen Runen!`,
    },
    {
      singular: (b) => `Letzter Schritt! 1 Schatzkiste öffnet sich mit ${b} Goldmünzen.`,
      plural: (a, b) => `Finale der Bucht! ${a} Kisten springen auf – mit je ${b} Goldmünzen!`,
    },
  ],
  2: [
    {
      singular: (b) => `Dunkle Wolken ziehen auf! 1 Windböe bläst ${b} Blätter über Deck.`,
      plural: (a, b) => `Der Tropensturm tobt! ${a} starke Windböen peitschen je ${b} Wellen auf.`,
    },
    {
      singular: (b) => `Plötzlich taucht 1 riesiger Tentakel mit ${b} Saugnäpfen aus dem Meer!`,
      plural: (a, b) => `Oktopus Oskar hebt ${a} Tentakel mit je ${b} Saugnäpfen aus dem Wasser!`,
    },
    {
      singular: (b) => `„Ahoi!“, ruft Oskar und hebt 1 versunkene Kiste mit ${b} Rubinen hoch.`,
      plural: (a, b) => `Oskar hilft und birgt ${a} versunkene Kisten mit je ${b} Rubinen!`,
    },
    {
      singular: (b) => `Eine Riesenwelle naht! 1 Rettungsring hat ${b} feste Seile.`,
      plural: (a, b) => `An Deck rollen ${a} Fässer – Josefine sichert sie mit je ${b} Seilen!`,
    },
    {
      singular: (b) => `Zwischen den Korallen leuchtet 1 Tunnel mit ${b} Perlenlampen.`,
      plural: (a, b) => `Durch ${a} Korallenbögen schimmern je ${b} bunte Seesterne.`,
    },
    {
      singular: (b) => `Oskar jongliert fröhlich 1 Netz mit ${b} silbernen Fischen.`,
      plural: (a, b) => `Oskar fängt mit ${a} Armen gleichzeitig je ${b} flinke Fische!`,
    },
    {
      singular: (b) => `Der Sturm reißt an 1 Segel, das mit ${b} Knoten befestigt wird.`,
      plural: (a, b) => `Josefine und Koko ziehen ${a} Segeltaue mit je ${b} Knoten straff!`,
    },
    {
      singular: (b) => `Unter Wasser zeigt 1 Riesenmuschel ${b} schillernde Perlen.`,
      plural: (a, b) => `Am Meeresgrund zeigen ${a} Riesenmuscheln je ${b} weiße Perlen.`,
    },
    {
      singular: (b) => `Die Sonne bricht durch! 1 Regenbogen hat ${b} goldene Tropfen.`,
      plural: (a, b) => `Der Sturm verzieht sich! ${a} Sonnenstrahlen wecken je ${b} bunte Fische.`,
    },
    {
      singular: (b) => `Zum Abschied schenkt Oskar 1 Beutel mit ${b} Glücksmünzen!`,
      plural: (a, b) => `Oskar winkt fröhlich und reicht ${a} Schatzbeutel mit je ${b} Münzen!`,
    },
  ],
  3: [
    {
      singular: (b) => `In der Lagune stiehlt Äffchen Bongo 1 Beutel mit ${b} Glasmurmeln!`,
      plural: (a, b) => `Platsch! Bongo schnappt den Kompass und springt über ${a} Steine mit je ${b} Muscheln.`,
    },
    {
      singular: (b) => `Koko jagt hinterher! 1 Palme trägt ${b} reife Kokosnüsse.`,
      plural: (a, b) => `Bongo schwingt sich durch ${a} hohe Palmen mit je ${b} Kokosnüssen!`,
    },
    {
      singular: (b) => `Eine Wackelbrücke vor dem Wasserfall hat ${b} morsche Stufen.`,
      plural: (a, b) => `Josefine sprintet über ${a} Brückenabschnitte mit je ${b} Holzstufen!`,
    },
    {
      singular: (b) => `Bongo kichert auf 1 Ast mit ${b} gelben Bananen.`,
      plural: (a, b) => `Josefine lockt Bongo mit ${a} Bananenstauden zu je ${b} süßen Bananen!`,
    },
    {
      singular: (b) => `Vor einer Muschelhöhle liegt 1 Teppich aus ${b} Perlmutt-Steinen.`,
      plural: (a, b) => `In der Höhle glitzern ${a} Muschelketten mit je ${b} weißen Perlen.`,
    },
    {
      singular: (b) => `Bongo versteckt den Kompass hinter 1 Stein mit ${b} Zeichen.`,
      plural: (a, b) => `Hinter ${a} Geheimsteinen mit je ${b} Zeichen tickt der Kompass!`,
    },
    {
      singular: (b) => `1 frecher Krebs zwickt Bongo leicht in ${b} Zehen – er lässt fast los!`,
      plural: (a, b) => `${a} kleine Krebse tanzen um Bongo und klappern je ${b} Mal mit den Scheren!`,
    },
    {
      singular: (b) => `Bongo streckt die Hand aus und will 1 Korb mit ${b} Mangos tauschen.`,
      plural: (a, b) => `Für den Kompass will Bongo ${a} kleine Körbe mit je ${b} Bananen!`,
    },
    {
      singular: (b) => `Endlich! Bongo reicht den Kompass mit ${b} stolzen Saltos zurück!`,
      plural: (a, b) => `Geschafft! Bongo schlägt ${a} Mal je ${b} Purzelbäume vor Freude!`,
    },
    {
      singular: (b) => `Der Kompass zeigt auf 1 Schatztruhe mit ${b} Silberstücken.`,
      plural: (a, b) => `Am Lagunen-Ausgang blinken ${a} Schatzkästchen mit je ${b} Münzen!`,
    },
  ],
  4: [
    {
      singular: (b) => `Die Sonne sinkt! 1 leuchtende Qualle schwebt mit ${b} Lichtpunkten vorbei.`,
      plural: (a, b) => `Im Abendmeer tanzen ${a} leuchtende Quallen mit je ${b} Lichtpunkten!`,
    },
    {
      singular: (b) => `Der Leuchtturm ist dunkel! 1 großes Tor hat ${b} rostige Riegel.`,
      plural: (a, b) => `Am Fuß des Turms öffnet Josefine ${a} schwere Schlösser mit je ${b} Riegeln.`,
    },
    {
      singular: (b) => `Die Wendeltreppe führt hinauf – 1 Stockwerk hat ${b} hohe Stufen.`,
      plural: (a, b) => `Hinauf geht’s! Josefine klettert ${a} Stockwerke mit je ${b} Stufen hoch!`,
    },
    {
      singular: (b) => `Draußen brodelt 1 Meeresstrudel mit ${b} Wasserwellen.`,
      plural: (a, b) => `Unten drehen sich ${a} gefährliche Strudel mit je ${b} schäumenden Ringen!`,
    },
    {
      singular: (b) => `Oben im Turm findet Koko 1 Spiegel mit ${b} goldenen Rahmen.`,
      plural: (a, b) => `Im Lampenraum putzt Josefine ${a} große Spiegel mit je ${b} Tüchern.`,
    },
    {
      singular: (b) => `Für das Feuer braucht die Lampe 1 Kanne mit ${b} Tropfen Sonnenöl.`,
      plural: (a, b) => `Josefine füllt ${a} goldene Ölkannen mit je ${b} Tropfen Leuchtöl ein!`,
    },
    {
      singular: (b) => `1 Feuerstein schlägt ${b} helle Funken – fast brennt der Docht!`,
      plural: (a, b) => `Klick, klick! ${a} Feuersteine schlagen je ${b} glühende Funken!`,
    },
    {
      singular: (b) => `Das Licht zuckt auf! 1 Blinksignal sendet ${b} weite Strahlen.`,
      plural: (a, b) => `Der Turm erwacht! ${a} Spiegelfelder senden je ${b} helle Lichtblitze aus!`,
    },
    {
      singular: (b) => `Die Strudel glätten sich! 1 gerettetes Boot winkt ${b} Mal.`,
      plural: (a, b) => `Sicherer Kurs! ${a} Fischerboote grüßen Josefine mit je ${b} Flaggen.`,
    },
    {
      singular: (b) => `Im Geheimfach des Turms wartet 1 Beutel mit ${b} Goldtalern!`,
      plural: (a, b) => `Als Dank öffnet der Turmwächter ${a} Kästchen mit je ${b} Goldtalern!`,
    },
  ],
  5: [
    {
      singular: (b) => `„Volle Fahrt!“, ruft Käpt’n Krabbelbart mit ${b} wehenden Fahnen.`,
      plural: (a, b) => `Das Rennen beginnt! An ${a} Masten hisst Josefine je ${b} Turbo-Segel!`,
    },
    {
      singular: (b) => `Dichter Nebel! Der Goldkompass blinkt ${b} Mal nach Steuerbord.`,
      plural: (a, b) => `Durch den Nebel leuchten ${a} Kompassnadeln mit je ${b} Funken.`,
    },
    {
      singular: (b) => `Krabbelbart liegt vorn! 1 Ruderkommando gibt ${b} kräftige Schläge.`,
      plural: (a, b) => `Aufholen! ${a} Ruderer geben gleichzeitig je ${b} kraftvolle Schläge!`,
    },
    {
      singular: (b) => `Ein schmaler Felsenkanal! 1 Seite hat ${b} spitze Klippen.`,
      plural: (a, b) => `Josefine steuert geschickt an ${a} Felsentürmen mit je ${b} Klippen vorbei!`,
    },
    {
      singular: (b) => `Koko erspäht 1 Abkürzung mit ${b} schwimmenden Bojen.`,
      plural: (a, b) => `Geheime Abkürzung! ${a} bunte Bojen markieren je ${b} Meter Vorsprung.`,
    },
    {
      singular: (b) => `Krabbelbart wirft 1 Netz mit ${b} klebrigen Wasserbomben – ausweichen!`,
      plural: (a, b) => `Ausweichmanöver! ${a} Wasserfontänen spritzen je ${b} Meter hoch!`,
    },
    {
      singular: (b) => `Rückenwind! 1 Böe treibt das Schiff ${b} Schiffslängen voran.`,
      plural: (a, b) => `Kopf an Kopf! ${a} starke Windstöße schieben Josefine je ${b} Längen nach vorn!`,
    },
    {
      singular: (b) => `Nur noch 1 Kurve bis zum Vierer-Kap mit ${b} Zielbojen!`,
      plural: (a, b) => `Auf der Zielgeraden stehen ${a} jubelnde Zuschauerboote mit je ${b} Matrosen!`,
    },
    {
      singular: (b) => `Zielsprint! Josefine zieht 1 letztes Seil mit ${b} Ruckbewegungen straff.`,
      plural: (a, b) => `Alles geben! ${a} Segel fangen den Wind mit je ${b} Knoten Geschwindigkeit!`,
    },
    {
      singular: (b) => `ERSTE! 1 Siegerpokal glänzt mit ${b} großen Edelsteinen.`,
      plural: (a, b) => `Gewonnen! Krabbelbart zahlt ${a} Wetteinsätze mit je ${b} Goldmünzen!`,
    },
  ],
  6: [
    {
      singular: (b) => `Hinter dem Wasserfall glüht 1 Kristallhöhle mit ${b} blauen Steinen.`,
      plural: (a, b) => `In der geheimen Höhle funkeln ${a} Kristallsäulen mit je ${b} blauen Steinen!`,
    },
    {
      singular: (b) => `Schnipp-schnapp! 1 riesige Strandkrabbe trägt ${b} glitzernde Muscheln.`,
      plural: (a, b) => `${a} lustige Krabbenwächter marschieren mit je ${b} kleinen Edelsteinen auf.`,
    },
    {
      singular: (b) => `Um die erste Steinbrücke zu senken, leuchtet 1 Kristall ${b} Sekunden.`,
      plural: (a, b) => `Josefine berührt ${a} Zauberkristalle – jeder klingt mit ${b} Tönen!`,
    },
    {
      singular: (b) => `Unter der Brücke plätschert 1 unterirdischer Fluss mit ${b} Goldfischen.`,
      plural: (a, b) => `Im klaren Höhlensee schwimmen ${a} Schwärme von je ${b} Leuchtfischen.`,
    },
    {
      singular: (b) => `Eine Krabbe hält 1 Rätseltafel mit ${b} eingemeißelten Punkten hoch!`,
      plural: (a, b) => `Die Krabben zeigen ${a} Steintafeln mit je ${b} glühenden Punkten.`,
    },
    {
      singular: (b) => `Plötzlich rollt 1 Steinkugel ${b} Schritte durch den Gang – schnell handeln!`,
      plural: (a, b) => `Im Echo-Gang hallen ${a} Schritte mit je ${b} leuchtenden Fußspuren wider.`,
    },
    {
      singular: (b) => `Koko findet in 1 Felsennische ${b} seltene Mondsteine.`,
      plural: (a, b) => `Koko flattert zu ${a} Nischen und entdeckt je ${b} funkelnde Mondsteine!`,
    },
    {
      singular: (b) => `Die Krabbenkönigin trägt 1 Krone mit ${b} schillernden Perlen.`,
      plural: (a, b) => `Die Krabbenkönigin prüft ${a} goldene Schlösser mit je ${b} Perlen.`,
    },
    {
      singular: (b) => `Das Ausgangstor knarrt! 1 Hebel braucht ${b} kräftige Drehungen.`,
      plural: (a, b) => `Gleich draußen! ${a} Steinsäulen senken sich um je ${b} Zentimeter.`,
    },
    {
      singular: (b) => `Frei! Die Krabben überreichen 1 Truhe mit ${b} Diamanten.`,
      plural: (a, b) => `Die Krabben jubeln und schenken ${a} Schalen mit je ${b} Edelsteinen!`,
    },
  ],
  7: [
    {
      singular: (b) => `An der Siebener-Küste landen Josefine und Koko bei 1 Palme mit ${b} Papageien.`,
      plural: (a, b) => `Kokos Verwandtschaft begrüßt euch! ${a} Papageien zeigen je ${b} bunte Federn!`,
    },
    {
      singular: (b) => `Tiefer im Dschungel rankt 1 Liane mit ${b} riesigen Blättern.`,
      plural: (a, b) => `Auf dem Pfad durchquert ihr ${a} Dschungelbögen mit je ${b} blühenden Orchideen.`,
    },
    {
      singular: (b) => `Da ist der Tempel! 1 steinerner Papageienkopf hat ${b} bunte Augensteine.`,
      plural: (a, b) => `Vor dem Tempel stehen ${a} Statuen mit je ${b} bunten Edelstein-Augen.`,
    },
    {
      singular: (b) => `Im Inneren dreht Josefine 1 schweres Steinrad mit ${b} Zacken.`,
      plural: (a, b) => `An der Wand drehen sich ${a} riesige Steinräder mit je ${b} Zacken!`,
    },
    {
      singular: (b) => `Koko ruft seine Freunde: 1 Vogel drückt ${b} Geheimtasten im Takt!`,
      plural: (a, b) => `${a} bunte Papageien picken im Takt auf je ${b} goldene Steintasten!`,
    },
    {
      singular: (b) => `Bodenplatten senken sich! 1 sicheres Feld trägt ${b} Sonnensymbole.`,
      plural: (a, b) => `Vorsicht, Fallen! Nur über ${a} Steinplatten mit je ${b} Sonnen geht es weiter!`,
    },
    {
      singular: (b) => `Eine Geheimwand schiebt sich weg – dahinter brennen ${b} Fackeln.`,
      plural: (a, b) => `Im goldenen Saal entzünden sich ${a} Wandleuchter mit je ${b} Flammen!`,
    },
    {
      singular: (b) => `Auf 1 Altar liegt ein altes Tagebuch mit ${b} Rätselseiten.`,
      plural: (a, b) => `Die Papageien bringen ${a} Schriftrollen mit je ${b} verschlüsselten Zeichen.`,
    },
    {
      singular: (b) => `Das Haupttor rattert! 1 goldene Kette hat ${b} dicke Glieder.`,
      plural: (a, b) => `Fast offen! ${a} schwere Steinketten ziehen das Tor je ${b} Handbreit hoch!`,
    },
    {
      singular: (b) => `Sonnenlicht fällt herein! 1 Tempelschatz enthält ${b} Goldmünzen.`,
      plural: (a, b) => `Der Tempel öffnet sein Geheimfach: ${a} Schalen mit je ${b} Goldmünzen!`,
    },
  ],
  8: [
    {
      singular: (b) => `Im Achter-Hafen rufen die Matrosen: 1 Delfin hängt bei ${b} Klippen fest!`,
      plural: (a, b) => `Hilferuf! Draußen bei ${a} Felsenklippen schlagen je ${b} hohe Wellen an.`,
    },
    {
      singular: (b) => `Josefine schnappt sich 1 Rettungsseil, das ${b} Meter lang ist.`,
      plural: (a, b) => `Die Matrosen werfen ${a} starke Rettungsseile von je ${b} Metern ins Boot!`,
    },
    {
      singular: (b) => `Das Beiboot rudert los! 1 Welle trägt ${b} Meter weit nach vorn.`,
      plural: (a, b) => `Schnell zum Delfin! ${a} Matrosen rudern mit je ${b} kräftigen Zügen.`,
    },
    {
      singular: (b) => `Da ist der kleine Delfin! 1 altes Fischernetz hat ${b} verknotete Maschen.`,
      plural: (a, b) => `Oh weh! ${a} dicke Netzstränge mit je ${b} Knoten halten seine Flosse fest.`,
    },
    {
      singular: (b) => `Mit 1 scharfen Taschenmesser löst Josefine ${b} Knoten auf einmal.`,
      plural: (a, b) => `Josefine durchtrennt vorsichtig ${a} Seilstücke mit je ${b} festen Knoten!`,
    },
    {
      singular: (b) => `Der kleine Delfin piepst dankbar und bläst ${b} lustige Wasserblasen!`,
      plural: (a, b) => `Die ganze Delfinfamilie schwimmt herbei: ${a} Delfine machen je ${b} Sprünge!`,
    },
    {
      singular: (b) => `Auf dem Rückweg treiben ${b} Holzkisten vom Hafenmarkt vorbei – einsammeln!`,
      plural: (a, b) => `Die Hafenleute helfen mit und reichen ${a} Seile mit je ${b} Korkbojen.`,
    },
    {
      singular: (b) => `Der kleine Delfin stößt 1 versunkene Glocke mit ${b} Klängen an.`,
      plural: (a, b) => `Im Hafen feiern alle! ${a} Schiffsglocken läuten je ${b} Mal fröhlich.`,
    },
    {
      singular: (b) => `Der Hafenmeister zeichnet 1 sichere Route über ${b} Leuchtbojen ein.`,
      plural: (a, b) => `Der Delfin zeigt den Geheimpfad vorbei an ${a} Riffen mit je ${b} Korallen.`,
    },
    {
      singular: (b) => `Zum Dank schenkt der Hafenmeister 1 Beutel mit ${b} Silbermünzen!`,
      plural: (a, b) => `Großer Applaus im Hafen! ${a} Händler spendieren je ${b} funkelnde Goldmünzen!`,
    },
  ],
  9: [
    {
      singular: (b) => `Donner grollt! 1 Blitz erhellt ${b} schwarze Felsenspitzen.`,
      plural: (a, b) => `Gewitter über den Neuner-Felsen! ${a} Blitze erhellen je ${b} steile Klippen!`,
    },
    {
      singular: (b) => `Die Sturmlaterne flackert und zeigt 1 Felswand mit ${b} Runen.`,
      plural: (a, b) => `Im Laternenlicht glühen ${a} Felsentafeln mit je ${b} goldenen Runen auf!`,
    },
    {
      singular: (b) => `Eine Riesenwelle drückt gegen den Bug! 1 Steuerrad dreht ${b} Speichen.`,
      plural: (a, b) => `Festhalten! Josefine steuert um ${a} spitze Felsnadeln mit je ${b} Strudeln.`,
    },
    {
      singular: (b) => `In der Schlucht hängt 1 Eiszapfen-Kristall mit ${b} funkelnden Kanten.`,
      plural: (a, b) => `Von der Felsendecke glitzern ${a} Tropfsteine mit je ${b} Wassertropfen.`,
    },
    {
      singular: (b) => `Koko flattert voran zu 1 alten Feuerschale mit ${b} Ölsteinen.`,
      plural: (a, b) => `Josefine entzündet ${a} hohe Fackelhalter mit je ${b} leuchtenden Flammen!`,
    },
    {
      singular: (b) => `Das Felsenecho antwortet! 1 Donnerschlag hallt ${b} Mal zurück.`,
      plural: (a, b) => `In der Höhlenenge knistern ${a} Kristalladern mit je ${b} blauen Funken.`,
    },
    {
      singular: (b) => `Ein verborgener Mechanismus! 1 Steinblock wiegt ${b} Zentner.`,
      plural: (a, b) => `Das Meerestor rührt sich! ${a} Steinschlösser mit je ${b} Riegeln klicken auf!`,
    },
    {
      singular: (b) => `Noch 1 gewaltige Welle rollt mit ${b} Metern Höhe heran – Bug voraus!`,
      plural: (a, b) => `Durch die letzten ${a} Felstore mit je ${b} Säulen schießt das Schiff hindurch!`,
    },
    {
      singular: (b) => `Die Wolken reißen auf! 1 goldener Sonnenstrahl wärmt ${b} Planken.`,
      plural: (a, b) => `Plötzlich strahlt die Sonne durch ${a} Felsspalten mit je ${b} Lichtbögen!`,
    },
    {
      singular: (b) => `Vor euch liegt die Goldschatz-Insel! 1 Schatzboje trägt ${b} Goldringe.`,
      plural: (a, b) => `Geschafft! Am Ausgang der Felsen glänzen ${a} Goldfässer mit je ${b} Münzen!`,
    },
  ],
  10: [
    {
      singular: (b) => `Anker geworfen! 1 Fußpfad auf der Schatzinsel zählt ${b} goldene Steine.`,
      plural: (a, b) => `Auf der Goldschatz-Insel führen ${a} geheimnisvolle Pfade über je ${b} Goldsteine!`,
    },
    {
      singular: (b) => `Der Goldvulkan grummelt leise – 1 Funkenregen hat ${b} goldene Funken.`,
      plural: (a, b) => `Im Vulkankrater schimmern ${a} kristallene Bäche mit je ${b} Goldkörnern!`,
    },
    {
      singular: (b) => `Ein steinerner Wächter erwacht! 1 Arm trägt ${b} Zahnräder.`,
      plural: (a, b) => `Der Wächter prüft euch! ${a} goldene Zahnräder mit je ${b} Zähnen drehen sich!`,
    },
    {
      singular: (b) => `Koko entdeckt hinter 1 Wasserfall ${b} glitzernde Diamanten!`,
      plural: (a, b) => `In der Schatzgrotte hängen ${a} Laternen mit je ${b} bunten Edelsteinen.`,
    },
    {
      singular: (b) => `Vor der Schatzkammer dreht sich 1 Zahlenscheibe mit ${b} Goldsternen.`,
      plural: (a, b) => `Das große Zahlenschloss hat ${a} Drehscheiben mit je ${b} goldenen Symbolen!`,
    },
    {
      singular: (b) => `Klick! 1 schwerer Riegel aus Gold schnappt ${b} Millimeter zurück.`,
      plural: (a, b) => `Weiter so! ${a} goldene Riegel mit je ${b} Edelsteinen gleiten zur Seite!`,
    },
    {
      singular: (b) => `Der Wächter lächelt und reicht 1 alten Schlüssel mit ${b} Zacken.`,
      plural: (a, b) => `Auf dem Schatzaltar liegen ${a} Königskronen mit je ${b} funkelnden Rubinen!`,
    },
    {
      singular: (b) => `Nur noch wenige Schlösser! 1 Schatzbeutel hält ${b} schwere Dublonen.`,
      plural: (a, b) => `Rund um die Truhe stehen ${a} goldene Kelche mit je ${b} Juwelen!`,
    },
    {
      singular: (b) => `Das letzte Schloss glüht! 1 Goldschlüssel braucht ${b} Umdrehungen.`,
      plural: (a, b) => `Gleich geschafft! ${a} Zauberkristalle über der Truhe blitzen je ${b} Mal auf!`,
    },
    {
      singular: (b) => `FINALE! Die riesige Schatztruhe springt auf mit ${b} Königsmünzen!`,
      plural: (a, b) => `GROSSES FINALE! ${a} prall gefüllte Goldtruhen sprühen je ${b} Diamanten!`,
    },
  ],
  11: [
    {
      singular: (b) => `Die goldene Sternenkarte leuchtet auf! 1 Sternentor glänzt mit ${b} Goldsternen.`,
      plural: (a, b) => `Der Kurs zum Kronenschatz! ${a} leuchtende Sternentore strahlen mit je ${b} Goldsternen!`,
    },
    {
      singular: (b) => `Alle Freunde segeln mit! 1 Delfin springt ${b} Mal fröhlich neben dem Bug.`,
      plural: (a, b) => `Begleitschutz der sieben Meere! ${a} Delfine und Oskar winken mit je ${b} Luftblasen!`,
    },
    {
      singular: (b) => `Vor der Kronenschatz-Insel funkelt 1 goldene Welle mit ${b} Lichtperlen.`,
      plural: (a, b) => `Am Ufer der Kronenschatz-Insel glitzern ${a} Goldwellen mit je ${b} Lichtperlen!`,
    },
    {
      singular: (b) => `Ein prachtvoller Ehrenbogen trägt 1 Wappen mit ${b} schimmernden Rubinen.`,
      plural: (a, b) => `Über den Festpfad spannen sich ${a} goldene Bögen mit je ${b} Rubinen!`,
    },
    {
      singular: (b) => `Koko flattert jubelnd zu 1 alten Piratenglocke, die ${b} Mal klingt!`,
      plural: (a, b) => `Zum Großen Finale läuten ${a} goldene Schiffsglocken je ${b} Mal im Takt!`,
    },
    {
      singular: (b) => `Im Kronensaal leuchtet 1 Zaubersäule mit ${b} funkelnden Saphiren.`,
      plural: (a, b) => `Im prächtigen Kronensaal strahlen ${a} Kristallsäulen mit je ${b} Saphiren!`,
    },
    {
      singular: (b) => `Das uralte Kronen-Siegel hat 1 goldenes Rad mit ${b} Edelstein-Zacken.`,
      plural: (a, b) => `Die Prüfung der sieben Meere! ${a} goldene Räder drehen sich mit je ${b} Edelsteinen!`,
    },
    {
      singular: (b) => `Fast am Ziel! 1 schwebender Lichtstrahl trägt ${b} Sternenfunken zur Krone.`,
      plural: (a, b) => `Magisches Licht! ${a} goldene Strahlen lassen je ${b} Sternenfunken tanzen!`,
    },
    {
      singular: (b) => `Die letzte Kammer öffnet sich – 1 goldene Stufe glänzt mit ${b} Diamanten!`,
      plural: (a, b) => `Der letzte Schritt! ${a} goldene Stufen zur Krone schimmern mit je ${b} Diamanten!`,
    },
    {
      singular: (b) => `KRONENSCHATZ! Die legendäre Piratenkrone strahlt mit ${b} Königsjuwelen!`,
      plural: (a, b) => `GROSSES FINALE! ${a} goldene Feuerwerks-Sterne sprühen je ${b} Zauberfunken über die Krone!`,
    },
  ],
};

export function generateStoryPrompt(levelId: number, a: number, b: number, questionIdx: number): string {
  const beats = isEnglish() ? LEVEL_STORY_BEATS_EN : LEVEL_STORY_BEATS;
  const list = beats[levelId] ?? beats[1];
  const tpl = list[questionIdx % list.length];
  return formatPirateText(a === 1 ? tpl.singular(b) : tpl.plural(a, b));
}

const LOCK_STORY_INTROS: Record<number, { title: string; text: string }> = {
  1: {
    title: 'Geheimschloss der Zehner-Bucht',
    text: 'In einer Muschelgrotte entdeckt Koko eine schwere Kapitäns-Truhe mit einem goldenen Zahlenschloss! Tippe die richtigen 10er-Zahlen selbst über die Zahlentasten ein, damit die Riegel aufschnappen.',
  },
  2: {
    title: 'Sturm-Tresor am Fünfer-Riff',
    text: 'Oktopus Oskar hält eine alte Schatzkapsel fest – doch sie ist mit einem klackernden Zahlenschloss gesichert! Rechnet die 5er-Aufgaben aus und dreht den Geheimcode selbst ein.',
  },
  3: {
    title: 'Bongos Kompass-Zahlenschloss',
    text: 'Das freche Äffchen Bongo hat den Kompass in einer Kiste mit Zahlenschloss weggeschlossen! „Wer die 2er-Reihe selbst eintippen kann, bekommt ihn zurück!“, lacht Bongo. Knackt gemeinsam alle Schlösser!',
  },
  4: {
    title: 'Leuchtturm-Code der Dreier-Insel',
    text: 'Die große Leuchtturm-Tür wird von einem geheimen 3er-Zahlenschloss bewacht! Josefine und Koko brauchen deine Eingabe auf dem Zahlenschloss, um das Leuchtfeuer zu entzünden.',
  },
  5: {
    title: 'Krabbelbarts Tresor am Vierer-Kap',
    text: 'Für das Wettrennen hat Käpt’n Krabbelbart die Seekarten in einer Eisenkiste mit 4er-Zahlenschloss verriegelt! Tippe die Code-Zahlen ein und sichere den Vorsprung!',
  },
  6: {
    title: 'Kristall-Schloss im Sechser-Atoll',
    text: 'Die Krabbenwächter bewachen ein funkelndes Kristall-Zahlenschloss vor dem Höhlenausgang! Gib den passenden 6er-Code ein, um die Brücke zu senken.',
  },
  7: {
    title: 'Tempelschloss der Siebener-Küste',
    text: 'Im alten Dschungeltempel drehen sich steinerne Zahlenräder! Nur wenn ihr die exakten 7er-Codes selbst eintippt, öffnet sich das Steintor.',
  },
  8: {
    title: 'Hafentor-Code am Achter-Hafen',
    text: 'Die Rettungsboote liegen hinter dem verschlossenen Hafentor! Tippt die richtigen 8er-Zahlen ins Messing-Zahlenschloss, damit ihr schnell zum kleinen Delfin rudern könnt.',
  },
  9: {
    title: 'Runen-Zahlenschloss am Neuner-Felsen',
    text: 'Im Schein der Sturmlaterne glüht ein uraltes Runen-Schloss! Gebt jede 9er-Lösung selbst ein, um das dunkle Meerestor zu öffnen.',
  },
  10: {
    title: 'Das große Regenbogen-Zahlenschloss',
    text: 'Die sagenhafte Regenbogen-Schatztruhe wird von einem zehnfach gesicherten Piraten-Zahlenschloss geschützt! Knackt jeden Code mit eurem Einmaleins-Wissen!',
  },
  11: {
    title: 'Das Goldene Kronen-Zahlenschloss',
    text: 'Vor der legendären Kronenschatz-Kammer schimmert ein prächtiges goldenes Zahlenschloss mit zehn funkelnden Riegeln! Tippt alle Lösungen von der 1er- bis zur 10er-Reihe selbst ein, um den Kronenschatz zu befreien!',
  },
};

export function getLockStoryForLevel(levelId: number): { title: string; text: string } {
  const intros = isEnglish() ? LOCK_STORY_INTROS_EN : LOCK_STORY_INTROS;
  const base = intros[levelId] ?? intros[1];
  return {
    title: formatPirateText(base.title),
    text: formatPirateText(base.text),
  };
}

export function generateLockStoryPrompt(levelId: number, a: number, b: number, questionIdx: number): string {
  const beat = generateStoryPrompt(levelId, a, b, questionIdx);
  const prefixes = isEnglish()
    ? ['Lock code:', 'Crack the bolt!', 'Secret number:']
    : ['Zahlenschloss-Code:', 'Riegel knacken!', 'Geheimzahl gefragt:'];
  const prefix = prefixes[questionIdx % prefixes.length];
  return formatPirateText(`${prefix} ${beat}`);
}

export const BONUS_STORIES: BonusStoryChapter[] = [
  {
    levelId: 1,
    bonusIslandName: 'Schildkröten-Bucht',
    title: 'Bonus-Insel 1: Rettung in der Schildkröten-Bucht',
    introText:
      'Eil-Meldung von der Schildkröten-Bucht! Eine kleine Babyschildkröte hat sich auf einer Sandbank verirrt, und gleich steigt die warme Mittagsflut! Helft ihr im 10er-Takt rechtzeitig zum tiefen Wasser – als Dank wartet das funkelnde Sternen-Bandana!',
    outroText:
      'Platsch – geschafft! Die kleine Babyschildkröte paddelt fröhlich zu ihrer Familie zurück und schenkt Josefine als Dank das glitzernde Sternen-Bandana!',
    timeLimitSec: 90,
    questionCount: 8,
  },
  {
    levelId: 2,
    bonusIslandName: 'Seestern-Sandbank',
    title: 'Bonus-Insel 2: Das Seestern-Konzert',
    introText:
      'Auf der Seestern-Sandbank will Oskar der Oktopus ein großes Unterwasser-Konzert geben – doch fünf leuchtende Perlmutt-Muscheln sind noch im Sand versteckt! Findet sie mit der 5er-Reihe, bevor die Welle vorbeirollt, und gewinnt Kokos Muschel-Krone!',
    outroText:
      'Kling, klang, blubb! Alle Muscheln singen im Chor, und die Meerestiere setzen Papagei Koko stolz die schimmernde Muschel-Krone auf!',
    timeLimitSec: 90,
    questionCount: 8,
  },
  {
    levelId: 3,
    bonusIslandName: 'Delfin-Lagune',
    title: 'Bonus-Insel 3: Wettrennen mit Delfin Finni',
    introText:
      'Delfin Finni spritzt fröhlich Wasser ans Deck und fordert Josefine zum freundlichen Lagunen-Wettrennen heraus! „Schaffst du die 2er-Aufgaben, bevor meine Sanduhr leer ist?“, piepst er. Als Preis winkt der schicke Kapitäns-Schal!',
    outroText:
      'Unentschieden mit Riesengelächter! Delfin Finni macht einen Salto und überreicht Josefine den seidigen türkis-goldenen Kapitäns-Schal!',
    timeLimitSec: 90,
    questionCount: 8,
  },
  {
    levelId: 4,
    bonusIslandName: 'Sonnen-Leuchtfeuer',
    title: 'Bonus-Insel 4: Signale vor dem Sonnenuntergang',
    introText:
      'Drei kleine Fischerboote segeln bei Dämmerung heim – doch die alten Signallampen auf der Klippe brauchen noch 3er-Zahlenkraft! Entzündet die Kristall-Lichter vor Einbruch der Nacht und erhaltet das magische Leucht-Fernrohr!',
    outroText:
      'Strahlend hell leuchtet die Bucht! Alle Boote finden sicher in den Hafen, und der Leuchtturmwächter überreicht Josefine das funkelnde Leucht-Fernrohr!',
    timeLimitSec: 90,
    questionCount: 8,
  },
  {
    levelId: 5,
    bonusIslandName: 'Wind-Klippen',
    title: 'Bonus-Insel 5: Rückenwind an den Wind-Klippen',
    introText:
      'An den hohen Wind-Klippen wehen heute vier besonders starke Rückenwinde – genau richtig für einen schnellen Segelflug! Fangt die Brisen mit der 4er-Reihe ein, bevor der Wind dreht, und holt euch Kokos Regenbogen-Federn!',
    outroText:
      'Hui, wie das Schiff über die Wellen tanzt! Im schillernden Sonnenlicht wachsen Koko die herrlichen bunten Regenbogen-Federn!',
    timeLimitSec: 90,
    questionCount: 8,
  },
  {
    levelId: 6,
    bonusIslandName: 'Schlummer-Krabben-Riff',
    title: 'Bonus-Insel 6: Die verschlafene Riesenkrabbe',
    introText:
      'Am Schlummer-Krabben-Riff hält Riesenkrabbe Kuno ein kleines Mittagsschläfchen – genau vor einer bunten Schatzkiste! Schleicht euch mit flinken 6er-Aufgaben leise vorbei, bevor Kuno aufwacht, und schnappt euch Kokos coole Sonnenbrille!',
    outroText:
      'Schnarch... Kuno hat nichts bemerkt und dreht sich nur gemütlich um! Koko setzt sofort seine schicke goldene Sonnenbrille auf!',
    timeLimitSec: 90,
    questionCount: 8,
  },
  {
    levelId: 7,
    bonusIslandName: 'Papageien-Wasserfall',
    title: 'Bonus-Insel 7: Das Fest am Papageien-Wasserfall',
    introText:
      'Kokos bunte Papageien-Verwandtschaft bereitet am Wasserfall ein Tropenfest vor! Helft schnell beim Zählen der 7er-Beerenkörbe, bevor die Party losgeht – zur Belohnung bekommt Koko eine echte Dschungel-Blüten-Kette!',
    outroText:
      'Alle Papageien tanzen fröhlich im Sprühnebel des Wasserfalls und hängen Koko die duftende Blüten-Kette um!',
    timeLimitSec: 90,
    questionCount: 8,
  },
  {
    levelId: 8,
    bonusIslandName: 'Nebel-Bojen-Bucht',
    title: 'Bonus-Insel 8: Durch den Zaubernebel',
    introText:
      'Ein freundliches kleines Walbaby sucht den Ausgang aus der Nebel-Bojen-Bucht! Zündet mit der 8er-Reihe alle goldenen Leuchtbojen an, bevor der Seenebel zu dicht wird – als Schatz wartet Kokos glitzernder Sternen-Schweif!',
    outroText:
      'Tuuuut! Das Walbaby winkt fröhlich mit der Flosse im klaren Wasser, und Koko schüttelt stolz seinen neuen funkelnden Sternen-Schweif!',
    timeLimitSec: 90,
    questionCount: 8,
  },
  {
    levelId: 9,
    bonusIslandName: 'Glühwurm-Grotte',
    title: 'Bonus-Insel 9: Der versunkene Kompass',
    introText:
      'Tief in der Glühwurm-Grotte liegt ein vergessener Goldkompass auf einem Korallenpodest! Löst die 9er-Aufgaben im Schein der leuchtenden Glühwürmchen, bevor sich das Ebbe-Tor schließt, und gewinnt den Kompass-Anhänger!',
    outroText:
      'Klick! Das Podest hebt sich aus dem klaren Wasser, und Josefine legt stolz den schimmernden Kompass-Anhänger an!',
    timeLimitSec: 90,
    questionCount: 8,
  },
  {
    levelId: 10,
    bonusIslandName: 'Regenbogen-Atoll',
    title: 'Bonus-Insel 10: Schatz des Regenbogen-Atolls',
    introText:
      'Ein seltener Doppel-Regenbogen spannt sich über das geheime Regenbogen-Atoll! Solange er leuchtet, öffnet sich das Champions-Tor für echte Einmaleins-Profis. Meistert die gemischten Aufgaben und holt euch den sagenhaften Regenbogen-Umhang!',
    outroText:
      'MAGISCH! Aus dem Regenbogen schwebt der prächtige Regenbogen-Umhang herab auf Josefines Schultern – ihr seid wahre Legenden der sieben Meere!',
    timeLimitSec: 105,
    questionCount: 8,
  },
  {
    levelId: 11,
    bonusIslandName: 'Kronen-Lagune',
    title: 'Bonus-Insel 11: Die goldene Kronen-Lagune',
    introText:
      'Im Sternenglanz der geheimen Kronen-Lagune schwebt die funkelnde Kronenschatz-Krone über dem Wasser! Meistert blitzschnell gemischte Aufgaben von der 1er- bis zur 10er-Reihe, bevor die Sternschnuppen verglühen!',
    outroText:
      'LEGENDÄR! Unter goldenem Sternenregen senkt sich die Kronenschatz-Krone auf Josefines Hut – ein wahrer Königsschatz für echte Einmaleins-Profis!',
    timeLimitSec: 105,
    questionCount: 8,
  },
];

export function getBonusStories(): BonusStoryChapter[] {
  return isEnglish() ? BONUS_STORIES_EN : BONUS_STORIES;
}

export function getBonusStoryForLevel(levelId: number): BonusStoryChapter {
  const list = getBonusStories();
  const base = list.find((s) => s.levelId === levelId) ?? list[0];
  return {
    ...base,
    bonusIslandName: formatPirateText(base.bonusIslandName),
    title: formatPirateText(base.title),
    introText: formatPirateText(base.introText),
    outroText: formatPirateText(base.outroText),
  };
}

const BONUS_QUESTION_BEATS: Record<number, StoryTemplate[]> = {
  1: [
    { singular: (b) => `Die Babyschildkröte tapst über 1 Sandwelle mit ${b} kleinen Krebsen.`, plural: (a, b) => `Auf der Sandbank liegen ${a} Muschelreihen mit je ${b} glitzernden Steinen.` },
    { singular: (b) => `Schnell! 1 Algenbündel hat ${b} zarte Blätter zum Wegräumen.`, plural: (a, b) => `Josefine räumt ${a} Seetang-Haufen mit je ${b} Blättern aus dem Weg!` },
    { singular: (b) => `Die Flut glitzert – 1 Welle schäumt ${b} Meter Richtung Strand.`, plural: (a, b) => `${a} sanfte Wellen tragen je ${b} goldene Muscheln ans Ufer.` },
    { singular: (b) => `Koko zeigt den Pfad über 1 Korallenbrücke mit ${b} Stufen.`, plural: (a, b) => `Koko zählt ${a} Korallenstufen mit je ${b} Seesternen als Wegweiser!` },
  ],
  2: [
    { singular: (b) => `Oskar klopft den Takt auf 1 Muscheltrommel mit ${b} Perlen.`, plural: (a, b) => `Oskar spielt gleichzeitig auf ${a} Muscheln mit je ${b} Perlen!` },
    { singular: (b) => `Im Sand blinkt 1 versteckter Seestern mit ${b} goldenen Punkten.`, plural: (a, b) => `Auf der Sandbank tanzen ${a} Seesterne mit je ${b} Glitzerpunkten!` },
    { singular: (b) => `1 kleine Welle bringt ${b} silberne Klangschalen heran.`, plural: (a, b) => `${a} Wellen plätschern im 5er-Takt mit je ${b} Tropfen!` },
    { singular: (b) => `Gleich startet das Konzert! 1 Muschel zeigt ${b} Perlen.`, plural: (a, b) => `${a} große Perlmutt-Muscheln leuchten mit je ${b} Perlen!` },
  ],
  3: [
    { singular: (b) => `Finni springt durch 1 Wasserbogen mit ${b} Spritzern!`, plural: (a, b) => `Finni macht ${a} Sprünge und zählt dabei je ${b} Wasserblasen!` },
    { singular: (b) => `Das Segel fängt 1 frische Brise mit ${b} Knoten Fahrt ein.`, plural: (a, b) => `${a} kleine Segelflossen flitzen mit je ${b} Wellen voraus!` },
    { singular: (b) => `Vor der Zielboje liegt 1 Schwarm von ${b} fliegenden Fischen.`, plural: (a, b) => `Entlang der Lagune jubeln ${a} Möwenpaare mit je ${b} Flügelschlägen!` },
    { singular: (b) => `Endspurt! Noch 1 Lagunenkurve mit ${b} bunten Bojen!`, plural: (a, b) => `Kopf an Kopf durch ${a} Bojentore mit je ${b} Fahnen!` },
  ],
  4: [
    { singular: (b) => `Auf der Klippe glimmt 1 Kristall-Laterne mit ${b} Funken.`, plural: (a, b) => `Entlang der Klippe entzündet Josefine ${a} Laternen mit je ${b} Funken!` },
    { singular: (b) => `Draußen winkt 1 Fischerboot mit ${b} Signalflaggen.`, plural: (a, b) => `In der Dämmerung blinken ${a} Boote mit je ${b} Lichtern zurück!` },
    { singular: (b) => `Koko bringt 1 Zweig mit ${b} leuchtenden Glühbeeren.`, plural: (a, b) => `Im Turm bündeln ${a} Spiegel je ${b} goldene Sonnenstrahlen!` },
    { singular: (b) => `Letztes Signal! 1 Lichtkegel reicht ${b} Seemeilen weit!`, plural: (a, b) => `${a} Leuchtfeuer strahlen je ${b} Sekunden übers Meer!` },
  ],
  5: [
    { singular: (b) => `1 starke Windböe bläst das Segel um ${b} Knoten schneller!`, plural: (a, b) => `${a} Rückenwinde schieben Josefines Schiff um je ${b} Meter voran!` },
    { singular: (b) => `Über den Klippen segelt 1 Albatros mit ${b} Flügelschlägen.`, plural: (a, b) => `${a} Windräder auf den Klippen drehen sich mit je ${b} Schaufeln!` },
    { singular: (b) => `Auf dem Wasser tanzt 1 Schaumkrone mit ${b} weißen Spitzen.`, plural: (a, b) => `An ${a} Masten flattern je ${b} bunte Glücksbänder im Wind!` },
    { singular: (b) => `Regenbogen-Kurs! 1 Sonnenstrahl malt ${b} Farben ins Wasser.`, plural: (a, b) => `${a} Windstöße wirbeln je ${b} schillernde Tropfen auf!` },
  ],
  6: [
    { singular: (b) => `Pssst! Kuno schnarcht 1 Mal und träumt von ${b} Muscheln.`, plural: (a, b) => `Leise! Josefine schleicht über ${a} Steine mit je ${b} Algenkissen.` },
    { singular: (b) => `Unter einer Schere funkelt 1 kleiner Schlüssel mit ${b} Perlen.`, plural: (a, b) => `Im Riff liegen ${a} leise Krabbenbabys mit je ${b} kleinen Scheren.` },
    { singular: (b) => `Koko flattert ganz still über 1 Koralle mit ${b} Zacken.`, plural: (a, b) => `${a} bunte Fische schwimmen auf Zehenspitzen in je ${b} Kreisen!` },
    { singular: (b) => `Fast bei der Truhe! 1 leises Schloss hat ${b} weiche Riegel.`, plural: (a, b) => `Ganz sacht öffnen sich ${a} Kistenklammern mit je ${b} Klicks!` },
  ],
  7: [
    { singular: (b) => `1 bunter Papagei bringt ${b} süße Mangobeeren zum Wasserfall!`, plural: (a, b) => `${a} Papageien sammeln je ${b} rote Tropenbeeren fürs Fest!` },
    { singular: (b) => `Am Wasserfall blüht 1 Liane mit ${b} duftenden Blüten.`, plural: (a, b) => `Für die Kränze pflückt Josefine ${a} Zweige mit je ${b} Blüten!` },
    { singular: (b) => `1 kleiner Tukan trommelt fröhlich ${b} Mal auf einen Bambus.`, plural: (a, b) => `${a} Dschungeltrommeln klingen im 7er-Takt mit je ${b} Schlägen!` },
    { singular: (b) => `Im Festkorb liegt 1 Reihe mit ${b} bunten Früchten!`, plural: (a, b) => `Auf dem Festtisch stehen ${a} Schalen mit je ${b} Leckereien!` },
  ],
  8: [
    { singular: (b) => `Das Walbaby piepst 1 Mal und bläst ${b} Glitzerblasen.`, plural: (a, b) => `Durch den Nebel leuchten ${a} Bojen mit je ${b} warmen Lichtern!` },
    { singular: (b) => `1 Nebelschwade lichtet sich und zeigt ${b} sichere Wellen.`, plural: (a, b) => `${a} Nebelhörner rufen freundlich im Takt von je ${b} Tönen.` },
    { singular: (b) => `Koko fliegt voraus zu 1 goldenen Boje mit ${b} Glöckchen.`, plural: (a, b) => `Entlang der Ausfahrt glänzen ${a} Laternenpfähle mit je ${b} Sternen!` },
    { singular: (b) => `Freies Meer! 1 Welle trägt das Walbaby ${b} Meter hinaus!`, plural: (a, b) => `${a} kleine Delfine begleiten das Walbaby mit je ${b} Sprüngen!` },
  ],
  9: [
    { singular: (b) => `In der Grotte schwebt 1 Glühwürmchen-Schwarm mit ${b} Lichtern.`, plural: (a, b) => `${a} Glühwürmchen-Laternen erhellen je ${b} Tropfsteine!` },
    { singular: (b) => `Auf dem Korallenpodest glänzt 1 Runenring mit ${b} Zeichen.`, plural: (a, b) => `An der Höhlenwand spiegeln ${a} Kristalle je ${b} goldene Strahlen!` },
    { singular: (b) => `Die Ebbe sinkt leise um ${b} Zentimeter – noch ist Zeit!`, plural: (a, b) => `${a} leuchtende Quallen zeigen je ${b} sichere Trittsteine!` },
    { singular: (b) => `Da blinkt der versunkene Kompass mit ${b} goldenen Zacken!`, plural: (a, b) => `${a} Zaubertropfen wecken den Kompass mit je ${b} Funken!` },
  ],
  10: [
    { singular: (b) => `Ein Regenbogenstrahl berührt 1 Zauberkristall mit ${b} Farben.`, plural: (a, b) => `Über dem Atoll leuchten ${a} Regenbogenbögen mit je ${b} Lichtsternen!` },
    { singular: (b) => `Auf der Brücke zum Tor liegen ${b} funkelnde Sternentaler.`, plural: (a, b) => `${a} goldene Seepferdchen tanzen durch je ${b} Wasserreifen!` },
    { singular: (b) => `Das Champions-Tor hat 1 Sternenschloss mit ${b} Zacken.`, plural: (a, b) => `Im Schatzpalast drehen sich ${a} Räder mit je ${b} bunten Edelsteinen!` },
    { singular: (b) => `FINALE DES ATOLLS! 1 Lichtstrahl weckt ${b} Goldfunken!`, plural: (a, b) => `${a} Regenbogen-Truhen schimmern mit je ${b} Zaubersternen!` },
  ],
  11: [
    { singular: (b) => `In der Kronen-Lagune glitzert 1 Sternschnuppe mit ${b} Goldfunken!`, plural: (a, b) => `Über der Lagune ziehen ${a} Sternschnuppen mit je ${b} Goldfunken!` },
    { singular: (b) => `1 goldene Welle spiegelt ${b} schimmernde Kronenjuwelen.`, plural: (a, b) => `${a} leuchtende Muscheln bewachen je ${b} Kronenjuwelen!` },
    { singular: (b) => `Koko kreist über 1 Zauberboje mit ${b} Sternenlichtern!`, plural: (a, b) => `Rund um die Krone schweben ${a} Zauberbojen mit je ${b} Sternenlichtern!` },
    { singular: (b) => `KRONEN-FINALE! 1 letzter Lichtstrahl weckt ${b} Diamanten!`, plural: (a, b) => `${a} goldene Lichtbögen krönen die Lagune mit je ${b} Diamanten!` },
  ],
};

export function generateBonusStoryPrompt(levelId: number, a: number, b: number, questionIdx: number): string {
  const beats = isEnglish() ? BONUS_QUESTION_BEATS_EN : BONUS_QUESTION_BEATS;
  const list = beats[levelId] ?? beats[1];
  const tpl = list[questionIdx % list.length];
  return formatPirateText(a === 1 ? tpl.singular(b) : tpl.plural(a, b));
}

