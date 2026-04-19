'use client';

import { X, Phone, Clock, MapPin, Shield, ExternalLink, Navigation } from 'lucide-react';
import { Resource, CATEGORY_COLORS, FILTER_CATEGORIES, STATUS_LABELS } from '@/lib/mock-data';
import { clsx } from 'clsx';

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
    <div className="h-full flex flex-col bg-[#0d0f18] overflow-hidden">
      {/* Color bar */}
      <div className="h-[3px]" style={{ backgroundColor: color }} />

      {/* Header */}
      <div className="px-5 py-4 border-b border-white/[0.06]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: `${color}cc` }}>
                {cat?.label}
              </span>
              <span className="text-gray-700">·</span>
              <div className="flex items-center gap-1">
                <span className={clsx('w-1.5 h-1.5 rounded-full', STATUS_DOT[resource.status])} />
                <span className={clsx('text-[10px] font-semibold uppercase tracking-wide', STATUS_TEXT[resource.status])}>
                  {STATUS_LABELS[resource.status]}
                </span>
              </div>
              {resource.verifiedBy && (
                <>
                  <span className="text-gray-700">·</span>
                  <span className="flex items-center gap-1 text-[10px] text-emerald-500/80">
                    <Shield className="w-2.5 h-2.5" />
                    {resource.verifiedBy}
                  </span>
                </>
              )}
            </div>
            <h2 className="text-[15px] font-semibold text-white leading-snug">{resource.name}</h2>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 p-1.5 rounded-md text-gray-600 hover:text-gray-300 hover:bg-white/8 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        {/* Contact info */}
        <div className="px-5 py-4 border-b border-white/[0.06] space-y-2.5">
          <div className="flex items-start gap-3 text-[13px]">
            <MapPin className="w-3.5 h-3.5 text-gray-600 shrink-0 mt-0.5" />
            <span className="text-gray-300 leading-relaxed">
              {resource.address}<br />
              <span className="text-gray-500">{resource.city}</span>
            </span>
          </div>
          <div className="flex items-center gap-3 text-[13px]">
            <Clock className="w-3.5 h-3.5 text-gray-600 shrink-0" />
            <span className="text-gray-300">{resource.hours}</span>
          </div>
          {resource.phone && (
            <div className="flex items-center gap-3 text-[13px]">
              <Phone className="w-3.5 h-3.5 text-gray-600 shrink-0" />
              <a
                href={`tel:${resource.phone}`}
                className="text-orange-400 hover:text-orange-300 transition-colors font-medium"
              >
                {resource.phone}
              </a>
            </div>
          )}
        </div>

        {/* Occupancy */}
        {occupancyPct !== null && (
          <div className="px-5 py-4 border-b border-white/[0.06]">
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-600">Occupancy</span>
              <span className="text-[13px] font-semibold text-white tabular-nums">
                {resource.currentOccupancy} <span className="text-gray-600 font-normal">/ {resource.capacity}</span>
              </span>
            </div>
            <div className="h-1.5 bg-white/[0.07] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${occupancyPct}%`,
                  backgroundColor:
                    occupancyPct > 90 ? '#F05252' : occupancyPct > 70 ? '#F5A524' : '#34D399',
                }}
              />
            </div>
            <p className="text-[11px] text-gray-600 mt-1.5">
              {resource.capacity! - resource.currentOccupancy!} spaces available ({100 - occupancyPct}%)
            </p>
          </div>
        )}

        {/* Description */}
        <div className="px-5 py-4 border-b border-white/[0.06]">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-600 mb-2">About</p>
          <p className="text-[13px] text-gray-300 leading-relaxed">{resource.description}</p>
        </div>

        {/* Services */}
        <div className="px-5 py-4 border-b border-white/[0.06]">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-600 mb-3">Available Services</p>
          <div className="flex flex-wrap gap-1.5">
            {resource.services.map((service) => (
              <span
                key={service}
                className="text-[11px] px-2 py-0.5 rounded border border-white/[0.08] bg-white/[0.04] text-gray-400"
              >
                {service}
              </span>
            ))}
          </div>
        </div>

        {/* Last updated */}
        <div className="px-5 py-3">
          <p className="text-[11px] text-gray-700">Last updated {resource.lastUpdated}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="px-4 py-3 border-t border-white/[0.06] flex gap-2">
        <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md bg-orange-500/90 hover:bg-orange-500 text-white text-[13px] font-semibold transition-colors">
          <Navigation className="w-3.5 h-3.5" />
          Get Directions
        </button>
        <button className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-md border border-white/10 hover:bg-white/5 text-gray-400 hover:text-white text-[13px] font-medium transition-colors">
          <ExternalLink className="w-3.5 h-3.5" />
          Share
        </button>
      </div>
    </div>
  );
}
