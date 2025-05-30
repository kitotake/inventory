// data/itemMetadata.ts
import { ItemMetadata } from '../types/Item';

export const ITEM_METADATA: Record<string, ItemMetadata> = {
  // Consommables
  'sandwich': {
    name: 'Sandwich',
    description: 'Un délicieux sandwich qui restaure la faim',
    image: 'sandwich.png',
    imageUrl: 'https://example.com/items/sandwich.png',
    category: 'consumable',
    rarity: 'common',
    weight: 0.5,
    maxStack: 10,
    usable: true,
    equipable: false
  },
  'water': {
    name: 'Eau',
    description: 'Une bouteille d\'eau fraîche',
    image: 'water.png',
    imageUrl: 'https://example.com/items/water.png',
    category: 'consumable',
    rarity: 'common',
    weight: 1,
    maxStack: 5,
    usable: true,
    equipable: false
  },
  
  // Équipements
  'phone': {
    name: 'Téléphone',
    description: 'Un smartphone moderne',
    image: 'phone.png',
    imageUrl: 'https://example.com/items/phone.png',
    category: 'tool',
    rarity: 'uncommon',
    weight: 0.3,
    maxStack: 1,
    usable: true,
    equipable: false
  },
  'keys': {
    name: 'Clés de voiture',
    description: 'Clés pour démarrer un véhicule',
    image: 'keys.png',
    imageUrl: 'https://example.com/items/keys.png',
    category: 'tool',
    rarity: 'common',
    weight: 0.1,
    maxStack: 1,
    usable: true,
    equipable: false
  },
  'dirty_money': {
    name: 'Argent sale',
    description: 'De l\'argent d\'origine douteuse',
    image: 'dirty_money.png',
    imageUrl: 'https://example.com/items/dirty_money.png',
    category: 'misc',
    rarity: 'common',
    weight: 0.1,
    maxStack: 999999,
    usable: false,
    equipable: false
  },
  
  // Équipements de protection
  'helmet': {
    name: 'Casque',
    description: 'Protection pour la tête',
    image: 'helmet.png',
    imageUrl: 'https://example.com/items/helmet.png',
    category: 'equipment',
    rarity: 'uncommon',
    weight: 2,
    maxStack: 1,
    usable: false,
    equipable: true
  },
  'vest': {
    name: 'Gilet pare-balles',
    description: 'Protection corporelle avancée',
    image: 'vest.png',
    imageUrl: 'https://example.com/items/vest.png',
    category: 'equipment',
    rarity: 'rare',
    weight: 5,
    maxStack: 1,
    usable: false,
    equipable: true
  },
  
  // Armes
  'gun': {
    name: 'Pistolet',
    description: 'Arme de poing standard',
    image: 'gun.png',
    imageUrl: 'https://example.com/items/gun.png',
    category: 'weapon',
    rarity: 'rare',
    weight: 2,
    maxStack: 1,
    usable: true,
    equipable: true
  },
  'ammo': {
    name: 'Munitions',
    description: 'Cartouches pour armes à feu',
    image: 'ammo.png',
    imageUrl: 'https://example.com/items/ammo.png',
    category: 'misc',
    rarity: 'common',
    weight: 0.1,
    maxStack: 100,
    usable: false,
    equipable: false
  }
};

// Fonction utilitaire pour obtenir les métadonnées d'un item
export const getItemMetadata = (itemId: string): ItemMetadata | null => {
  return ITEM_METADATA[itemId] || null;
};

// Fonction pour obtenir l'URL de l'image d'un item
export const getItemImageUrl = (itemId: string): string => {
  const metadata = getItemMetadata(itemId);
  if (metadata?.imageUrl) {
    return metadata.imageUrl;
  }
  if (metadata?.image) {
    return `/assets/items/${metadata.image}`;
  }
  return '/assets/items/default.png';
};

// Fonction pour obtenir l'icône emoji d'un item (fallback)
export const getItemIcon = (itemId: string): string => {
  const iconMap: Record<string, string> = {
    'sandwich': '🥪',
    'water': '💧',
    'phone': '📱',
    'keys': '🔑',
    'dirty_money': '💵',
    'bandage': '🩹',
    'lockpick': '🔧',
    'cannabis': '🌿',
    'gun': '🔫',
    'ammo': '🔵',
    'id_card': '🆔',
    'radio': '📻',
    'handcuffs': '⛓️',
    'coca': '❄️',
    'fuel': '⛽',
    'helmet': '⛑️',
    'vest': '🦺',
    'gloves': '🧤',
    'shoes': '👟',
    'repair_kit': '🔧',
    'binoculars': '🔭',
    'mask': '😷',
    'backpack': '🎒',
    'flashlight': '🔦',
    'rope': '🪢',
    'battery': '🔋',
    'knife': '🔪',
    'grappling_hook': '🪝',
    'map': '🗺️'
  };
  return iconMap[itemId] || '📦';
};

// Fonction pour obtenir la couleur de rareté
export const getRarityColor = (rarity: ItemMetadata['rarity']): string => {
  const colors = {
    'common': '#ffffff',
    'uncommon': '#00ff00',
    'rare': '#0080ff',
    'epic': '#8000ff',
    'legendary': '#ff8000'
  };
  return colors[rarity];
};