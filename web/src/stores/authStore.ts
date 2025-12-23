import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { authApi } from '../services/api';

interface User {
  id: string;
  fullName: string;
  phoneNumber: string;
  email?: string;
  preferredLanguage: string;
  profileImageUrl?: string;
}

interface AuthState {
  token: string | null;
  refreshToken: string | null;
  user: User | null;
  isAuthenticated: boolean;
  login: (phoneNumber: string, otp: string, fullName?: string) => Promise<void>;
  logout: () => Promise<void>;
  sendOtp: (phoneNumber: string) => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      refreshToken: null,
      user: null,
      isAuthenticated: false,

      sendOtp: async (phoneNumber: string) => {
        await authApi.sendOtp(phoneNumber);
      },

      login: async (phoneNumber: string, otp: string, fullName?: string) => {
        const response = await authApi.verifyOtp(phoneNumber, otp, fullName);
        set({
          token: response.token,
          refreshToken: response.refreshToken,
          user: response.user,
          isAuthenticated: true,
        });
      },

      logout: async () => {
        set({
          token: null,
          refreshToken: null,
          user: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

