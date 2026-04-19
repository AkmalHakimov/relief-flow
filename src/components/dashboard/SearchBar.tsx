'use client';

import { Search, LocateFixed } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder = 'Search sites, addresses, services…' }: SearchBarProps) {
  return (
    <div className="relative flex-1">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-600" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-[#0d0f18]/95 border border-white/10 rounded-lg pl-9 pr-9 py-2 text-[13px] text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/40 focus:bg-[#0d0f18] transition-all"
      />
      <button
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-orange-400 transition-colors"
        aria-label="Use my location"
      >
        <LocateFixed className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
