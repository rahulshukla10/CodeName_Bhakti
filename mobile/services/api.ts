import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  sendOtp: async (phoneNumber: string) => {
    const response = await apiClient.post('/auth/send-otp', { phoneNumber });
    return response.data;
  },
  verifyOtp: async (phoneNumber: string, otp: string, fullName?: string) => {
    const response = await apiClient.post('/auth/verify-otp', { phoneNumber, otp, fullName });
    return response.data;
  },
  refreshToken: async (refreshToken: string) => {
    const response = await apiClient.post('/auth/refresh-token', null, {
      headers: { Authorization: `Bearer ${refreshToken}` },
    });
    return response.data;
  },
};

export const mandirsApi = {
  getNearby: async (latitude: number, longitude: number, radiusKm = 10, page = 1, pageSize = 20) => {
    const response = await apiClient.get('/mandirs/nearby', {
      params: { latitude, longitude, radiusKm, page, pageSize },
    });
    return response.data;
  },
  search: async (query?: string, city?: string) => {
    const response = await apiClient.get('/mandirs/search', { params: { query, city } });
    return response.data;
  },
  getDetails: async (mandirId: string) => {
    const response = await apiClient.get(`/mandirs/${mandirId}`);
    return response.data;
  },
};

export default apiClient;

