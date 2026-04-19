'use client';

import { useState, useMemo } from 'react';
import { RESOURCES, ResourceCategory } from '@/lib/mock-data';
import { MapContainer } from '@/components/map/MapContainer';
import { ResourceCard } from '@/components/dashboard/ResourceCard';
import { ResourcePanel } from '@/components/dashboard/ResourcePanel';
import { SearchBar } from '@/components/dashboard/SearchBar';
import { FilterChips } from '@/components/dashboard/FilterChips';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<ResourceCategory | 'all'>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showMobileList, setShowMobileList] = useState(false);

  const filtered = useMemo(() => {
    return RESOURCES.filter((r) => {
      const matchesFilter = activeFilter === 'all' || r.category === activeFilter;
      const matchesSearch =
        !search ||
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.city.toLowerCase().includes(search.toLowerCase()) ||
        r.address.toLowerCase().includes(search.toLowerCase()) ||
        r.services.some((s) => s.toLowerCase().includes(search.toLowerCase()));
      return matchesFilter && matchesSearch;
    });
  }, [search, activeFilter]);

  const counts = useMemo(() => {
    const c: Partial<Record<ResourceCategory | 'all', number>> = { all: RESOURCES.length };
    RESOURCES.forEach((r) => {
      c[r.category] = (c[r.category] || 0) + 1;
    });
    return c;
  }, []);

  const selectedResource = RESOURCES.find((r) => r.id === selectedId) ?? null;

  const handleSelect = (id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="flex h-[calc(100vh-88px)] overflow-hidden">
      {/* LEFT: Map */}
      <div className="relative flex-1 min-w-0">
        <MapContainer
          resources={RESOURCES}
          selectedId={selectedId}
          onSelect={handleSelect}
          activeFilter={activeFilter}
        />

        {/* Search + filters overlay */}
        <div className="absolute top-4 left-4 right-4 md:right-auto md:max-w-md z-20 space-y-2">
          <div className="flex gap-2">
            <SearchBar value={search} onChange={setSearch} />
            <button className="shrink-0 w-10 h-10 rounded-xl bg-[#1e2133]/90 backdrop-blur-sm border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>
          <div className="bg-[#1e2133]/90 backdrop-blur-sm rounded-xl border border-white/10 p-2">
            <FilterChips active={activeFilter} onChange={setActiveFilter} counts={counts} />
          </div>
        </div>

        {/* Mobile: pull-up list toggle */}
        <button
          onClick={() => setShowMobileList((v) => !v)}
          className="md:hidden absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-full shadow-xl shadow-orange-500/30 text-sm font-semibold transition-colors"
        >
          <span>{filtered.length} Resources nearby</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${showMobileList ? 'rotate-180' : ''}`}
          />
        </button>

        {/* Mobile: slide-up resource list */}
        {showMobileList && (
          <div className="md:hidden absolute inset-x-0 bottom-0 z-30 bg-[#12141c] rounded-t-2xl border-t border-white/10 max-h-[60vh] overflow-hidden flex flex-col">
            <div className="flex justify-center pt-2 pb-1">
              <div className="w-10 h-1 rounded-full bg-white/20" />
            </div>
            <div className="px-4 pb-2">
              <h2 className="text-sm font-semibold text-gray-300">
                {filtered.length} resources found
              </h2>
            </div>
            <div className="overflow-y-auto flex-1 px-4 pb-4 space-y-2">
              {filtered.map((r) => (
                <ResourceCard
                  key={r.id}
                  resource={r}
                  isSelected={r.id === selectedId}
                  onClick={() => {
                    handleSelect(r.id);
                    setShowMobileList(false);
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* RIGHT: Sidebar (desktop) */}
      <div className="hidden md:flex flex-col w-[360px] xl:w-[420px] shrink-0 bg-[#12141c] border-l border-white/8 overflow-hidden">
        {selectedResource ? (
          <ResourcePanel
            resource={selectedResource}
            onClose={() => setSelectedId(null)}
          />
        ) : (
          <>
            <div className="p-4 border-b border-white/8">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-white">Nearby Resources</h2>
                <span className="text-xs text-gray-400 bg-white/8 px-2 py-0.5 rounded-full">
                  {filtered.length} found
                </span>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-40 text-center">
                  <p className="text-gray-400 text-sm">No resources match your search</p>
                  <button
                    onClick={() => { setSearch(''); setActiveFilter('all'); }}
                    className="mt-2 text-xs text-orange-400 hover:text-orange-300 underline"
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                filtered.map((r) => (
                  <ResourceCard
                    key={r.id}
                    resource={r}
                    isSelected={r.id === selectedId}
                    onClick={() => handleSelect(r.id)}
                  />
                ))
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
