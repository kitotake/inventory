import { create } from 'zustand';
import { InventoryState, Inventory, Item, Slot } from '../typings';

interface InventoryStore extends InventoryState {
  setLeftInventory: (inventory: Inventory) => void;
  setRightInventory: (inventory: Inventory) => void;
  setItemsList: (items: Record<string, Item>) => void;
  setHotbar: (hotbar: Record<number, Slot>) => void;
  setBusy: (busy: boolean) => void;
  setShiftPressed: (pressed: boolean) => void;
  updateSlot: (inventory: string, slot: number, data: Partial<Slot>) => void;
  moveItem: (from: { inventory: string; slot: number }, to: { inventory: string; slot: number }) => void;
}

export const useInventoryStore = create<InventoryStore>((set, get) => ({
  leftInventory: {} as Inventory,
  rightInventory: {} as Inventory,
  itemsList: {},
  hotbar: {},
  isBusy: false,
  shiftPressed: false,
  leftWeight: 0,
  rightWeight: 0,
  
  setLeftInventory: (inventory) => set({ leftInventory: inventory }),
  setRightInventory: (inventory) => set({ rightInventory: inventory }),
  setItemsList: (items) => set({ itemsList: items }),
  setHotbar: (hotbar) => set({ hotbar }),
  setBusy: (busy) => set({ isBusy: busy }),
  setShiftPressed: (pressed) => set({ shiftPressed: pressed }),
  
  updateSlot: (inventory, slot, data) => {
    const state = get();
    if (inventory === 'player') {
      set({
        leftInventory: {
          ...state.leftInventory,
          items: {
            ...state.leftInventory.items,
            [slot]: { ...state.leftInventory.items[slot], ...data }
          }
        }
      });
    } else {
      set({
        rightInventory: {
          ...state.rightInventory,
          items: {
            ...state.rightInventory.items,
            [slot]: { ...state.rightInventory.items[slot], ...data }
          }
        }
      });
    }
  },

  moveItem: (from, to) => {
    // Implémentation du déplacement d'items
    console.log('Moving item from', from, 'to', to);
  }
}));