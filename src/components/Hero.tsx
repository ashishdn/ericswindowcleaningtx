import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS_CONTACT, HERO_MEDIA, HERO_SPECS } from '../data/businessData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onBookClick: () => void;
  onExploreServices: () => void;
}

export function Hero({ onBookClick, onExploreServices }: HeroProps) {
  return (
    <section
      id="top"
      className="border-b border-slate-200 bg-gradient-to-b from-sky-50/60 via-white to-white"
    >
      <div className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 lg:px-8 lg:pt-12 lg:pb-14">
        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Proposition & Primary Conversion Action */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:py-1">
            <div>
              <p className="text-sm font-semibold text-sky-800">
                Graham, TX{' '}
                <span aria-hidden="true" className="mx-1.5 text-amber-500">
                  ·
                </span>{' '}
                Possum Kingdom Lake{' '}
                <span aria-hidden="true" className="mx-1.5 text-amber-500">
                  ·
                </span>{' '}
                Young County
              </p>

              <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.65rem)] font-bold leading-[1.06] tracking-tight text-[#0B1F3A]">
                Streak-free glass care for North Texas homes &amp; lakefront estates.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Family-owned in Graham by Eric Rodgers. We combine ground-fed pure RO/DI water poles up to four stories with traditional hand-squeegee precision so your windows, storefronts, gutters, and solar panels gleam without harsh chemicals.
              </p>
            </div>

            <div className="mt-7">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#13325B] to-[#0B1F3A] px-6 py-3 text-base font-semibold text-white shadow-sm ring-1 ring-[#0B1F3A] transition-all duration-150 hover:-translate-y-[1px] hover:from-sky-600 hover:to-sky-700 hover:ring-sky-700 hover:shadow-[0_8px_20px_-6px_rgba(3,105,161,0.5)] active:translate-y-0 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 cursor-pointer"
                >
                  <span>Get Your Free Estimate</span>
                  <ArrowRight
                    className="h-4 w-4 text-amber-300 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={onExploreServices}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-all duration-150 hover:-translate-y-[1px] hover:border-sky-600 hover:bg-sky-50/50 hover:text-[#0B1F3A] active:translate-y-0 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 cursor-pointer"
                >
                  Browse Service Categories
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200/80 pt-4 text-sm text-slate-600">
                <a
                  href={BUSINESS_CONTACT.phoneHref}
                  className="inline-flex min-h-[40px] items-center gap-2 font-mono font-semibold text-[#0B1F3A] tabular-nums transition-colors hover:text-sky-700"
                >
                  <Phone className="h-4 w-4 text-sky-700" aria-hidden="true" />
                  <span>{BUSINESS_CONTACT.phoneDisplay}</span>
                </a>
                <span aria-hidden="true" className="hidden text-slate-300 sm:inline">
                  ·
                </span>
                <span>Text or call for same-week North Texas quotes</span>
              </div>
            </div>
          </div>

          {/* Right Column: Full-height Visual Anchor with High-Contrast Measured Overlay */}
          <div className="lg:col-span-6">
            <div className="relative h-72 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-900 sm:h-96 lg:h-full lg:min-h-[430px]">
              <ResilientImage
                src={HERO_MEDIA.src}
                alt={HERO_MEDIA.alt}
                fallbackTitle="Possum Kingdom Lakefront Residential Window Cleaning"
                className="h-full w-full object-cover"
              />
              {/* Strong bottom contrast scrim so white text is crisp over sunlit limestone */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#071324] via-[#071324]/80 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs font-semibold tracking-wide text-amber-300">
                  Possum Kingdom Lakefront Specialists
                </p>
                <p className="mt-1 text-sm font-medium leading-snug text-white sm:text-base">
                  Multi-story limestone &amp; glass homes cleaned safely from the ground.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Navy Specification Strip */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-slate-800 rounded-xl bg-[#0B1F3A] text-white sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {HERO_SPECS.map((spec) => (
            <div key={spec.value} className="px-6 py-4 sm:py-5">
              <p className="font-display text-lg font-bold tracking-tight text-amber-300 tabular-nums">
                {spec.value}
              </p>
              <p className="mt-0.5 text-sm text-slate-200">{spec.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
