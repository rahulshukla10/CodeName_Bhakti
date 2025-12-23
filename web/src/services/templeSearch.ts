import type { Mandir } from '../types/types';

const OVERPASS_API_URL = 'https://overpass-api.de/api/interpreter';

interface OverpassElement {
    type: string;
    id: number;
    lat?: number;
    lon?: number;
    center?: { lat: number; lon: number };
    tags?: {
        name?: string;
        'name:en'?: string;
        amenity?: string;
        religion?: string;
        denomination?: string;
        'addr:street'?: string;
        'addr:city'?: string;
        'addr:state'?: string;
        'addr:postcode'?: string;
        opening_hours?: string;
        phone?: string;
        website?: string;
        description?: string;
    };
}

interface OverpassResponse {
    elements: OverpassElement[];
}

/**
 * Search for temples/mandirs near a location using OpenStreetMap Overpass API
 * This provides real temple data from map data
 */
export async function searchNearbyTemples(
    latitude: number,
    longitude: number,
    radiusMeters: number = 10000 // 10km default
): Promise<Mandir[]> {
    // Overpass QL query for temples and religious places
    const query = `
    [out:json][timeout:25];
    (
      // Hindu temples
      node["amenity"="place_of_worship"]["religion"="hindu"](around:${radiusMeters},${latitude},${longitude});
      way["amenity"="place_of_worship"]["religion"="hindu"](around:${radiusMeters},${latitude},${longitude});
      
      // Generic temples
      node["building"="temple"](around:${radiusMeters},${latitude},${longitude});
      way["building"="temple"](around:${radiusMeters},${latitude},${longitude});
      
      // Sikh Gurudwaras
      node["amenity"="place_of_worship"]["religion"="sikh"](around:${radiusMeters},${latitude},${longitude});
      way["amenity"="place_of_worship"]["religion"="sikh"](around:${radiusMeters},${latitude},${longitude});
      
      // Jain temples
      node["amenity"="place_of_worship"]["religion"="jain"](around:${radiusMeters},${latitude},${longitude});
      way["amenity"="place_of_worship"]["religion"="jain"](around:${radiusMeters},${latitude},${longitude});
    );
    out center;
  `;

    try {
        const response = await fetch(OVERPASS_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `data=${encodeURIComponent(query)}`,
        });

        if (!response.ok) {
            throw new Error(`Overpass API error: ${response.status}`);
        }

        const data: OverpassResponse = await response.json();

        // Convert Overpass elements to Mandir format
        const mandirs: Mandir[] = data.elements
            .filter((el) => {
                // Get coordinates (nodes have lat/lon, ways have center)
                const lat = el.lat ?? el.center?.lat;
                const lon = el.lon ?? el.center?.lon;
                return lat && lon && el.tags?.name;
            })
            .map((el, index) => {
                const lat = el.lat ?? el.center?.lat ?? 0;
                const lon = el.lon ?? el.center?.lon ?? 0;
                const tags = el.tags || {};

                // Determine the religion/type for display
                let religionLabel = '';
                if (tags.religion === 'hindu') religionLabel = 'Hindu Temple';
                else if (tags.religion === 'sikh') religionLabel = 'Gurudwara';
                else if (tags.religion === 'jain') religionLabel = 'Jain Temple';
                else religionLabel = 'Temple';

                return {
                    id: `osm-${el.type}-${el.id}`,
                    name: tags['name:en'] || tags.name || 'Unknown Temple',
                    description: tags.description || religionLabel,
                    address: tags['addr:street'] || '',
                    city: tags['addr:city'] || '',
                    state: tags['addr:state'] || '',
                    pincode: tags['addr:postcode'] || '',
                    latitude: lat,
                    longitude: lon,
                    timings: tags.opening_hours,
                    contactPhone: tags.phone,
                    website: tags.website,
                    isVerified: true, // OSM data is community verified
                    createdAt: new Date().toISOString(),
                };
            })
            .slice(0, 50); // Limit to 50 results

        return mandirs;
    } catch (error) {
        console.error('Failed to fetch temples from Overpass:', error);
        return [];
    }
}

/**
 * Haversine formula to calculate distance between two coordinates in km
 */
export function calculateDistanceKm(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
): number {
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
}
