import { create } from 'zustand';

interface LocationState {
    latitude: number | null;
    longitude: number | null;
    isLoading: boolean;
    error: string | null;
    permissionStatus: 'prompt' | 'granted' | 'denied' | null;
    requestLocation: () => Promise<void>;
    calculateDistance: (targetLat: number, targetLng: number) => number | null;
    clearError: () => void;
}

// Haversine formula to calculate distance between two points in km
const haversineDistance = (
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
): number => {
    const R = 6371; // Earth's radius in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
};

export const useLocationStore = create<LocationState>((set, get) => ({
    latitude: null,
    longitude: null,
    isLoading: false,
    error: null,
    permissionStatus: null,

    requestLocation: async () => {
        // Check if geolocation is supported
        if (!navigator.geolocation) {
            set({ error: 'Geolocation is not supported by your browser', isLoading: false });
            return;
        }

        set({ isLoading: true, error: null });

        try {
            // Check permission status
            if (navigator.permissions) {
                const permission = await navigator.permissions.query({ name: 'geolocation' });
                set({ permissionStatus: permission.state as 'prompt' | 'granted' | 'denied' });
            }

            // Request current position
            const position = await new Promise<GeolocationPosition>((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject, {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 300000, // 5 minutes cache
                });
            });

            set({
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                isLoading: false,
                error: null,
                permissionStatus: 'granted',
            });
        } catch (error) {
            const geoError = error as GeolocationPositionError;
            let errorMessage = 'Unable to retrieve your location';

            switch (geoError.code) {
                case geoError.PERMISSION_DENIED:
                    errorMessage = 'Location permission denied. Please enable location access in your browser settings.';
                    set({ permissionStatus: 'denied' });
                    break;
                case geoError.POSITION_UNAVAILABLE:
                    errorMessage = 'Location information is unavailable. Please try again.';
                    break;
                case geoError.TIMEOUT:
                    errorMessage = 'Location request timed out. Please try again.';
                    break;
            }

            set({ error: errorMessage, isLoading: false });
        }
    },

    calculateDistance: (targetLat: number, targetLng: number): number | null => {
        const { latitude, longitude } = get();
        if (latitude === null || longitude === null) {
            return null;
        }
        return haversineDistance(latitude, longitude, targetLat, targetLng);
    },

    clearError: () => set({ error: null }),
}));
