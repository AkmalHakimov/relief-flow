'use client';

import { useState } from 'react';
import { AlertTriangle, X, ChevronDown, ChevronUp } from 'lucide-react';
import { EMERGENCY_ALERT } from '@/lib/mock-data';

export function EmergencyBanner() {
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const alert = EMERGENCY_ALERT;

  return (
    <div className="bg-red-600 text-white">
      <div className="max-w-screen-2xl mx-auto px-4">
        {/* Main row */}
        <div className="flex items-center gap-3 py-2.5">
          <div className="flex items-center gap-2 shrink-0">
            <AlertTriangle className="w-4 h-4 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider hidden sm:block">
              Emergency Alert
            </span>
          </div>

          <button
            onClick={() => setExpanded(!expanded)}
            className="flex-1 flex items-center gap-2 text-left min-w-0 hover:opacity-90 transition-opacity"
          >
            <p className="text-sm font-semibold truncate">{alert.title}</p>
            {expanded ? (
              <ChevronUp className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 shrink-0" />
            )}
          </button>

          <button
            onClick={() => setDismissed(true)}
            className="shrink-0 p-1 rounded hover:bg-red-700 transition-colors"
            aria-label="Dismiss alert"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Expanded details */}
        {expanded && (
          <div className="pb-3 pt-1 border-t border-red-500/50">
            <p className="text-sm text-red-100 mb-2">{alert.message}</p>
            <div className="flex flex-wrap gap-1.5">
              <span className="text-xs text-red-200 font-medium">Affected areas:</span>
              {alert.affectedAreas.map((area) => (
                <span
                  key={area}
                  className="text-xs bg-red-700/60 px-2 py-0.5 rounded-full"
                >
                  {area}
                </span>
              ))}
            </div>
            <p className="text-xs text-red-300 mt-2">
              Call 911 for emergencies · Text 898-211 for non-emergency resources
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
