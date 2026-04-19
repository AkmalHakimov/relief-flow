'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Shield, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { clsx } from 'clsx';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: '/', label: 'Map' },
    { href: '/join', label: 'Join & Help' },
  ];

  return (
    <nav className="bg-[#0d0f18] border-b border-white/[0.06] z-50 relative">
      <div className="max-w-screen-2xl mx-auto px-4">
        <div className="flex items-center justify-between h-12">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-md bg-orange-500/90 flex items-center justify-center">
              <Shield className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-semibold text-white text-[15px] tracking-tight">ReliefMap</span>
            <span className="hidden sm:inline-flex items-center gap-1 ml-0.5 text-[10px] font-semibold uppercase tracking-widest text-emerald-500/80 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">
              <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
              Live
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    'px-3 py-1.5 rounded-md text-[13px] font-medium transition-colors',
                    isActive
                      ? 'bg-white/8 text-white'
                      : 'text-gray-500 hover:text-gray-200 hover:bg-white/5'
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <Link
              href="/join"
              className="text-[13px] font-semibold px-3.5 py-1.5 rounded-md bg-orange-500/90 hover:bg-orange-500 text-white transition-colors"
            >
              Volunteer Now
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-1.5 rounded-md hover:bg-white/8 text-gray-400"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden py-2 border-t border-white/[0.06] space-y-0.5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={clsx(
                    'block px-3 py-2 rounded-md text-[13px] font-medium transition-colors',
                    isActive ? 'bg-white/8 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-1.5 pb-1 px-3">
              <Link
                href="/join"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center text-[13px] font-semibold px-3 py-2 rounded-md bg-orange-500/90 hover:bg-orange-500 text-white transition-colors"
              >
                Volunteer Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
