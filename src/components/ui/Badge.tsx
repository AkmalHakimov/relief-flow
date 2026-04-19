'use client';

import { clsx } from 'clsx';
import { ResourceStatus, STATUS_LABELS } from '@/lib/mock-data';

interface StatusBadgeProps {
  status: ResourceStatus;
  className?: string;
}

const STATUS_STYLES: Record<ResourceStatus, string> = {
  open: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
  limited: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
  closed: 'bg-gray-500/15 text-gray-400 border border-gray-500/30',
  full: 'bg-red-500/15 text-red-400 border border-red-500/30',
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium',
        STATUS_STYLES[status],
        className
      )}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{
          backgroundColor:
            status === 'open'
              ? '#10B981'
              : status === 'limited'
              ? '#F59E0B'
              : status === 'full'
              ? '#EF4444'
              : '#6B7280',
        }}
      />
      {STATUS_LABELS[status]}
    </span>
  );
}

interface CategoryBadgeProps {
  emoji: string;
  label: string;
  color?: string;
  className?: string;
}

export function CategoryBadge({ emoji, label, className }: CategoryBadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-white/10 text-gray-300',
        className
      )}
    >
      {emoji} {label}
    </span>
  );
}
