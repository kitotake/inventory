import { fetchNui } from '../utils/fetchNui';

export const onDrop = async (dragItem: any, dropResult: any) => {
  try {
    await fetchNui('moveItem', {
      fromSlot: dragItem.slot,
      fromInventory: dragItem.inventory,
      toSlot: dropResult.slot,
      toInventory: dropResult.inventory
    });
  } catch (error) {
    console.error('Erreur lors du drop:', error);
  }
};