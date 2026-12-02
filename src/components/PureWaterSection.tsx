import { CheckCircle2 } from 'lucide-react';
import { CLEANING_METHODS, PURE_WATER_MEDIA } from '../data/businessData';
import { ResilientImage } from './ResilientImage';

interface PureWaterSectionProps {
  onBookClick: () => void;
}

export function PureWaterSection({ onBookClick }: PureWaterSectionProps) {
  return (
    <section
      id="pure-water"
      className="border-y border-slate-800 bg-[#0B1F3A] py-12 text-slate-100 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Craftsmanship & Equipment Explanation */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-semibold tracking-wide text-amber-300">
                How We Clean Without Streaks or Chemicals
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Two proven methods matched to every pane on your property.
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
                Multi-story lakefront glass and indoor living-room windows require different tools. We pair hospital-grade reverse osmosis water purification outside with classic hand-squeegee precision inside.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {CLEANING_METHODS.map((method) => (
                  <div
                    key={method.step}
                    className="flex flex-col justify-between rounded-xl border border-slate-700/80 bg-[#0F284A] p-5 sm:p-6"
                  >
                    <div>
                      <p className="font-mono text-xs font-semibold text-amber-300">
                        {method.step}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-bold tracking-wide text-white">
                        {method.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-sky-200">
                        {method.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {method.description}
                      </p>
                    </div>

                    <ul className="mt-4 space-y-2 border-t border-slate-700/80 pt-4">
                      {method.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-sm text-slate-100"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
              <p className="text-sm text-slate-300">
                Pet-safe, plant-safe, and safe around Possum Kingdom Lake shorelines.
              </p>
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-[1px] hover:bg-sky-500 hover:shadow-[0_6px_16px_-4px_rgba(14,165,233,0.45)] active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                Schedule Pure-Water Wash
              </button>
            </div>
          </div>

          {/* Right: Equipment Photography with High-Contrast Measured Bottom Scrim */}
          <div className="lg:col-span-5">
            <div className="relative h-80 w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-900 sm:h-96 lg:h-full lg:min-h-[460px]">
              <ResilientImage
                src={PURE_WATER_MEDIA.src}
                alt={PURE_WATER_MEDIA.alt}
                fallbackTitle="Pure-Water RO/DI Carbon-Fiber Pole System"
                className="h-full w-full object-cover object-right"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#071324] via-[#071324]/85 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="font-mono text-xs font-semibold text-amber-300 tabular-nums">
                  000 PPM Total Dissolved Solids
                </p>
                <p className="mt-1 text-sm font-medium leading-snug text-white">
                  Carbon-fiber reach cleans upper-story stone &amp; glass cleanly without leaning ladders on gutters or flowerbeds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
