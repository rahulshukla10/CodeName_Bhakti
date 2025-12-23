import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { MapView } from '../components/map';
import { useLocationStore } from '../stores/locationStore';
import { eventsApi } from '../services/api';
import type { Event, MapMarker, EventType } from '../types/types';

// Event type colors and icons
const eventTypeConfig: Record<EventType, { icon: string; color: string; bgColor: string }> = {
  Langar: { icon: '🍽️', color: 'text-amber-700', bgColor: 'bg-amber-100' },
  Bhajan: { icon: '🎵', color: 'text-purple-700', bgColor: 'bg-purple-100' },
  Aarti: { icon: '🪔', color: 'text-orange-700', bgColor: 'bg-orange-100' },
  Kirtan: { icon: '🎶', color: 'text-pink-700', bgColor: 'bg-pink-100' },
  Satsang: { icon: '🙏', color: 'text-blue-700', bgColor: 'bg-blue-100' },
  Festival: { icon: '🎉', color: 'text-red-700', bgColor: 'bg-red-100' },
  Other: { icon: '📅', color: 'text-gray-700', bgColor: 'bg-gray-100' },
};

export default function EventsPage() {
  const { t } = useTranslation();
  const { latitude, longitude, isLoading: locationLoading, error: locationError, requestLocation, calculateDistance } = useLocationStore();

  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<EventType | 'All'>('All');
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');

  // Request location on mount
  useEffect(() => {
    if (!latitude && !longitude && !locationLoading) {
      requestLocation();
    }
  }, [latitude, longitude, locationLoading, requestLocation]);

  // Fetch nearby events when location is available
  useEffect(() => {
    async function fetchEvents() {
      if (!latitude || !longitude) return;

      setIsLoading(true);
      setError(null);

      try {
        const response = await eventsApi.getNearby(latitude, longitude, 25);
        const eventsWithDistance = (response.items || []).map((event: Event) => ({
          ...event,
          distance: calculateDistance(event.latitude, event.longitude),
        }));
        setEvents(eventsWithDistance);
      } catch (err) {
        console.error('Failed to fetch events:', err);
        setError('Failed to load nearby events. Please try again.');
        // Set mock data for demo
        setEvents(getMockEvents());
      } finally {
        setIsLoading(false);
      }
    }

    fetchEvents();
  }, [latitude, longitude, calculateDistance]);

  // Filter events by type
  const filteredEvents = filterType === 'All'
    ? events
    : events.filter((e) => e.eventType === filterType);

  // Convert events to map markers
  const mapMarkers: MapMarker[] = filteredEvents.map((event) => ({
    id: event.id,
    latitude: event.latitude,
    longitude: event.longitude,
    type: 'event',
    title: event.title,
    subtitle: `${event.eventType} • ${formatDistance(event.distance)}`,
  }));

  const handleMarkerClick = useCallback((marker: MapMarker) => {
    setSelectedEventId(marker.id);
  }, []);

  const selectedEvent = events.find((e) => e.id === selectedEventId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-violet-500 text-white p-6 shadow-lg">
        <h1 className="text-3xl font-bold mb-2">📅 {t('events.title', 'Upcoming Events')}</h1>
        <p className="text-purple-100">{t('events.subtitle', 'Discover spiritual events and gatherings near you')}</p>
      </div>

      {/* Filter and Controls */}
      <div className="p-4 bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4">
          {/* Event Type Filter */}
          <div className="flex-1 flex gap-2 overflow-x-auto pb-2 md:pb-0">
            <FilterButton
              active={filterType === 'All'}
              onClick={() => setFilterType('All')}
              icon="✨"
              label="All"
            />
            {(Object.keys(eventTypeConfig) as EventType[]).map((type) => (
              <FilterButton
                key={type}
                active={filterType === type}
                onClick={() => setFilterType(type)}
                icon={eventTypeConfig[type].icon}
                label={type}
              />
            ))}
          </div>

          {/* View Toggle */}
          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => setViewMode('map')}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${viewMode === 'map'
                  ? 'bg-purple-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
            >
              🗺️ Map
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${viewMode === 'list'
                  ? 'bg-purple-500 text-white shadow-lg'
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
          <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 flex items-start gap-3">
            <span className="text-2xl">📍</span>
            <div>
              <p className="font-medium text-purple-800">{locationError}</p>
              <button
                onClick={requestLocation}
                className="mt-2 text-purple-600 hover:text-purple-700 font-medium"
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
            <div className="inline-block animate-spin text-4xl mb-4">📅</div>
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
                selectedMarkerId={selectedEventId || undefined}
                height="600px"
              />
            </div>

            {/* List Section */}
            <div className={`${viewMode === 'list' ? 'lg:col-span-3' : ''} space-y-4`}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-800">
                  {filteredEvents.length} {t('events.found', 'Events Found')}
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
                  {filteredEvents.map((event) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      isSelected={event.id === selectedEventId}
                      onClick={() => setSelectedEventId(event.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Selected Event Detail Modal */}
      {selectedEvent && (
        <EventDetail
          event={selectedEvent}
          onClose={() => setSelectedEventId(null)}
        />
      )}
    </div>
  );
}

// Filter Button Component
interface FilterButtonProps {
  active: boolean;
  onClick: () => void;
  icon: string;
  label: string;
}

function FilterButton({ active, onClick, icon, label }: FilterButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-all ${active
          ? 'bg-purple-500 text-white shadow-md'
          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
    >
      {icon} {label}
    </button>
  );
}

// Event Card Component
interface EventCardProps {
  event: Event;
  isSelected: boolean;
  onClick: () => void;
}

function EventCard({ event, isSelected, onClick }: EventCardProps) {
  const config = eventTypeConfig[event.eventType] || eventTypeConfig.Other;
  const eventDate = new Date(event.startDate);

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl p-4 shadow-sm hover:shadow-lg transition-all cursor-pointer border-2 ${isSelected ? 'border-purple-500 shadow-purple-100' : 'border-transparent'
        }`}
    >
      <div className="flex gap-4">
        <div className={`w-20 h-20 ${config.bgColor} rounded-lg flex flex-col items-center justify-center shrink-0`}>
          <span className="text-2xl">{config.icon}</span>
          <span className={`text-xs font-medium ${config.color} mt-1`}>{event.eventType}</span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-800 truncate">{event.title}</h3>
          <p className="text-sm text-gray-500 truncate mt-1">🛕 {event.mandirName}</p>
          <div className="flex items-center gap-3 mt-2 flex-wrap">
            <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
              📅 {formatDate(eventDate)}
            </span>
            <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
              📍 {formatDistance(event.distance)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Event Detail Component
interface EventDetailProps {
  event: Event;
  onClose: () => void;
}

function EventDetail({ event, onClose }: EventDetailProps) {
  const config = eventTypeConfig[event.eventType] || eventTypeConfig.Other;
  const startDate = new Date(event.startDate);
  const endDate = new Date(event.endDate);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className={`p-6 ${config.bgColor} relative`}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-white/50 backdrop-blur rounded-full flex items-center justify-center hover:bg-white/70 transition-all"
          >
            ✕
          </button>
          <div className="flex items-center gap-4">
            <span className="text-5xl">{config.icon}</span>
            <div>
              <span className={`text-sm font-medium ${config.color} bg-white/50 px-3 py-1 rounded-full`}>
                {event.eventType}
              </span>
              <h2 className="text-2xl font-bold text-gray-800 mt-2">{event.title}</h2>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="p-6 space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🛕</span>
            <div>
              <p className="text-sm text-gray-500">Mandir</p>
              <p className="font-semibold">{event.mandirName}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl">📅</span>
            <div>
              <p className="text-sm text-gray-500">Date & Time</p>
              <p className="font-medium">{formatDate(startDate)} - {formatDate(endDate)}</p>
              <p className="text-gray-600">{formatTime(startDate)} - {formatTime(endDate)}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl">📍</span>
            <div>
              <p className="text-sm text-gray-500">Distance</p>
              <p className="font-semibold">{formatDistance(event.distance)}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl">🏠</span>
            <div>
              <p className="text-sm text-gray-500">Address</p>
              <p className="font-medium">{event.address}</p>
            </div>
          </div>

          {event.isRecurring && (
            <div className="flex items-center gap-3">
              <span className="text-2xl">🔄</span>
              <div>
                <p className="text-sm text-gray-500">Recurring Event</p>
                <p className="font-medium">{event.recurringPattern || 'Yes'}</p>
              </div>
            </div>
          )}

          {event.description && (
            <div className="pt-4 border-t">
              <p className="text-gray-600">{event.description}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${event.latitude},${event.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-gradient-to-r from-purple-500 to-violet-500 text-white py-3 rounded-xl font-medium text-center hover:shadow-lg transition-all"
            >
              🗺️ Get Directions
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper functions
function formatDistance(distance: number | null | undefined): string {
  if (distance === null || distance === undefined) return 'N/A';
  if (distance < 1) return `${Math.round(distance * 1000)}m`;
  return `${distance.toFixed(1)} km`;
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

// Mock data for demo
function getMockEvents(): Event[] {
  const now = new Date();
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  return [
    {
      id: '1',
      mandirId: '1',
      mandirName: 'ISKCON Temple',
      title: 'Sunday Feast & Kirtan',
      description: 'Join us for a beautiful kirtan session followed by prasadam feast.',
      eventType: 'Kirtan',
      startDate: tomorrow.toISOString(),
      endDate: new Date(tomorrow.getTime() + 3 * 60 * 60 * 1000).toISOString(),
      latitude: 28.6544,
      longitude: 77.2558,
      address: 'Hare Krishna Road, Delhi',
      isRecurring: true,
      recurringPattern: 'Every Sunday',
      distance: 2.5,
    },
    {
      id: '2',
      mandirId: '2',
      mandirName: 'Akshardham Temple',
      title: 'Evening Aarti',
      description: 'Experience the divine evening aarti with hundreds of devotees.',
      eventType: 'Aarti',
      startDate: new Date(now.setHours(18, 0, 0)).toISOString(),
      endDate: new Date(now.setHours(19, 0, 0)).toISOString(),
      latitude: 28.6127,
      longitude: 77.2773,
      address: 'Pandav Nagar, Delhi',
      isRecurring: true,
      recurringPattern: 'Daily',
      distance: 5.8,
    },
    {
      id: '3',
      mandirId: '3',
      mandirName: 'Gurudwara Bangla Sahib',
      title: 'Langar Seva',
      description: 'Free community kitchen serving meals to all visitors.',
      eventType: 'Langar',
      startDate: now.toISOString(),
      endDate: new Date(now.getTime() + 12 * 60 * 60 * 1000).toISOString(),
      latitude: 28.6264,
      longitude: 77.2090,
      address: 'Connaught Place, Delhi',
      isRecurring: true,
      recurringPattern: 'Daily, 24 hours',
      distance: 3.2,
    },
    {
      id: '4',
      mandirId: '1',
      mandirName: 'ISKCON Temple',
      title: 'Janmashtami Festival',
      description: 'Grand celebration of Lord Krishna\'s birthday with special abhishek, bhajans, and prasadam.',
      eventType: 'Festival',
      startDate: nextWeek.toISOString(),
      endDate: new Date(nextWeek.getTime() + 24 * 60 * 60 * 1000).toISOString(),
      latitude: 28.6544,
      longitude: 77.2558,
      address: 'Hare Krishna Road, Delhi',
      isRecurring: false,
      distance: 2.5,
    },
  ];
}
