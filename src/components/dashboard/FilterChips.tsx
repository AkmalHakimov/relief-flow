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
    <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
      {FILTER_CATEGORIES.map((cat) => {
        const isActive = active === cat.id;
        const color = cat.id !== 'all' ? CATEGORY_COLORS[cat.id as ResourceCategory] : '#F97316';

        return (
          <button
            key={cat.id}
            onClick={() => onChange(cat.id as ResourceCategory | 'all')}
            className={clsx(
              'flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-semibold uppercase tracking-wide whitespace-nowrap transition-all duration-150 border',
              isActive
                ? 'text-white'
                : 'bg-transparent text-gray-500 border-white/8 hover:border-white/15 hover:text-gray-300'
            )}
            style={
              isActive
                ? {
                    backgroundColor: `${color}18`,
                    borderColor: `${color}50`,
                    color: color,
                  }
                : undefined
            }
          >
            {isActive && (
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: color }}
              />
            )}
            <span>{cat.label}</span>
            {counts && counts[cat.id] !== undefined && (
              <span className={clsx('text-[10px] tabular-nums', isActive ? 'opacity-70' : 'opacity-40')}>
                {counts[cat.id]}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
