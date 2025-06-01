import { create } from 'zustand';

interface TooltipState {
  isVisible: boolean;
  content?: string;
  x?: number;
  y?: number;
}

interface TooltipStore extends TooltipState {
  setTooltip: (tooltip: Partial<TooltipState>) => void;
  hideTooltip: () => void;
}

export const useTooltip = create<TooltipStore>((set) => ({
  isVisible: false,
  content: undefined,
  x: undefined,
  y: undefined,
  
  setTooltip: (tooltip) => set((state) => ({ ...state, ...tooltip })),
  
  hideTooltip: () => set({
    isVisible: false,
    content: undefined,
    x: undefined,
    y: undefined,
  }),
}));