import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BUSINESS_CONTACT } from '../data/businessData';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Pure Water', href: '#pure-water' },
  { label: 'Service Area', href: '#service-area' },
  { label: 'Reviews', href: '#reviews' },
];

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNav = () => {
    setMobileMenuOpen(false);
  };

  const handleBookFromMenu = () => {
    setMobileMenuOpen(false);
    onBookClick();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 shadow-[0_1px_12px_-4px_rgba(11,31,58,0.08)] backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line text wordmark */}
        <a
          href="#top"
          className="font-display text-[19px] font-bold tracking-[-0.02em] text-[#0B1F3A] transition-colors duration-150 hover:text-sky-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
        >
          {BUSINESS_CONTACT.brandName}
        </a>

        {/* Zone 2: 4 concise single-line text links with precision underline sweep */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-2 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative rounded-md px-3.5 py-2 text-slate-600 transition-colors duration-150 hover:bg-sky-50/80 hover:text-[#0B1F3A] after:absolute after:inset-x-3.5 after:bottom-1 after:h-[2px] after:origin-left after:scale-x-0 after:rounded-full after:bg-sky-700 after:transition-transform after:duration-200 after:ease-out hover:after:scale-x-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA on desktop + compact mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="group hidden sm:inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#13325B] to-[#0B1F3A] px-5 py-2 text-sm font-semibold text-white shadow-sm ring-1 ring-[#0B1F3A] transition-all duration-150 hover:-translate-y-[1px] hover:from-sky-600 hover:to-sky-700 hover:ring-sky-700 hover:shadow-[0_6px_16px_-4px_rgba(3,105,161,0.45)] active:translate-y-0 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 cursor-pointer"
          >
            <span>Book Estimate</span>
            <ArrowRight
              className="h-4 w-4 text-amber-300 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0B1F3A] transition-colors duration-150 hover:border-sky-300 hover:bg-sky-50 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleMobileNav}
                className="flex min-h-[44px] items-center rounded-lg px-3.5 text-base font-medium text-slate-700 transition-colors duration-150 hover:bg-sky-50 hover:text-[#0B1F3A]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={handleBookFromMenu}
              className="group flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-sky-700 cursor-pointer"
            >
              <span>Book Free Estimate</span>
              <ArrowRight
                className="h-4 w-4 text-amber-300 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
            <a
              href={BUSINESS_CONTACT.phoneHref}
              className="flex min-h-[44px] w-full items-center justify-center rounded-lg border border-slate-200 px-5 py-2.5 font-mono text-sm font-semibold text-[#0B1F3A] tabular-nums transition-colors hover:border-sky-300 hover:bg-sky-50/60"
            >
              Call {BUSINESS_CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
