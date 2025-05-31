import { create } from 'zustand';

interface ImagePathStore {
  imagePath: string;
  setImagePath: (path: string) => void;
}

export const useImagePath = create<ImagePathStore>((set) => ({
  imagePath: 'nui://inventory/web/images/',
  setImagePath: (path) => set({ imagePath: path })
}));