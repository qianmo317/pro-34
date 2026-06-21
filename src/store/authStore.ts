import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types';
import { DEMO_USERS } from '@/utils/constants';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: async (username, password) => {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const found = DEMO_USERS.find(
          (u) => u.username === username && u.password === password
        );
        if (found) {
          const { password: _, ...userData } = found;
          set({ user: userData as User, isAuthenticated: true });
          return true;
        }
        return false;
      },
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
    }),
    {
      name: 'royal-palace-auth',
    }
  )
);
