'use client';

import { clsx } from 'clsx';
import { Phone, Clock, MapPin, ChevronRight } from 'lucide-react';
import { Resource, CATEGORY_COLORS, FILTER_CATEGORIES } from '@/lib/mock-data';
import { StatusBadge } from '@/components/ui/Badge';

interface ResourceCardProps {
  resource: Resource;
  isSelected?: boolean;
  onClick?: () => void;
}

export function ResourceCard({ resource, isSelected, onClick }: ResourceCardProps) {
  const color = CATEGORY_COLORS[resource.category];
  const cat = FILTER_CATEGORIES.find((c) => c.id === resource.category);

  const occupancyPct =
    resource.capacity && resource.currentOccupancy
      ? Math.round((resource.currentOccupancy / resource.capacity) * 100)
      : null;

  return (
    <button
      onClick={onClick}
      className={clsx(
        'w-full text-left p-4 rounded-xl border transition-all duration-150 group',
        isSelected
          ? 'bg-white/10 border-white/20 shadow-lg'
          : 'bg-white/4 border-white/8 hover:bg-white/8 hover:border-white/15'
      )}
    >
      <div className="flex items-start gap-3">
        {/* Category icon */}
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center text-base shrink-0 mt-0.5"
          style={{ backgroundColor: `${color}20`, border: `1px solid ${color}40` }}
        >
          {cat?.emoji}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold text-white leading-snug line-clamp-1">
              {resource.name}
            </h3>
            <ChevronRight
              className={clsx(
                'w-4 h-4 shrink-0 mt-0.5 transition-transform',
                isSelected ? 'text-white rotate-90' : 'text-gray-600 group-hover:text-gray-400'
              )}
            />
          </div>

          <div className="flex items-center gap-2 mt-1">
            <StatusBadge status={resource.status} />
            <span className="text-xs text-gray-500">{resource.distance}</span>
          </div>

          {/* Occupancy bar */}
          {occupancyPct !== null && (
            <div className="mt-2">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-gray-500">Occupancy</span>
                <span className="text-xs text-gray-400">
                  {resource.currentOccupancy}/{resource.capacity}
                </span>
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${occupancyPct}%`,
                    backgroundColor:
                      occupancyPct > 90
                        ? '#EF4444'
                        : occupancyPct > 70
                        ? '#F59E0B'
                        : '#10B981',
                  }}
                />
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {resource.city}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {resource.hours}
            </span>
            {resource.phone && (
              <span className="flex items-center gap-1 hidden sm:flex">
                <Phone className="w-3 h-3" />
                {resource.phone}
              </span>
            )}
          </div>

          <p className="text-xs text-gray-500 mt-1.5 line-clamp-2 leading-relaxed">
            {resource.description}
          </p>
        </div>
      </div>
    </button>
  );
}
