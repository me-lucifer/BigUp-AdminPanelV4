import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useLocaleStore = create(
  persist(
    (set) => ({
      locale: 'fr',
      setLocale: (locale) => set({ locale }),
      toggle: () => set((s) => ({ locale: s.locale === 'fr' ? 'en' : 'fr' })),
    }),
    { name: 'bigup-admin-locale' }
  )
);
