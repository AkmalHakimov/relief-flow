'use client';

import { clsx } from 'clsx';
import { FILTER_CATEGORIES, ResourceCategory, CATEGORY_COLORS } from '@/lib/mock-data';

interface FilterChipsProps {
  active: ResourceCategory | 'all';
  onChange: (category: ResourceCategory | 'all') => void;
  counts?: Partial<Record<ResourceCategory | 'all', number>>;
}

export function FilterChips({ active, onChange, counts }: FilterChipsProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
      {FILTER_CATEGORIES.map((cat) => {
        const isActive = active === cat.id;
        const color = cat.id !== 'all' ? CATEGORY_COLORS[cat.id as ResourceCategory] : undefined;

        return (
          <button
            key={cat.id}
            onClick={() => onChange(cat.id as ResourceCategory | 'all')}
            className={clsx(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-150 border',
              isActive
                ? 'text-white shadow-md'
                : 'bg-white/5 text-gray-400 border-white/10 hover:bg-white/10 hover:text-white'
            )}
            style={
              isActive
                ? {
                    backgroundColor: color ? `${color}25` : '#F97316' + '25',
                    borderColor: color ? `${color}60` : '#F97316' + '60',
                    color: color || '#F97316',
                  }
                : undefined
            }
          >
            <span>{cat.emoji}</span>
            <span>{cat.label}</span>
            {counts && counts[cat.id] !== undefined && (
              <span
                className={clsx(
                  'text-[10px] px-1.5 py-0.5 rounded-full',
                  isActive ? 'bg-white/20' : 'bg-white/10'
                )}
              >
                {counts[cat.id]}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
