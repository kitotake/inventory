import { create } from 'zustand';

interface ContextMenuStore {
  isVisible: boolean;
  x: number;
  y: number;
  item: any;
  slot: number;
  inventory: string;
  setContextMenu: (data: {
    isVisible: boolean;
    x?: number;
    y?: number;
    item?: any;
    slot?: number;
    inventory?: string;
  }) => void;
}

export const useContextMenu = create<ContextMenuStore>((set) => ({
  isVisible: false,
  x: 0,
  y: 0,
  item: null,
  slot: 0,
  inventory: '',
  setContextMenu: (data) => set(data)
}));
