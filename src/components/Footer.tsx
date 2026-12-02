import { ArrowUp, ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_CONTACT } from '../data/businessData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-800 bg-[#071426] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Top Footer Row: 4 Structured Columns */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Conversion CTA */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="font-display text-xl font-bold tracking-tight text-white transition-colors hover:text-sky-300"
            >
              {BUSINESS_CONTACT.brandName}
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Family-owned and operated by {BUSINESS_CONTACT.owner} in{' '}
              {BUSINESS_CONTACT.baseCity}. Trusted for streak-free residential windows, Possum Kingdom Lake estates, commercial storefronts, gutters, and solar panels.
            </p>
            <div className="mt-6">
              <a
                href="#book-estimate"
                className="group inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-sky-600 px-5 py-2 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-[1px] hover:bg-sky-500 hover:shadow-[0_6px_16px_-4px_rgba(14,165,233,0.4)] active:translate-y-0"
              >
                <span>Request Free Estimate</span>
                <ArrowUpRight
                  className="h-4 w-4 text-amber-300 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-amber-300">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#services"
                  className="inline-block text-slate-300 transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
                >
                  Residential &amp; Lakefront Windows
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="inline-block text-slate-300 transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
                >
                  Commercial &amp; Storefront Glass
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="inline-block text-slate-300 transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
                >
                  Gutter Clearing &amp; Downspouts
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="inline-block text-slate-300 transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
                >
                  Solar Panel Pure-Water Wash
                </a>
              </li>
              <li>
                <a
                  href="#pure-water"
                  className="inline-block text-slate-300 transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
                >
                  4-Story RO/DI Pure-Water System
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Service Areas */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider text-amber-300">
              Service Areas
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#service-area"
                  className="inline-block text-slate-300 transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
                >
                  Graham, TX
                </a>
              </li>
              <li>
                <a
                  href="#service-area"
                  className="inline-block text-slate-300 transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
                >
                  Possum Kingdom Lake
                </a>
              </li>
              <li>
                <a
                  href="#service-area"
                  className="inline-block text-slate-300 transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
                >
                  The Cliffs &amp; Gaines Bend
                </a>
              </li>
              <li>
                <a
                  href="#service-area"
                  className="inline-block text-slate-300 transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
                >
                  Graford, TX
                </a>
              </li>
              <li>
                <a
                  href="#service-area"
                  className="inline-block text-slate-300 transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
                >
                  Olney &amp; Young County
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Contact & Hours */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-amber-300">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={BUSINESS_CONTACT.phoneHref}
                  className="group inline-flex items-center gap-2.5 font-mono font-semibold text-white tabular-nums transition-colors duration-150 hover:text-sky-300"
                >
                  <Phone className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                  <span>{BUSINESS_CONTACT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_CONTACT.emailHref}
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
                >
                  <Mail className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                  <span>{BUSINESS_CONTACT.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>Mon – Sat · 7:30 AM – 6:00 PM</span>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>Based in Graham, TX · Serving North Texas</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Quiet Bottom Legal & Utility Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800/90 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>
              © {currentYear} {BUSINESS_CONTACT.brandName}. All rights reserved.
            </span>
            <span aria-hidden="true" className="text-slate-700">
              ·
            </span>
            <span>{BUSINESS_CONTACT.website}</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-slate-800 bg-slate-900/60 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors duration-150 hover:border-slate-600 hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
