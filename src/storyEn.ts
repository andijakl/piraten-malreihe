import { BonusStoryChapter, CargoItem, StoryChapter } from './types';

export interface StoryTemplate {
  singular: (b: number) => string;
  plural: (a: number, b: number) => string;
}

export const CARGO_ITEMS_EN: CargoItem[] = [
  {
    id: 2,
    name: 'Supply Crate',
    description: 'Crisp apples and fresh bread for the stormy voyage to Five-Star Reef',
    price: 45,
    iconFrame: 0,
  },
  {
    id: 3,
    name: 'Wooden Oars',
    description: 'Sturdy oars for the calm mangrove channels of Twin Lagoon',
    price: 65,
    iconFrame: 1,
  },
  {
    id: 4,
    name: 'Turbo Sailcloth',
    description: 'Bright striped turbo sail for speedy winds to Triple Isle',
    price: 80,
    iconFrame: 2,
  },
  {
    id: 5,
    name: 'Gold Compass',
    description: 'Glowing compass for the foggy race around Four-Wind Cape',
    price: 95,
    iconFrame: 4,
  },
  {
    id: 6,
    name: 'Planks & Hammer',
    description: 'Strong ship planks for the reef passage to Six-Gem Atoll',
    price: 110,
    iconFrame: 5,
  },
  {
    id: 7,
    name: 'Old Sea Chart',
    description: 'Secret treasure chart to the hidden jungle temple on Seven-Palm Coast',
    price: 125,
    iconFrame: 6,
  },
  {
    id: 8,
    name: 'Brass Spyglass',
    description: 'Crow’s nest lookout and spyglass for the steep cliffs before Eight-Bell Harbor',
    price: 140,
    iconFrame: 8,
  },
  {
    id: 9,
    name: 'Storm Lantern',
    description: 'Shines golden through thunderstorms and dark caves at Nine-Crag Rocks',
    price: 160,
    iconFrame: 9,
  },
  {
    id: 10,
    name: 'Iron Anchor',
    description: 'Heavy iron anchor with golden bow trim for the grand Gold Treasure Isle',
    price: 180,
    iconFrame: 10,
  },
];

export const STORY_CHAPTERS_EN: StoryChapter[] = [
  {
    levelId: 1,
    chapterTitle: 'Chapter 1: The Mysterious Bottle Mail',
    introText:
      'On the beach of Tenfold Bay, something glitters in the sand: an old message in a bottle with secret treasure writing! Suddenly the seagrass rustles — a little sea turtle is tangled in a net. Josefine and Parrot Koko rescue her together and follow her trail through the rising tide!',
    outroText:
      'Hooray! The little sea turtle swims happily away and shows Josefine the sparkling reef gate. But the next voyage will be long, and hungry pirates urgently need a full Supply Crate on deck!',
  },
  {
    levelId: 2,
    chapterTitle: 'Chapter 2: Tropical Storm and Oscar the Octopus',
    introText:
      'No sooner does the ship set sail than dark clouds gather over Five-Star Reef! Tall waves rock the deck, and suddenly eight huge tentacles grab the rudder — luckily, it’s friendly giant octopus Oscar! He wants to help Josefine rescue sunken treasure chests before the storm hits.',
    outroText:
      'What a ride through the waves! Oscar waves goodbye with all eight arms. Outside calm Twin Lagoon, however, the wind falls completely asleep — without sturdy Wooden Oars the ship can’t move forward!',
  },
  {
    levelId: 3,
    chapterTitle: 'Chapter 3: The Cheeky Compass Thief',
    introText:
      'Quietly the ship glides into turquoise Twin Lagoon. When Josefine looks away for a moment, cheeky little monkey Bongo zips out of the palms, grabs her compass, and climbs onto a rope bridge laughing! Now a wild chase begins across wobbly bridges and through secret shell caves.',
    outroText:
      'Got it! For a few tasty bananas, Bongo hands back the compass and points to a distant flash of light on the horizon. For the wide sea to Triple Isle, Josefine now needs a big new Turbo Sailcloth!',
  },
  {
    levelId: 4,
    chapterTitle: 'Chapter 4: The Riddle of the Dark Lighthouse',
    introText:
      'At sunset the ship reaches Triple Isle, but high above, the old lighthouse is suddenly pitch-dark! A swarm of glowing jellyfish dances around the bow while swirling whirlpools bubble nearby. Josefine must climb the steep spiral stairs and relight the beacon in 3× rhythm!',
    outroText:
      'Whoosh! A golden beam of light sweeps across the sea and calms the whirlpools! Yet the next adventure is already waiting at Four-Wind Cape: in thick sea fog, a rival challenges Josefine to a race — she needs a Gold Compass!',
  },
  {
    levelId: 5,
    chapterTitle: 'Chapter 5: Race Against Captain Scuttlebeard',
    introText:
      'Out of the wall of fog at Four-Wind Cape, Captain Scuttlebeard’s ship suddenly appears! “First to reach the bay gets the golden clue!” he calls cheekily and hoists every sail. With her glowing Gold Compass, Josefine steers through narrow rock channels and roaring waves!',
    outroText:
      'With flags flying, Josefine zooms across the finish line first! Captain Scuttlebeard stares with his mouth wide open. A cheeky wave scratched the hull, though — with Planks & Hammer, Josefine makes the ship strong again for Six-Gem Atoll!',
  },
  {
    levelId: 6,
    chapterTitle: 'Chapter 6: The Glowing Crystal Cave',
    introText:
      'Freshly repaired, Josefine sails into Six-Gem Atoll — and discovers a hidden, blue-sparkling crystal cave behind a waterfall! Funny treasure crabs click their claws and block the glittering stone bridges. Only those who solve their tricky 6× riddles may reach the secret cave exit!',
    outroText:
      'The crystals chime like magic bells, and the crabs bow in awe! In the cave’s glow, Josefine finds a clue to an ancient jungle temple — for that she definitely needs the Old Sea Chart!',
  },
  {
    levelId: 7,
    chapterTitle: 'Chapter 7: The Jungle Temple of Seven-Palm Coast',
    introText:
      'The Old Sea Chart leads through dense palm forests to Seven-Palm Coast, where an overgrown stone temple awaits! Koko flutters excitedly ahead with his colorful parrot friends while secret stone wheels grind. With every riddle solved, a huge stone gate slides a little wider!',
    outroText:
      'Rumble! The temple gate swings open and reveals the safe course to Eight-Bell Harbor! Ahead, however, razor-sharp cliffs jut from the water — for the lookout, Josefine now needs a good Brass Spyglass!',
  },
  {
    levelId: 8,
    chapterTitle: 'Chapter 8: Rescue in the Harbor Bay',
    introText:
      'Already from the crow’s nest, Josefine spots commotion outside Eight-Bell Harbor: a little dolphin is tangled in old fishing nets out by the cliffs! Together with the harbor sailors, Josefine rigs ropes, counts knots, and rows out in the rescue boat.',
    outroText:
      'The little dolphin leaps joyfully into the air and splashes Josefine! As a thank-you, he shows her the secret passage to dark Nine-Crag Rocks. Because barely any sunlight reaches there even at noon, the ship needs a bright Storm Lantern!',
  },
  {
    levelId: 9,
    chapterTitle: 'Chapter 9: Thunder and Runes at Nine-Crag Rocks',
    introText:
      'Lightning flashes over black Nine-Crag Rocks while thunder rumbles! In the warm glow of the Storm Lantern, mysterious golden runes light up along the steep rock walls. Every 9× puzzle solved lights a new torch and opens the final sea gate!',
    outroText:
      'With a mighty rumble, the rocks part — before Josefine gleams the legendary Gold Treasure Isle in the sunlight! For the final landing in the strong current, only a heavy Iron Anchor is missing!',
  },
  {
    levelId: 10,
    chapterTitle: 'Chapter 10: The Secret of Gold Treasure Isle',
    introText:
      'The Iron Anchor rattles into the crystal-clear water! Josefine and Koko hike along a jungle path right into the heart of Gold Treasure Isle. There, a giant clicking stone lock guards the legendary Rainbow Treasure Chest — now it’s time to master all the times tables!',
    outroText:
      'CLICK – WHOOSH – HOORAY! The giant treasure chest springs open and showers Josefine and Koko with sparkling gold coins! At the very bottom lies a golden star chart — it leads to the legendary Crown Treasure in the Grand Finale!',
  },
  {
    levelId: 11,
    chapterTitle: 'Chapter 11: The Grand Finale – The Crown Treasure',
    introText:
      'The golden star chart guides Josefine and Koko out to the fabled Crown Treasure Isle! There awaits the legendary Golden Pirate Treasure — the radiant Crown of the Seven Seas. Every times table from 1× to 10× now unites for the ultimate pirate test!',
    outroText:
      'FANFARE – GLITTER RAIN – TRIUMPH! The golden vault opens and the legendary Pirate Crown of the Seven Seas rises in the starlight! All your friends — the turtle, Oscar, Bongo, Finni, and the harbor sailors — cheer for Josefine and Koko: you are the undefeated Times Tables Legends!',
  },
];

export const LEVEL_STORY_BEATS_EN: Record<number, StoryTemplate[]> = {
  1: [
    {
      singular: (b) => `On the beach, Josefine finds 1 bottle with ${b} secret symbols.`,
      plural: (a, b) => `On the beach, Josefine discovers ${a} secret bottles with ${b} treasure symbols each.`,
    },
    {
      singular: (b) => `1 little turtle is trapped under ${b} thick strands of seaweed!`,
      plural: (a, b) => `${a} seaweed nets hold the turtle with ${b} knots each!`,
    },
    {
      singular: (b) => `Josefine unties 1 rope with ${b} shell knots to set her free.`,
      plural: (a, b) => `Josefine unties ${a} ropes with ${b} knots each — almost free!`,
    },
    {
      singular: (b) => `The turtle swims ahead and shows 1 trail of ${b} golden shells.`,
      plural: (a, b) => `The turtle reveals ${a} glowing trails of ${b} golden shells each.`,
    },
    {
      singular: (b) => `The tide rises fast! 1 wave carries ${b} sparkling starfish aboard.`,
      plural: (a, b) => `The tide rises! ${a} tall waves wash ${b} starfish each onto deck.`,
    },
    {
      singular: (b) => `Koko flutters to the lookout and counts 1 flock of ${b} seagulls.`,
      plural: (a, b) => `Over the cliffs, Koko counts ${a} flocks of ${b} seagulls each.`,
    },
    {
      singular: (b) => `Inside 1 hidden rock crevice glitter ${b} old pirate coins.`,
      plural: (a, b) => `Inside ${a} rock crevices glitter ${b} real pirate coins each!`,
    },
    {
      singular: (b) => `1 wooden bridge over the bay needs ${b} new planks to cross.`,
      plural: (a, b) => `${a} wooden piers in the bay have ${b} sturdy planks each.`,
    },
    {
      singular: (b) => `Before the reef gate glows 1 stone with ${b} golden runes.`,
      plural: (a, b) => `Before the reef gate glow ${a} stones with ${b} golden runes each!`,
    },
    {
      singular: (b) => `Final step! 1 treasure chest pops open with ${b} gold coins.`,
      plural: (a, b) => `Bay finale! ${a} chests spring open — with ${b} gold coins each!`,
    },
  ],
  2: [
    {
      singular: (b) => `Dark clouds roll in! 1 gust blows ${b} leaves across the deck.`,
      plural: (a, b) => `The tropical storm rages! ${a} strong gusts whip up ${b} waves each.`,
    },
    {
      singular: (b) => `Suddenly 1 giant tentacle with ${b} suction cups rises from the sea!`,
      plural: (a, b) => `Oscar the Octopus lifts ${a} tentacles with ${b} suction cups each!`,
    },
    {
      singular: (b) => `“Ahoy!” calls Oscar, hoisting 1 sunken chest with ${b} rubies.`,
      plural: (a, b) => `Oscar helps salvage ${a} sunken chests with ${b} rubies each!`,
    },
    {
      singular: (b) => `A giant wave approaches! 1 lifebuoy has ${b} strong ropes.`,
      plural: (a, b) => `${a} barrels roll on deck — Josefine ties them with ${b} ropes each!`,
    },
    {
      singular: (b) => `Among the corals glows 1 tunnel with ${b} pearl lamps.`,
      plural: (a, b) => `Through ${a} coral arches shimmer ${b} colorful starfish each.`,
    },
    {
      singular: (b) => `Oscar happily juggles 1 net with ${b} silver fish.`,
      plural: (a, b) => `With ${a} arms at once, Oscar catches ${b} speedy fish each!`,
    },
    {
      singular: (b) => `The storm tugs at 1 sail tied with ${b} knots.`,
      plural: (a, b) => `Josefine and Koko pull ${a} sail ropes with ${b} knots each tight!`,
    },
    {
      singular: (b) => `Underwater, 1 giant clam reveals ${b} shimmering pearls.`,
      plural: (a, b) => `On the seabed, ${a} giant clams reveal ${b} white pearls each.`,
    },
    {
      singular: (b) => `The sun breaks through! 1 rainbow shines with ${b} golden drops.`,
      plural: (a, b) => `The storm clears! ${a} sunbeams wake up ${b} colorful fish each.`,
    },
    {
      singular: (b) => `As a farewell gift, Oscar hands over 1 pouch of ${b} lucky coins!`,
      plural: (a, b) => `Oscar waves goodbye and offers ${a} treasure pouches with ${b} coins each!`,
    },
  ],
  3: [
    {
      singular: (b) => `In the lagoon, monkey Bongo swipes 1 pouch with ${b} glass marbles!`,
      plural: (a, b) => `Splash! Bongo grabs the compass and leaps across ${a} stones with ${b} shells each.`,
    },
    {
      singular: (b) => `Koko gives chase! 1 palm tree holds ${b} ripe coconuts.`,
      plural: (a, b) => `Bongo swings through ${a} tall palm trees with ${b} coconuts each!`,
    },
    {
      singular: (b) => `A wobbly bridge by the waterfall has ${b} creaky steps.`,
      plural: (a, b) => `Josefine sprints across ${a} bridge sections with ${b} wooden steps each!`,
    },
    {
      singular: (b) => `Bongo giggles on 1 branch with ${b} yellow bananas.`,
      plural: (a, b) => `Josefine tempts Bongo with ${a} banana bunches of ${b} sweet bananas each!`,
    },
    {
      singular: (b) => `Outside a shell cave lies 1 carpet of ${b} mother-of-pearl stones.`,
      plural: (a, b) => `Inside the cave sparkle ${a} shell chains with ${b} white pearls each.`,
    },
    {
      singular: (b) => `Bongo hides the compass behind 1 stone with ${b} markings.`,
      plural: (a, b) => `Behind ${a} secret stones with ${b} markings each, the compass ticks!`,
    },
    {
      singular: (b) => `1 cheeky crab gently pinches Bongo on ${b} toes — he almost lets go!`,
      plural: (a, b) => `${a} little crabs dance around Bongo and snap their claws ${b} times each!`,
    },
    {
      singular: (b) => `Bongo holds out his hand to trade for 1 basket of ${b} mangoes.`,
      plural: (a, b) => `For the compass, Bongo wants ${a} little baskets with ${b} bananas each!`,
    },
    {
      singular: (b) => `At last! Bongo hands back the compass with ${b} proud flips!`,
      plural: (a, b) => `Got it! Bongo does ${a} sets of ${b} somersaults for joy!`,
    },
    {
      singular: (b) => `The compass points to 1 treasure chest with ${b} silver pieces.`,
      plural: (a, b) => `At the lagoon exit gleam ${a} treasure boxes with ${b} coins each!`,
    },
  ],
  4: [
    {
      singular: (b) => `The sun sinks! 1 glowing jellyfish drifts past with ${b} light spots.`,
      plural: (a, b) => `In the evening sea dance ${a} glowing jellyfish with ${b} light spots each!`,
    },
    {
      singular: (b) => `The lighthouse is dark! 1 big door has ${b} rusty bolts.`,
      plural: (a, b) => `At the tower’s base, Josefine unlocks ${a} heavy locks with ${b} bolts each.`,
    },
    {
      singular: (b) => `The spiral stairs climb up — 1 floor has ${b} tall steps.`,
      plural: (a, b) => `Up we go! Josefine climbs ${a} floors with ${b} steps each!`,
    },
    {
      singular: (b) => `Outside swirls 1 sea whirlpool with ${b} foamy waves.`,
      plural: (a, b) => `Below spin ${a} swirling whirlpools with ${b} foaming rings each!`,
    },
    {
      singular: (b) => `Up in the tower, Koko finds 1 mirror with ${b} golden frames.`,
      plural: (a, b) => `In the lamp room, Josefine polishes ${a} big mirrors with ${b} cloths each.`,
    },
    {
      singular: (b) => `To light the beacon, the lamp needs 1 jug of ${b} drops of sun oil.`,
      plural: (a, b) => `Josefine pours ${a} golden oil jugs with ${b} glowing drops each!`,
    },
    {
      singular: (b) => `1 flint strikes ${b} bright sparks — the wick is almost lit!`,
      plural: (a, b) => `Click, click! ${a} flints strike ${b} glowing sparks each!`,
    },
    {
      singular: (b) => `The light flickers on! 1 signal sends ${b} wide beams.`,
      plural: (a, b) => `The tower awakens! ${a} mirror panels flash ${b} bright beams each!`,
    },
    {
      singular: (b) => `The whirlpools calm down! 1 rescued boat waves ${b} times.`,
      plural: (a, b) => `Safe course! ${a} fishing boats salute Josefine with ${b} flags each.`,
    },
    {
      singular: (b) => `In the tower’s secret drawer waits 1 pouch of ${b} gold coins!`,
      plural: (a, b) => `In thanks, the keeper opens ${a} boxes with ${b} gold coins each!`,
    },
  ],
  5: [
    {
      singular: (b) => `“Full speed ahead!” calls Captain Scuttlebeard with ${b} waving flags.`,
      plural: (a, b) => `The race is on! On ${a} masts, Josefine hoists ${b} turbo sails each!`,
    },
    {
      singular: (b) => `Thick fog! The Gold Compass blinks ${b} times to starboard.`,
      plural: (a, b) => `Through the mist, ${a} compass needles shine with ${b} sparks each.`,
    },
    {
      singular: (b) => `Scuttlebeard is ahead! 1 rowing command gives ${b} mighty strokes.`,
      plural: (a, b) => `Catch up! ${a} rowers pull ${b} powerful strokes each together!`,
    },
    {
      singular: (b) => `A narrow rock channel! 1 side has ${b} sharp cliffs.`,
      plural: (a, b) => `Josefine steers deftly past ${a} rock towers with ${b} crags each!`,
    },
    {
      singular: (b) => `Koko spots 1 shortcut marked by ${b} floating buoys.`,
      plural: (a, b) => `Secret shortcut! ${a} bright buoys mark ${b} meters of lead each.`,
    },
    {
      singular: (b) => `Scuttlebeard tosses 1 net with ${b} splashy water balloons — dodge!`,
      plural: (a, b) => `Evasive turn! ${a} water spouts shoot ${b} meters high each!`,
    },
    {
      singular: (b) => `Tailwind! 1 gust pushes the ship ${b} ship-lengths ahead.`,
      plural: (a, b) => `Neck and neck! ${a} strong gusts push Josefine ${b} lengths forward each!`,
    },
    {
      singular: (b) => `Just 1 bend left to Four-Wind Cape with ${b} finish buoys!`,
      plural: (a, b) => `Along the finish line wait ${a} cheering boats with ${b} sailors each!`,
    },
    {
      singular: (b) => `Final sprint! Josefine pulls 1 last rope tight in ${b} tugs.`,
      plural: (a, b) => `Give it all! ${a} sails catch the wind at ${b} knots of speed each!`,
    },
    {
      singular: (b) => `FIRST PLACE! 1 winner’s trophy sparkles with ${b} big gems.`,
      plural: (a, b) => `Victory! Scuttlebeard pays ${a} race bets with ${b} gold coins each!`,
    },
  ],
  6: [
    {
      singular: (b) => `Behind the waterfall glows 1 crystal cave with ${b} blue gems.`,
      plural: (a, b) => `Inside the secret cave sparkle ${a} crystal pillars with ${b} blue gems each!`,
    },
    {
      singular: (b) => `Snip-snap! 1 giant beach crab carries ${b} glittering shells.`,
      plural: (a, b) => `${a} funny crab guards march up carrying ${b} little gemstones each.`,
    },
    {
      singular: (b) => `To lower the first stone bridge, 1 crystal glows for ${b} seconds.`,
      plural: (a, b) => `Josefine taps ${a} magic crystals — each chimes with ${b} notes!`,
    },
    {
      singular: (b) => `Under the bridge flows 1 underground stream with ${b} goldfish.`,
      plural: (a, b) => `In the clear cave lake swim ${a} schools of ${b} glow-fish each.`,
    },
    {
      singular: (b) => `A crab holds up 1 riddle tablet with ${b} carved dots!`,
      plural: (a, b) => `The crabs show ${a} stone tablets with ${b} glowing dots each.`,
    },
    {
      singular: (b) => `Suddenly 1 stone sphere rolls ${b} paces down the tunnel — act fast!`,
      plural: (a, b) => `In the echo hall, ${a} steps leave ${b} glowing footprints each.`,
    },
    {
      singular: (b) => `In 1 rocky nook, Koko finds ${b} rare moonstones.`,
      plural: (a, b) => `Koko flutters to ${a} nooks and finds ${b} sparkling moonstones each!`,
    },
    {
      singular: (b) => `The Crab Queen wears 1 crown with ${b} shimmering pearls.`,
      plural: (a, b) => `The Crab Queen checks ${a} golden locks with ${b} pearls each.`,
    },
    {
      singular: (b) => `The exit gate creaks! 1 lever needs ${b} strong turns.`,
      plural: (a, b) => `Almost out! ${a} stone pillars lower by ${b} centimeters each.`,
    },
    {
      singular: (b) => `Free! The crabs present 1 chest filled with ${b} diamonds.`,
      plural: (a, b) => `The crabs cheer and gift ${a} bowls with ${b} gemstones each!`,
    },
  ],
  7: [
    {
      singular: (b) => `On Seven-Palm Coast, Josefine and Koko land by 1 palm with ${b} parrots.`,
      plural: (a, b) => `Koko’s family welcomes you! ${a} parrots show off ${b} bright feathers each!`,
    },
    {
      singular: (b) => `Deeper in the jungle hangs 1 vine with ${b} giant leaves.`,
      plural: (a, b) => `Along the trail you pass ${a} jungle arches with ${b} blooming orchids each.`,
    },
    {
      singular: (b) => `There’s the temple! 1 carved parrot head has ${b} gem eyes.`,
      plural: (a, b) => `Before the temple stand ${a} statues with ${b} colorful gem eyes each.`,
    },
    {
      singular: (b) => `Inside, Josefine turns 1 heavy stone wheel with ${b} teeth.`,
      plural: (a, b) => `Along the wall spin ${a} giant stone wheels with ${b} teeth each!`,
    },
    {
      singular: (b) => `Koko calls his friends: 1 bird taps ${b} secret keys in rhythm!`,
      plural: (a, b) => `${a} bright parrots peck ${b} golden stone keys each in rhythm!`,
    },
    {
      singular: (b) => `Floor tiles sink! 1 safe tile bears ${b} sun symbols.`,
      plural: (a, b) => `Watch out! Only ${a} stone tiles with ${b} suns each lead safely across!`,
    },
    {
      singular: (b) => `A secret wall slides aside — behind it burn ${b} torches.`,
      plural: (a, b) => `In the golden hall, ${a} wall sconces ignite with ${b} flames each!`,
    },
    {
      singular: (b) => `On 1 altar rests an ancient diary with ${b} riddle pages.`,
      plural: (a, b) => `The parrots bring ${a} scrolls with ${b} coded symbols each.`,
    },
    {
      singular: (b) => `The main gate rattles! 1 golden chain has ${b} thick links.`,
      plural: (a, b) => `Almost open! ${a} heavy stone chains lift the gate ${b} handbreadths each!`,
    },
    {
      singular: (b) => `Sunlight streams in! 1 temple hoard holds ${b} gold coins.`,
      plural: (a, b) => `The temple opens its secret vault: ${a} bowls with ${b} gold coins each!`,
    },
  ],
  8: [
    {
      singular: (b) => `At Eight-Bell Harbor, sailors shout: 1 dolphin is stuck by ${b} rocks!`,
      plural: (a, b) => `Call for help! Out by ${a} rocky cliffs crash ${b} tall waves each.`,
    },
    {
      singular: (b) => `Josefine grabs 1 rescue rope that is ${b} meters long.`,
      plural: (a, b) => `The sailors toss ${a} strong rescue ropes of ${b} meters each into the boat!`,
    },
    {
      singular: (b) => `The rowboat launches! 1 wave carries it ${b} meters forward.`,
      plural: (a, b) => `Quick, to the dolphin! ${a} sailors row with ${b} strong strokes each.`,
    },
    {
      singular: (b) => `There’s the little dolphin! 1 old fishing net has ${b} tangled loops.`,
      plural: (a, b) => `Oh no! ${a} thick net strands with ${b} knots each trap his fin.`,
    },
    {
      singular: (b) => `With 1 pocketknife, Josefine untangles ${b} knots at once.`,
      plural: (a, b) => `Josefine carefully cuts ${a} rope strands with ${b} tight knots each!`,
    },
    {
      singular: (b) => `The little dolphin squeaks thankfully and blows ${b} funny bubbles!`,
      plural: (a, b) => `The whole dolphin family arrives: ${a} dolphins make ${b} leaps each!`,
    },
    {
      singular: (b) => `On the way back, ${b} wooden crates from the market float past — scoop them up!`,
      plural: (a, b) => `The harbor crew helps out, handing ${a} lines with ${b} cork floats each.`,
    },
    {
      singular: (b) => `The little dolphin nudges 1 sunken bell for ${b} clear chimes.`,
      plural: (a, b) => `Everyone celebrates! ${a} ship bells ring joyfully ${b} times each.`,
    },
    {
      singular: (b) => `The harbormaster charts 1 safe route past ${b} glowing buoys.`,
      plural: (a, b) => `The dolphin shows a secret path past ${a} reefs with ${b} corals each.`,
    },
    {
      singular: (b) => `In gratitude, the harbormaster gifts 1 pouch of ${b} silver coins!`,
      plural: (a, b) => `Big cheers at the pier! ${a} merchants gift ${b} sparkling gold coins each!`,
    },
  ],
  9: [
    {
      singular: (b) => `Thunder rumbles! 1 flash of lightning lights up ${b} black rock spires.`,
      plural: (a, b) => `Storm over Nine-Crag Rocks! ${a} lightning bolts light up ${b} steep cliffs each!`,
    },
    {
      singular: (b) => `The Storm Lantern flickers and reveals 1 cliff wall with ${b} runes.`,
      plural: (a, b) => `In the lantern glow, ${a} rock tablets shine with ${b} golden runes each!`,
    },
    {
      singular: (b) => `A huge wave pushes the bow! 1 ship’s wheel turns ${b} spokes.`,
      plural: (a, b) => `Hold tight! Josefine steers around ${a} sharp rock needles with ${b} eddies each.`,
    },
    {
      singular: (b) => `In the gorge hangs 1 crystal icicle with ${b} sparkling facets.`,
      plural: (a, b) => `From the cavern roof glisten ${a} stalactites with ${b} water drops each.`,
    },
    {
      singular: (b) => `Koko flutters ahead to 1 ancient brazier with ${b} oil stones.`,
      plural: (a, b) => `Josefine lights ${a} tall torch holders with ${b} bright flames each!`,
    },
    {
      singular: (b) => `The rock echo answers! 1 thunderclap bounces back ${b} times.`,
      plural: (a, b) => `In the narrow cavern crackle ${a} crystal veins with ${b} blue sparks each.`,
    },
    {
      singular: (b) => `A hidden mechanism! 1 stone block weighs ${b} boulders.`,
      plural: (a, b) => `The sea gate stirs! ${a} stone locks with ${b} bolts each click open!`,
    },
    {
      singular: (b) => `1 mighty wave rolls in ${b} meters tall — bow straight ahead!`,
      plural: (a, b) => `Through the final ${a} rock arches with ${b} pillars each shoots the ship!`,
    },
    {
      singular: (b) => `The clouds part! 1 golden sunbeam warms ${b} deck planks.`,
      plural: (a, b) => `Suddenly sunlight shines through ${a} rock clefts in ${b} bright beams each!`,
    },
    {
      singular: (b) => `Ahead lies Gold Treasure Isle! 1 treasure buoy wears ${b} gold rings.`,
      plural: (a, b) => `You made it! Beyond the rocks gleam ${a} gold barrels with ${b} coins each!`,
    },
  ],
  10: [
    {
      singular: (b) => `Anchor dropped! 1 footpath on Treasure Isle counts ${b} golden stones.`,
      plural: (a, b) => `On Gold Treasure Isle, ${a} mysterious paths cross ${b} golden stones each!`,
    },
    {
      singular: (b) => `The gold volcano rumbles softly — 1 spark shower has ${b} golden sparks.`,
      plural: (a, b) => `In the crater shimmer ${a} crystal streams with ${b} gold nuggets each!`,
    },
    {
      singular: (b) => `A stone guardian awakens! 1 arm holds ${b} golden gears.`,
      plural: (a, b) => `The guardian tests you! ${a} golden gears with ${b} teeth each start turning!`,
    },
    {
      singular: (b) => `Behind 1 waterfall, Koko spots ${b} glittering diamonds!`,
      plural: (a, b) => `In the treasure grotto hang ${a} lanterns with ${b} colorful gems each.`,
    },
    {
      singular: (b) => `Before the vault spins 1 number dial with ${b} golden stars.`,
      plural: (a, b) => `The grand lock has ${a} spinning dials with ${b} golden symbols each!`,
    },
    {
      singular: (b) => `Click! 1 heavy golden bolt slides back ${b} notches.`,
      plural: (a, b) => `Keep going! ${a} golden bolts with ${b} gems each glide open!`,
    },
    {
      singular: (b) => `The guardian smiles and offers 1 ancient key with ${b} teeth.`,
      plural: (a, b) => `On the treasure altar rest ${a} royal crowns with ${b} sparkling rubies each!`,
    },
    {
      singular: (b) => `Only a few locks left! 1 treasure pouch holds ${b} heavy doubloons.`,
      plural: (a, b) => `Around the chest stand ${a} golden chalices with ${b} jewels each!`,
    },
    {
      singular: (b) => `The final lock glows! 1 golden key needs ${b} turns.`,
      plural: (a, b) => `Almost there! ${a} magic crystals above the chest flash ${b} times each!`,
    },
    {
      singular: (b) => `FINALE! The giant treasure chest bursts open with ${b} royal coins!`,
      plural: (a, b) => `GRAND FINALE! ${a} brimming gold chests spray ${b} diamonds each!`,
    },
  ],
  11: [
    {
      singular: (b) => `The golden star chart glows! 1 star gate shines with ${b} gold stars.`,
      plural: (a, b) => `Course for the Crown Treasure! ${a} glowing star gates shine with ${b} gold stars each!`,
    },
    {
      singular: (b) => `All your friends sail along! 1 dolphin leaps ${b} times beside the bow.`,
      plural: (a, b) => `Escort of the seven seas! ${a} dolphins and Oscar wave with ${b} bubbles each!`,
    },
    {
      singular: (b) => `Off Crown Treasure Isle sparkles 1 golden wave with ${b} pearls of light.`,
      plural: (a, b) => `Along Crown Treasure Isle gleam ${a} golden waves with ${b} pearls of light each!`,
    },
    {
      singular: (b) => `A grand triumphal arch bears 1 crest with ${b} shimmering rubies.`,
      plural: (a, b) => `Over the festival path span ${a} golden arches with ${b} rubies each!`,
    },
    {
      singular: (b) => `Koko flutters joyfully to 1 pirate bell that chimes ${b} times!`,
      plural: (a, b) => `For the Grand Finale, ${a} golden ship bells ring ${b} times each in rhythm!`,
    },
    {
      singular: (b) => `In the Crown Hall glows 1 magic pillar with ${b} sparkling sapphires.`,
      plural: (a, b) => `In the grand Crown Hall gleam ${a} crystal pillars with ${b} sapphires each!`,
    },
    {
      singular: (b) => `The ancient Crown Seal has 1 golden wheel with ${b} jeweled spokes.`,
      plural: (a, b) => `Test of the seven seas! ${a} golden wheels turn with ${b} gemstones each!`,
    },
    {
      singular: (b) => `Nearly there! 1 floating beam carries ${b} star-sparks to the crown.`,
      plural: (a, b) => `Magic light! ${a} golden beams make ${b} star-sparks dance each!`,
    },
    {
      singular: (b) => `The final chamber opens — 1 golden step gleams with ${b} diamonds!`,
      plural: (a, b) => `The last step! ${a} golden steps to the crown shimmer with ${b} diamonds each!`,
    },
    {
      singular: (b) => `CROWN TREASURE! The legendary Pirate Crown shines with ${b} royal jewels!`,
      plural: (a, b) => `GRAND FINALE! ${a} golden firework stars burst into ${b} magic sparks each above the crown!`,
    },
  ],
};

export const LOCK_STORY_INTROS_EN: Record<number, { title: string; text: string }> = {
  1: {
    title: 'Secret Lock of Tenfold Bay',
    text: 'In a shell grotto, Koko discovers a heavy captain’s chest with a golden combination lock! Type the right 10× answers yourself on the number pad to pop the bolts open.',
  },
  2: {
    title: 'Storm Vault at Five-Star Reef',
    text: 'Oscar the Octopus holds an old treasure capsule — secured with a clicking number lock! Work out the 5× puzzles and dial in the secret code yourself.',
  },
  3: {
    title: 'Bongo’s Compass Lock',
    text: 'Cheeky monkey Bongo locked the compass inside a box with a number lock! “Whoever can type the 2× table gets it back!” laughs Bongo. Crack every lock together!',
  },
  4: {
    title: 'Lighthouse Code of Triple Isle',
    text: 'The big lighthouse door is guarded by a secret 3× combination lock! Josefine and Koko need your number-pad input to light the beacon.',
  },
  5: {
    title: 'Scuttlebeard’s Vault at Four-Wind Cape',
    text: 'For the race, Captain Scuttlebeard locked the sea charts in an iron box with a 4× combination lock! Type in the code numbers and secure the lead!',
  },
  6: {
    title: 'Crystal Lock of Six-Gem Atoll',
    text: 'The crab guards watch over a sparkling crystal combination lock before the cave exit! Enter the right 6× code to lower the bridge.',
  },
  7: {
    title: 'Temple Lock of Seven-Palm Coast',
    text: 'Inside the ancient jungle temple, stone number wheels turn! Only if you type the exact 7× codes yourself will the stone gate open.',
  },
  8: {
    title: 'Harbor Gate Code at Eight-Bell Harbor',
    text: 'The rescue boats are moored behind the locked harbor gate! Type the right 8× numbers into the brass combination lock so you can row out to the little dolphin.',
  },
  9: {
    title: 'Rune Lock at Nine-Crag Rocks',
    text: 'In the Storm Lantern’s glow shines an ancient rune lock! Enter each 9× answer yourself to open the dark sea gate.',
  },
  10: {
    title: 'The Grand Rainbow Lock',
    text: 'The fabled Rainbow Treasure Chest is protected by a ten-bolt pirate combination lock! Crack every code with your times-table skills!',
  },
  11: {
    title: 'The Golden Crown Lock',
    text: 'Before the legendary Crown Treasure Vault gleams a magnificent golden combination lock with ten sparkling bolts! Type every answer from the 1× to 10× tables yourself to free the Crown Treasure!',
  },
};

export const BONUS_STORIES_EN: BonusStoryChapter[] = [
  {
    levelId: 1,
    bonusIslandName: 'Turtle Cove',
    title: 'Bonus Island 1: Rescue at Turtle Cove',
    introText:
      'Urgent message from Turtle Cove! A tiny baby sea turtle wandered onto a sandbar and the warm midday tide is rising! Help her reach deep water in 10× rhythm — the sparkling Star Bandana awaits as a thank-you!',
    outroText:
      'Splash — you did it! The baby sea turtle paddles happily back to her family and gifts Josefine the glittering Star Bandana!',
    timeLimitSec: 90,
    questionCount: 8,
  },
  {
    levelId: 2,
    bonusIslandName: 'Starfish Sandbar',
    title: 'Bonus Island 2: The Starfish Concert',
    introText:
      'On Starfish Sandbar, Oscar the Octopus wants to host a grand underwater concert — but five glowing pearl shells are still buried in the sand! Find them with the 5× table before the wave rolls past and win Koko’s Seashell Crown!',
    outroText:
      'Ting, tang, blub! All the shells sing in harmony, and the sea creatures proudly place the shimmering Seashell Crown on Parrot Koko!',
    timeLimitSec: 90,
    questionCount: 8,
  },
  {
    levelId: 3,
    bonusIslandName: 'Dolphin Lagoon',
    title: 'Bonus Island 3: Race with Finni the Dolphin',
    introText:
      'Finni the Dolphin splashes water playfully onto the deck and challenges Josefine to a friendly lagoon race! “Can you finish the 2× puzzles before my hourglass runs out?” he squeaks. The stylish Captain Scarf is the prize!',
    outroText:
      'A tie with huge laughter! Finni the Dolphin flips in the air and presents Josefine with the silky turquoise-and-gold Captain Scarf!',
    timeLimitSec: 90,
    questionCount: 8,
  },
  {
    levelId: 4,
    bonusIslandName: 'Sunset Beacon',
    title: 'Bonus Island 4: Signals Before Sunset',
    introText:
      'Three little fishing boats are sailing home at dusk — but the old signal lamps on the cliff still need 3× number power! Light the crystal lamps before nightfall and earn the magical Glowing Spyglass!',
    outroText:
      'The bay shines bright as day! Every boat finds the harbor safely, and the lighthouse keeper hands Josefine the sparkling Glowing Spyglass!',
    timeLimitSec: 90,
    questionCount: 8,
  },
  {
    levelId: 5,
    bonusIslandName: 'Windy Cliffs',
    title: 'Bonus Island 5: Tailwind at Windy Cliffs',
    introText:
      'At tall Windy Cliffs, four extra-strong tailwinds are blowing today — perfect for a speedy sail! Catch the breezes with the 4× table before the wind shifts and earn Koko’s Rainbow Feathers!',
    outroText:
      'Wheee, look how the ship dances over the waves! In the shimmering sunlight, Koko grows magnificent colorful Rainbow Feathers!',
    timeLimitSec: 90,
    questionCount: 8,
  },
  {
    levelId: 6,
    bonusIslandName: 'Snoozing Crab Reef',
    title: 'Bonus Island 6: The Sleepy Giant Crab',
    introText:
      'At Snoozing Crab Reef, giant crab Kuno is taking a little afternoon nap — right in front of a colorful treasure chest! Sneak past quietly with quick 6× answers before Kuno wakes up, and grab Koko’s Cool Sunglasses!',
    outroText:
      'Snore... Kuno didn’t notice a thing and just rolls over cozily! Koko immediately puts on his cool golden sunglasses!',
    timeLimitSec: 90,
    questionCount: 8,
  },
  {
    levelId: 7,
    bonusIslandName: 'Parrot Waterfall',
    title: 'Bonus Island 7: Festival at Parrot Waterfall',
    introText:
      'Koko’s colorful parrot family is preparing a tropical party by the waterfall! Quickly help count the 7× berry baskets before the party starts — as a reward, Koko gets a real jungle Flower Garland!',
    outroText:
      'All the parrots dance happily in the waterfall’s mist and drape the fragrant Flower Garland around Koko’s neck!',
    timeLimitSec: 90,
    questionCount: 8,
  },
  {
    levelId: 8,
    bonusIslandName: 'Misty Buoy Bay',
    title: 'Bonus Island 8: Through the Magic Mist',
    introText:
      'A friendly little baby whale is looking for the way out of Misty Buoy Bay! Light all the golden guide buoys with the 8× table before the sea mist thickens — Koko’s glittering Starry Tail awaits as the prize!',
    outroText:
      'Tooooot! The baby whale waves happily with its tail in clear water, and Koko proudly fluffs his sparkling new Starry Tail!',
    timeLimitSec: 90,
    questionCount: 8,
  },
  {
    levelId: 9,
    bonusIslandName: 'Firefly Grotto',
    title: 'Bonus Island 9: The Sunken Compass',
    introText:
      'Deep inside Firefly Grotto rests a forgotten gold compass on a coral pedestal! Solve the 9× puzzles by firefly light before the low-tide gate closes, and win the Compass Amulet!',
    outroText:
      'Click! The pedestal rises out of the clear water, and Josefine proudly puts on the shimmering Compass Amulet!',
    timeLimitSec: 90,
    questionCount: 8,
  },
  {
    levelId: 10,
    bonusIslandName: 'Rainbow Atoll',
    title: 'Bonus Island 10: Treasure of Rainbow Atoll',
    introText:
      'A rare double rainbow arches over secret Rainbow Atoll! While it glows, the Champions’ Gate opens for true times-table pros. Master the mixed puzzles and claim the fabled Rainbow Cape!',
    outroText:
      'MAGICAL! Down from the rainbow floats the splendid Rainbow Cape onto Josefine’s shoulders — you are true legends of the seven seas!',
    timeLimitSec: 105,
    questionCount: 8,
  },
  {
    levelId: 11,
    bonusIslandName: 'Crown Lagoon',
    title: 'Bonus Island 11: The Golden Crown Lagoon',
    introText:
      'In the starlight of secret Crown Lagoon, the sparkling Crown of the Seas hovers above the water! Solve mixed puzzles from the 1× to 10× tables at lightning speed before the shooting stars fade!',
    outroText:
      'LEGENDARY! Beneath a shower of golden stars, the Crown of the Seas settles onto Josefine’s hat — a true royal treasure for real times-table pros!',
    timeLimitSec: 105,
    questionCount: 8,
  },
];

export const BONUS_QUESTION_BEATS_EN: Record<number, StoryTemplate[]> = {
  1: [
    { singular: (b) => `The baby turtle waddles over 1 sand ripple with ${b} tiny crabs.`, plural: (a, b) => `On the sandbar lie ${a} shell rows with ${b} glittering pebbles each.` },
    { singular: (b) => `Quick! 1 bundle of seaweed has ${b} soft leaves to clear away.`, plural: (a, b) => `Josefine clears ${a} seaweed piles with ${b} leaves each from the path!` },
    { singular: (b) => `The tide glitters — 1 wave foams ${b} meters toward the shore.`, plural: (a, b) => `${a} gentle waves carry ${b} golden shells each to the beach.` },
    { singular: (b) => `Koko shows the path over 1 coral bridge with ${b} steps.`, plural: (a, b) => `Koko counts ${a} coral steps with ${b} starfish each as signposts!` },
  ],
  2: [
    { singular: (b) => `Oscar taps the beat on 1 shell drum with ${b} pearls.`, plural: (a, b) => `Oscar plays ${a} shells at once with ${b} pearls each!` },
    { singular: (b) => `In the sand sparkles 1 hidden starfish with ${b} golden spots.`, plural: (a, b) => `On the sandbar dance ${a} starfish with ${b} glitter spots each!` },
    { singular: (b) => `1 little wave brings ${b} silver singing bowls ashore.`, plural: (a, b) => `${a} waves splash in 5× rhythm with ${b} droplets each!` },
    { singular: (b) => `The concert is about to start! 1 shell shows ${b} pearls.`, plural: (a, b) => `${a} big pearl shells glow with ${b} pearls each!` },
  ],
  3: [
    { singular: (b) => `Finni leaps through 1 water arc with ${b} splashes!`, plural: (a, b) => `Finni makes ${a} leaps and counts ${b} bubbles each time!` },
    { singular: (b) => `The sail catches 1 fresh breeze for ${b} knots of speed.`, plural: (a, b) => `${a} little fins zip ahead across ${b} waves each!` },
    { singular: (b) => `Before the finish buoy glides 1 school of ${b} flying fish.`, plural: (a, b) => `Along the lagoon cheer ${a} gull pairs with ${b} wingbeats each!` },
    { singular: (b) => `Final stretch! Just 1 lagoon bend with ${b} colorful buoys!`, plural: (a, b) => `Neck and neck through ${a} buoy gates with ${b} flags each!` },
  ],
  4: [
    { singular: (b) => `On the cliff glows 1 crystal lantern with ${b} sparks.`, plural: (a, b) => `Along the cliff, Josefine lights ${a} lanterns with ${b} sparks each!` },
    { singular: (b) => `Out at sea, 1 fishing boat waves ${b} signal flags.`, plural: (a, b) => `In the twilight, ${a} boats blink back with ${b} lights each!` },
    { singular: (b) => `Koko brings 1 twig with ${b} glowing fire-berries.`, plural: (a, b) => `In the tower, ${a} mirrors focus ${b} golden sunbeams each!` },
    { singular: (b) => `Final signal! 1 light beam reaches ${b} sea miles far!`, plural: (a, b) => `${a} beacons shine across the sea for ${b} seconds each!` },
  ],
  5: [
    { singular: (b) => `1 strong gust pushes the sail ${b} knots faster!`, plural: (a, b) => `${a} tailwinds push Josefine’s ship ${b} meters forward each!` },
    { singular: (b) => `Over the cliffs glides 1 albatross with ${b} wingbeats.`, plural: (a, b) => `${a} windmills on the cliffs spin with ${b} blades each!` },
    { singular: (b) => `On the water dances 1 whitecap with ${b} foamy crests.`, plural: (a, b) => `On ${a} masts flutter ${b} colorful lucky ribbons each!` },
    { singular: (b) => `Rainbow course! 1 sunbeam paints ${b} colors on the water.`, plural: (a, b) => `${a} gusts swirl up ${b} shimmering droplets each!` },
  ],
  6: [
    { singular: (b) => `Shhh! Kuno snores 1 time and dreams of ${b} seashells.`, plural: (a, b) => `Quietly! Josefine tiptoes over ${a} stones with ${b} mossy cushions each.` },
    { singular: (b) => `Under a claw glints 1 little key with ${b} pearls.`, plural: (a, b) => `In the reef rest ${a} quiet baby crabs with ${b} tiny claws each.` },
    { singular: (b) => `Koko flutters silently over 1 coral with ${b} branches.`, plural: (a, b) => `${a} colorful fish swim on tiptoe in ${b} circles each!` },
    { singular: (b) => `Almost at the chest! 1 quiet lock has ${b} soft latches.`, plural: (a, b) => `Very softly, ${a} chest clasps open with ${b} tiny clicks each!` },
  ],
  7: [
    { singular: (b) => `1 colorful parrot brings ${b} sweet mango berries to the waterfall!`, plural: (a, b) => `${a} parrots gather ${b} red jungle berries each for the feast!` },
    { singular: (b) => `By the waterfall blooms 1 vine with ${b} fragrant blossoms.`, plural: (a, b) => `For the garlands, Josefine picks ${a} branches with ${b} blossoms each!` },
    { singular: (b) => `1 little toucan drums happily ${b} times on a bamboo.`, plural: (a, b) => `${a} jungle drums sound in 7× rhythm with ${b} beats each!` },
    { singular: (b) => `In the party basket lies 1 row of ${b} colorful fruits!`, plural: (a, b) => `On the feast table stand ${a} bowls with ${b} treats each!` },
  ],
  8: [
    { singular: (b) => `The baby whale squeaks 1 time and blows ${b} glitter bubbles.`, plural: (a, b) => `Through the mist glow ${a} buoys with ${b} warm lights each!` },
    { singular: (b) => `1 swirl of mist clears and reveals ${b} calm waves.`, plural: (a, b) => `${a} foghorns call gently in a beat of ${b} notes each.` },
    { singular: (b) => `Koko flies ahead to 1 golden buoy with ${b} little bells.`, plural: (a, b) => `Along the exit shine ${a} lantern posts with ${b} stars each!` },
    { singular: (b) => `Open sea! 1 wave carries the baby whale ${b} meters out!`, plural: (a, b) => `${a} little dolphins escort the baby whale with ${b} leaps each!` },
  ],
  9: [
    { singular: (b) => `In the grotto floats 1 firefly swarm with ${b} glowing lights.`, plural: (a, b) => `${a} firefly lanterns light up ${b} stalactites each!` },
    { singular: (b) => `On the coral stand gleams 1 rune ring with ${b} symbols.`, plural: (a, b) => `On the cave wall, ${a} crystals reflect ${b} golden beams each!` },
    { singular: (b) => `The tide ebbs gently by ${b} centimeters — still time!`, plural: (a, b) => `${a} glowing jellyfish light up ${b} safe stepping-stones each!` },
    { singular: (b) => `There gleams the sunken compass with ${b} golden points!`, plural: (a, b) => `${a} magic drops awaken the compass with ${b} sparks each!` },
  ],
  10: [
    { singular: (b) => `A rainbow beam touches 1 magic crystal with ${b} colors.`, plural: (a, b) => `Over the atoll shine ${a} rainbow arcs with ${b} light stars each!` },
    { singular: (b) => `On the bridge to the gate lie ${b} sparkling star coins.`, plural: (a, b) => `${a} golden seahorses dance through ${b} water hoops each!` },
    { singular: (b) => `The Champions’ Gate has 1 star lock with ${b} points.`, plural: (a, b) => `In the treasure palace spin ${a} wheels with ${b} colorful gems each!` },
    { singular: (b) => `ATOLL FINALE! 1 beam of light wakes ${b} golden sparks!`, plural: (a, b) => `${a} rainbow chests shimmer with ${b} magic stars each!` },
  ],
  11: [
    { singular: (b) => `In Crown Lagoon glitters 1 shooting star with ${b} gold sparks!`, plural: (a, b) => `Across the lagoon streak ${a} shooting stars with ${b} gold sparks each!` },
    { singular: (b) => `1 golden wave reflects ${b} shimmering crown jewels.`, plural: (a, b) => `${a} glowing shells guard ${b} crown jewels each!` },
    { singular: (b) => `Koko circles above 1 magic buoy with ${b} starlights!`, plural: (a, b) => `Around the crown float ${a} magic buoys with ${b} starlights each!` },
    { singular: (b) => `CROWN FINALE! 1 final sunbeam wakes ${b} diamonds!`, plural: (a, b) => `${a} golden light arcs crown the lagoon with ${b} diamonds each!` },
  ],
};
