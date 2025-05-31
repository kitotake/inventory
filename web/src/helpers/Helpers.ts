import { Item, Slot, Inventory } from '../typings';

export const getItemImage = (itemName: string, imagePath: string): string => {
  return `${imagePath}${itemName}.png`;
};

export const calculateWeight = (items: Record<number, Slot>): number => {
  return Object.values(items).reduce((total, slot) => {
    return total + (slot.item ? slot.item.weight * slot.count : 0);
  }, 0);
};

export const canStackItem = (item1: Item, item2: Item): boolean => {
  return item1.name === item2.name && item1.type === 'item_standard';
};

export const getEmptySlot = (inventory: Inventory): number | null => {
  for (let i = 1; i <= inventory.slots; i++) {
    if (!inventory.items[i] || !inventory.items[i].item) {
      return i;
    }
  }
  return null;
};

export const formatItemName = (name: string): string => {
  return name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
};

export const getDurabilityColor = (durability: number, maxDurability: number): string => {
  const percentage = (durability / maxDurability) * 100;
  if (percentage > 75) return 'text-green-400';
  if (percentage > 50) return 'text-yellow-400';
  if (percentage > 25) return 'text-orange-400';
  return 'text-red-400';
};

export const getItemRarityColor = (rare: boolean): string => {
  return rare ? 'border-yellow-400' : 'border-gray-600';
};
