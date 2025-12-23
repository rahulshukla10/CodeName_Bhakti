import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authApi } from '../services/api';

interface AuthState {
  token: string | null;
  refreshToken: string | null;
  user: any | null;
  phoneNumber: string;
  isAuthenticated: boolean;
  sendOtp: (phoneNumber: string) => Promise<void>;
  verifyOtp: (phoneNumber: string, otp: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuthState: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  refreshToken: null,
  user: null,
  phoneNumber: '',
  isAuthenticated: false,

  sendOtp: async (phoneNumber: string) => {
    await authApi.sendOtp(phoneNumber);
    set({ phoneNumber });
  },

  verifyOtp: async (phoneNumber: string, otp: string) => {
    const response = await authApi.verifyOtp(phoneNumber, otp);
    await AsyncStorage.setItem('token', response.token);
    await AsyncStorage.setItem('refreshToken', response.refreshToken);
    set({
      token: response.token,
      refreshToken: response.refreshToken,
      user: response.user,
      isAuthenticated: true,
      phoneNumber,
    });
  },

  logout: async () => {
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('refreshToken');
    set({
      token: null,
      refreshToken: null,
      user: null,
      isAuthenticated: false,
      phoneNumber: '',
    });
  },

  checkAuthState: async () => {
    const token = await AsyncStorage.getItem('token');
    const refreshToken = await AsyncStorage.getItem('refreshToken');
    if (token && refreshToken) {
      set({ token, refreshToken, isAuthenticated: true });
    }
  },
}));

