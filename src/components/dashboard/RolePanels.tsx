'use client';

import { useState } from 'react';
import {
  CheckCircle2, X, ChevronRight, AlertTriangle, Users,
  MapPin, Activity, Package, Radio, Zap, Eye, Filter,
  BarChart3, ShieldCheck, Clock, ArrowRight,
} from 'lucide-react';
import { RESOURCES } from '@/lib/mock-data';
import { clsx } from 'clsx';

// ─── Shared dismiss button ───────────────────────────────────────────────────
function DismissButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="shrink-0 p-1.5 rounded-md text-gray-600 hover:text-gray-300 hover:bg-white/8 transition-colors"
      aria-label="Dismiss"
    >
      <X className="w-3.5 h-3.5" />
    </button>
  );
}

// ─── Section header ──────────────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-600 mb-2">
      {children}
    </p>
  );
}

// ─── Action row button ───────────────────────────────────────────────────────
interface ActionRowProps {
  icon: React.ReactNode;
  label: string;
  description: string;
  badge?: string;
  badgeColor?: string;
  onClick?: () => void;
}

function ActionRow({ icon, label, description, badge, badgeColor = '#34D399', onClick }: ActionRowProps) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border border-white/[0.06] bg-white/[0.025] hover:bg-white/[0.06] hover:border-white/10 transition-all group text-left"
    >
      <span className="shrink-0 text-gray-500 group-hover:text-gray-300 transition-colors">
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-[13px] font-medium text-gray-200 leading-tight">{label}</p>
        <p className="text-[11px] text-gray-600 mt-0.5 leading-snug">{description}</p>
      </div>
      {badge && (
        <span
          className="text-[10px] font-semibold px-1.5 py-0.5 rounded shrink-0"
          style={{ backgroundColor: `${badgeColor}20`, color: badgeColor }}
        >
          {badge}
        </span>
      )}
      <ChevronRight className="w-3.5 h-3.5 text-gray-700 group-hover:text-gray-400 shrink-0 transition-colors" />
    </button>
  );
}

// ─── Stat pill ───────────────────────────────────────────────────────────────
function StatPill({ value, label, color }: { value: string; label: string; color: string }) {
  return (
    <div className="flex-1 text-center py-2.5 px-2 rounded-lg border border-white/[0.06] bg-white/[0.02]">
      <p className="text-[15px] font-semibold tabular-nums" style={{ color }}>{value}</p>
      <p className="text-[10px] text-gray-600 mt-0.5 leading-tight">{label}</p>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════════════════════
// 1. COMMUNITY MEMBER — inline banner (renders above resource list in sidebar)
// ═══════════════════════════════════════════════════════════════════════════════
interface CommunityBannerProps {
  onDismiss: () => void;
}

export function CommunityWelcomeBanner({ onDismiss }: CommunityBannerProps) {
  const openCount = RESOURCES.filter((r) => r.status === 'open').length;
  const nearestShelter = RESOURCES.find((r) => r.category === 'shelter' && r.status === 'open');

  return (
    <div className="mx-3 mt-3 rounded-lg border border-emerald-500/20 bg-emerald-500/[0.06] overflow-hidden">
      {/* Top bar */}
      <div className="h-[2px] bg-emerald-500/60" />

      <div className="p-3">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <p className="text-[12px] font-semibold text-emerald-300">You are now connected</p>
          </div>
          <DismissButton onClick={onDismiss} />
        </div>

        <p className="text-[12px] text-gray-400 leading-relaxed mb-3">
          {openCount} verified relief sites are active in your area. The list below is sorted by proximity and availability.
        </p>

        {/* Nearest shelter callout */}
        {nearestShelter && (
          <div className="flex items-center gap-2 p-2 rounded-md bg-white/[0.04] border border-white/[0.06]">
            <MapPin className="w-3 h-3 text-blue-400 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-medium text-gray-300 truncate">
                Nearest shelter: {nearestShelter.name.split('—')[0].trim()}
              </p>
              <p className="text-[10px] text-gray-600">{nearestShelter.distance} · {nearestShelter.hours}</p>
            </div>
            <ArrowRight className="w-3 h-3 text-gray-600 shrink-0" />
          </div>
        )}

        {/* Quick filter suggestion */}
        <p className="text-[10px] text-gray-600 mt-2">
          Use the filters above to find shelter, food, or medical care.
        </p>
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════════════════════
// 2. RESOURCE PROVIDER — full sidebar panel
// ═══════════════════════════════════════════════════════════════════════════════
interface ProviderPanelProps {
  onDismiss: () => void;
}

const STATUSES = [
  { id: 'open',    label: 'Operational',  color: '#34D399' },
  { id: 'limited', label: 'Limited',      color: '#F5A524' },
  { id: 'closed',  label: 'Offline',      color: '#6B7280' },
] as const;

export function ProviderHubPanel({ onDismiss }: ProviderPanelProps) {
  const [status, setStatus] = useState<'open' | 'limited' | 'closed'>('open');
  const activeStatus = STATUSES.find((s) => s.id === status)!;

  const openSiteCount = RESOURCES.filter((r) => r.status === 'open').length;

  return (
    <div className="h-full flex flex-col bg-[#0d0f18] overflow-hidden">
      {/* Color bar — amber for provider */}
      <div className="h-[3px] bg-amber-500/80" />

      {/* Header */}
      <div className="px-4 py-3.5 border-b border-white/[0.06] flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-amber-500/80 mb-1">
            Resource Provider
          </p>
          <h2 className="text-[14px] font-semibold text-white leading-snug">Provider Hub</h2>
          <p className="text-[11px] text-gray-500 mt-0.5">Your organization is active in the network.</p>
        </div>
        <DismissButton onClick={onDismiss} />
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Confirmation notice */}
        <div className="px-4 pt-4 pb-3">
          <div className="flex items-start gap-2.5 p-3 rounded-lg bg-amber-500/[0.07] border border-amber-500/20">
            <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-[12px] font-semibold text-amber-300">Registration confirmed</p>
              <p className="text-[11px] text-gray-500 mt-0.5 leading-snug">
                Your organization has been added as a local support provider. A coordinator will verify your listing within 2 hours.
              </p>
            </div>
          </div>
        </div>

        {/* Operating status */}
        <div className="px-4 pb-4 border-b border-white/[0.06]">
          <SectionLabel>Operating Status</SectionLabel>
          <div className="flex gap-1.5">
            {STATUSES.map((s) => (
              <button
                key={s.id}
                onClick={() => setStatus(s.id)}
                className={clsx(
                  'flex-1 py-2 rounded-md text-[11px] font-semibold border transition-all',
                  status === s.id
                    ? 'text-white'
                    : 'border-white/[0.06] bg-white/[0.02] text-gray-600 hover:text-gray-400 hover:border-white/10'
                )}
                style={
                  status === s.id
                    ? { backgroundColor: `${s.color}18`, borderColor: `${s.color}50`, color: s.color }
                    : undefined
                }
              >
                {s.label}
              </button>
            ))}
          </div>
          <p className="text-[10px] text-gray-600 mt-2">
            Current status:{' '}
            <span className="font-semibold" style={{ color: activeStatus.color }}>
              {activeStatus.label}
            </span>
            {' '}· Visible to all network participants
          </p>
        </div>

        {/* Active network stats */}
        <div className="px-4 py-4 border-b border-white/[0.06]">
          <SectionLabel>Network Overview</SectionLabel>
          <div className="flex gap-2">
            <StatPill value={String(openSiteCount)} label="Active sites" color="#34D399" />
            <StatPill value="2.1k" label="People served" color="#4F87FF" />
            <StatPill value="12" label="Providers online" color="#F5A524" />
          </div>
        </div>

        {/* First actions */}
        <div className="px-4 py-4 space-y-2">
          <SectionLabel>First Actions</SectionLabel>

          <ActionRow
            icon={<Package className="w-4 h-4" />}
            label="Add available resources"
            description="List supplies, space, or services you can offer"
            badge="Priority"
            badgeColor="#F5A524"
          />
          <ActionRow
            icon={<BarChart3 className="w-4 h-4" />}
            label="Update capacity"
            description="Set how many people or units you can currently support"
          />
          <ActionRow
            icon={<AlertTriangle className="w-4 h-4" />}
            label="Flag support needs"
            description="Request supplies, staff, or logistics support"
            badge="New"
            badgeColor="#F05252"
          />
          <ActionRow
            icon={<MapPin className="w-4 h-4" />}
            label="Confirm your location on map"
            description="Verify your pin appears correctly for field teams"
          />
        </div>
      </div>

      {/* Footer CTA */}
      <div className="px-4 py-3 border-t border-white/[0.06]">
        <button
          onClick={onDismiss}
          className="w-full flex items-center justify-center gap-1.5 py-2 rounded-md border border-white/10 hover:bg-white/5 text-gray-400 hover:text-white text-[13px] font-medium transition-colors"
        >
          <Eye className="w-3.5 h-3.5" />
          View all active sites on map
        </button>
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════════════════════
// 3. RESPONSE COORDINATOR — full sidebar panel
// ═══════════════════════════════════════════════════════════════════════════════
interface CoordinatorPanelProps {
  onDismiss: () => void;
  onFilterChange?: (cat: string) => void;
}

const INCIDENT_CATEGORIES = [
  { label: 'Shelter',   count: 2, color: '#4F87FF' },
  { label: 'Medical',   count: 2, color: '#F05252' },
  { label: 'Food',      count: 1, color: '#F5A524' },
  { label: 'Water',     count: 1, color: '#22C4E8' },
];

const INCOMING_NEEDS = [
  { site: 'École Primaire Kimbanseke', type: 'Bedding shortage', priority: 'high',  time: '8 min ago' },
  { site: 'WFP Distribution — Masina', type: 'Restocking required',  priority: 'medium', time: '22 min ago' },
  { site: 'OCHA Convoy — East',         type: 'Route clearance needed', priority: 'high', time: '41 min ago' },
];

const PRIORITY_COLORS: Record<string, string> = {
  high:   '#F05252',
  medium: '#F5A524',
  low:    '#34D399',
};

export function CoordinatorOpsPanel({ onDismiss }: CoordinatorPanelProps) {
  const [activeTab, setActiveTab] = useState<'needs' | 'providers'>('needs');

  const openCount   = RESOURCES.filter((r) => r.status === 'open').length;
  const limitedCount = RESOURCES.filter((r) => r.status === 'limited').length;
  const fullCount   = RESOURCES.filter((r) => r.status === 'full').length;

  return (
    <div className="h-full flex flex-col bg-[#0d0f18] overflow-hidden">
      {/* Color bar — purple for coordinator */}
      <div className="h-[3px] bg-violet-500/80" />

      {/* Header */}
      <div className="px-4 py-3.5 border-b border-white/[0.06] flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-violet-400/80 mb-1">
            Response Coordinator
          </p>
          <h2 className="text-[14px] font-semibold text-white leading-snug">Operations Center</h2>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
            </span>
            <span className="text-[10px] text-emerald-500/80 font-medium">Connected to coordination network</span>
          </div>
        </div>
        <DismissButton onClick={onDismiss} />
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Confirmation notice */}
        <div className="px-4 pt-4 pb-3">
          <div className="flex items-start gap-2.5 p-3 rounded-lg bg-violet-500/[0.07] border border-violet-500/20">
            <Radio className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-[12px] font-semibold text-violet-300">Network access granted</p>
              <p className="text-[11px] text-gray-500 mt-0.5 leading-snug">
                Your organization is now connected to the coordination network. You have read access to all active providers and incoming field reports.
              </p>
            </div>
          </div>
        </div>

        {/* Incident stats */}
        <div className="px-4 pb-4 border-b border-white/[0.06]">
          <SectionLabel>Incident Snapshot · Kinshasa East</SectionLabel>
          <div className="flex gap-2 mb-3">
            <StatPill value={String(openCount)}    label="Sites open"    color="#34D399" />
            <StatPill value={String(limitedCount)} label="Limited"       color="#F5A524" />
            <StatPill value={String(fullCount)}    label="At capacity"   color="#F05252" />
          </div>

          <div className="space-y-1.5">
            {INCIDENT_CATEGORIES.map((cat) => (
              <div key={cat.label} className="flex items-center gap-2">
                <span className="text-[11px] text-gray-500 w-16 shrink-0">{cat.label}</span>
                <div className="flex-1 h-1 bg-white/[0.06] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${(cat.count / 4) * 100}%`, backgroundColor: cat.color }}
                  />
                </div>
                <span className="text-[11px] tabular-nums text-gray-600 w-4 text-right">{cat.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tab: Needs / Providers */}
        <div className="px-4 pt-3 pb-1 border-b border-white/[0.06]">
          <div className="flex gap-1 bg-white/[0.04] rounded-md p-0.5">
            {(['needs', 'providers'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={clsx(
                  'flex-1 py-1.5 rounded text-[11px] font-semibold capitalize transition-all',
                  activeTab === tab
                    ? 'bg-white/10 text-white'
                    : 'text-gray-600 hover:text-gray-400'
                )}
              >
                {tab === 'needs' ? 'Incoming Needs' : 'Active Providers'}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'needs' ? (
          <div className="px-4 py-3 space-y-2">
            {INCOMING_NEEDS.map((need, i) => (
              <div
                key={i}
                className="flex items-start gap-2.5 p-2.5 rounded-lg border border-white/[0.06] bg-white/[0.02]"
              >
                <div
                  className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5"
                  style={{ backgroundColor: PRIORITY_COLORS[need.priority] }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-medium text-gray-200 truncate">{need.type}</p>
                  <p className="text-[11px] text-gray-600 truncate">{need.site}</p>
                </div>
                <span className="text-[10px] text-gray-700 shrink-0 mt-0.5">{need.time}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-4 py-3 space-y-2">
            {RESOURCES.filter((r) => r.verifiedBy).map((r) => (
              <div
                key={r.id}
                className="flex items-center gap-2.5 p-2.5 rounded-lg border border-white/[0.06] bg-white/[0.02]"
              >
                <Activity className="w-3.5 h-3.5 text-gray-600 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-medium text-gray-200 truncate">{r.name.split('—')[0].trim()}</p>
                  <p className="text-[10px] text-gray-600">{r.verifiedBy} · {r.city.split(',')[1]?.trim()}</p>
                </div>
                <span
                  className={clsx(
                    'text-[10px] font-semibold uppercase tracking-wide shrink-0',
                    r.status === 'open' ? 'text-emerald-400' : r.status === 'limited' ? 'text-amber-400' : 'text-red-400'
                  )}
                >
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Quick actions */}
        <div className="px-4 pb-4 pt-1 border-t border-white/[0.06] space-y-2 mt-2">
          <SectionLabel>Quick Actions</SectionLabel>
          <ActionRow
            icon={<Filter className="w-4 h-4" />}
            label="Filter by resource category"
            description="Narrow the map to a specific resource type"
          />
          <ActionRow
            icon={<Zap className="w-4 h-4" />}
            label="Escalate critical need"
            description="Notify the OCHA duty officer immediately"
            badge="OCHA"
            badgeColor="#A78BFA"
          />
          <ActionRow
            icon={<Users className="w-4 h-4" />}
            label="Assign field team"
            description="Deploy personnel to a flagged location"
          />
          <ActionRow
            icon={<ShieldCheck className="w-4 h-4" />}
            label="Verify provider listing"
            description="Review and approve pending registrations"
            badge="3 pending"
            badgeColor="#F5A524"
          />
          <ActionRow
            icon={<Clock className="w-4 h-4" />}
            label="View incident timeline"
            description="Full log of reported events since 06:00"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-white/[0.06]">
        <button
          onClick={onDismiss}
          className="w-full flex items-center justify-center gap-1.5 py-2 rounded-md border border-white/10 hover:bg-white/5 text-gray-400 hover:text-white text-[13px] font-medium transition-colors"
        >
          <Eye className="w-3.5 h-3.5" />
          View full operational map
        </button>
      </div>
    </div>
  );
}
