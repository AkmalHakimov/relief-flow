import Link from 'next/link';
import { User, Building2, Heart, ArrowRight, Shield, Clock, MapPin } from 'lucide-react';

const JOIN_OPTIONS = [
  {
    href: '/join/citizen',
    icon: User,
    title: 'Citizen Volunteer',
    tagline: 'Help your community directly',
    description:
      'Sign up as an individual to volunteer at shelters, distribute supplies, assist with logistics, or donate resources to those in need.',
    benefits: ['Flexible scheduling', 'Match with nearby needs', 'Track your impact'],
    color: '#3B82F6',
    bg: '#3B82F615',
    border: '#3B82F630',
    cta: 'Sign up as Citizen',
  },
  {
    href: '/join/business',
    icon: Building2,
    title: 'Business Partner',
    tagline: 'Mobilize your resources',
    description:
      'Register your business to donate supplies, offer space, provide services, or coordinate with relief teams for large-scale impact.',
    benefits: ['Tax-deductible donations', 'Verified partner badge', 'Coordinated logistics'],
    color: '#F59E0B',
    bg: '#F59E0B15',
    border: '#F59E0B30',
    cta: 'Register Business',
  },
  {
    href: '/join/organization',
    icon: Heart,
    title: 'Relief Organization',
    tagline: 'Coordinate at scale',
    description:
      'Onboard your nonprofit, government agency, or relief organization to list resources, manage volunteers, and coordinate response efforts.',
    benefits: ['Resource management dashboard', 'Volunteer coordination', 'Official verified listing'],
    color: '#10B981',
    bg: '#10B98115',
    border: '#10B98130',
    cta: 'Onboard Organization',
  },
];

const IMPACT_STATS = [
  { value: '4,200+', label: 'Volunteers active', icon: User },
  { value: '280', label: 'Resources listed', icon: MapPin },
  { value: '18,000+', label: 'People helped', icon: Heart },
  { value: '24/7', label: 'Real-time updates', icon: Clock },
];

export default function JoinPage() {
  return (
    <div className="flex-1 overflow-y-auto">
      {/* Hero */}
      <div className="relative bg-gradient-to-b from-[#1a1d2e] to-[#0f1117] border-b border-white/8">
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <div className="inline-flex items-center gap-2 bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            <Shield className="w-3.5 h-3.5" />
            Community Response Network
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Help when it matters most
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Join thousands of volunteers, businesses, and organizations working together to provide
            emergency relief. Choose how you want to contribute.
          </p>
        </div>
      </div>

      {/* Impact stats */}
      <div className="bg-[#12141c] border-b border-white/8">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {IMPACT_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Join options */}
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-6">
          {JOIN_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            return (
              <Link
                key={opt.href}
                href={opt.href}
                className="group flex flex-col rounded-2xl border p-6 transition-all duration-200 hover:border-white/20 hover:shadow-xl"
                style={{
                  backgroundColor: opt.bg,
                  borderColor: opt.border,
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${opt.color}20`, border: `1px solid ${opt.color}40` }}
                >
                  <Icon className="w-6 h-6" style={{ color: opt.color }} />
                </div>

                <h2 className="text-xl font-bold text-white mb-1">{opt.title}</h2>
                <p className="text-sm font-medium mb-3" style={{ color: opt.color }}>
                  {opt.tagline}
                </p>
                <p className="text-sm text-gray-400 leading-relaxed flex-1">{opt.description}</p>

                <ul className="mt-4 mb-6 space-y-2">
                  {opt.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm text-gray-300">
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: opt.color }}
                      />
                      {b}
                    </li>
                  ))}
                </ul>

                <div
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold transition-all group-hover:gap-3"
                  style={{
                    backgroundColor: `${opt.color}20`,
                    color: opt.color,
                    border: `1px solid ${opt.color}40`,
                  }}
                >
                  {opt.cta}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>

        <p className="text-center text-xs text-gray-600 mt-8">
          All submissions are reviewed by our team within 24 hours. For immediate assistance call 211.
        </p>
      </div>
    </div>
  );
}
