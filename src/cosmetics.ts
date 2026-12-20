import Phaser from 'phaser';
import { gameState } from './gameState';
import { isEnglish } from './i18n';
import { CosmeticItem, CosmeticSlot } from './types';

export const COSMETIC_ITEMS: CosmeticItem[] = [
  // Für Josefine
  {
    id: 'j_feather_hat',
    target: 'josefine',
    slot: 'j_hat',
    name: 'Prunk-Federhut',
    description: 'Eine große rote Prunkfeder und Goldborte für deinen Kapitänshut!',
    price: 80,
  },
  {
    id: 'j_gold_hat',
    target: 'josefine',
    slot: 'j_hat',
    name: 'Gold-Kapitänshut',
    description: 'Ein schimmernder goldener Dreispitz mit funkelndem Rubin-Anker!',
    price: 240,
  },
  {
    id: 'j_red_cape',
    target: 'josefine',
    slot: 'j_cape',
    name: 'Roter Umhang',
    description: 'Ein stolzer roter Piratenumhang mit goldener Schließe.',
    price: 125,
  },
  {
    id: 'j_star_cape',
    target: 'josefine',
    slot: 'j_cape',
    name: 'Sternen-Umhang',
    description: 'Ein königsblauer Umhang voller leuchtender Goldsterne!',
    price: 260,
  },
  {
    id: 'j_spyglass',
    target: 'josefine',
    slot: 'j_hand',
    name: 'Gold-Fernrohr',
    description: 'Ein glänzendes Messing-Fernrohr in Josefines Hand.',
    price: 100,
  },
  {
    id: 'j_compass',
    target: 'josefine',
    slot: 'j_hand',
    name: 'Zauber-Kompass',
    description: 'Ein magischer Goldkompass, der immer zum Schatz zeigt!',
    price: 170,
  },
  {
    id: 'j_gold_boots',
    target: 'josefine',
    slot: 'j_boots',
    name: 'Kapitäns-Stiefel',
    description: 'Schicke rote Stiefel mit Goldschnallen und passendem Goldgürtel!',
    price: 145,
  },

  // Für Papagei Koko
  {
    id: 'p_scarf',
    target: 'parrot',
    slot: 'p_scarf',
    name: 'Buntes Halstuch',
    description: 'Ein fröhliches rotes Piraten-Halstuch mit Punkten für Koko!',
    price: 60,
  },
  {
    id: 'p_mini_hat',
    target: 'parrot',
    slot: 'p_hat',
    name: 'Mini-Piratenhut',
    description: 'Ein süßer kleiner Piraten-Dreispitz für Papagei Koko!',
    price: 90,
  },
  {
    id: 'p_eyepatch',
    target: 'parrot',
    slot: 'p_face',
    name: 'Mini-Augenklappe',
    description: 'Eine coole kleine Piraten-Augenklappe für Koko!',
    price: 75,
  },
  {
    id: 'p_crown',
    target: 'parrot',
    slot: 'p_hat',
    name: 'Goldene Krone',
    description: 'Eine funkelnde kleine Königskrone mit Edelstein für Koko!',
    price: 190,
  },
  {
    id: 'p_gold_wings',
    target: 'parrot',
    slot: 'p_wings',
    name: 'Schiller-Flügel',
    description: 'Goldene und türkise Glitzerfedern an Kokos Flügeln!',
    price: 220,
  },

  // Exklusive Bonus-Insel Schätze (nur auf Bonus-Inseln gewinnbar!)
  {
    id: 'j_star_bandana',
    target: 'josefine',
    slot: 'j_bandana',
    name: 'Sternen-Bandana',
    description: 'Funkelndes Nachtblau-Kopftuch mit Goldsternen! Nur auf Bonus-Insel 1.',
    price: 0,
    bonusLevelId: 1,
  },
  {
    id: 'p_shell_crown',
    target: 'parrot',
    slot: 'p_hat',
    name: 'Muschel-Krone',
    description: 'Schimmernde Perlen- und Muschelkrone für Koko! Nur auf Bonus-Insel 2.',
    price: 0,
    bonusLevelId: 2,
  },
  {
    id: 'j_captain_scarf',
    target: 'josefine',
    slot: 'j_neck',
    name: 'Kapitäns-Schal',
    description: 'Türkis-goldener Seefahrer-Schal mit Wellenmuster! Nur auf Bonus-Insel 3.',
    price: 0,
    bonusLevelId: 3,
  },
  {
    id: 'j_glow_spyglass',
    target: 'josefine',
    slot: 'j_hand',
    name: 'Leucht-Fernrohr',
    description: 'Magisches Sonnenkristall-Fernrohr mit goldenem Glanz! Nur auf Bonus-Insel 4.',
    price: 0,
    bonusLevelId: 4,
  },
  {
    id: 'p_rainbow_feathers',
    target: 'parrot',
    slot: 'p_wings',
    name: 'Regenbogen-Federn',
    description: 'Prächtige bunte Regenbogen-Flügelfedern für Koko! Nur auf Bonus-Insel 5.',
    price: 0,
    bonusLevelId: 5,
  },
  {
    id: 'p_coral_glasses',
    target: 'parrot',
    slot: 'p_face',
    name: 'Sonnenbrille',
    description: 'Coole goldene Seestern-Sonnenbrille für Koko! Nur auf Bonus-Insel 6.',
    price: 0,
    bonusLevelId: 6,
  },
  {
    id: 'p_flower_lei',
    target: 'parrot',
    slot: 'p_scarf',
    name: 'Blüten-Kette',
    description: 'Fröhliche Tropenblumen-Kette für Koko! Nur auf Bonus-Insel 7.',
    price: 0,
    bonusLevelId: 7,
  },
  {
    id: 'p_star_tail',
    target: 'parrot',
    slot: 'p_tail',
    name: 'Sternen-Schweif',
    description: 'Langer glitzernder Gold-Schweif für Koko! Nur auf Bonus-Insel 8.',
    price: 0,
    bonusLevelId: 8,
  },
  {
    id: 'j_compass_amulet',
    target: 'josefine',
    slot: 'j_neck',
    name: 'Kompass-Anhänger',
    description: 'Leuchtender Goldkompass-Anhänger aus der Grotte! Nur auf Bonus-Insel 9.',
    price: 0,
    bonusLevelId: 9,
  },
  {
    id: 'j_rainbow_cape',
    target: 'josefine',
    slot: 'j_cape',
    name: 'Regenbogen-Umhang',
    description: 'Der sagenhafte Champions-Umhang vom Regenbogen-Atoll! Nur auf Bonus-Insel 10.',
    price: 0,
    bonusLevelId: 10,
  },
  {
    id: 'j_legend_crown',
    target: 'josefine',
    slot: 'j_hat',
    name: 'Kronenschatz-Krone',
    description: 'Die legendäre goldene Piratenkrone der sieben Meere! Nur auf Bonus-Insel 11.',
    price: 0,
    bonusLevelId: 11,
  },
];

const COSMETIC_EN: Record<string, { name: string; description: string }> = {
  j_feather_hat: {
    name: 'Plumed Captain Hat',
    description: 'A big red feather plume and golden trim for your captain hat!',
  },
  j_gold_hat: {
    name: 'Golden Captain Hat',
    description: 'A gleaming golden tricorn hat with a sparkling ruby anchor!',
  },
  j_red_cape: {
    name: 'Red Pirate Cape',
    description: 'A proud red pirate cape with a golden clasp.',
  },
  j_star_cape: {
    name: 'Starlight Cape',
    description: 'A royal-blue cape covered in glowing golden stars!',
  },
  j_spyglass: {
    name: 'Golden Spyglass',
    description: 'A gleaming brass spyglass in Josefine’s hand.',
  },
  j_compass: {
    name: 'Magic Compass',
    description: 'A magical golden compass that always points to treasure!',
  },
  j_gold_boots: {
    name: 'Captain Boots',
    description: 'Stylish red boots with gold buckles and a matching belt!',
  },
  p_scarf: {
    name: 'Polka-Dot Scarf',
    description: 'A cheerful red spotted pirate neckerchief for Koko!',
  },
  p_mini_hat: {
    name: 'Mini Pirate Hat',
    description: 'A cute little pirate tricorn hat for Parrot Koko!',
  },
  p_eyepatch: {
    name: 'Mini Eyepatch',
    description: 'A cool little pirate eyepatch for Koko!',
  },
  p_crown: {
    name: 'Golden Crown',
    description: 'A sparkling little royal crown with a gem for Koko!',
  },
  p_gold_wings: {
    name: 'Shimmer Wings',
    description: 'Golden and turquoise glitter feathers on Koko’s wings!',
  },
  j_star_bandana: {
    name: 'Star Bandana',
    description: 'Sparkling midnight-blue bandana with golden stars! Only on Bonus Island 1.',
  },
  p_shell_crown: {
    name: 'Seashell Crown',
    description: 'Shimmering pearl and shell crown for Koko! Only on Bonus Island 2.',
  },
  j_captain_scarf: {
    name: 'Captain Scarf',
    description: 'Turquoise-and-gold sailor scarf with wave trim! Only on Bonus Island 3.',
  },
  j_glow_spyglass: {
    name: 'Glowing Spyglass',
    description: 'Magical sun-crystal spyglass with a golden shine! Only on Bonus Island 4.',
  },
  p_rainbow_feathers: {
    name: 'Rainbow Feathers',
    description: 'Magnificent colorful rainbow wing feathers for Koko! Only on Bonus Island 5.',
  },
  p_coral_glasses: {
    name: 'Cool Sunglasses',
    description: 'Cool golden starfish sunglasses for Koko! Only on Bonus Island 6.',
  },
  p_flower_lei: {
    name: 'Flower Garland',
    description: 'A cheerful tropical flower garland for Koko! Only on Bonus Island 7.',
  },
  p_star_tail: {
    name: 'Starry Tail',
    description: 'A long glittering golden tail plume for Koko! Only on Bonus Island 8.',
  },
  j_compass_amulet: {
    name: 'Compass Amulet',
    description: 'Glowing golden compass pendant from the grotto! Only on Bonus Island 9.',
  },
  j_rainbow_cape: {
    name: 'Rainbow Cape',
    description: 'The legendary champions’ cape from Rainbow Atoll! Only on Bonus Island 10.',
  },
  j_legend_crown: {
    name: 'Crown of the Seas',
    description: 'The legendary golden pirate crown of the seven seas! Only on Bonus Island 11.',
  },
};

function localizeCosmetic(item: CosmeticItem): CosmeticItem {
  if (!isEnglish()) return item;
  const tr = COSMETIC_EN[item.id];
  return tr ? { ...item, name: tr.name, description: tr.description } : item;
}

export function getCosmeticItems(): CosmeticItem[] {
  return isEnglish() ? COSMETIC_ITEMS.map(localizeCosmetic) : COSMETIC_ITEMS;
}

export function getCosmeticById(id: string): CosmeticItem | undefined {
  const found = COSMETIC_ITEMS.find((c) => c.id === id);
  return found ? localizeCosmetic(found) : undefined;
}

export function getExclusiveCosmeticForBonusLevel(levelId: number): CosmeticItem | undefined {
  const found = COSMETIC_ITEMS.find((c) => c.bonusLevelId === levelId);
  return found ? localizeCosmetic(found) : undefined;
}

/**
 * Draws a crisp cartoon shop icon centered at (0, 0) within `size x size`.
 */
export function drawCosmeticIcon(gfx: Phaser.GameObjects.Graphics, itemId: string, size: number): void {
  gfx.clear();
  const s = size / 64;
  const outline = 0x451a03;

  switch (itemId) {
    case 'j_feather_hat': {
      // Tricorn hat + big red feather
      gfx.lineStyle(2.5 * s, outline, 1);
      gfx.fillStyle(0x4a2c1d, 1);
      gfx.fillEllipse(0, 8 * s, 46 * s, 16 * s);
      gfx.strokeEllipse(0, 8 * s, 46 * s, 16 * s);
      gfx.fillTriangle(-20 * s, 8 * s, 0, -14 * s, 20 * s, 8 * s);
      gfx.strokeTriangle(-20 * s, 8 * s, 0, -14 * s, 20 * s, 8 * s);
      gfx.lineStyle(2 * s, 0xfbbf24, 1);
      gfx.strokeEllipse(0, 8 * s, 42 * s, 12 * s);
      // Red feather
      gfx.lineStyle(2 * s, outline, 1);
      gfx.fillStyle(0xef4444, 1);
      gfx.fillEllipse(14 * s, -12 * s, 18 * s, 8 * s);
      gfx.strokeEllipse(14 * s, -12 * s, 18 * s, 8 * s);
      gfx.fillStyle(0xfef08a, 1);
      gfx.fillCircle(20 * s, -14 * s, 3.5 * s);
      break;
    }
    case 'j_gold_hat': {
      gfx.lineStyle(2.5 * s, outline, 1);
      gfx.fillStyle(0xf59e0b, 1);
      gfx.fillEllipse(0, 10 * s, 48 * s, 16 * s);
      gfx.strokeEllipse(0, 10 * s, 48 * s, 16 * s);
      gfx.fillStyle(0xfbbf24, 1);
      gfx.fillTriangle(-21 * s, 9 * s, 0, -16 * s, 21 * s, 9 * s);
      gfx.strokeTriangle(-21 * s, 9 * s, 0, -16 * s, 21 * s, 9 * s);
      // Ruby gem
      gfx.fillStyle(0xef4444, 1);
      gfx.fillCircle(0, -1 * s, 5.5 * s);
      gfx.strokeCircle(0, -1 * s, 5.5 * s);
      break;
    }
    case 'j_red_cape': {
      gfx.lineStyle(2.5 * s, outline, 1);
      gfx.fillStyle(0xdc2626, 1);
      gfx.fillTriangle(-12 * s, -18 * s, 12 * s, -18 * s, 22 * s, 20 * s);
      gfx.fillTriangle(-12 * s, -18 * s, -22 * s, 20 * s, 22 * s, 20 * s);
      gfx.strokeTriangle(-12 * s, -18 * s, 22 * s, 20 * s, -22 * s, 20 * s);
      // Gold clasp
      gfx.fillStyle(0xfbbf24, 1);
      gfx.fillCircle(-8 * s, -16 * s, 4.5 * s);
      gfx.fillCircle(8 * s, -16 * s, 4.5 * s);
      gfx.strokeCircle(-8 * s, -16 * s, 4.5 * s);
      gfx.strokeCircle(8 * s, -16 * s, 4.5 * s);
      break;
    }
    case 'j_star_cape': {
      gfx.lineStyle(2.5 * s, outline, 1);
      gfx.fillStyle(0x1d4ed8, 1);
      gfx.fillTriangle(-12 * s, -18 * s, 12 * s, -18 * s, 22 * s, 20 * s);
      gfx.fillTriangle(-12 * s, -18 * s, -22 * s, 20 * s, 22 * s, 20 * s);
      gfx.strokeTriangle(-12 * s, -18 * s, 22 * s, 20 * s, -22 * s, 20 * s);
      // Gold stars
      gfx.fillStyle(0xfef08a, 1);
      gfx.fillCircle(0, 2 * s, 5 * s);
      gfx.fillCircle(-9 * s, 11 * s, 3.2 * s);
      gfx.fillCircle(9 * s, 11 * s, 3.2 * s);
      break;
    }
    case 'j_spyglass': {
      gfx.lineStyle(2.2 * s, outline, 1);
      gfx.fillStyle(0xfbbf24, 1);
      gfx.fillRoundedRect(-20 * s, -6 * s, 14 * s, 12 * s, 3 * s);
      gfx.strokeRoundedRect(-20 * s, -6 * s, 14 * s, 12 * s, 3 * s);
      gfx.fillStyle(0x92400e, 1);
      gfx.fillRoundedRect(-7 * s, -8 * s, 18 * s, 16 * s, 3 * s);
      gfx.strokeRoundedRect(-7 * s, -8 * s, 18 * s, 16 * s, 3 * s);
      gfx.fillStyle(0xf59e0b, 1);
      gfx.fillRoundedRect(10 * s, -10 * s, 10 * s, 20 * s, 3 * s);
      gfx.strokeRoundedRect(10 * s, -10 * s, 10 * s, 20 * s, 3 * s);
      gfx.fillStyle(0x7dd3fc, 1);
      gfx.fillEllipse(19 * s, 0, 5 * s, 14 * s);
      break;
    }
    case 'j_compass': {
      gfx.lineStyle(2.5 * s, outline, 1);
      gfx.fillStyle(0xfbbf24, 1);
      gfx.fillCircle(0, 2 * s, 18 * s);
      gfx.strokeCircle(0, 2 * s, 18 * s);
      gfx.fillStyle(0xe0f2fe, 1);
      gfx.fillCircle(0, 2 * s, 12 * s);
      gfx.strokeCircle(0, 2 * s, 12 * s);
      gfx.fillStyle(0xef4444, 1);
      gfx.fillTriangle(0, -8 * s, -4 * s, 2 * s, 4 * s, 2 * s);
      gfx.fillStyle(0x0284c7, 1);
      gfx.fillTriangle(0, 12 * s, -4 * s, 2 * s, 4 * s, 2 * s);
      gfx.fillStyle(0xfbbf24, 1);
      gfx.strokeCircle(0, -18 * s, 4 * s);
      break;
    }
    case 'j_gold_boots': {
      gfx.lineStyle(2.4 * s, outline, 1);
      gfx.fillStyle(0xdc2626, 1);
      gfx.fillRoundedRect(-12 * s, -18 * s, 18 * s, 24 * s, 4 * s);
      gfx.fillRoundedRect(-12 * s, 4 * s, 28 * s, 13 * s, 5 * s);
      gfx.strokeRoundedRect(-12 * s, -18 * s, 18 * s, 24 * s, 4 * s);
      gfx.strokeRoundedRect(-12 * s, 4 * s, 28 * s, 13 * s, 5 * s);
      gfx.fillStyle(0xfbbf24, 1);
      gfx.fillRoundedRect(-14 * s, -18 * s, 22 * s, 7 * s, 3 * s);
      gfx.strokeRoundedRect(-14 * s, -18 * s, 22 * s, 7 * s, 3 * s);
      break;
    }
    case 'p_scarf': {
      gfx.lineStyle(2.4 * s, outline, 1);
      gfx.fillStyle(0xef4444, 1);
      gfx.fillRoundedRect(-18 * s, -12 * s, 36 * s, 12 * s, 6 * s);
      gfx.strokeRoundedRect(-18 * s, -12 * s, 36 * s, 12 * s, 6 * s);
      gfx.fillTriangle(-10 * s, 0, 10 * s, 0, 0, 18 * s);
      gfx.strokeTriangle(-10 * s, 0, 10 * s, 0, 0, 18 * s);
      gfx.fillStyle(0xffffff, 1);
      gfx.fillCircle(-6 * s, -6 * s, 2.5 * s);
      gfx.fillCircle(6 * s, -6 * s, 2.5 * s);
      gfx.fillCircle(0, 6 * s, 2.5 * s);
      break;
    }
    case 'p_mini_hat': {
      gfx.lineStyle(2.4 * s, outline, 1);
      gfx.fillStyle(0x1e293b, 1);
      gfx.fillEllipse(0, 7 * s, 42 * s, 14 * s);
      gfx.strokeEllipse(0, 7 * s, 42 * s, 14 * s);
      gfx.fillTriangle(-17 * s, 6 * s, 0, -14 * s, 17 * s, 6 * s);
      gfx.strokeTriangle(-17 * s, 6 * s, 0, -14 * s, 17 * s, 6 * s);
      gfx.fillStyle(0xfef08a, 1);
      gfx.fillCircle(0, -1 * s, 4 * s);
      break;
    }
    case 'p_eyepatch': {
      gfx.lineStyle(2.5 * s, outline, 1);
      gfx.beginPath();
      gfx.moveTo(-20 * s, -8 * s);
      gfx.lineTo(20 * s, 4 * s);
      gfx.strokePath();
      gfx.fillStyle(0x1e293b, 1);
      gfx.fillCircle(0, -1 * s, 12 * s);
      gfx.strokeCircle(0, -1 * s, 12 * s);
      gfx.fillStyle(0xfbbf24, 1);
      gfx.fillCircle(0, -1 * s, 3 * s);
      break;
    }
    case 'p_crown': {
      gfx.lineStyle(2.4 * s, outline, 1);
      gfx.fillStyle(0xfbbf24, 1);
      gfx.fillRect(-16 * s, 0, 32 * s, 12 * s);
      gfx.fillTriangle(-16 * s, 0, -10 * s, -15 * s, -4 * s, 0);
      gfx.fillTriangle(-6 * s, 0, 0, -18 * s, 6 * s, 0);
      gfx.fillTriangle(4 * s, 0, 10 * s, -15 * s, 16 * s, 0);
      gfx.strokeRect(-16 * s, 0, 32 * s, 12 * s);
      gfx.fillStyle(0xef4444, 1);
      gfx.fillCircle(0, 6 * s, 3.5 * s);
      break;
    }
    case 'p_gold_wings': {
      gfx.lineStyle(2.2 * s, outline, 1);
      gfx.fillStyle(0xfbbf24, 1);
      gfx.fillEllipse(-4 * s, -6 * s, 28 * s, 14 * s);
      gfx.strokeEllipse(-4 * s, -6 * s, 28 * s, 14 * s);
      gfx.fillStyle(0x06b6d4, 1);
      gfx.fillEllipse(-2 * s, 3 * s, 24 * s, 12 * s);
      gfx.strokeEllipse(-2 * s, 3 * s, 24 * s, 12 * s);
      gfx.fillStyle(0xf43f5e, 1);
      gfx.fillEllipse(0, 11 * s, 18 * s, 9 * s);
      gfx.strokeEllipse(0, 11 * s, 18 * s, 9 * s);
      break;
    }
    case 'j_star_bandana': {
      gfx.lineStyle(2.4 * s, outline, 1);
      gfx.fillStyle(0x1d4ed8, 1);
      gfx.fillRoundedRect(-20 * s, -12 * s, 40 * s, 16 * s, 7 * s);
      gfx.strokeRoundedRect(-20 * s, -12 * s, 40 * s, 16 * s, 7 * s);
      gfx.fillTriangle(-16 * s, 2 * s, -24 * s, 16 * s, -6 * s, 12 * s);
      gfx.strokeTriangle(-16 * s, 2 * s, -24 * s, 16 * s, -6 * s, 12 * s);
      gfx.fillStyle(0xfef08a, 1);
      gfx.fillCircle(-6 * s, -4 * s, 3.2 * s);
      gfx.fillCircle(6 * s, -5 * s, 4 * s);
      gfx.fillCircle(14 * s, -2 * s, 2.5 * s);
      break;
    }
    case 'p_shell_crown': {
      gfx.lineStyle(2.3 * s, outline, 1);
      gfx.fillStyle(0xf472b6, 1);
      gfx.fillEllipse(-10 * s, 2 * s, 14 * s, 18 * s);
      gfx.strokeEllipse(-10 * s, 2 * s, 14 * s, 18 * s);
      gfx.fillEllipse(10 * s, 2 * s, 14 * s, 18 * s);
      gfx.strokeEllipse(10 * s, 2 * s, 14 * s, 18 * s);
      gfx.fillStyle(0xfbbf24, 1);
      gfx.fillEllipse(0, -3 * s, 18 * s, 24 * s);
      gfx.strokeEllipse(0, -3 * s, 18 * s, 24 * s);
      gfx.fillStyle(0xffffff, 1);
      gfx.fillCircle(0, 4 * s, 5 * s);
      gfx.strokeCircle(0, 4 * s, 5 * s);
      break;
    }
    case 'j_captain_scarf': {
      gfx.lineStyle(2.3 * s, outline, 1);
      gfx.fillStyle(0x06b6d4, 1);
      gfx.fillRoundedRect(-18 * s, -12 * s, 36 * s, 12 * s, 6 * s);
      gfx.strokeRoundedRect(-18 * s, -12 * s, 36 * s, 12 * s, 6 * s);
      gfx.fillRoundedRect(-7 * s, -2 * s, 14 * s, 20 * s, 5 * s);
      gfx.strokeRoundedRect(-7 * s, -2 * s, 14 * s, 20 * s, 5 * s);
      gfx.lineStyle(2 * s, 0xfef08a, 1);
      gfx.beginPath();
      gfx.moveTo(-12 * s, -6 * s);
      gfx.lineTo(12 * s, -6 * s);
      gfx.strokePath();
      break;
    }
    case 'j_glow_spyglass': {
      gfx.lineStyle(2.2 * s, outline, 1);
      gfx.fillStyle(0xfef08a, 0.45);
      gfx.fillCircle(14 * s, 0, 14 * s);
      gfx.fillStyle(0xfbbf24, 1);
      gfx.fillRoundedRect(-20 * s, -6 * s, 14 * s, 12 * s, 3 * s);
      gfx.strokeRoundedRect(-20 * s, -6 * s, 14 * s, 12 * s, 3 * s);
      gfx.fillStyle(0x0284c7, 1);
      gfx.fillRoundedRect(-7 * s, -8 * s, 18 * s, 16 * s, 3 * s);
      gfx.strokeRoundedRect(-7 * s, -8 * s, 18 * s, 16 * s, 3 * s);
      gfx.fillStyle(0xfef08a, 1);
      gfx.fillRoundedRect(10 * s, -10 * s, 10 * s, 20 * s, 4 * s);
      gfx.strokeRoundedRect(10 * s, -10 * s, 10 * s, 20 * s, 4 * s);
      break;
    }
    case 'p_rainbow_feathers': {
      gfx.lineStyle(2 * s, outline, 1);
      const cols = [0xef4444, 0xf59e0b, 0x22c55e, 0x3b82f6, 0xa855f7];
      cols.forEach((c, idx) => {
        gfx.fillStyle(c, 1);
        gfx.fillEllipse((-6 + idx * 3) * s, (-10 + idx * 5) * s, 26 * s, 9 * s);
        gfx.strokeEllipse((-6 + idx * 3) * s, (-10 + idx * 5) * s, 26 * s, 9 * s);
      });
      break;
    }
    case 'p_coral_glasses': {
      gfx.lineStyle(2.3 * s, outline, 1);
      gfx.fillStyle(0xfbbf24, 1);
      gfx.fillCircle(-10 * s, 0, 10 * s);
      gfx.fillCircle(10 * s, 0, 10 * s);
      gfx.strokeCircle(-10 * s, 0, 10 * s);
      gfx.strokeCircle(10 * s, 0, 10 * s);
      gfx.fillStyle(0x38bdf8, 1);
      gfx.fillCircle(-10 * s, 0, 6.5 * s);
      gfx.fillCircle(10 * s, 0, 6.5 * s);
      gfx.fillStyle(0xfbbf24, 1);
      gfx.fillRect(-3 * s, -2 * s, 6 * s, 4 * s);
      break;
    }
    case 'p_flower_lei': {
      gfx.lineStyle(2 * s, outline, 1);
      const petals = [
        { x: -12, y: -4, c: 0xf43f5e },
        { x: 0, y: 4, c: 0xfbbf24 },
        { x: 12, y: -4, c: 0x06b6d4 },
        { x: -6, y: 10, c: 0xa855f7 },
        { x: 6, y: 10, c: 0x22c55e },
      ];
      for (const p of petals) {
        gfx.fillStyle(p.c, 1);
        gfx.fillCircle(p.x * s, p.y * s, 6.5 * s);
        gfx.strokeCircle(p.x * s, p.y * s, 6.5 * s);
        gfx.fillStyle(0xfef08a, 1);
        gfx.fillCircle(p.x * s, p.y * s, 2.2 * s);
      }
      break;
    }
    case 'p_star_tail': {
      gfx.lineStyle(2.1 * s, outline, 1);
      gfx.fillStyle(0xfbbf24, 1);
      gfx.fillTriangle(8 * s, -16 * s, -16 * s, 6 * s, -6 * s, 14 * s);
      gfx.strokeTriangle(8 * s, -16 * s, -16 * s, 6 * s, -6 * s, 14 * s);
      gfx.fillStyle(0x06b6d4, 1);
      gfx.fillTriangle(12 * s, -8 * s, -8 * s, 16 * s, 4 * s, 20 * s);
      gfx.strokeTriangle(12 * s, -8 * s, -8 * s, 16 * s, 4 * s, 20 * s);
      gfx.fillStyle(0xfef08a, 1);
      gfx.fillCircle(-12 * s, 12 * s, 4.5 * s);
      break;
    }
    case 'j_compass_amulet': {
      gfx.lineStyle(2.2 * s, 0xfbbf24, 1);
      gfx.beginPath();
      gfx.arc(0, -8 * s, 14 * s, Math.PI * 0.9, Math.PI * 0.1, true);
      gfx.strokePath();
      gfx.lineStyle(2.4 * s, outline, 1);
      gfx.fillStyle(0xfbbf24, 1);
      gfx.fillCircle(0, 6 * s, 14 * s);
      gfx.strokeCircle(0, 6 * s, 14 * s);
      gfx.fillStyle(0x7dd3fc, 1);
      gfx.fillCircle(0, 6 * s, 8.5 * s);
      gfx.fillStyle(0xef4444, 1);
      gfx.fillTriangle(0, -1 * s, -3 * s, 6 * s, 3 * s, 6 * s);
      break;
    }
    case 'j_rainbow_cape': {
      gfx.lineStyle(2.4 * s, outline, 1);
      gfx.fillStyle(0xef4444, 1);
      gfx.fillTriangle(-12 * s, -18 * s, 12 * s, -18 * s, 22 * s, 20 * s);
      gfx.fillTriangle(-12 * s, -18 * s, -22 * s, 20 * s, 22 * s, 20 * s);
      gfx.fillStyle(0xf59e0b, 1);
      gfx.fillRect(-14 * s, -6 * s, 28 * s, 8 * s);
      gfx.fillStyle(0x22c55e, 1);
      gfx.fillRect(-17 * s, 2 * s, 34 * s, 8 * s);
      gfx.fillStyle(0x3b82f6, 1);
      gfx.fillRect(-20 * s, 10 * s, 40 * s, 8 * s);
      gfx.strokeTriangle(-12 * s, -18 * s, 22 * s, 20 * s, -22 * s, 20 * s);
      gfx.fillStyle(0xfef08a, 1);
      gfx.fillCircle(-9 * s, -16 * s, 4 * s);
      gfx.fillCircle(9 * s, -16 * s, 4 * s);
      break;
    }
    case 'j_legend_crown': {
      gfx.lineStyle(2.4 * s, outline, 1);
      gfx.fillStyle(0xfbbf24, 1);
      gfx.fillRoundedRect(-20 * s, 0, 40 * s, 14 * s, 4 * s);
      gfx.fillTriangle(-20 * s, 2 * s, -15 * s, -16 * s, -6 * s, 2 * s);
      gfx.fillTriangle(-8 * s, 2 * s, 0, -20 * s, 8 * s, 2 * s);
      gfx.fillTriangle(6 * s, 2 * s, 15 * s, -16 * s, 20 * s, 2 * s);
      gfx.strokeRoundedRect(-20 * s, 0, 40 * s, 14 * s, 4 * s);
      gfx.fillStyle(0xef4444, 1);
      gfx.fillCircle(0, 7 * s, 4.5 * s);
      gfx.fillStyle(0x38bdf8, 1);
      gfx.fillCircle(-11 * s, 7 * s, 3 * s);
      gfx.fillCircle(11 * s, 7 * s, 3 * s);
      gfx.fillStyle(0xfef08a, 1);
      gfx.fillCircle(0, -20 * s, 3.2 * s);
      break;
    }
  }
}

export interface JosefineVisualOptions {
  mode: 'static' | 'animated';
  anchorBottom?: boolean;
  depth?: number;
}

/**
 * Renders Josefine + her parrot Koko inside a normalized 512x512 coordinate space
 * with all equipped cosmetics visibly drawn on her and Koko!
 */
export class JosefineVisual {
  public readonly container: Phaser.GameObjects.Container;
  public readonly sprite: Phaser.GameObjects.Image | Phaser.GameObjects.Sprite;
  private readonly backGfx: Phaser.GameObjects.Graphics;
  private readonly frontGfx: Phaser.GameObjects.Graphics;
  private readonly mode: 'static' | 'animated';
  private readonly anchorBottom: boolean;

  constructor(scene: Phaser.Scene, x: number, y: number, opts: JosefineVisualOptions) {
    this.mode = opts.mode;
    this.anchorBottom = opts.anchorBottom ?? (opts.mode === 'animated');

    this.container = scene.add.container(x, y);
    if (opts.depth !== undefined) {
      this.container.setDepth(opts.depth);
    }

    this.backGfx = scene.add.graphics();
    this.frontGfx = scene.add.graphics();

    if (this.mode === 'animated') {
      const sp = scene.add.sprite(0, 0, 'josefine_cheer_sheet');
      sp.setOrigin(0.5, this.anchorBottom ? 1 : 0.5);
      sp.play('josefine_cheer');
      this.sprite = sp;

      // josefine_cheer_8x4 frame sits at ~0.76x scale and shifted slightly left/up inside 512x512
      const offsetY = this.anchorBottom ? -17 : 256 - 17;
      this.backGfx.setPosition(-15, offsetY).setScale(0.76);
      this.frontGfx.setPosition(-15, offsetY).setScale(0.76);
    } else {
      const img = scene.add.image(0, 0, 'josefine');
      img.setOrigin(0.5, this.anchorBottom ? 1 : 0.5);
      this.sprite = img;

      const offsetY = this.anchorBottom ? 0 : 256;
      this.backGfx.setPosition(0, offsetY);
      this.frontGfx.setPosition(0, offsetY);
    }

    this.container.add([this.backGfx, this.sprite, this.frontGfx]);
    this.refreshEquipment();
  }

  public setPosition(x: number, y: number): this {
    this.container.setPosition(x, y);
    return this;
  }

  public setScale(scale: number): this {
    this.container.setScale(scale);
    return this;
  }

  public setDisplaySize(w: number, h: number): this {
    const s = Math.min(w, h) / 512;
    this.container.setScale(s);
    return this;
  }

  public setVisible(v: boolean): this {
    this.container.setVisible(v);
    return this;
  }

  public setDepth(d: number): this {
    this.container.setDepth(d);
    return this;
  }

  /**
   * Draws all equipped items for Josefine & Koko in 512x512 bottom-center coordinates
   * where (0, 0) is bottom-center of josefine.png and (0, -512) is top-center.
   */
  public refreshEquipment(overrideEquipped?: Partial<Record<CosmeticSlot, string>>): void {
    const eq = overrideEquipped ?? gameState.save.equippedCosmetics ?? {};
    this.backGfx.clear();
    this.frontGfx.clear();

    const outline = 0x451a03;

    // 1. Cape (behind Josefine)
    if (eq.j_cape === 'j_red_cape' || eq.j_cape === 'j_star_cape' || eq.j_cape === 'j_rainbow_cape') {
      const isStar = eq.j_cape === 'j_star_cape';
      const isRainbow = eq.j_cape === 'j_rainbow_cape';
      const fill = isRainbow ? 0xef4444 : isStar ? 0x1d4ed8 : 0xdc2626;
      const trim = isRainbow || isStar ? 0xfef08a : 0xfbbf24;

      this.backGfx.lineStyle(5, outline, 1);
      this.backGfx.fillStyle(fill, 1);
      this.backGfx.beginPath();
      this.backGfx.moveTo(-62, -308);
      this.backGfx.lineTo(62, -308);
      this.backGfx.lineTo(134, -84);
      this.backGfx.lineTo(54, -68);
      this.backGfx.lineTo(0, -76);
      this.backGfx.lineTo(-54, -68);
      this.backGfx.lineTo(-134, -84);
      this.backGfx.closePath();
      this.backGfx.fillPath();

      if (isRainbow) {
        const bands = [
          { y0: -252, h: 40, col: 0xf59e0b, w0: 80, w1: 96 },
          { y0: -212, h: 42, col: 0x22c55e, w0: 96, w1: 110 },
          { y0: -170, h: 44, col: 0x3b82f6, w0: 110, w1: 122 },
          { y0: -126, h: 46, col: 0xa855f7, w0: 122, w1: 132 },
        ];
        for (const b of bands) {
          this.backGfx.fillStyle(b.col, 0.95);
          this.backGfx.beginPath();
          this.backGfx.moveTo(-b.w0, b.y0);
          this.backGfx.lineTo(b.w0, b.y0);
          this.backGfx.lineTo(b.w1, b.y0 + b.h);
          this.backGfx.lineTo(-b.w1, b.y0 + b.h);
          this.backGfx.closePath();
          this.backGfx.fillPath();
        }
      }

      this.backGfx.beginPath();
      this.backGfx.moveTo(-62, -308);
      this.backGfx.lineTo(62, -308);
      this.backGfx.lineTo(134, -84);
      this.backGfx.lineTo(54, -68);
      this.backGfx.lineTo(0, -76);
      this.backGfx.lineTo(-54, -68);
      this.backGfx.lineTo(-134, -84);
      this.backGfx.closePath();
      this.backGfx.strokePath();

      // Inner trim hem
      this.backGfx.lineStyle(4, trim, 0.9);
      this.backGfx.beginPath();
      this.backGfx.moveTo(-124, -92);
      this.backGfx.lineTo(-52, -77);
      this.backGfx.lineTo(0, -84);
      this.backGfx.lineTo(52, -77);
      this.backGfx.lineTo(124, -92);
      this.backGfx.strokePath();

      if (isStar || isRainbow) {
        this.backGfx.fillStyle(0xfef08a, 1);
        const starSpots = [
          [-88, -125],
          [92, -128],
          [-75, -185],
          [82, -190],
          [-98, -98],
          [102, -100],
        ];
        for (const [sx, sy] of starSpots) {
          this.backGfx.fillCircle(sx, sy, 6);
        }
      }

      // Gold collar clasp on front shoulders
      this.frontGfx.lineStyle(3.5, outline, 1);
      this.frontGfx.fillStyle(0xfbbf24, 1);
      this.frontGfx.fillCircle(-48, -300, 9);
      this.frontGfx.fillCircle(48, -300, 9);
      this.frontGfx.strokeCircle(-48, -300, 9);
      this.frontGfx.strokeCircle(48, -300, 9);
    }

    // 2. Boots & Gold Belt
    if (eq.j_boots === 'j_gold_boots') {
      this.frontGfx.lineStyle(4, outline, 1);
      // Gold-buckled belt at waist
      this.frontGfx.fillStyle(0x7c2d12, 1);
      this.frontGfx.fillRoundedRect(-56, -196, 112, 18, 6);
      this.frontGfx.strokeRoundedRect(-56, -196, 112, 18, 6);
      this.frontGfx.fillStyle(0xfbbf24, 1);
      this.frontGfx.fillRoundedRect(-14, -199, 28, 24, 5);
      this.frontGfx.strokeRoundedRect(-14, -199, 28, 24, 5);
      this.frontGfx.fillStyle(0x7c2d12, 1);
      this.frontGfx.fillRect(-6, -192, 12, 10);

      // Fancy red & gold cuffs on both boots
      for (const bx of [-36, 40]) {
        this.frontGfx.fillStyle(0xdc2626, 1);
        this.frontGfx.fillRoundedRect(bx - 28, -96, 56, 32, 8);
        this.frontGfx.strokeRoundedRect(bx - 28, -96, 56, 32, 8);
        this.frontGfx.fillStyle(0xfbbf24, 1);
        this.frontGfx.fillRoundedRect(bx - 30, -98, 60, 12, 5);
        this.frontGfx.strokeRoundedRect(bx - 30, -98, 60, 12, 5);
        // Boot toe gold buckle
        this.frontGfx.fillStyle(0xfef08a, 1);
        this.frontGfx.fillRoundedRect(bx - 11, -54, 22, 14, 4);
        this.frontGfx.strokeRoundedRect(bx - 11, -54, 22, 14, 4);
      }
    }

    // 2b. Neck / Scarf / Amulet (on Josefine's collar/chest)
    if (eq.j_neck === 'j_captain_scarf') {
      this.frontGfx.lineStyle(4, outline, 1);
      this.frontGfx.fillStyle(0x06b6d4, 1);
      this.frontGfx.fillRoundedRect(-38, -304, 76, 22, 10);
      this.frontGfx.strokeRoundedRect(-38, -304, 76, 22, 10);
      this.frontGfx.fillTriangle(-14, -284, 16, -284, 4, -238);
      this.frontGfx.strokeTriangle(-14, -284, 16, -284, 4, -238);
      this.frontGfx.fillStyle(0xfef08a, 1);
      this.frontGfx.fillCircle(1, -278, 7);
      this.frontGfx.strokeCircle(1, -278, 7);
    } else if (eq.j_neck === 'j_compass_amulet') {
      this.frontGfx.lineStyle(4, 0xfbbf24, 1);
      this.frontGfx.beginPath();
      this.frontGfx.arc(0, -296, 28, 0.25, Math.PI - 0.25);
      this.frontGfx.strokePath();

      this.frontGfx.lineStyle(3.5, outline, 1);
      this.frontGfx.fillStyle(0xfef08a, 0.35);
      this.frontGfx.fillCircle(0, -254, 24);
      this.frontGfx.fillStyle(0xfbbf24, 1);
      this.frontGfx.fillCircle(0, -254, 16);
      this.frontGfx.strokeCircle(0, -254, 16);
      this.frontGfx.fillStyle(0x38bdf8, 1);
      this.frontGfx.fillCircle(0, -254, 10);
      this.frontGfx.fillStyle(0xef4444, 1);
      this.frontGfx.fillTriangle(0, -262, -3.5, -254, 3.5, -254);
    }

    // 3. Hand item (left hand on screen-right around (+99, -167))
    if (eq.j_hand === 'j_spyglass' || eq.j_hand === 'j_glow_spyglass') {
      const isGlow = eq.j_hand === 'j_glow_spyglass';
      if (isGlow) {
        this.frontGfx.fillStyle(0xfef08a, 0.42);
        this.frontGfx.fillCircle(146, -206, 24);
      }
      this.frontGfx.lineStyle(4, outline, 1);
      // Angled telescope held in hand
      this.frontGfx.fillStyle(isGlow ? 0x0284c7 : 0x92400e, 1);
      this.frontGfx.beginPath();
      this.frontGfx.moveTo(86, -172);
      this.frontGfx.lineTo(138, -212);
      this.frontGfx.lineTo(150, -196);
      this.frontGfx.lineTo(98, -156);
      this.frontGfx.closePath();
      this.frontGfx.fillPath();
      this.frontGfx.strokePath();

      this.frontGfx.fillStyle(isGlow ? 0xfef08a : 0xfbbf24, 1);
      this.frontGfx.fillCircle(144, -204, 11);
      this.frontGfx.strokeCircle(144, -204, 11);
      this.frontGfx.fillStyle(isGlow ? 0x38bdf8 : 0x7dd3fc, 1);
      this.frontGfx.fillCircle(146, -206, 6);
    } else if (eq.j_hand === 'j_compass') {
      this.frontGfx.lineStyle(4, outline, 1);
      this.frontGfx.fillStyle(0xfbbf24, 1);
      this.frontGfx.fillCircle(104, -165, 24);
      this.frontGfx.strokeCircle(104, -165, 24);
      this.frontGfx.fillStyle(0xe0f2fe, 1);
      this.frontGfx.fillCircle(104, -165, 16);
      this.frontGfx.strokeCircle(104, -165, 16);
      this.frontGfx.fillStyle(0xef4444, 1);
      this.frontGfx.fillTriangle(104, -178, 99, -165, 109, -165);
      this.frontGfx.fillStyle(0x0284c7, 1);
      this.frontGfx.fillTriangle(104, -152, 99, -165, 109, -165);
    }

    // 3b. Forehead Bandana (star bandana)
    if (eq.j_bandana === 'j_star_bandana') {
      this.frontGfx.lineStyle(4, outline, 1);
      this.frontGfx.fillStyle(0x1d4ed8, 1);
      this.frontGfx.beginPath();
      this.frontGfx.moveTo(-76, -396);
      this.frontGfx.lineTo(0, -418);
      this.frontGfx.lineTo(76, -396);
      this.frontGfx.lineTo(72, -376);
      this.frontGfx.lineTo(0, -394);
      this.frontGfx.lineTo(-72, -376);
      this.frontGfx.closePath();
      this.frontGfx.fillPath();
      this.frontGfx.strokePath();

      // Bandana side knot on screen-left
      this.frontGfx.fillTriangle(-74, -384, -104, -366, -78, -352);
      this.frontGfx.strokeTriangle(-74, -384, -104, -366, -78, -352);

      // Golden stars across bandana
      this.frontGfx.fillStyle(0xfef08a, 1);
      this.frontGfx.fillCircle(-36, -396, 5.5);
      this.frontGfx.fillCircle(0, -406, 7);
      this.frontGfx.fillCircle(36, -396, 5.5);
    }

    // 4. Hat Upgrade
    if (eq.j_hat === 'j_feather_hat') {
      // Gold trim arc along hat rim + big lush red & gold feather
      this.frontGfx.lineStyle(5, 0xfbbf24, 1);
      this.frontGfx.beginPath();
      this.frontGfx.moveTo(-104, -412);
      this.frontGfx.lineTo(0, -496);
      this.frontGfx.lineTo(104, -412);
      this.frontGfx.strokePath();

      this.frontGfx.lineStyle(4, outline, 1);
      this.frontGfx.fillStyle(0xef4444, 1);
      this.frontGfx.beginPath();
      this.frontGfx.moveTo(58, -455);
      this.frontGfx.lineTo(118, -504);
      this.frontGfx.lineTo(148, -488);
      this.frontGfx.lineTo(112, -450);
      this.frontGfx.closePath();
      this.frontGfx.fillPath();
      this.frontGfx.strokePath();

      this.frontGfx.fillStyle(0xfef08a, 1);
      this.frontGfx.fillCircle(122, -488, 10);
      this.frontGfx.strokeCircle(122, -488, 10);
    } else if (eq.j_hat === 'j_gold_hat') {
      // Radiant golden overlay on tricorn hat + ruby gem
      this.frontGfx.lineStyle(4.5, outline, 1);
      this.frontGfx.fillStyle(0xfbbf24, 0.96);
      this.frontGfx.beginPath();
      this.frontGfx.moveTo(-112, -408);
      this.frontGfx.lineTo(-42, -478);
      this.frontGfx.lineTo(0, -504);
      this.frontGfx.lineTo(42, -478);
      this.frontGfx.lineTo(112, -408);
      this.frontGfx.lineTo(68, -396);
      this.frontGfx.lineTo(0, -418);
      this.frontGfx.lineTo(-68, -396);
      this.frontGfx.closePath();
      this.frontGfx.fillPath();
      this.frontGfx.strokePath();

      // Ruby jewel in center
      this.frontGfx.fillStyle(0xef4444, 1);
      this.frontGfx.fillCircle(0, -452, 14);
      this.frontGfx.strokeCircle(0, -452, 14);
      this.frontGfx.fillStyle(0xfecaca, 1);
      this.frontGfx.fillCircle(-4, -456, 4);
    } else if (eq.j_hat === 'j_legend_crown') {
      // Legendary Golden Pirate Crown perched atop Josefine's hat!
      this.frontGfx.lineStyle(4.5, outline, 1);
      this.frontGfx.fillStyle(0xfbbf24, 1);
      this.frontGfx.fillRoundedRect(-64, -490, 128, 34, 8);
      this.frontGfx.fillTriangle(-64, -482, -52, -534, -20, -482);
      this.frontGfx.fillTriangle(-26, -482, 0, -548, 26, -482);
      this.frontGfx.fillTriangle(20, -482, 52, -534, 64, -482);
      this.frontGfx.strokeRoundedRect(-64, -490, 128, 34, 8);
      this.frontGfx.strokeTriangle(-64, -482, -52, -534, -20, -482);
      this.frontGfx.strokeTriangle(-26, -482, 0, -548, 26, -482);
      this.frontGfx.strokeTriangle(20, -482, 52, -534, 64, -482);
      // Royal jewels
      this.frontGfx.fillStyle(0xef4444, 1);
      this.frontGfx.fillCircle(0, -473, 10);
      this.frontGfx.strokeCircle(0, -473, 10);
      this.frontGfx.fillStyle(0x38bdf8, 1);
      this.frontGfx.fillCircle(-36, -473, 7);
      this.frontGfx.strokeCircle(-36, -473, 7);
      this.frontGfx.fillCircle(36, -473, 7);
      this.frontGfx.strokeCircle(36, -473, 7);
      this.frontGfx.fillStyle(0xfef08a, 1);
      this.frontGfx.fillCircle(0, -548, 7);
      this.frontGfx.strokeCircle(0, -548, 7);
    }

    // 5. Koko the Parrot Cosmetics (perched at (+85, -310) on screen-right shoulder)
    if (eq.p_tail === 'p_star_tail') {
      this.frontGfx.lineStyle(3, outline, 1);
      this.frontGfx.fillStyle(0xfbbf24, 1);
      this.frontGfx.fillTriangle(62, -264, 34, -220, 50, -214);
      this.frontGfx.strokeTriangle(62, -264, 34, -220, 50, -214);
      this.frontGfx.fillStyle(0x06b6d4, 1);
      this.frontGfx.fillTriangle(68, -262, 52, -210, 68, -212);
      this.frontGfx.strokeTriangle(68, -262, 52, -210, 68, -212);
      this.frontGfx.fillStyle(0xfef08a, 1);
      this.frontGfx.fillCircle(44, -218, 5);
      this.frontGfx.fillCircle(60, -212, 4.5);
    }

    if (eq.p_wings === 'p_gold_wings') {
      this.frontGfx.lineStyle(3.5, outline, 1);
      this.frontGfx.fillStyle(0xfbbf24, 1);
      this.frontGfx.fillEllipse(76, -298, 36, 18);
      this.frontGfx.strokeEllipse(76, -298, 36, 18);
      this.frontGfx.fillStyle(0x06b6d4, 1);
      this.frontGfx.fillEllipse(74, -284, 30, 14);
      this.frontGfx.strokeEllipse(74, -284, 30, 14);
      this.frontGfx.fillStyle(0xf43f5e, 1);
      this.frontGfx.fillEllipse(74, -272, 22, 11);
      this.frontGfx.strokeEllipse(74, -272, 22, 11);
    } else if (eq.p_wings === 'p_rainbow_feathers') {
      this.frontGfx.lineStyle(3, outline, 1);
      const rCols = [0xef4444, 0xfbbf24, 0x22c55e, 0x3b82f6, 0xa855f7];
      rCols.forEach((c, idx) => {
        this.frontGfx.fillStyle(c, 1);
        this.frontGfx.fillEllipse(76 - idx * 1.5, -304 + idx * 8, 34 - idx * 3, 12);
        this.frontGfx.strokeEllipse(76 - idx * 1.5, -304 + idx * 8, 34 - idx * 3, 12);
      });
    }

    if (eq.p_scarf === 'p_scarf') {
      this.frontGfx.lineStyle(3.5, outline, 1);
      this.frontGfx.fillStyle(0xef4444, 1);
      this.frontGfx.fillRoundedRect(68, -322, 34, 12, 5);
      this.frontGfx.strokeRoundedRect(68, -322, 34, 12, 5);
      this.frontGfx.fillTriangle(76, -312, 94, -312, 86, -294);
      this.frontGfx.strokeTriangle(76, -312, 94, -312, 86, -294);
      this.frontGfx.fillStyle(0xffffff, 1);
      this.frontGfx.fillCircle(85, -307, 3);
    } else if (eq.p_scarf === 'p_flower_lei') {
      this.frontGfx.lineStyle(2.5, outline, 1);
      const flowers = [
        { x: 74, y: -316, c: 0xf43f5e },
        { x: 84, y: -312, c: 0xfbbf24 },
        { x: 94, y: -315, c: 0x06b6d4 },
        { x: 89, y: -304, c: 0xa855f7 },
      ];
      for (const f of flowers) {
        this.frontGfx.fillStyle(f.c, 1);
        this.frontGfx.fillCircle(f.x, f.y, 7);
        this.frontGfx.strokeCircle(f.x, f.y, 7);
        this.frontGfx.fillStyle(0xfef08a, 1);
        this.frontGfx.fillCircle(f.x, f.y, 2.5);
      }
    }

    if (eq.p_face === 'p_eyepatch') {
      this.frontGfx.lineStyle(3, outline, 1);
      this.frontGfx.beginPath();
      this.frontGfx.moveTo(74, -346);
      this.frontGfx.lineTo(108, -334);
      this.frontGfx.strokePath();
      this.frontGfx.fillStyle(0x1e293b, 1);
      this.frontGfx.fillCircle(96, -338, 9);
      this.frontGfx.strokeCircle(96, -338, 9);
    } else if (eq.p_face === 'p_coral_glasses') {
      this.frontGfx.lineStyle(3, outline, 1);
      this.frontGfx.fillStyle(0xfbbf24, 1);
      this.frontGfx.fillCircle(88, -339, 9);
      this.frontGfx.fillCircle(103, -338, 9);
      this.frontGfx.strokeCircle(88, -339, 9);
      this.frontGfx.strokeCircle(103, -338, 9);
      this.frontGfx.fillStyle(0x38bdf8, 1);
      this.frontGfx.fillCircle(88, -339, 6);
      this.frontGfx.fillCircle(103, -338, 6);
    }

    if (eq.p_hat === 'p_mini_hat') {
      this.frontGfx.lineStyle(3.5, outline, 1);
      this.frontGfx.fillStyle(0x1e293b, 1);
      this.frontGfx.fillEllipse(92, -356, 42, 14);
      this.frontGfx.strokeEllipse(92, -356, 42, 14);
      this.frontGfx.fillTriangle(74, -357, 92, -378, 110, -357);
      this.frontGfx.strokeTriangle(74, -357, 92, -378, 110, -357);
      this.frontGfx.fillStyle(0xfbbf24, 1);
      this.frontGfx.fillCircle(92, -364, 4);
    } else if (eq.p_hat === 'p_crown') {
      this.frontGfx.lineStyle(3.5, outline, 1);
      this.frontGfx.fillStyle(0xfbbf24, 1);
      this.frontGfx.fillRect(77, -368, 30, 12);
      this.frontGfx.fillTriangle(77, -368, 82, -382, 88, -368);
      this.frontGfx.fillTriangle(86, -368, 92, -386, 98, -368);
      this.frontGfx.fillTriangle(96, -368, 102, -382, 107, -368);
      this.frontGfx.strokeRect(77, -368, 30, 12);
      this.frontGfx.fillStyle(0xef4444, 1);
      this.frontGfx.fillCircle(92, -362, 3.5);
    } else if (eq.p_hat === 'p_shell_crown') {
      this.frontGfx.lineStyle(3, outline, 1);
      this.frontGfx.fillStyle(0xf472b6, 1);
      this.frontGfx.fillEllipse(81, -362, 14, 18);
      this.frontGfx.strokeEllipse(81, -362, 14, 18);
      this.frontGfx.fillEllipse(103, -362, 14, 18);
      this.frontGfx.strokeEllipse(103, -362, 14, 18);
      this.frontGfx.fillStyle(0xfbbf24, 1);
      this.frontGfx.fillEllipse(92, -366, 18, 22);
      this.frontGfx.strokeEllipse(92, -366, 18, 22);
      this.frontGfx.fillStyle(0xffffff, 1);
      this.frontGfx.fillCircle(92, -361, 5);
      this.frontGfx.strokeCircle(92, -361, 5);
    }
  }
}
