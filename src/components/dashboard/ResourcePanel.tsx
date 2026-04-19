'use client';

import { X, Phone, Clock, MapPin, Shield, ExternalLink, Navigation } from 'lucide-react';
import { Resource, CATEGORY_COLORS, FILTER_CATEGORIES } from '@/lib/mock-data';
import { StatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface ResourcePanelProps {
  resource: Resource;
  onClose: () => void;
}

export function ResourcePanel({ resource, onClose }: ResourcePanelProps) {
  const color = CATEGORY_COLORS[resource.category];
  const cat = FILTER_CATEGORIES.find((c) => c.id === resource.category);

  const occupancyPct =
    resource.capacity && resource.currentOccupancy
      ? Math.round((resource.currentOccupancy / resource.capacity) * 100)
      : null;

  return (
    <div className="h-full flex flex-col bg-[#12141c] overflow-hidden">
      {/* Header */}
      <div
        className="p-5 border-b border-white/8"
        style={{ borderTop: `3px solid ${color}` }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
              style={{ backgroundColor: `${color}20`, border: `1px solid ${color}40` }}
            >
              {cat?.emoji}
            </div>
            <div>
              <h2 className="text-base font-bold text-white leading-tight">{resource.name}</h2>
              <div className="flex items-center gap-2 mt-1">
                <StatusBadge status={resource.status} />
                {resource.verifiedBy && (
                  <span className="flex items-center gap-1 text-xs text-emerald-400">
                    <Shield className="w-3 h-3" />
                    {resource.verifiedBy}
                  </span>
                )}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        {/* Quick info */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-3 text-sm">
            <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
            <span className="text-gray-200">
              {resource.address}, {resource.city}
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Clock className="w-4 h-4 text-gray-400 shrink-0" />
            <span className="text-gray-200">{resource.hours}</span>
          </div>
          {resource.phone && (
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-gray-400 shrink-0" />
              <a
                href={`tel:${resource.phone}`}
                className="text-orange-400 hover:text-orange-300 transition-colors"
              >
                {resource.phone}
              </a>
            </div>
          )}
          <div className="flex items-center gap-3 text-sm">
            <Navigation className="w-4 h-4 text-gray-400 shrink-0" />
            <span className="text-gray-400">{resource.distance} away</span>
          </div>
        </div>

        {/* Occupancy */}
        {occupancyPct !== null && (
          <div className="bg-white/5 rounded-xl p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-300">Current Occupancy</span>
              <span className="text-sm font-bold text-white">
                {resource.currentOccupancy} / {resource.capacity}
              </span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${occupancyPct}%`,
                  backgroundColor:
                    occupancyPct > 90 ? '#EF4444' : occupancyPct > 70 ? '#F59E0B' : '#10B981',
                }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1.5">
              {100 - occupancyPct}% capacity remaining
            </p>
          </div>
        )}

        {/* Description */}
        <div>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            About
          </h3>
          <p className="text-sm text-gray-300 leading-relaxed">{resource.description}</p>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Available Services
          </h3>
          <div className="flex flex-wrap gap-2">
            {resource.services.map((service) => (
              <span
                key={service}
                className="text-xs px-2.5 py-1 rounded-full bg-white/8 text-gray-300 border border-white/10"
              >
                {service}
              </span>
            ))}
          </div>
        </div>

        {/* Last updated */}
        <p className="text-xs text-gray-600">
          Last updated {resource.lastUpdated}
        </p>
      </div>

      {/* Actions */}
      <div className="p-4 border-t border-white/8 space-y-2">
        <Button variant="primary" className="w-full">
          <Navigation className="w-4 h-4" />
          Get Directions
        </Button>
        <Button variant="secondary" className="w-full">
          <ExternalLink className="w-4 h-4" />
          Share Location
        </Button>
      </div>
    </div>
  );
}
