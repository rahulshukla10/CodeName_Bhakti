import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { MapView } from '../components/map';
import SearchAutocomplete from '../components/SearchAutocomplete';
import { useLocationStore } from '../stores/locationStore';
import { mandirsApi } from '../services/api';
import { searchNearbyTemples, calculateDistanceKm } from '../services/templeSearch';
import type { Mandir, MapMarker } from '../types/types';

interface SearchLocation {
  latitude: number;
  longitude: number;
  name: string;
}

export default function MandirsPage() {
  const { t } = useTranslation();
  const { latitude, longitude, isLoading: locationLoading, error: locationError, requestLocation, calculateDistance } = useLocationStore();

  const [mandirs, setMandirs] = useState<Mandir[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedMandirId, setSelectedMandirId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchLocation, setSearchLocation] = useState<SearchLocation | null>(null);
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [dataSource, setDataSource] = useState<'api' | 'osm'>('api');

  // Request location on mount
  useEffect(() => {
    if (!latitude && !longitude && !locationLoading) {
      requestLocation();
    }
  }, [latitude, longitude, locationLoading, requestLocation]);

  // Fetch nearby mandirs when location is available
  useEffect(() => {
    async function fetchMandirs() {
      // Use search location if available, otherwise use user location
      const searchLat = searchLocation?.latitude ?? latitude;
      const searchLng = searchLocation?.longitude ?? longitude;

      if (!searchLat || !searchLng) return;

      setIsLoading(true);
      setError(null);

      try {
        // First try our backend API
        const response = await mandirsApi.getNearby(searchLat, searchLng, 25);
        const mandirsWithDistance = (response.items || []).map((mandir: Mandir) => ({
          ...mandir,
          distance: calculateDistance(mandir.latitude, mandir.longitude),
        }));
        setMandirs(mandirsWithDistance);
        setDataSource('api');
      } catch (err) {
        console.error('Backend API failed, fetching from OpenStreetMap:', err);

        // Fallback to OpenStreetMap data
        try {
          const osmMandirs = await searchNearbyTemples(searchLat, searchLng, 15000); // 15km radius
          const mandirsWithDistance = osmMandirs.map((mandir) => ({
            ...mandir,
            distance: calculateDistanceKm(searchLat, searchLng, mandir.latitude, mandir.longitude),
          }));
          // Sort by distance
          mandirsWithDistance.sort((a, b) => (a.distance ?? 0) - (b.distance ?? 0));
          setMandirs(mandirsWithDistance);
          setDataSource('osm');

          if (mandirsWithDistance.length === 0) {
            setError('No temples found in this area. Try searching a different location.');
          }
        } catch (osmErr) {
          console.error('OSM fetch also failed:', osmErr);
          setError('Failed to load temples. Please try again.');
          setMandirs([]);
        }
      } finally {
        setIsLoading(false);
      }
    }

    fetchMandirs();
  }, [latitude, longitude, searchLocation, calculateDistance]);

  // Handle location selection from autocomplete
  const handleLocationSelect = useCallback((suggestion: { center: [number, number]; text: string; place_name: string }) => {
    const [lng, lat] = suggestion.center;
    setSearchLocation({
      latitude: lat,
      longitude: lng,
      name: suggestion.text,
    });
    // Clear text filter when selecting a location
    setSearchQuery('');
  }, []);

  // Convert mandirs to map markers
  const mapMarkers: MapMarker[] = mandirs.map((mandir) => ({
    id: mandir.id,
    latitude: mandir.latitude,
    longitude: mandir.longitude,
    type: 'mandir',
    title: mandir.name,
    subtitle: formatDistance(mandir.distance),
  }));

  const handleMarkerClick = useCallback((marker: MapMarker) => {
    setSelectedMandirId(marker.id);
  }, []);

  const filteredMandirs = mandirs.filter((mandir) =>
    mandir.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mandir.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mandir.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedMandir = mandirs.find((m) => m.id === selectedMandirId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-amber-500 text-white p-6 shadow-lg">
        <h1 className="text-3xl font-bold mb-2">🛕 {t('mandirs.title', 'Nearby Mandirs')}</h1>
        <p className="text-orange-100">{t('mandirs.subtitle', 'Discover temples and spiritual places near you')}</p>
        {searchLocation && (
          <div className="mt-2 flex items-center gap-2">
            <span className="text-sm bg-white/20 px-3 py-1 rounded-full">
              📍 Searching near: {searchLocation.name}
            </span>
            <button
              onClick={() => setSearchLocation(null)}
              className="text-sm bg-white/20 hover:bg-white/30 px-2 py-1 rounded-full transition-colors"
            >
              ✕ Clear
            </button>
          </div>
        )}
        {dataSource === 'osm' && mandirs.length > 0 && (
          <div className="mt-2">
            <span className="text-xs bg-green-500/30 px-3 py-1 rounded-full">
              🗺️ Real temples from OpenStreetMap
            </span>
          </div>
        )}
      </div>

      {/* Search and Controls */}
      <div className="p-4 bg-white shadow-sm sticky top-0 z-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4">
          <SearchAutocomplete
            placeholder={t('mandirs.searchPlaceholder', 'Search temples by name or location...')}
            onSelect={handleLocationSelect}
            onTextChange={setSearchQuery}
            className="flex-1"
            country="in"
          />

          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('map')}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${viewMode === 'map'
                ? 'bg-orange-500 text-white shadow-lg'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
            >
              🗺️ Map
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${viewMode === 'list'
                ? 'bg-orange-500 text-white shadow-lg'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
            >
              📋 List
            </button>
          </div>
        </div>
      </div>

      {/* Location Error */}
      {locationError && (
        <div className="max-w-7xl mx-auto p-4">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
            <span className="text-2xl">📍</span>
            <div>
              <p className="font-medium text-amber-800">{locationError}</p>
              <button
                onClick={requestLocation}
                className="mt-2 text-orange-600 hover:text-orange-700 font-medium"
              >
                Try Again →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-4">
        {locationLoading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin text-4xl mb-4">🛕</div>
            <p className="text-gray-600">Getting your location...</p>
          </div>
        )}

        {!locationLoading && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Map Section */}
            <div className={`${viewMode === 'map' ? 'lg:col-span-2' : 'hidden lg:block lg:col-span-2'}`}>
              <MapView
                markers={mapMarkers}
                onMarkerClick={handleMarkerClick}
                selectedMarkerId={selectedMandirId || undefined}
                height="600px"
              />
            </div>

            {/* List Section */}
            <div className={`${viewMode === 'list' ? 'lg:col-span-3' : ''} space-y-4`}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-800">
                  {filteredMandirs.length} {t('mandirs.found', 'Mandirs Found')}
                </h2>
              </div>

              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-white rounded-xl p-4 shadow-sm animate-pulse">
                      <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
                      <div className="h-4 bg-gray-100 rounded w-1/2"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={`space-y-4 ${viewMode === 'list' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4' : ''}`}>
                  {filteredMandirs.map((mandir) => (
                    <MandirCard
                      key={mandir.id}
                      mandir={mandir}
                      isSelected={mandir.id === selectedMandirId}
                      onClick={() => setSelectedMandirId(mandir.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Selected Mandir Detail Modal/Sidebar */}
      {selectedMandir && (
        <MandirDetail
          mandir={selectedMandir}
          onClose={() => setSelectedMandirId(null)}
        />
      )}
    </div>
  );
}

// Mandir Card Component
interface MandirCardProps {
  mandir: Mandir;
  isSelected: boolean;
  onClick: () => void;
}

function MandirCard({ mandir, isSelected, onClick }: MandirCardProps) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl p-4 shadow-sm hover:shadow-lg transition-all cursor-pointer border-2 ${isSelected ? 'border-orange-500 shadow-orange-100' : 'border-transparent'
        }`}
    >
      <div className="flex gap-4">
        <div className="w-20 h-20 bg-gradient-to-br from-orange-100 to-amber-100 rounded-lg flex items-center justify-center text-3xl shrink-0">
          🛕
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-800 truncate">{mandir.name}</h3>
          <p className="text-sm text-gray-500 truncate mt-1">{mandir.address}</p>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">
              📍 {formatDistance(mandir.distance)}
            </span>
            {mandir.isVerified && (
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                ✓ Verified
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Mandir Detail Component
interface MandirDetailProps {
  mandir: Mandir;
  onClose: () => void;
}

function MandirDetail({ mandir, onClose }: MandirDetailProps) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto shadow-2xl">
        {/* Header Image */}
        <div className="h-48 bg-gradient-to-br from-orange-400 to-amber-500 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all"
          >
            ✕
          </button>
          <div className="absolute bottom-4 left-4 text-white">
            <h2 className="text-2xl font-bold">{mandir.name}</h2>
            <p className="text-orange-100">{mandir.city}, {mandir.state}</p>
          </div>
        </div>

        {/* Details */}
        <div className="p-6 space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📍</span>
            <div>
              <p className="text-sm text-gray-500">Distance</p>
              <p className="font-semibold">{formatDistance(mandir.distance)}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl">🏠</span>
            <div>
              <p className="text-sm text-gray-500">Address</p>
              <p className="font-medium">{mandir.address}</p>
              <p className="text-gray-600">{mandir.city}, {mandir.state} - {mandir.pincode}</p>
            </div>
          </div>

          {mandir.timings && (
            <div className="flex items-center gap-3">
              <span className="text-2xl">🕐</span>
              <div>
                <p className="text-sm text-gray-500">Timings</p>
                <p className="font-medium">{mandir.timings}</p>
              </div>
            </div>
          )}

          {mandir.contactPhone && (
            <div className="flex items-center gap-3">
              <span className="text-2xl">📞</span>
              <div>
                <p className="text-sm text-gray-500">Contact</p>
                <a href={`tel:${mandir.contactPhone}`} className="font-medium text-orange-600">
                  {mandir.contactPhone}
                </a>
              </div>
            </div>
          )}

          {mandir.description && (
            <div className="pt-4 border-t">
              <p className="text-gray-600">{mandir.description}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${mandir.latitude},${mandir.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white py-3 rounded-xl font-medium text-center hover:shadow-lg transition-all"
            >
              🗺️ Get Directions
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper function to format distance
function formatDistance(distance: number | null | undefined): string {
  if (distance === null || distance === undefined) return 'N/A';
  if (distance < 1) return `${Math.round(distance * 1000)}m`;
  return `${distance.toFixed(1)} km`;
}

// Mock data for demo when API is unavailable
function getMockMandirs(_locationName?: string): Mandir[] {
  return [
    {
      id: '1',
      name: 'ISKCON Temple',
      description: 'International Society for Krishna Consciousness temple with beautiful architecture.',
      address: 'Hare Krishna Road',
      city: 'Delhi',
      state: 'Delhi',
      pincode: '110044',
      latitude: 28.6544,
      longitude: 77.2558,
      timings: '4:30 AM - 9:00 PM',
      isVerified: true,
      createdAt: new Date().toISOString(),
      distance: 2.5,
    },
    {
      id: '2',
      name: 'Akshardham Temple',
      description: 'Magnificent temple showcasing Indian culture and spirituality.',
      address: 'Noida Mor, Pandav Nagar',
      city: 'Delhi',
      state: 'Delhi',
      pincode: '110092',
      latitude: 28.6127,
      longitude: 77.2773,
      timings: '9:30 AM - 6:30 PM',
      isVerified: true,
      createdAt: new Date().toISOString(),
      distance: 5.8,
    },
    {
      id: '3',
      name: 'Gurudwara Bangla Sahib',
      description: 'One of the most prominent Sikh gurdwaras in Delhi.',
      address: 'Ashoka Road, Connaught Place',
      city: 'Delhi',
      state: 'Delhi',
      pincode: '110001',
      latitude: 28.6264,
      longitude: 77.2090,
      timings: 'Open 24 hours',
      isVerified: true,
      createdAt: new Date().toISOString(),
      distance: 3.2,
    },
  ];
}
