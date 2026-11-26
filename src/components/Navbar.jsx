import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { CalendarHeart, Menu, ShieldCheck, X } from 'lucide-react';
import { salonInfo } from '../data/siteData';
import { useSalon } from '../context/SalonContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/location', label: 'Location' },
  { to: '/contact', label: 'Contact' },
  { to: '/book', label: 'Book' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { selectedServiceIds, isOwnerLoggedIn } = useSalon();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2D6C5] bg-[#FAF6F0]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-t-full rounded-b-md border border-[#B88B4A] bg-[#163A6B] font-display text-xl font-semibold text-[#FAF6F0] shadow-xs transition-transform duration-300 group-hover:scale-105">
            N
          </span>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-semibold tracking-wide text-[#1B1917] sm:text-2xl">
                {salonInfo.name}
              </span>
              <span className="hidden h-1.5 w-1.5 rounded-full bg-[#B82030] sm:inline-block" />
            </div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#5C554E]">
              <span className="font-normal">{salonInfo.devanagariName}</span> · Dongri, Mumbai
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative text-sm font-medium tracking-wide transition-colors ${
                  isActive
                    ? 'text-[#163A6B] after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-full after:bg-[#B88B4A]'
                    : 'text-[#5C554E] hover:text-[#163A6B]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to={isOwnerLoggedIn ? '/owner-dashboard' : '/owner-login'}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E2D6C5] bg-[#F2EAE0] px-3.5 py-2 text-xs font-medium text-[#1B1917] transition hover:border-[#B88B4A] hover:text-[#163A6B]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#B88B4A]" />
            {isOwnerLoggedIn ? 'Owner Dashboard' : 'Owner Login'}
          </Link>

          <Link
            to="/book"
            className="inline-flex items-center gap-2 rounded-full bg-[#163A6B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF6F0] shadow-sm transition hover:bg-[#0E2546]"
          >
            <CalendarHeart className="h-3.5 w-3.5 text-[#D8B782]" />
            <span>Book Now</span>
            {selectedServiceIds.length > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B88B4A] px-1.5 text-[11px] font-bold text-[#1B1917]">
                {selectedServiceIds.length}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2D6C5] bg-[#F2EAE0] text-[#1B1917] lg:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E2D6C5] bg-[#FAF6F0] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#163A6B] text-[#FAF6F0]'
                      : 'text-[#1B1917] hover:bg-[#F2EAE0]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to={isOwnerLoggedIn ? '/owner-dashboard' : '/owner-login'}
              onClick={() => setMobileOpen(false)}
              className="mt-1 flex items-center justify-between rounded-xl border border-[#E2D6C5] bg-[#F2EAE0] px-4 py-2.5 text-sm font-medium text-[#1B1917]"
            >
              <span>{isOwnerLoggedIn ? 'Owner Dashboard' : 'Owner Login'}</span>
              <ShieldCheck className="h-4 w-4 text-[#B88B4A]" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
