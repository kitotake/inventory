import { create } from 'zustand';

interface LocaleStore {
  locale: Record<string, string>;
  setLocale: (locale: Record<string, string>) => void;
  t: (key: string, ...args: any[]) => string;
}

export const useLocale = create<LocaleStore>((set, get) => ({
  locale: {},
  setLocale: (locale) => set({ locale }),
  t: (key, ...args) => {
    const { locale } = get();
    let translation = locale[key] || key;
    args.forEach((arg, index) => {
      translation = translation.replace(`{${index}}`, arg);
    });
    return translation;
  }
}));