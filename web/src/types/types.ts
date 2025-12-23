// Mandir Types
export interface Mandir {
    id: string;
    name: string;
    description: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    latitude: number;
    longitude: number;
    contactPhone?: string;
    contactEmail?: string;
    website?: string;
    timings?: string;
    imageUrl?: string;
    isVerified: boolean;
    createdAt: string;
    distance?: number; // calculated client-side
}

// Event Types
export type EventType = 'Langar' | 'Bhajan' | 'Aarti' | 'Kirtan' | 'Satsang' | 'Festival' | 'Other';

export interface Event {
    id: string;
    mandirId: string;
    mandirName: string;
    title: string;
    description: string;
    eventType: EventType;
    startDate: string;
    endDate: string;
    latitude: number;
    longitude: number;
    address: string;
    imageUrl?: string;
    isRecurring: boolean;
    recurringPattern?: string;
    distance?: number; // calculated client-side
}

// Location Types
export interface Coordinates {
    latitude: number;
    longitude: number;
}

// API Response Types
export interface PaginatedResponse<T> {
    items: T[];
    totalCount: number;
    page: number;
    pageSize: number;
    totalPages: number;
}

// Map Types
export interface MapMarker {
    id: string;
    latitude: number;
    longitude: number;
    type: 'mandir' | 'event' | 'user';
    title: string;
    subtitle?: string;
}
