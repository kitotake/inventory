import { create } from 'zustand';
import { Item } from '../typings';

interface ItemsStore {
  items: Record<string, Item>;
  setItems: (items: Record<string, Item>) => void;
  getItem: (name: string) => Item | undefined;
}

export const useItemsStore = create<ItemsStore>((set, get) => ({
  items: {},
  setItems: (items) => set({ items }),
  getItem: (name) => get().items[name]
}));