import { formatPirateText } from './pirateName';

export interface CannonStoryChapter {
  levelId: number;
  title: string;
  subtitle: string;
  weatherLabel: string;
  introText: string;
  outroText: string;
}

export const CANNON_STORIES: CannonStoryChapter[] = [
  {
    levelId: 1,
    title: 'Nacht-Kanonenfahrt 1: Lichter in der Zehner-Bucht',
    subtitle: 'Sternennacht · 10er-Reihe',
    weatherLabel: 'Sternennacht',
    introText:
      'Unter dem glitzernden Sternenhimmel treiben seltsame Leuchtbojen in der Zehner-Bucht und versperren den Nachthafen! Josefine lädt die Schiffskanone mit harmlosen Leucht-Kanonenkugeln, während Koko aus dem Ausguck ruft: „Ziele auf die richtige 10er-Boje!“',
    outroText:
      'BUMM – PLATSCH – HURRA! Alle falschen Nebelbojen sind aus dem Weg geräumt und der Mond spiegelt sich klar in der Zehner-Bucht. Josefine und Koko sind echte Nacht-Kapitäne!',
  },
  {
    levelId: 2,
    title: 'Sturm-Kanonenfahrt 2: Gewitter-Bojen am Fünfer-Riff',
    subtitle: 'Sturmregen · 5er-Reihe',
    weatherLabel: 'Sturmregen',
    introText:
      'Dicke Regentropfen prasseln aufs Deck am Fünfer-Riff! Der Sturm hat treibende Ziel-Fässer mitten in die Fahrrinne gespült. Mit einem gezielten Kanonenschuss auf die richtige 5er-Zahl sprengt Josefine die sicheren Leuchtsignale frei!',
    outroText:
      'WUMMS! Selbst im strömenden Regen trifft Josefine jede 5er-Boje zielsicher! Der Regen lässt nach und am Horizont blinken schon die ersten Sterne!',
  },
  {
    levelId: 3,
    title: 'Nacht-Kanonenfahrt 3: Mondschein über der Zweier-Lagune',
    subtitle: 'Sternennacht · 2er-Reihe',
    weatherLabel: 'Sternennacht',
    introText:
      'Der Vollmond taucht die Zweier-Lagune in silbernes Licht, doch leiser Nachtnebel schleicht über das Wasser. Zwischen den Wellen schaukeln leuchtende Zielbojen – hilf Josefine, mit der Kanone immer die richtige 2er-Lösung zu treffen!',
    outroText:
      'Volltreffer im Mondschein! Wie Glühwürmchen tanzen goldene Funken über die Zweier-Lagune, und Koko krächzt begeistert: „Das war ein Meisterschuss!“',
  },
  {
    levelId: 4,
    title: 'Sturm-Kanonenfahrt 4: Sturmsalve am Leuchtturm',
    subtitle: 'Sturmregen · 3er-Reihe',
    weatherLabel: 'Sturmregen',
    introText:
      'Ein nächtlicher Regenschauer peitscht gegen die Klippen der Dreier-Insel! Die Sturmbojen vor dem Leuchtturm blinken wild durcheinander. Feuere Josefines Kanone auf die richtige 3er-Boje, damit die Hafenschiffe den Weg finden!',
    outroText:
      'KLASSE! Jede getroffene Sturmboje zündet ein goldenes Signalfeuer im Regen – der Leuchtturm strahlt wieder hell durch die Nacht!',
  },
  {
    levelId: 5,
    title: 'Nacht-Kanonenfahrt 5: Nebel-Duell am Vierer-Kap',
    subtitle: 'Sternennacht & Sturm · 4er-Reihe',
    weatherLabel: 'Sternennacht',
    introText:
      'Bei Nacht und dichtem Seenebel hat Käpt’n Krabbelbart freche Lock-Bojen am Vierer-Kap ausgesetzt! Nur wer mit der Kanone die richtige 4er-Zahl trifft, bahnt dem Schiff den sicheren Kurs durch die Dunkelheit!',
    outroText:
      'PLATSCH! Käpt’n Krabbelbarts Trick hat nicht funktioniert – Josefines Kanonenschüsse waren schneller als jeder Sturmwind am Vierer-Kap!',
  },
  {
    levelId: 6,
    title: 'Sturm-Kanonenfahrt 6: Donnerwellen im Sechser-Atoll',
    subtitle: 'Sturmregen · 6er-Reihe',
    weatherLabel: 'Sturmregen',
    introText:
      'Blitze leuchten kurz über dem Sechser-Atoll auf und der Regen tanzt auf den Wellen! Vor der Kristallhöhle treiben funkelnde Zahlen-Bojen auf dem Meer. Ziele mit der Kanone genau auf das richtige 6er-Ergebnis!',
    outroText:
      'BOOM – GLITZER! Die getroffenen Bojen leuchten wie blaue Kristalle im Regen, und die Sturmwellen legen sich friedlich zur Ruhe!',
  },
  {
    levelId: 7,
    title: 'Nacht-Kanonenfahrt 7: Sternenwache an der Siebener-Küste',
    subtitle: 'Sternennacht & Sturm · 7er-Reihe',
    weatherLabel: 'Sternennacht',
    introText:
      'Tiefe Nacht liegt über dem Dschungel der Siebener-Küste, und in der Ferne grummelt ein Gewitter! Im warmen Schein der Schiffslaterne zielt Josefine auf die schwimmenden 7er-Zielbojen, um den geheimen Nachtkanal zu öffnen.',
    outroText:
      'Perfekt gezielt! Im Sternenlicht schwingt das steinerne Küstentor auf, und Koko dreht eine stolze Ehrenrunde um den Mast!',
  },
  {
    levelId: 8,
    title: 'Sturm-Kanonenfahrt 8: Nachtrettung vor dem Achter-Hafen',
    subtitle: 'Sturmregen · 8er-Reihe',
    weatherLabel: 'Sturmregen',
    introText:
      'Ein kräftiger Nachtsturm treibt alte Treibholz-Bojen vor die Einfahrt des Achter-Hafens! Die Hafen-Matrosen zählen auf Josefines ruhige Hand an der Kanone: Triff die richtige 8er-Boje, um die Fahrrinne wieder frei zu machen!',
    outroText:
      'Jubel am Kai! Alle Matrosen schwenken ihre Laternen im Regen – dank Josefines treffsicherer 8er-Kanone ist der Achter-Hafen wieder sicher!',
  },
  {
    levelId: 9,
    title: 'Nacht-Kanonenfahrt 9: Mitternachts-Runen am Neuner-Felsen',
    subtitle: 'Sternennacht & Sturm · 9er-Reihe',
    weatherLabel: 'Sternennacht',
    introText:
      'Um Mitternacht blitzen geheimnisvolle Runenbojen zwischen den schwarzen Klippen des Neuner-Felsens! Ein Gewitter zieht auf – nur präzise Kanonenschüsse auf die richtigen 9er-Lösungen entzünden den sicheren Weg!',
    outroText:
      'MAGISCH! Jede getroffene Runenboje schickt goldene Sternschnuppen in den Nachthimmel – der Neuner-Felsen verneigt sich vor Kapitänin Josefine!',
  },
  {
    levelId: 10,
    title: 'Sturm-Kanonenfahrt 10: Große Sturmsalve zur Goldschatz-Insel',
    subtitle: 'Sturmregen · Gemischtes Finale',
    weatherLabel: 'Sturmregen',
    introText:
      'Das große Nacht- und Sturm-Finale! Regen, Blitze und hohe Wellen bewachen die geheimnisvolle Goldschatz-Insel. Lade die Kanone für alle Einmaleins-Reihen – jeder Volltreffer bringt dich dem großen Mitternachts-Schatz näher!',
    outroText:
      'DONNERWETTER – GESCHAFFT! Der Sturm bricht auf, goldene Sterne flimmern über der Goldschatz-Insel und ihr seid unangefochtene Kanonen-Champions der sieben Meere!',
  },
  {
    levelId: 11,
    title: 'Sternen-Kanonenfahrt 11: Feuerwerk am Kronenschatz',
    subtitle: 'Sternennacht & Feuerwerk · 1er bis 10er',
    weatherLabel: 'Sternennacht',
    introText:
      'Unter einem funkelnden Sternenzelt schweben zehn goldene Feuerwerks-Bojen vor der legendären Kronenschatz-Insel! Jede Boje prüft eine andere Reihe von der 1er- bis zur 10er-Reihe. Feuere Josefines Kanone ab und entzünde das große Siegesfeuerwerk!',
    outroText:
      'BUMM – GLITZERREGEN – HURRA! Ein riesiges goldenes Feuerwerk erleuchtet den Nachthimmel über der Kronenschatz-Insel, und alle sieben Meere feiern Kapitänin Josefine und Papagei Koko!',
  },
];

export function getCannonStoryForLevel(levelId: number): CannonStoryChapter {
  const base = CANNON_STORIES.find((c) => c.levelId === levelId) ?? CANNON_STORIES[0];
  return {
    ...base,
    title: formatPirateText(base.title),
    subtitle: formatPirateText(base.subtitle),
    introText: formatPirateText(base.introText),
    outroText: formatPirateText(base.outroText),
  };
}

interface CannonPromptTemplate {
  singular: (b: number) => string;
  plural: (a: number, b: number) => string;
}

const CANNON_BEATS: CannonPromptTemplate[] = [
  {
    singular: (b) => `Im Laternenlicht schwimmt 1 Sturmboje mit ${b} Leuchtzeichen – feuere die Kanone ab!`,
    plural: (a, b) => `Auf den Nachtwellen treiben ${a} Bojen mit je ${b} Laternen – triff das richtige Ziel!`,
  },
  {
    singular: (b) => `Koko späht durch den Regen: 1 treibendes Fass trägt ${b} Goldringe – Feuer frei!`,
    plural: (a, b) => `Durch die Gischt sieht Koko ${a} Zielkisten mit je ${b} Ringen – ziele genau!`,
  },
  {
    singular: (b) => `Ein Blitz erhellt das Meer: 1 Nachtboje blinkt ${b} Mal – schieß auf die Lösung!`,
    plural: (a, b) => `Am Horizont blinken ${a} Signalbojen je ${b} Mal – lade die Kanone!`,
  },
  {
    singular: (b) => `Im Nebel schaukelt 1 Holzfloß mit ${b} Leuchtkugeln – triff die richtige Zahl!`,
    plural: (a, b) => `Aus dem Seenebel tauchen ${a} Flöße mit je ${b} Leuchtkugeln auf – Kanone bereit!`,
  },
  {
    singular: (b) => `Hohe Wellen! 1 Sturmfass hat ${b} glänzende Messingnieten – ziele sauber!`,
    plural: (a, b) => `Im Wellental schaukeln ${a} Sturmfässer mit je ${b} Nieten – welcher Schuss stimmt?`,
  },
  {
    singular: (b) => `Der Mond scheint auf 1 Zielboje mit ${b} silbernen Sternen – Feuer frei!`,
    plural: (a, b) => `Unterm Sternenhimmel glitzern ${a} Zielbojen mit je ${b} Sternen – triff richtig!`,
  },
  {
    singular: (b) => `Gischt spritzt über den Bug! 1 Leuchttonne zeigt ${b} Funken – abdrücken!`,
    plural: (a, b) => `${a} Leuchttonnen tanzen mit je ${b} Funken auf den Wellen – wähle das Ziel!`,
  },
  {
    singular: (b) => `Fast durch den Sturm! 1 Signalring trägt ${b} goldene Perlen – triff ins Schwarze!`,
    plural: (a, b) => `Noch ${a} Bojenreihen mit je ${b} Perlen vor dem Hafen – Kanonenschuss!`,
  },
  {
    singular: (b) => `Koko ruft „Achtung!“: 1 letzte Nebelboje hat ${b} Lichter – ziele genau!`,
    plural: (a, b) => `Im Nachtwind wippen ${a} Nebelbojen mit je ${b} Lichtern – feuere los!`,
  },
  {
    singular: (b) => `Finalschuss! 1 goldene Schatzboje strahlt mit ${b} Sternen – Volltreffer!`,
    plural: (a, b) => `Letzte Salve! ${a} goldene Schatzbojen leuchten mit je ${b} Sternen!`,
  },
];

export function generateCannonStoryPrompt(
  levelId: number,
  a: number,
  b: number,
  questionIdx: number
): string {
  const tpl = CANNON_BEATS[(questionIdx + levelId - 1) % CANNON_BEATS.length];
  return formatPirateText(a === 1 ? tpl.singular(b) : tpl.plural(a, b));
}
