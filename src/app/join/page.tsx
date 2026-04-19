import Link from 'next/link';
import { Users, Package, Radio, ArrowRight, Shield, MapPin, Activity } from 'lucide-react';

const JOIN_OPTIONS = [
  {
    href: '/join/citizen',
    icon: Users,
    title: 'Community Member',
    tagline: 'Access verified relief resources near you',
    description:
      'Register to receive real-time information on nearby shelters, food distribution, medical care, and water points. Optionally list skills you can contribute.',
    benefits: [
      'Live map of verified relief sites',
      'Proximity-sorted resource list',
      'Safety and movement updates',
    ],
    color: '#4F87FF',
    bg: '#4F87FF0d',
    border: '#4F87FF25',
    cta: 'Register as Community Member',
  },
  {
    href: '/join/business',
    icon: Package,
    title: 'Resource Provider',
    tagline: "List your organization's available resources",
    description:
      'Register to make your supplies, space, vehicles, or services visible to response coordinators and field teams operating in the affected area.',
    benefits: [
      'Appear on the coordination map',
      'Manage capacity and availability',
      'Direct contact from field coordinators',
    ],
    color: '#F5A524',
    bg: '#F5A5240d',
    border: '#F5A52425',
    cta: 'Register as Resource Provider',
  },
  {
    href: '/join/organization',
    icon: Radio,
    title: 'Response Coordinator',
    tagline: 'Connect to the coordination network',
    description:
      'Onboard your UN agency, NGO, or government entity to monitor field conditions, review incoming needs, direct resources, and coordinate with other responders.',
    benefits: [
      'Full operational map access',
      'Incoming needs dashboard',
      'Provider and incident monitoring',
    ],
    color: '#A78BFA',
    bg: '#A78BFA0d',
    border: '#A78BFA25',
    cta: 'Register as Response Coordinator',
  },
];

const NETWORK_STATS = [
  { value: '8',     label: 'Active sites · Kinshasa East', icon: MapPin },
  { value: '12',    label: 'Verified providers online',    icon: Package },
  { value: '2,100', label: 'People reached today',         icon: Users },
  { value: '24/7',  label: 'Live coordination network',    icon: Activity },
];

export default function JoinPage() {
  return (
    <div className="flex-1 overflow-y-auto bg-[#0d0f18]">
      {/* Hero */}
      <div className="border-b border-white/[0.06]">
        <div className="max-w-4xl mx-auto px-6 py-14 text-center">
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[11px] font-semibold px-3 py-1.5 rounded-md uppercase tracking-widest mb-6">
            <Shield className="w-3 h-3" />
            Humanitarian Coordination Platform
          </div>
          <h1 className="text-[32px] md:text-[40px] font-bold text-white mb-3 leading-tight tracking-tight">
            Connect to the relief network
          </h1>
          <p className="text-[15px] text-gray-500 max-w-xl mx-auto leading-relaxed">
            ReliefMap links community members, resource providers, and response coordinators into a single operational picture. Select your role to get started.
          </p>
        </div>
      </div>

      {/* Network stats */}
      <div className="border-b border-white/[0.06] bg-white/[0.015]">
        <div className="max-w-4xl mx-auto px-6 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {NETWORK_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-[22px] font-bold text-white tabular-nums">{stat.value}</div>
                <div className="text-[11px] text-gray-600 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Role cards */}
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-5">
          {JOIN_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            return (
              <Link
                key={opt.href}
                href={opt.href}
                className="group flex flex-col rounded-xl border transition-all duration-200 hover:border-white/15 hover:shadow-2xl hover:shadow-black/30 overflow-hidden"
                style={{ backgroundColor: opt.bg, borderColor: opt.border }}
              >
                {/* Top accent */}
                <div className="h-[2px]" style={{ backgroundColor: `${opt.color}60` }} />

                <div className="p-5 flex flex-col flex-1">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 shrink-0"
                    style={{ backgroundColor: `${opt.color}15`, border: `1px solid ${opt.color}30` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: opt.color }} />
                  </div>

                  <p
                    className="text-[10px] font-bold uppercase tracking-widest mb-1"
                    style={{ color: `${opt.color}99` }}
                  >
                    {opt.title}
                  </p>
                  <h2 className="text-[15px] font-semibold text-white leading-snug mb-2">
                    {opt.tagline}
                  </h2>
                  <p className="text-[13px] text-gray-500 leading-relaxed flex-1">
                    {opt.description}
                  </p>

                  <ul className="mt-4 mb-5 space-y-1.5">
                    {opt.benefits.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-[12px] text-gray-400">
                        <span
                          className="w-1 h-1 rounded-full shrink-0"
                          style={{ backgroundColor: opt.color }}
                        />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div
                    className="flex items-center justify-center gap-2 w-full py-2 rounded-lg text-[12px] font-semibold transition-all group-hover:gap-3"
                    style={{
                      backgroundColor: `${opt.color}15`,
                      color: opt.color,
                      border: `1px solid ${opt.color}30`,
                    }}
                  >
                    {opt.cta}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <p className="text-center text-[11px] text-gray-700 mt-8">
          All registrations are reviewed within 2 hours during active emergencies. ·{' '}
          OCHA DRC Duty Officer: +243 99 700 0000
        </p>
      </div>
    </div>
  );
}
