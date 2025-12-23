import { useState, useEffect, useRef, useCallback } from 'react';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const MAPBOX_TOKEN = (import.meta as any).env?.VITE_MAPBOX_TOKEN || '';

interface Suggestion {
    id: string;
    place_name: string;
    text: string;
    center: [number, number]; // [lng, lat]
    place_type: string[];
}

interface SearchAutocompleteProps {
    placeholder?: string;
    onSelect: (suggestion: Suggestion) => void;
    onTextChange?: (text: string) => void;
    className?: string;
    country?: string; // Bias results to country (e.g., 'in' for India)
}

export default function SearchAutocomplete({
    placeholder = 'Search location...',
    onSelect,
    onTextChange,
    className = '',
    country = 'in',
}: SearchAutocompleteProps) {
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const inputRef = useRef<HTMLInputElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const debounceRef = useRef<ReturnType<typeof setTimeout>>();

    // Fetch suggestions from Mapbox Geocoding API
    const fetchSuggestions = useCallback(async (searchText: string) => {
        if (!searchText.trim() || searchText.length < 2 || !MAPBOX_TOKEN) {
            setSuggestions([]);
            return;
        }

        setIsLoading(true);

        try {
            const params = new URLSearchParams({
                access_token: MAPBOX_TOKEN,
                types: 'place,locality,neighborhood,address,poi',
                country: country,
                limit: '5',
                language: 'en',
            });

            const response = await fetch(
                `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(searchText)}.json?${params}`
            );

            if (!response.ok) throw new Error('Geocoding failed');

            const data = await response.json();
            setSuggestions(data.features || []);
            setIsOpen(true);
        } catch (error) {
            console.error('Geocoding error:', error);
            setSuggestions([]);
        } finally {
            setIsLoading(false);
        }
    }, [country]);

    // Debounced search
    useEffect(() => {
        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }

        debounceRef.current = setTimeout(() => {
            fetchSuggestions(query);
        }, 300);

        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
            }
        };
    }, [query, fetchSuggestions]);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node) &&
                inputRef.current &&
                !inputRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value);
        setSelectedIndex(-1);
        onTextChange?.(value);
    };

    const handleSelect = (suggestion: Suggestion) => {
        setQuery(suggestion.text);
        setIsOpen(false);
        setSuggestions([]);
        onSelect(suggestion);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (!isOpen || suggestions.length === 0) return;

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setSelectedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : prev));
                break;
            case 'ArrowUp':
                e.preventDefault();
                setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
                break;
            case 'Enter':
                e.preventDefault();
                if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
                    handleSelect(suggestions[selectedIndex]);
                }
                break;
            case 'Escape':
                setIsOpen(false);
                break;
        }
    };

    const getPlaceIcon = (placeTypes: string[]): string => {
        if (placeTypes.includes('poi')) return '📍';
        if (placeTypes.includes('address')) return '🏠';
        if (placeTypes.includes('neighborhood')) return '🏘️';
        if (placeTypes.includes('locality')) return '🌆';
        if (placeTypes.includes('place')) return '🏙️';
        return '📍';
    };

    return (
        <div className={`relative ${className}`}>
            <div className="relative">
                <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    onFocus={() => suggestions.length > 0 && setIsOpen(true)}
                    placeholder={placeholder}
                    className="w-full px-4 py-3 pl-12 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    {isLoading ? (
                        <span className="inline-block animate-spin">⏳</span>
                    ) : (
                        '🔍'
                    )}
                </span>
                {query && (
                    <button
                        onClick={() => {
                            setQuery('');
                            setSuggestions([]);
                            onTextChange?.('');
                        }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                        ✕
                    </button>
                )}
            </div>

            {/* Suggestions Dropdown */}
            {isOpen && suggestions.length > 0 && (
                <div
                    ref={dropdownRef}
                    className="absolute z-50 w-full mt-2 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden"
                >
                    {suggestions.map((suggestion, index) => (
                        <button
                            key={suggestion.id}
                            onClick={() => handleSelect(suggestion)}
                            className={`w-full px-4 py-3 flex items-start gap-3 hover:bg-orange-50 transition-colors text-left ${index === selectedIndex ? 'bg-orange-50' : ''
                                }`}
                        >
                            <span className="text-xl mt-0.5">{getPlaceIcon(suggestion.place_type)}</span>
                            <div className="flex-1 min-w-0">
                                <p className="font-medium text-gray-800 truncate">{suggestion.text}</p>
                                <p className="text-sm text-gray-500 truncate">{suggestion.place_name}</p>
                            </div>
                        </button>
                    ))}
                </div>
            )}

            {/* No results message */}
            {isOpen && query.length >= 2 && !isLoading && suggestions.length === 0 && (
                <div className="absolute z-50 w-full mt-2 bg-white rounded-xl shadow-xl border border-gray-100 p-4 text-center text-gray-500">
                    No locations found for "{query}"
                </div>
            )}
        </div>
    );
}
