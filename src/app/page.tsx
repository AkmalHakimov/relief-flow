'use client';

import { useState, useMemo, useCallback, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { RESOURCES, ResourceCategory } from '@/lib/mock-data';
import { MapContainer } from '@/components/map/MapContainer';
import { ResourceCard } from '@/components/dashboard/ResourceCard';
import { ResourcePanel } from '@/components/dashboard/ResourcePanel';
import { SearchBar } from '@/components/dashboard/SearchBar';
import { FilterChips } from '@/components/dashboard/FilterChips';
import {
  CommunityWelcomeBanner,
  ProviderHubPanel,
  CoordinatorOpsPanel,
} from '@/components/dashboard/RolePanels';
import { SlidersHorizontal, ChevronUp } from 'lucide-react';

type Role = 'community' | 'provider' | 'coordinator' | null;

function MapDashboard() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const role = (searchParams.get('role') as Role) ?? null;

  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<ResourceCategory | 'all'>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showMobileList, setShowMobileList] = useState(false);

  const clearRole = useCallback(() => {
    router.replace('/', { scroll: false });
  }, [router]);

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

  // Decide what the right sidebar shows
  const renderSidebar = () => {
    // Resource detail always takes priority
    if (selectedResource) {
      return (
        <ResourcePanel resource={selectedResource} onClose={() => setSelectedId(null)} />
      );
    }

    // Provider hub — full panel
    if (role === 'provider') {
      return <ProviderHubPanel onDismiss={clearRole} />;
    }

    // Coordinator ops — full panel
    if (role === 'coordinator') {
      return <CoordinatorOpsPanel onDismiss={clearRole} />;
    }

    // Default list (with optional community welcome banner on top)
    return (
      <>
        {/* Sidebar header */}
        <div className="px-4 py-3.5 border-b border-white/[0.06] flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-widest text-gray-500">
              Active Sites
            </h2>
            <p className="text-[13px] font-semibold text-white mt-0.5">
              Kinshasa · East Zone
            </p>
          </div>
          <span className="text-[11px] font-semibold tabular-nums bg-white/[0.05] border border-white/[0.08] text-gray-400 px-2 py-1 rounded-md">
            {filtered.length} / {RESOURCES.length}
          </span>
        </div>

        {/* Community welcome banner (dismissible) */}
        {role === 'community' && (
          <CommunityWelcomeBanner onDismiss={clearRole} />
        )}

        {/* Resource list */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 text-center gap-2">
              <p className="text-gray-500 text-[13px]">No results match your search</p>
              <button
                onClick={() => { setSearch(''); setActiveFilter('all'); }}
                className="text-[12px] text-orange-400 hover:text-orange-300 underline underline-offset-2 transition-colors"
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
    );
  };

  return (
    <div className="flex h-[calc(100vh-80px)] overflow-hidden">
      {/* LEFT: Map */}
      <div className="relative flex-1 min-w-0">
        <MapContainer
          resources={RESOURCES}
          selectedId={selectedId}
          onSelect={handleSelect}
          activeFilter={activeFilter}
        />

        {/* Search + filters overlay */}
        <div className="absolute top-3 left-3 right-3 md:right-auto md:max-w-[420px] z-20 space-y-2">
          <div className="flex gap-2">
            <SearchBar value={search} onChange={setSearch} />
            <button className="shrink-0 w-9 h-9 rounded-lg bg-[#0d0f18]/95 backdrop-blur-sm border border-white/10 flex items-center justify-center text-gray-500 hover:text-gray-200 hover:border-white/20 transition-colors">
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="bg-[#0d0f18]/95 backdrop-blur-sm rounded-lg border border-white/[0.08] px-2.5 py-2">
            <FilterChips active={activeFilter} onChange={setActiveFilter} counts={counts} />
          </div>
        </div>

        {/* Mobile: pull-up toggle */}
        <button
          onClick={() => setShowMobileList((v) => !v)}
          className="md:hidden absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 bg-orange-500/95 hover:bg-orange-500 text-white pl-4 pr-3 py-2 rounded-full shadow-xl shadow-black/30 text-[13px] font-semibold transition-colors"
        >
          <span>{filtered.length} sites nearby</span>
          <ChevronUp
            className={`w-4 h-4 transition-transform ${showMobileList ? 'rotate-180' : ''}`}
          />
        </button>

        {/* Mobile: slide-up resource list */}
        {showMobileList && (
          <div className="md:hidden absolute inset-x-0 bottom-0 z-30 bg-[#0d0f18] rounded-t-xl border-t border-white/[0.08] max-h-[62vh] overflow-hidden flex flex-col">
            <div className="flex justify-center pt-2 pb-1">
              <div className="w-8 h-[3px] rounded-full bg-white/15" />
            </div>
            <div className="px-4 pb-2 pt-1 border-b border-white/[0.06]">
              <h2 className="text-[11px] font-semibold uppercase tracking-widest text-gray-500">
                {filtered.length} sites · Kinshasa East
              </h2>
            </div>
            {role === 'community' && (
              <CommunityWelcomeBanner onDismiss={clearRole} />
            )}
            <div className="overflow-y-auto flex-1 px-3 py-3 space-y-2">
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
      <div className="hidden md:flex flex-col w-[340px] xl:w-[380px] shrink-0 bg-[#0d0f18] border-l border-white/[0.06] overflow-hidden">
        {renderSidebar()}
      </div>
    </div>
  );
}

// useSearchParams requires a Suspense boundary in Next.js App Router
export default function HomePage() {
  return (
    <Suspense>
      <MapDashboard />
    </Suspense>
  );
}
