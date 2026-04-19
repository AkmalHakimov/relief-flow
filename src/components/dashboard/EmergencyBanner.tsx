'use client';

import { useState } from 'react';
import { Radio, X, ChevronDown, ChevronUp } from 'lucide-react';
import { EMERGENCY_ALERT } from '@/lib/mock-data';

export function EmergencyBanner() {
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const alert = EMERGENCY_ALERT;

  return (
    <div className="bg-[#1a0a0a] border-b border-red-900/60 text-white">
      <div className="max-w-screen-2xl mx-auto px-4">
        {/* Main row */}
        <div className="flex items-center gap-3 py-2">
          <div className="flex items-center gap-2 shrink-0 select-none">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
            </span>
            <span className="hidden sm:flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-red-400">
              <Radio className="w-3 h-3" />
              OCHA · Active Alert
            </span>
          </div>

          <div className="w-px h-3.5 bg-red-900/60 shrink-0 hidden sm:block" />

          <button
            onClick={() => setExpanded(!expanded)}
            className="flex-1 flex items-center gap-2 text-left min-w-0 group"
          >
            <p className="text-[13px] font-medium text-red-100 truncate leading-tight group-hover:text-white transition-colors">
              {alert.title}
            </p>
            {expanded
              ? <ChevronUp className="w-3.5 h-3.5 text-red-400 shrink-0" />
              : <ChevronDown className="w-3.5 h-3.5 text-red-400 shrink-0" />
            }
          </button>

          <button
            onClick={() => setDismissed(true)}
            className="shrink-0 p-1 rounded text-red-500 hover:text-red-300 transition-colors"
            aria-label="Dismiss alert"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Expanded details */}
        {expanded && (
          <div className="pb-3 pt-2 border-t border-red-900/40 space-y-2.5">
            <p className="text-[13px] text-red-200/80 leading-relaxed">{alert.message}</p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-red-500">Affected areas</span>
              {alert.affectedAreas.map((area) => (
                <span
                  key={area}
                  className="text-[11px] bg-red-950/80 border border-red-900/60 text-red-300 px-2 py-0.5 rounded"
                >
                  {area}
                </span>
              ))}
            </div>
            <p className="text-[11px] text-red-500/70">
              Emergency: +243 81 900 0000 · OCHA Hotline: +243 99 700 0000
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
