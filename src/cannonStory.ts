import { isEnglish } from './i18n';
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

const CANNON_STORIES_EN: CannonStoryChapter[] = [
  {
    levelId: 1,
    title: 'Night Cannon Voyage 1: Lights in Tenfold Bay',
    subtitle: 'Starry Night · 10× Table',
    weatherLabel: 'Starry Night',
    introText:
      'Beneath the glittering stars, mysterious glowing buoys drift across Tenfold Bay and block the night harbor! Josefine loads the ship’s cannon with harmless glowing cannonballs while Koko calls from the crow’s nest: “Aim for the right 10× buoy!”',
    outroText:
      'BOOM – SPLASH – HOORAY! All the decoy fog buoys are cleared away and the moon shimmers clearly over Tenfold Bay. Josefine and Koko are true night captains!',
  },
  {
    levelId: 2,
    title: 'Storm Cannon Voyage 2: Thunder Buoys at Five-Star Reef',
    subtitle: 'Stormy Rain · 5× Table',
    weatherLabel: 'Stormy Rain',
    introText:
      'Heavy raindrops patter onto the deck at Five-Star Reef! The storm has washed floating target barrels right into the channel. With an accurate cannon shot at the right 5× answer, Josefine lights up the safe beacons!',
    outroText:
      'KABOOM! Even in pouring rain, Josefine hits every 5× buoy right on target! The rain eases and the first stars begin to twinkle on the horizon!',
  },
  {
    levelId: 3,
    title: 'Night Cannon Voyage 3: Moonlight over Twin Lagoon',
    subtitle: 'Starry Night · 2× Table',
    weatherLabel: 'Starry Night',
    introText:
      'The full moon bathes Twin Lagoon in silver light while soft night mist creeps across the water. Glowing target buoys bob between the waves — help Josefine hit the right 2× answer with the cannon!',
    outroText:
      'Bullseye in the moonlight! Golden sparks dance like fireflies over Twin Lagoon, and Koko squawks with pride: “What a master shot!”',
  },
  {
    levelId: 4,
    title: 'Storm Cannon Voyage 4: Storm Salvo at the Lighthouse',
    subtitle: 'Stormy Rain · 3× Table',
    weatherLabel: 'Stormy Rain',
    introText:
      'A nighttime rainstorm lashes the cliffs of Triple Isle! The storm buoys outside the lighthouse are flashing wildly. Fire Josefine’s cannon at the right 3× buoy so the harbor boats can find their way!',
    outroText:
      'AWESOME! Every storm buoy you hit lights a golden beacon in the rain — the lighthouse shines brightly through the night once more!',
  },
  {
    levelId: 5,
    title: 'Night Cannon Voyage 5: Fog Duel at Four-Wind Cape',
    subtitle: 'Starry Night & Storm · 4× Table',
    weatherLabel: 'Starry Night',
    introText:
      'Under cover of night and thick sea fog, Captain Scuttlebeard set out cheeky decoy buoys at Four-Wind Cape! Only by hitting the right 4× number with the cannon can you steer safely through the dark!',
    outroText:
      'SPLASH! Captain Scuttlebeard’s trick didn’t work — Josefine’s cannon shots were faster than any storm wind at Four-Wind Cape!',
  },
  {
    levelId: 6,
    title: 'Storm Cannon Voyage 6: Thunder Waves at Six-Gem Atoll',
    subtitle: 'Stormy Rain · 6× Table',
    weatherLabel: 'Stormy Rain',
    introText:
      'Lightning flashes briefly above Six-Gem Atoll as rain dances on the waves! Sparkling number buoys bob outside the crystal cave. Aim the cannon right at the correct 6× answer!',
    outroText:
      'BOOM – SPARKLE! The buoys you hit glow like blue crystals in the rain, and the stormy waves calm down peacefully!',
  },
  {
    levelId: 7,
    title: 'Night Cannon Voyage 7: Starry Watch at Seven-Palm Coast',
    subtitle: 'Starry Night & Storm · 7× Table',
    weatherLabel: 'Starry Night',
    introText:
      'Deep night blankets the jungle of Seven-Palm Coast while distant thunder rumbles! In the warm glow of the ship’s lantern, Josefine aims at the floating 7× target buoys to unlock the secret night channel.',
    outroText:
      'Perfect aim! The stone coastal gate swings open in the starlight, and Koko flies a proud victory lap around the mast!',
  },
  {
    levelId: 8,
    title: 'Storm Cannon Voyage 8: Night Rescue at Eight-Bell Harbor',
    subtitle: 'Stormy Rain · 8× Table',
    weatherLabel: 'Stormy Rain',
    introText:
      'A fierce night squall pushes old driftwood buoys across the entrance to Eight-Bell Harbor! The harbor sailors are counting on Josefine’s steady aim at the cannon: hit the right 8× buoy to clear the channel!',
    outroText:
      'Cheers on the pier! All the sailors wave their lanterns in the rain — thanks to Josefine’s sharp 8× cannon aim, Eight-Bell Harbor is safe again!',
  },
  {
    levelId: 9,
    title: 'Night Cannon Voyage 9: Midnight Runes at Nine-Crag Rocks',
    subtitle: 'Starry Night & Storm · 9× Table',
    weatherLabel: 'Starry Night',
    introText:
      'At midnight, mysterious rune buoys flash between the dark cliffs of Nine-Crag Rocks! A storm is rolling in — only accurate cannon shots at the right 9× answers will light the safe passage!',
    outroText:
      'MAGICAL! Every rune buoy you hit sends golden shooting stars into the night sky — Nine-Crag Rocks bows to Captain Josefine!',
  },
  {
    levelId: 10,
    title: 'Storm Cannon Voyage 10: Grand Storm Salvo to Gold Treasure Isle',
    subtitle: 'Stormy Rain · Mixed Finale',
    weatherLabel: 'Stormy Rain',
    introText:
      'The great night-and-storm finale! Rain, lightning, and tall waves guard the mysterious Gold Treasure Isle. Load the cannon for every times table — every bullseye brings you closer to the midnight treasure!',
    outroText:
      'THUNDER AND LIGHTNING – YOU DID IT! The storm parts, golden stars shimmer over Gold Treasure Isle, and you are the undisputed cannon champions of the seven seas!',
  },
  {
    levelId: 11,
    title: 'Starry Cannon Voyage 11: Fireworks at Crown Treasure Isle',
    subtitle: 'Starry Night & Fireworks · 1× to 10×',
    weatherLabel: 'Starry Night',
    introText:
      'Beneath a sparkling canopy of stars, ten golden firework buoys float before the legendary Crown Treasure Isle! Each buoy tests a different table from 1× to 10×. Fire Josefine’s cannon and launch the grand victory fireworks!',
    outroText:
      'BOOM – GLITTER RAIN – HOORAY! A giant golden firework display lights up the night sky over Crown Treasure Isle, and all seven seas cheer for Captain Josefine and Parrot Koko!',
  },
];

export function getCannonStoryForLevel(levelId: number): CannonStoryChapter {
  const list = isEnglish() ? CANNON_STORIES_EN : CANNON_STORIES;
  const base = list.find((c) => c.levelId === levelId) ?? list[0];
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

const CANNON_BEATS_EN: CannonPromptTemplate[] = [
  {
    singular: (b) => `In the lantern glow, 1 storm buoy carries ${b} glowing marks — fire the cannon!`,
    plural: (a, b) => `On the night waves drift ${a} buoys with ${b} lanterns each — hit the right target!`,
  },
  {
    singular: (b) => `Koko peers through the rain: 1 floating barrel holds ${b} gold rings — fire away!`,
    plural: (a, b) => `Through the spray, Koko spots ${a} target crates with ${b} rings each — aim carefully!`,
  },
  {
    singular: (b) => `Lightning lights the sea: 1 night buoy blinks ${b} times — shoot the answer!`,
    plural: (a, b) => `On the horizon, ${a} signal buoys blink ${b} times each — load the cannon!`,
  },
  {
    singular: (b) => `In the fog bobs 1 wooden raft with ${b} glow orbs — hit the right number!`,
    plural: (a, b) => `Out of the sea mist appear ${a} rafts with ${b} glow orbs each — cannon ready!`,
  },
  {
    singular: (b) => `Tall waves! 1 storm barrel has ${b} shiny brass rivets — take aim!`,
    plural: (a, b) => `In the trough bob ${a} storm barrels with ${b} rivets each — which shot is right?`,
  },
  {
    singular: (b) => `The moon shines on 1 target buoy with ${b} silver stars — fire away!`,
    plural: (a, b) => `Under the starry sky glitter ${a} target buoys with ${b} stars each — hit the right one!`,
  },
  {
    singular: (b) => `Spray splashes over the bow! 1 glowing drum shows ${b} sparks — fire!`,
    plural: (a, b) => `${a} glowing drums dance with ${b} sparks each on the waves — pick the target!`,
  },
  {
    singular: (b) => `Almost through the storm! 1 signal ring holds ${b} golden pearls — bullseye!`,
    plural: (a, b) => `${a} more buoy rows with ${b} pearls each before the harbor — fire the cannon!`,
  },
  {
    singular: (b) => `Koko calls “Heads up!”: 1 last fog buoy has ${b} lights — aim steady!`,
    plural: (a, b) => `In the night wind bob ${a} fog buoys with ${b} lights each — fire away!`,
  },
  {
    singular: (b) => `Final shot! 1 golden treasure buoy shines with ${b} stars — direct hit!`,
    plural: (a, b) => `Final salvo! ${a} golden treasure buoys shine with ${b} stars each!`,
  },
];

export function generateCannonStoryPrompt(
  levelId: number,
  a: number,
  b: number,
  questionIdx: number
): string {
  const list = isEnglish() ? CANNON_BEATS_EN : CANNON_BEATS;
  const tpl = list[(questionIdx + levelId - 1) % list.length];
  return formatPirateText(a === 1 ? tpl.singular(b) : tpl.plural(a, b));
}
