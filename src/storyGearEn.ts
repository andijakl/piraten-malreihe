export interface GearStoryTranslation {
  intro: string;
  outro: string;
  promptPrefix: string;
  praise: string;
  titleLine: string;
}

export const GEAR_STORIES_EN: Record<string, GearStoryTranslation> = {
  // --- Josefine's Cosmetics ---
  j_feather_hat: {
    intro: 'The red plume on Josefine’s hat bobs proudly in the sea breeze — everyone spots the brave captain right away!',
    outro: 'Josefine waves her Plumed Captain Hat in farewell, and everyone cheers for the proud captain!',
    promptPrefix: 'With her feathered hat bobbing in the breeze, Josefine counts:',
    praise: 'Your hat plume bobs with joy!',
    titleLine: 'Ahoy! With my Plumed Captain Hat, Koko and I are ready for treasure!',
  },
  j_gold_hat: {
    intro: 'Josefine’s Golden Captain Hat flashes its ruby anchor in the light and impresses even the cheekiest sea creatures.',
    outro: 'The ruby on Josefine’s Golden Captain Hat sparkles in victory like a true royal treasure!',
    promptPrefix: 'Her Golden Captain Hat gleams in the sun:',
    praise: 'Your Golden Captain Hat sparkles!',
    titleLine: 'Ahoy! With the Golden Captain Hat, Koko and I find every treasure!',
  },
  j_legend_crown: {
    intro: 'The legendary Crown of the Seas sparkles atop Josefine’s hat — all seven seas know her times-table legend!',
    outro: 'Wearing the radiant Crown of the Seas, Josefine celebrates an unforgettable triumph!',
    promptPrefix: 'The legendary Crown of the Seas shines bright:',
    praise: 'Your Crown of the Seas shines!',
    titleLine: 'Ahoy! With the Crown of the Seas, Koko and I are true legends!',
  },
  j_star_bandana: {
    intro: 'Thanks to her Star Bandana, not a single strand blows in Josefine’s eyes while the golden stars gleam bravely.',
    outro: 'The little golden stars on Josefine’s Star Bandana seem to glow even brighter with pride!',
    promptPrefix: 'Her Star Bandana holds tight in the wind:',
    praise: 'Your Star Bandana glitters!',
    titleLine: 'Ahoy! With the Star Bandana, Koko and I sail into every adventure!',
  },
  j_red_cape: {
    intro: 'Josefine’s Red Pirate Cape billows heroically in the breeze and shields her from the salty spray.',
    outro: 'With her red cape flying high, Josefine stands triumphantly at the bow like a true pirate hero!',
    promptPrefix: 'Her red cape flutters bravely in the wind:',
    praise: 'Your red cape flies with pride!',
    titleLine: 'Ahoy! In my Red Pirate Cape, Koko and I are off on a treasure hunt!',
  },
  j_star_cape: {
    intro: 'The glowing golden stars on Josefine’s Starlight Cape shimmer mysteriously and give the whole crew courage.',
    outro: 'In the evening glow, Josefine’s Starlight Cape sparkles as brightly as the sky!',
    promptPrefix: 'Her Starlight Cape shimmers in the light:',
    praise: 'Your Starlight Cape glows!',
    titleLine: 'Ahoy! In my Starlight Cape, Koko and I sail on magical adventures!',
  },
  j_rainbow_cape: {
    intro: 'Everyone marvels at Josefine’s fabled Rainbow Cape — nothing can go wrong today!',
    outro: 'Josefine’s Rainbow Cape shines in every color and crowns this wonderful victory!',
    promptPrefix: 'Her Rainbow Cape gleams with luck:',
    praise: 'Champion power in the Rainbow Cape!',
    titleLine: 'Ahoy! In the legendary Rainbow Cape, Koko and I rule the waves!',
  },
  j_spyglass: {
    intro: 'From far away, Josefine raises her Golden Spyglass and spots every reef and clue first!',
    outro: 'Through her Golden Spyglass, Josefine already spots the next exciting adventure on the horizon!',
    promptPrefix: 'Through her Golden Spyglass, Josefine spots it right away:',
    praise: 'Eagle eyes with the Golden Spyglass!',
    titleLine: 'Ahoy! With my Golden Spyglass, I already have the treasure in sight!',
  },
  j_glow_spyglass: {
    intro: 'The sun crystal in Josefine’s Glowing Spyglass pierces right through fog and shadow to reveal the treasure!',
    outro: 'With one last golden flash, the Glowing Spyglass already points toward the next island!',
    promptPrefix: 'Her Glowing Spyglass shines bright ahead:',
    praise: 'Crystal clear with the Glowing Spyglass!',
    titleLine: 'Ahoy! My Glowing Spyglass finds treasure even in thick fog!',
  },
  j_compass: {
    intro: 'Josefine’s Magic Compass hums softly in her hand and guides the crew safely through currents and mist.',
    outro: 'The needle of the Magic Compass trembles happily — pointing straight toward the next hoard of gold!',
    promptPrefix: 'The Magic Compass holds a steady course:',
    praise: 'The Magic Compass points spot on!',
    titleLine: 'Ahoy! Our Magic Compass leads Koko and me straight to the gold!',
  },
  j_compass_amulet: {
    intro: 'Around Josefine’s neck, the Compass Amulet glows warmly and points the right way even in dark passages.',
    outro: 'The Compass Amulet shimmers in gold on Josefine’s chest — a true lucky charm!',
    promptPrefix: 'Her Compass Amulet glows warmly:',
    praise: 'Your Compass Amulet guides you true!',
    titleLine: 'Ahoy! With the Compass Amulet, Koko and I never lose our course!',
  },
  j_captain_scarf: {
    intro: 'Snugly wrapped in her turquoise-and-gold Captain Scarf, Josefine braves the wind and cool sea spray.',
    outro: 'Her Captain Scarf flutters cheerfully in the breeze as Josefine celebrates the victory!',
    promptPrefix: 'Cozy and brave in her Captain Scarf:',
    praise: 'Stylish and brave in the Captain Scarf!',
    titleLine: 'Ahoy! With my Captain Scarf, Koko and I brave any wind!',
  },
  j_gold_boots: {
    intro: 'In her stylish Captain Boots, Josefine keeps a steady footing even on rocking planks and slick stones!',
    outro: 'Striding proudly in her Captain Boots, Josefine marches right up to the treasure chest!',
    promptPrefix: 'Steady footing in her Captain Boots:',
    praise: 'Sure steps in the Captain Boots!',
    titleLine: 'Ahoy! In my Captain Boots, I’m ready for any island!',
  },

  // --- Koko the Parrot's Cosmetics ---
  p_mini_hat: {
    intro: 'Koko adjusts his cheeky Mini Pirate Hat and squawks happily: “All hands to the numbers!”',
    outro: 'Koko salutes proudly beneath his Mini Pirate Hat and flies a little victory loop!',
    promptPrefix: 'Koko salutes under his Mini Pirate Hat:',
    praise: 'Koko tips his Mini Pirate Hat!',
    titleLine: 'Ahoy! Koko’s wearing his Mini Pirate Hat — let’s hunt for treasure!',
  },
  p_crown: {
    intro: 'Wearing his sparkling Golden Crown, Koko struts along the rail like a tiny king cheering everyone on!',
    outro: 'Koko bows majestically in his Golden Crown — a true Parrot King!',
    promptPrefix: 'Koko gleams in his Golden Crown:',
    praise: 'King Koko cheers with his crown!',
    titleLine: 'Ahoy! King Koko in his Golden Crown and I are hunting for treasure!',
  },
  p_shell_crown: {
    intro: 'Koko’s shimmering Seashell Crown glitters in the sunlight and wins admiring looks from every sea creature.',
    outro: 'The pearl in Koko’s Seashell Crown sparkles as if it were part of the ocean treasure itself!',
    promptPrefix: 'Koko’s Seashell Crown shimmers brightly:',
    praise: 'Koko’s Seashell Crown sparkles with pride!',
    titleLine: 'Ahoy! With Koko’s Seashell Crown, we’re true friends of the sea!',
  },
  p_scarf: {
    intro: 'Koko’s Polka-Dot Scarf flutters merrily in the breeze while the little parrot eagerly scouts ahead.',
    outro: 'With his colorful scarf streaming behind him, Koko spins a joyful loop-the-loop above the mast!',
    promptPrefix: 'Koko’s colorful scarf flutters in the wind:',
    praise: 'Koko flaps happily in his scarf!',
    titleLine: 'Ahoy! Koko’s got his Polka-Dot Scarf on — let’s find the treasure!',
  },
  p_flower_lei: {
    intro: 'Koko’s fragrant Flower Garland spreads instant cheer and attracts curious island friends!',
    outro: 'A few bright petals whirl off Koko’s Flower Garland like real confetti through the air!',
    promptPrefix: 'Koko’s Flower Garland smells of the tropics:',
    praise: 'Koko dances with his Flower Garland!',
    titleLine: 'Ahoy! Koko brings tropical luck aboard with his Flower Garland!',
  },
  p_eyepatch: {
    intro: 'Koko winks daringly from under his Mini Eyepatch — a real little sea dog!',
    outro: 'Wearing his cool Mini Eyepatch, Koko squawks triumphantly: “Squawk! Treasure secured!”',
    promptPrefix: 'Koko winks with his eyepatch:',
    praise: 'Pirate Koko nods in approval!',
    titleLine: 'Ahoy! Sea dog Koko with his eyepatch and I are ready to sail!',
  },
  p_coral_glasses: {
    intro: 'Even in the brightest ocean spray, Koko keeps a crystal-clear view thanks to his golden sunglasses!',
    outro: 'Koko adjusts his cool sunglasses and grins like a true adventure pro!',
    promptPrefix: 'Koko keeps watch in his cool sunglasses:',
    praise: 'Cool solve! Koko nods in his shades!',
    titleLine: 'Ahoy! With Koko’s cool sunglasses, we never miss a coin!',
  },
  p_gold_wings: {
    intro: 'Koko’s gold-and-turquoise Shimmer Wings sparkle high above the ship, showing Josefine the best route!',
    outro: 'High in the sky, Koko’s Shimmer Wings trace a glittering arc over the island!',
    promptPrefix: 'Koko’s Shimmer Wings glitter high above:',
    praise: 'Koko’s Shimmer Wings spray sparkles!',
    titleLine: 'Ahoy! Koko’s Shimmer Wings light our way to the treasure!',
  },
  p_rainbow_feathers: {
    intro: 'With his magnificent Rainbow Feathers, Koko paints a bright trail across the sky and delights everyone!',
    outro: 'All the animals applaud as Koko proudly spreads his colorful Rainbow Feathers!',
    promptPrefix: 'Koko’s Rainbow Feathers shine brightly:',
    praise: 'Koko proudly fans his Rainbow Feathers!',
    titleLine: 'Ahoy! With Koko’s Rainbow Feathers, every voyage is a party!',
  },
  p_star_tail: {
    intro: 'Like a tiny golden comet, Koko’s Starry Tail streams ahead of the bow and lights the way!',
    outro: 'Koko’s Starry Tail leaves a sparkling glitter trail across the entire harbor!',
    promptPrefix: 'Koko’s Starry Tail sparkles ahead:',
    praise: 'Koko’s Starry Tail sparks with joy!',
    titleLine: 'Ahoy! Koko’s Starry Tail lights us through every adventure!',
  },

  // --- Ship Upgrades ---
  ship_2: {
    intro: 'Powered up with crisp apples from the full Supply Crate on deck, the crew dives into the adventure!',
    outro: 'To celebrate the win, Josefine and Koko share a crisp apple from the Supply Crate!',
    promptPrefix: 'Fueled up from the Supply Crate:',
    praise: 'Supply-crate power on deck!',
    titleLine: 'Ahoy! Our ship is stocked and ready — will you help Koko and me?',
  },
  ship_3: {
    intro: 'With the sturdy Wooden Oars, the ship glides effortlessly even through narrow channels and calm bays!',
    outro: 'With strong strokes of the Wooden Oars, the ship lands smoothly right on the beach!',
    promptPrefix: 'The strong Wooden Oars pull smoothly:',
    praise: 'Full power on the Wooden Oars!',
    titleLine: 'Ahoy! With our Wooden Oars, we can reach every secret cove!',
  },
  ship_4: {
    intro: 'The colorful Turbo Sailcloth billows full in the wind and sends the ship flying across the waves!',
    outro: 'With its Turbo Sailcloth snapping proudly, Josefine’s ship zooms across the finish like lightning!',
    promptPrefix: 'The Turbo Sailcloth picks up great speed:',
    praise: 'The Turbo Sailcloth zooms ahead!',
    titleLine: 'Ahoy! With our Turbo Sailcloth, we fly across the waves!',
  },
  ship_5: {
    intro: 'On the quarterdeck glows the ship’s Gold Compass, keeping the vessel locked on the fastest course.',
    outro: 'The ship’s Gold Compass didn’t hesitate once — a pinpoint landing right on target!',
    promptPrefix: 'The ship’s Gold Compass holds true:',
    praise: 'Exact course with the Gold Compass!',
    titleLine: 'Ahoy! Our Gold Compass knows the way to every treasure!',
  },
  ship_6: {
    intro: 'The reinforced mahogany planks along the hull shrug off every wild wave and sharp reef!',
    outro: 'Not a single scratch! The sturdy ship planks carried the crew safely through it all.',
    promptPrefix: 'The sturdy ship planks brave the waves:',
    praise: 'Strong as our ship planks!',
    titleLine: 'Ahoy! With our sturdy planks, no wave can stop us!',
  },
  ship_7: {
    intro: 'The Old Sea Chart lies unrolled at the stern, revealing every secret shortcut to Josefine!',
    outro: 'Josefine proudly marks another golden X on the Old Sea Chart at the stern!',
    promptPrefix: 'A peek at the Old Sea Chart helps:',
    praise: 'Just like on the Old Sea Chart!',
    titleLine: 'Ahoy! With our Old Sea Chart, we discover hidden islands!',
  },
  ship_8: {
    intro: 'High up in the new crow’s nest with the Brass Spyglass, the crew keeps every rock and ship in sight!',
    outro: 'From the tall crow’s nest, Koko calls down happily: “Land and treasure ahead, Captain!”',
    promptPrefix: 'Spotted from the high crow’s nest:',
    praise: 'Great view from the crow’s nest!',
    titleLine: 'Ahoy! From our new crow’s nest, we can already see Treasure Isle!',
  },
  ship_9: {
    intro: 'The warm glowing Storm Lanterns at bow and stern bathe even dark clouds and cliffs in golden light!',
    outro: 'In the cozy glow of the Storm Lanterns, the captured gold shines twice as bright!',
    promptPrefix: 'In the warm glow of the Storm Lanterns:',
    praise: 'Bright as our Storm Lanterns!',
    titleLine: 'Ahoy! With our Storm Lanterns, the ship shines across the sea!',
  },
  ship_10: {
    intro: 'With golden bow trim and the heavy Iron Anchor, the proud flagship glides majestically through the current!',
    outro: 'With a mighty splash, the heavy Iron Anchor drops — a fitting triumph for the proudest ship on the seas!',
    promptPrefix: 'Golden bow trim slicing through the waves:',
    praise: 'Rock-solid as your Iron Anchor!',
    titleLine: 'Ahoy! Our proud flagship is complete — let’s set sail for adventure!',
  },
};
