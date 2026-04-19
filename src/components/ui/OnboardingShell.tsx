import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface OnboardingShellProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  iconColor: string;
  iconBg: string;
  children: React.ReactNode;
  backHref?: string;
  backLabel?: string;
}

export function OnboardingShell({
  title,
  subtitle,
  icon,
  iconColor,
  iconBg,
  children,
  backHref = '/join',
  backLabel = 'Back to Join',
}: OnboardingShellProps) {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-2xl mx-auto px-6 py-10">
        {/* Back link */}
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          {backLabel}
        </Link>

        {/* Header */}
        <div className="flex items-start gap-4 mb-8">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: iconBg, color: iconColor }}
          >
            {icon}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">{title}</h1>
            <p className="text-gray-400 mt-1 text-sm leading-relaxed">{subtitle}</p>
          </div>
        </div>

        {/* Form card */}
        <div className="bg-[#12141c] border border-white/8 rounded-2xl p-6 md:p-8">
          {children}
        </div>

        <p className="text-xs text-gray-600 text-center mt-6">
          By submitting, you agree to our{' '}
          <span className="text-gray-400 underline cursor-pointer">Terms of Service</span> and{' '}
          <span className="text-gray-400 underline cursor-pointer">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
}
