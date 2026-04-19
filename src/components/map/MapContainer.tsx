'use client';

import { useCallback, useEffect, useRef } from 'react';
import {
  APIProvider,
  Map,
  AdvancedMarker,
  useMap,
} from '@vis.gl/react-google-maps';
import { Crosshair, Layers } from 'lucide-react';
import { clsx } from 'clsx';
import { Resource, CATEGORY_COLORS, FILTER_CATEGORIES, ResourceCategory } from '@/lib/mock-data';

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? '';

// Bay Area center
const DEFAULT_CENTER = { lat: 37.9101, lng: -122.3308 };
const DEFAULT_ZOOM = 13;

// Dark map style — applied via the styles array (no Cloud Console map ID needed)
const DARK_MAP_STYLES: google.maps.MapTypeStyle[] = [
  { elementType: 'geometry', stylers: [{ color: '#1a1d2e' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#1a1d2e' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#7a7f9a' }] },
  { featureType: 'administrative', elementType: 'geometry.stroke', stylers: [{ color: '#2e3250' }] },
  { featureType: 'administrative.land_parcel', elementType: 'labels.text.fill', stylers: [{ color: '#4a4f6a' }] },
  { featureType: 'landscape.natural', elementType: 'geometry', stylers: [{ color: '#14172a' }] },
  { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#1e2235' }] },
  { featureType: 'poi', elementType: 'labels.text.fill', stylers: [{ color: '#5a5f7a' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#152420' }] },
  { featureType: 'poi.park', elementType: 'labels.text.fill', stylers: [{ color: '#3a6050' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#252940' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#1c1f33' }] },
  { featureType: 'road', elementType: 'labels.text.fill', stylers: [{ color: '#6a7090' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#2e3355' }] },
  { featureType: 'road.highway', elementType: 'geometry.stroke', stylers: [{ color: '#1f2240' }] },
  { featureType: 'road.highway', elementType: 'labels.text.fill', stylers: [{ color: '#8892b0' }] },
  { featureType: 'transit', elementType: 'geometry', stylers: [{ color: '#1e2235' }] },
  { featureType: 'transit.station', elementType: 'labels.text.fill', stylers: [{ color: '#5a6080' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0d1020' }] },
  { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#2a3a5a' }] },
  { featureType: 'water', elementType: 'labels.text.stroke', stylers: [{ color: '#0d1020' }] },
];

// ── Inner map component (has access to useMap hook) ────────────────────────
interface InnerMapProps {
  resources: Resource[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  activeFilter: ResourceCategory | 'all';
}

function InnerMap({ resources, selectedId, onSelect, activeFilter }: InnerMapProps) {
  const map = useMap();
  const prevSelectedRef = useRef<string | null>(null);

  const filteredResources =
    activeFilter === 'all'
      ? resources
      : resources.filter((r) => r.category === activeFilter);

  // Pan & zoom to selected marker
  useEffect(() => {
    if (!map || !selectedId || selectedId === prevSelectedRef.current) return;
    const resource = resources.find((r) => r.id === selectedId);
    if (!resource) return;
    map.panTo({ lat: resource.lat, lng: resource.lng });
    if (map.getZoom()! < 15) map.setZoom(15);
    prevSelectedRef.current = selectedId;
  }, [map, selectedId, resources]);

  // Fit bounds when filter changes
  useEffect(() => {
    if (!map || filteredResources.length === 0) return;
    if (filteredResources.length === 1) {
      map.panTo({ lat: filteredResources[0].lat, lng: filteredResources[0].lng });
      map.setZoom(15);
      return;
    }
    const bounds = new google.maps.LatLngBounds();
    filteredResources.forEach((r) => bounds.extend({ lat: r.lat, lng: r.lng }));
    map.fitBounds(bounds, { top: 80, right: 20, bottom: 60, left: 20 });
  }, [map, activeFilter]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleCenter = useCallback(() => {
    if (!map) return;
    map.panTo(DEFAULT_CENTER);
    map.setZoom(DEFAULT_ZOOM);
  }, [map]);

  return (
    <>
      {/* Google Map */}
      <Map
        defaultCenter={DEFAULT_CENTER}
        defaultZoom={DEFAULT_ZOOM}
        styles={DARK_MAP_STYLES}
        disableDefaultUI
        gestureHandling="greedy"
        className="w-full h-full"
        mapId="relief-map-dark"
      >
        {filteredResources.map((resource) => (
          <ResourceMarker
            key={resource.id}
            resource={resource}
            isSelected={resource.id === selectedId}
            onClick={() => onSelect(resource.id)}
          />
        ))}
      </Map>

      {/* Custom map controls (bottom-right) */}
      <div className="absolute right-4 bottom-4 flex flex-col gap-2 z-20">
        <button
          onClick={() => map?.setZoom((map.getZoom() ?? DEFAULT_ZOOM) + 1)}
          className="w-9 h-9 rounded-lg bg-[#1e2133]/95 backdrop-blur-sm border border-white/10 flex items-center justify-center text-gray-300 hover:bg-white/10 hover:text-white transition-colors shadow-lg text-lg font-light"
          aria-label="Zoom in"
        >
          +
        </button>
        <button
          onClick={() => map?.setZoom((map.getZoom() ?? DEFAULT_ZOOM) - 1)}
          className="w-9 h-9 rounded-lg bg-[#1e2133]/95 backdrop-blur-sm border border-white/10 flex items-center justify-center text-gray-300 hover:bg-white/10 hover:text-white transition-colors shadow-lg text-lg font-light"
          aria-label="Zoom out"
        >
          −
        </button>
        <div className="h-px bg-white/10" />
        <button
          onClick={handleCenter}
          className="w-9 h-9 rounded-lg bg-[#1e2133]/95 backdrop-blur-sm border border-white/10 flex items-center justify-center text-gray-300 hover:bg-white/10 hover:text-white transition-colors shadow-lg"
          aria-label="Reset view"
        >
          <Crosshair className="w-4 h-4" />
        </button>
        <button
          className="w-9 h-9 rounded-lg bg-[#1e2133]/95 backdrop-blur-sm border border-white/10 flex items-center justify-center text-gray-300 hover:bg-white/10 hover:text-white transition-colors shadow-lg"
          aria-label="Toggle layers"
        >
          <Layers className="w-4 h-4" />
        </button>
      </div>

      {/* Stats overlay (bottom-left) */}
      <div className="absolute left-4 bottom-4 z-20">
        <div className="bg-[#1e2133]/90 backdrop-blur-sm border border-white/10 rounded-lg px-3 py-2">
          <div className="flex items-center gap-4 text-xs">
            <div>
              <span className="text-emerald-400 font-bold text-sm">
                {resources.filter((r) => r.status === 'open').length}
              </span>
              <span className="text-gray-400 ml-1">Open</span>
            </div>
            <div>
              <span className="text-amber-400 font-bold text-sm">
                {resources.filter((r) => r.status === 'limited').length}
              </span>
              <span className="text-gray-400 ml-1">Limited</span>
            </div>
            <div>
              <span className="text-red-400 font-bold text-sm">
                {resources.filter((r) => r.status === 'full').length}
              </span>
              <span className="text-gray-400 ml-1">Full</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ── Individual marker ──────────────────────────────────────────────────────
interface ResourceMarkerProps {
  resource: Resource;
  isSelected: boolean;
  onClick: () => void;
}

function ResourceMarker({ resource, isSelected, onClick }: ResourceMarkerProps) {
  const color = CATEGORY_COLORS[resource.category];
  const cat = FILTER_CATEGORIES.find((c) => c.id === resource.category);
  const isDisabled = resource.status === 'closed' || resource.status === 'full';

  return (
    <AdvancedMarker
      position={{ lat: resource.lat, lng: resource.lng }}
      onClick={onClick}
      zIndex={isSelected ? 100 : 10}
    >
      <div className="relative flex flex-col items-center cursor-pointer group select-none">
        {/* Pulse ring when selected */}
        {isSelected && (
          <span
            className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full animate-ping opacity-25 pointer-events-none"
            style={{ backgroundColor: color }}
          />
        )}

        {/* Pin body */}
        <div
          className={clsx(
            'w-10 h-10 rounded-xl flex items-center justify-center text-lg shadow-xl transition-all duration-150',
            isSelected ? 'scale-125' : 'group-hover:scale-110',
            isDisabled && 'opacity-50 grayscale'
          )}
          style={{
            backgroundColor: isSelected ? color : `${color}e0`,
            border: `2px solid ${isSelected ? 'white' : color}`,
            boxShadow: isSelected
              ? `0 0 24px ${color}80, 0 4px 16px rgba(0,0,0,0.5)`
              : `0 4px 14px ${color}50, 0 2px 8px rgba(0,0,0,0.4)`,
          }}
        >
          <span className="leading-none">{cat?.emoji}</span>
        </div>

        {/* Tooltip on hover / always visible when selected */}
        <div
          className={clsx(
            'absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#12141c] border border-white/15 text-white shadow-xl pointer-events-none transition-all duration-150',
            isSelected ? 'opacity-100 -translate-y-0' : 'opacity-0 group-hover:opacity-100'
          )}
        >
          {resource.name}
          {/* Caret */}
          <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#12141c]" />
        </div>

        {/* Pin stem */}
        <div
          className="w-0.5 h-2 mt-0.5 rounded-b-full"
          style={{ backgroundColor: isSelected ? 'white' : `${color}99` }}
        />
      </div>
    </AdvancedMarker>
  );
}

// ── Public wrapper (provides APIProvider) ──────────────────────────────────
interface MapContainerProps {
  resources: Resource[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  activeFilter: ResourceCategory | 'all';
}

export function MapContainer(props: MapContainerProps) {
  if (!API_KEY) {
    return (
      <div className="w-full h-full bg-[#1a1d2e] flex items-center justify-center">
        <div className="text-center space-y-2 px-6">
          <p className="text-gray-400 text-sm font-medium">Google Maps API key not set</p>
          <p className="text-gray-600 text-xs">
            Add <code className="text-orange-400 bg-white/8 px-1.5 py-0.5 rounded">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> to <code className="text-orange-400 bg-white/8 px-1.5 py-0.5 rounded">.env.local</code>
          </p>
        </div>
      </div>
    );
  }

  return (
    <APIProvider apiKey={API_KEY}>
      <div className="relative w-full h-full overflow-hidden">
        <InnerMap {...props} />
      </div>
    </APIProvider>
  );
}
