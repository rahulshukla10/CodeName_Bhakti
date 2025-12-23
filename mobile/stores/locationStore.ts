import { create } from 'zustand';
import * as Location from 'expo-location';

interface LocationState {
  location: { latitude: number; longitude: number } | null;
  permissionGranted: boolean;
  getCurrentLocation: () => Promise<void>;
  requestPermission: () => Promise<boolean>;
}

export const useLocationStore = create<LocationState>((set) => ({
  location: null,
  permissionGranted: false,

  requestPermission: async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    const granted = status === 'granted';
    set({ permissionGranted: granted });
    return granted;
  },

  getCurrentLocation: async () => {
    try {
      const hasPermission = await Location.requestForegroundPermissionsAsync();
      if (hasPermission.status !== 'granted') {
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      set({
        location: {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        },
        permissionGranted: true,
      });
    } catch (error) {
      console.error('Error getting location:', error);
    }
  },
}));

