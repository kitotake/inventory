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
  },

  // Items supplémentaires
  'bandage': {
    name: 'Bandage',
    description: 'Soigne les blessures légères',
    image: 'bandage.png',
    category: 'consumable',
    rarity: 'common',
    weight: 0.1,
    maxStack: 20,
    usable: true,
    equipable: false
  },
  'lockpick': {
    name: 'Lockpick',
    description: 'Outil pour crocheter les serrures',
    image: 'lockpick.png',
    category: 'tool',
    rarity: 'uncommon',
    weight: 0.1,
    maxStack: 10,
    usable: true,
    equipable: false
  },
  'cannabis': {
    name: 'Cannabis',
    description: 'Substance illégale',
    image: 'cannabis.png',
    category: 'misc',
    rarity: 'uncommon',
    weight: 0.1,
    maxStack: 50,
    usable: true,
    equipable: false
  },
  'fuel': {
    name: 'Essence',
    description: 'Carburant pour véhicules',
    image: 'fuel.png',
    category: 'misc',
    rarity: 'common',
    weight: 1,
    maxStack: 10,
    usable: true,
    equipable: false
  }
};

// Fonction utilitaire pour obtenir les métadonnées d'un item
export const getItemMetadata = (itemId: string): ItemMetadata | null => {
  return ITEM_METADATA[itemId] || null;
};

// Fonction pour obtenir l'URL de l'image d'un item avec fallback
export const getItemImageUrl = (itemId: string): string => {
  const metadata = getItemMetadata(itemId);
  
  // Priorité 1: imageUrl (URL complète)
  if (metadata?.imageUrl) {
    return metadata.imageUrl;
  }
  
  // Priorité 2: image (nom de fichier local)
  if (metadata?.image) {
    return `/assets/items/${metadata.image}`;
  }
  
  // Fallback: image par défaut
  return '/assets/items/default.png';
};

// Fonction pour vérifier si une image existe et utiliser un fallback
export const getItemImageWithFallback = async (itemId: string): Promise<string> => {
  const imageUrl = getItemImageUrl(itemId);
  
  try {
    const response = await fetch(imageUrl, { method: 'HEAD' });
    if (response.ok) {
      return imageUrl;
    }
  } catch (error) {
    console.warn(`Image not found for item ${itemId}: ${imageUrl}`);
  }
  
  // Fallback vers l'emoji
  return '';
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

// Fonction pour formater le poids
export const formatWeight = (weight: number): string => {
  if (weight < 1) {
    return `${(weight * 1000).toFixed(0)}g`;
  }
  return `${weight.toFixed(1)}kg`;
};

// Fonction pour obtenir la description complète d'un item
export const getItemTooltip = (itemId: string, quantity: number = 1): string => {
  const metadata = getItemMetadata(itemId);
  if (!metadata) return 'Item inconnu';
  
  let tooltip = `<div class="tooltip-name">${metadata.name}</div>`;
  
  if (metadata.description) {
    tooltip += `<div class="tooltip-description">${metadata.description}</div>`;
  }
  
  tooltip += `<div class="tooltip-stats">`;
  tooltip += `Quantité: ${quantity}/${metadata.maxStack}<br>`;
  tooltip += `Poids: ${formatWeight(metadata.weight * quantity)}<br>`;
  tooltip += `Rareté: ${metadata.rarity}<br>`;
  tooltip += `Catégorie: ${metadata.category}`;
  tooltip += `</div>`;
  
  return tooltip;
};