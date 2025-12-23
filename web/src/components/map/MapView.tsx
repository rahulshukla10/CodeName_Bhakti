import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { useLocationStore } from '../../stores/locationStore';
import type { MapMarker } from '../../types/types';

// Get Mapbox token from environment
const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN || '';

interface MapViewProps {
    markers?: MapMarker[];
    onMarkerClick?: (marker: MapMarker) => void;
    selectedMarkerId?: string;
    height?: string;
    showUserLocation?: boolean;
    defaultCenter?: [number, number]; // [lng, lat]
    defaultZoom?: number;
}

export default function MapView({
    markers = [],
    onMarkerClick,
    selectedMarkerId,
    height = '400px',
    showUserLocation = true,
    defaultCenter = [78.9629, 20.5937], // Default to India center
    defaultZoom = 5,
}: MapViewProps) {
    const mapContainer = useRef<HTMLDivElement>(null);
    const map = useRef<mapboxgl.Map | null>(null);
    const markersRef = useRef<mapboxgl.Marker[]>([]);
    const userMarkerRef = useRef<mapboxgl.Marker | null>(null);

    const { latitude, longitude, requestLocation } = useLocationStore();
    const [mapLoaded, setMapLoaded] = useState(false);

    // Initialize map
    useEffect(() => {
        if (!mapContainer.current || !MAPBOX_TOKEN) return;

        mapboxgl.accessToken = MAPBOX_TOKEN;

        map.current = new mapboxgl.Map({
            container: mapContainer.current,
            style: 'mapbox://styles/mapbox/streets-v12',
            center: defaultCenter,
            zoom: defaultZoom,
        });

        map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');
        map.current.addControl(
            new mapboxgl.GeolocateControl({
                positionOptions: { enableHighAccuracy: true },
                trackUserLocation: true,
                showUserHeading: true,
            }),
            'top-right'
        );

        map.current.on('load', () => {
            setMapLoaded(true);
        });

        return () => {
            map.current?.remove();
        };
    }, []);

    // Request user location
    useEffect(() => {
        if (showUserLocation && !latitude && !longitude) {
            requestLocation();
        }
    }, [showUserLocation, latitude, longitude, requestLocation]);

    // Center map on user location when available
    useEffect(() => {
        if (map.current && latitude && longitude && mapLoaded) {
            map.current.flyTo({
                center: [longitude, latitude],
                zoom: 12,
                duration: 1500,
            });

            // Add/update user marker
            if (userMarkerRef.current) {
                userMarkerRef.current.setLngLat([longitude, latitude]);
            } else {
                const userEl = document.createElement('div');
                userEl.className = 'user-location-marker';
                userEl.innerHTML = `
          <div style="
            width: 20px;
            height: 20px;
            background: #4285F4;
            border: 3px solid white;
            border-radius: 50%;
            box-shadow: 0 2px 6px rgba(0,0,0,0.3);
          "></div>
        `;

                userMarkerRef.current = new mapboxgl.Marker({ element: userEl })
                    .setLngLat([longitude, latitude])
                    .addTo(map.current);
            }
        }
    }, [latitude, longitude, mapLoaded]);

    // Update markers
    useEffect(() => {
        if (!map.current || !mapLoaded) return;

        // Clear existing markers
        markersRef.current.forEach((marker) => marker.remove());
        markersRef.current = [];

        // Add new markers
        markers.forEach((markerData) => {
            const el = document.createElement('div');
            el.className = 'custom-marker';

            const isSelected = markerData.id === selectedMarkerId;
            const bgColor = markerData.type === 'mandir' ? '#FF6B35' : '#8B5CF6';
            const icon = markerData.type === 'mandir' ? '🛕' : '📅';

            el.innerHTML = `
        <div style="
          width: ${isSelected ? '44px' : '36px'};
          height: ${isSelected ? '44px' : '36px'};
          background: ${bgColor};
          border: 3px solid ${isSelected ? '#FFD700' : 'white'};
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 3px 8px rgba(0,0,0,0.3);
          transition: all 0.2s ease;
          font-size: ${isSelected ? '20px' : '16px'};
        ">
          ${icon}
        </div>
      `;

            el.addEventListener('click', () => {
                onMarkerClick?.(markerData);
            });

            const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(`
        <div style="padding: 8px; max-width: 200px;">
          <strong style="font-size: 14px; color: #1F2937;">${markerData.title}</strong>
          ${markerData.subtitle ? `<p style="font-size: 12px; color: #6B7280; margin-top: 4px;">${markerData.subtitle}</p>` : ''}
        </div>
      `);

            const marker = new mapboxgl.Marker({ element: el })
                .setLngLat([markerData.longitude, markerData.latitude])
                .setPopup(popup)
                .addTo(map.current!);

            markersRef.current.push(marker);
        });

        // Fit bounds if there are markers
        if (markers.length > 0) {
            const bounds = new mapboxgl.LngLatBounds();

            markers.forEach((m) => {
                bounds.extend([m.longitude, m.latitude]);
            });

            if (latitude && longitude) {
                bounds.extend([longitude, latitude]);
            }

            map.current.fitBounds(bounds, {
                padding: { top: 50, bottom: 50, left: 50, right: 50 },
                maxZoom: 14,
            });
        }
    }, [markers, selectedMarkerId, mapLoaded, latitude, longitude, onMarkerClick]);

    if (!MAPBOX_TOKEN) {
        return (
            <div
                style={{ height }}
                className="bg-gray-100 rounded-xl flex items-center justify-center"
            >
                <div className="text-center p-6">
                    <p className="text-gray-600 mb-2">⚠️ Mapbox token not configured</p>
                    <p className="text-sm text-gray-500">
                        Add <code className="bg-gray-200 px-2 py-1 rounded">VITE_MAPBOX_TOKEN</code> to your .env file
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="relative rounded-xl overflow-hidden shadow-lg">
            <div ref={mapContainer} style={{ height }} className="w-full" />
        </div>
    );
}
