'use client';

import { clsx } from 'clsx';
import { Clock, MapPin } from 'lucide-react';
import { Resource, CATEGORY_COLORS, FILTER_CATEGORIES, STATUS_LABELS } from '@/lib/mock-data';

interface ResourceCardProps {
  resource: Resource;
  isSelected?: boolean;
  onClick?: () => void;
}

const STATUS_DOT: Record<string, string> = {
  open:    'bg-emerald-400',
  limited: 'bg-amber-400',
  closed:  'bg-gray-500',
  full:    'bg-red-400',
};

const STATUS_TEXT: Record<string, string> = {
  open:    'text-emerald-400',
  limited: 'text-amber-400',
  closed:  'text-gray-500',
  full:    'text-red-400',
};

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
        'w-full text-left rounded-lg border transition-all duration-150 overflow-hidden group',
        isSelected
          ? 'border-white/15 bg-white/[0.06] shadow-lg shadow-black/20'
          : 'border-white/[0.06] bg-white/[0.025] hover:bg-white/[0.05] hover:border-white/10'
      )}
    >
      {/* Color accent bar */}
      <div className="h-[2px] w-full" style={{ backgroundColor: isSelected ? color : `${color}50` }} />

      <div className="p-3.5">
        {/* Top row: category label + status + distance */}
        <div className="flex items-center justify-between mb-2">
          <span
            className="text-[10px] font-bold uppercase tracking-widest"
            style={{ color: `${color}cc` }}
          >
            {cat?.label}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-gray-600">{resource.distance}</span>
            <div className="flex items-center gap-1">
              <span className={clsx('w-1.5 h-1.5 rounded-full shrink-0', STATUS_DOT[resource.status])} />
              <span className={clsx('text-[10px] font-semibold uppercase tracking-wide', STATUS_TEXT[resource.status])}>
                {STATUS_LABELS[resource.status]}
              </span>
            </div>
          </div>
        </div>

        {/* Name */}
        <h3 className="text-[13px] font-semibold text-white leading-snug mb-2.5 line-clamp-2 text-left">
          {resource.name}
        </h3>

        {/* Occupancy bar */}
        {occupancyPct !== null && (
          <div className="mb-2.5">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] text-gray-600 uppercase tracking-wide">Occupation</span>
              <span className="text-[10px] tabular-nums text-gray-500">
                {resource.currentOccupancy} / {resource.capacity}
              </span>
            </div>
            <div className="h-1 bg-white/[0.07] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${occupancyPct}%`,
                  backgroundColor:
                    occupancyPct > 90 ? '#F05252' : occupancyPct > 70 ? '#F5A524' : '#34D399',
                }}
              />
            </div>
          </div>
        )}

        {/* Description */}
        <p className="text-[12px] text-gray-500 line-clamp-2 leading-relaxed text-left mb-2.5">
          {resource.description}
        </p>

        {/* Meta row */}
        <div className="flex items-center gap-3 text-[11px] text-gray-600">
          <span className="flex items-center gap-1">
            <MapPin className="w-2.5 h-2.5" />
            {resource.city.split(',')[1]?.trim() ?? resource.city}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-2.5 h-2.5" />
            {resource.hours}
          </span>
        </div>
      </div>
    </button>
  );
}
