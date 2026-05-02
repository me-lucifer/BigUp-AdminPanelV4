// Mock auth store — persists current admin in localStorage
// Dev swaps in real JWT/session later; UI doesn't care.

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const demoAdmins = {
  super_admin: {
    id: 1,
    name: 'Super Admin',
    email: 'super@bigup.test',
    role: 'super_admin',
    avatar_url: null,
  },
  admin: {
    id: 2,
    name: 'Kofi Mensah',
    email: 'admin@bigup.test',
    role: 'admin',
    avatar_url: null,
  },
  moderator: {
    id: 3,
    name: 'Aïssata Diallo',
    email: 'moderator@bigup.test',
    role: 'moderator',
    avatar_url: null,
  },
};

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      login: (role) => set({ user: demoAdmins[role] }),
      logout: () => set({ user: null }),
      switchRole: (role) => set({ user: demoAdmins[role] }),
    }),
    { name: 'bigup-admin-auth' }
  )
);
