import { create } from 'zustand';

interface InventoryUIStore {
  isVisible: boolean;
  activeSlot: number | null;
  draggedItem: any;
  setVisible: (visible: boolean) => void;
  setActiveSlot: (slot: number | null) => void;
  setDraggedItem: (item: any) => void;
}

export const useInventoryUI = create<InventoryUIStore>((set) => ({
  isVisible: false,
  activeSlot: null,
  draggedItem: null,
  setVisible: (visible) => set({ isVisible: visible }),
  setActiveSlot: (slot) => set({ activeSlot: slot }),
  setDraggedItem: (item) => set({ draggedItem: item })
}));