// types/Item.ts
export interface ItemMetadata {
  name: string;
  description?: string;
  image?: string;
  imageUrl?: string;
  category: 'consumable' | 'equipment' | 'weapon' | 'tool' | 'misc';
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  weight: number;
  maxStack: number;
  usable: boolean;
  equipable: boolean;
}

export interface Item {
  id: number;
  itemId: string; // référence vers les métadonnées
  quantity: number;
  durability?: number;
  enchantments?: string[];
}

export interface InventorySlot {
  item: Item | null;
  locked?: boolean;
  slotType?: string;
}

export interface PlayerSlot extends InventorySlot {
  equipmentType: 'helmet' | 'vest' | 'gloves' | 'shoes' | 'weapon' | 'accessory';
}

export type InventoryType = 'main' | 'player' | 'secondary';

export interface DragDropContext {
  sourceInventory: InventoryType;
  sourceIndex: number;
  item: Item;
}