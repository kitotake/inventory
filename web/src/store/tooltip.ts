import { create } from 'zustand';

interface TooltipStore {
  isVisible: boolean;
  content: string;
  x: number;
  y: number;
  setTooltip: (data: {
    isVisible: boolean;
    content?: string;
    x?: number;
    y?: number;
  }) => void;
}

export const useTooltip = create<TooltipStore>((set) => ({
  isVisible: false,
  content: '',
  x: 0,
  y: 0,
  setTooltip: (data) => set(data)
}));