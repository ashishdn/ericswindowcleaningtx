import { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { SERVICE_AREAS, TESTIMONIALS } from '../data/businessData';

interface ProofAndAreasSectionProps {
  onSelectAreaForBooking: (areaName: string) => void;
}

export function ProofAndAreasSection({
  onSelectAreaForBooking,
}: ProofAndAreasSectionProps) {
  const [selectedAreaId, setSelectedAreaId] = useState<string>(
    SERVICE_AREAS[0].id
  );

  const activeArea =
    SERVICE_AREAS.find((area) => area.id === selectedAreaId) ??
    SERVICE_AREAS[0];

  return (
    <div className="bg-white">
      {/* Service Area Interactive Coverage Explorer */}
      <section
        id="service-area"
        className="border-b border-slate-200 py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Territory Selection */}
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-sky-800">
                Local Route Coverage
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
                Serving Graham, Possum Kingdom Lake &amp; surrounding towns.
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                Select your area to view weekly route cadence and schedule directly into our local dispatch queue.
              </p>

              <div
                role="tablist"
                aria-label="North Texas service areas"
                className="mt-6 flex flex-col gap-2"
              >
                {SERVICE_AREAS.map((area) => {
                  const isActive = area.id === activeArea.id;
                  return (
                    <button
                      key={area.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setSelectedAreaId(area.id)}
                      className={`flex min-h-[50px] w-full items-center justify-between gap-4 rounded-lg border px-4 py-2.5 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                        isActive
                          ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50/40'
                      }`}
                    >
                      <span className="font-display text-base font-semibold">
                        {area.name}
                      </span>
                      <span
                        className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                          isActive ? 'text-amber-300' : 'text-slate-500'
                        }`}
                      >
                        {area.scheduleCadence}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Active Service Area Detail Panel */}
            <div className="lg:col-span-7">
              <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-[#F4F7FA] p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                    <div>
                      <p className="text-xs font-semibold text-sky-800">
                        {activeArea.regionLabel}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl">
                        {activeArea.name}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700">
                      <MapPin className="h-4 w-4 text-sky-700" aria-hidden="true" />
                      <span>{activeArea.scheduleCadence}</span>
                    </span>
                  </div>

                  <p className="mt-5 text-base leading-relaxed text-slate-700">
                    {activeArea.description}
                  </p>

                  <div className="mt-6">
                    <h4 className="text-xs font-semibold tracking-wide text-slate-500">
                      Frequently Serviced Neighborhoods &amp; Corridors
                    </h4>
                    <ul className="mt-2.5 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                      {activeArea.neighborhoods.map((place) => (
                        <li
                          key={place}
                          className="border-b border-slate-200/90 py-2 text-sm font-medium text-[#0B1F3A]"
                        >
                          {place}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                  <p className="text-sm text-slate-600">
                    Need service slightly outside these towns? Call for custom rural routing.
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectAreaForBooking(activeArea.name)}
                    className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-b from-sky-600 to-sky-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-[1px] hover:from-sky-500 hover:to-sky-600 hover:shadow-[0_6px_16px_-4px_rgba(3,105,161,0.45)] active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                  >
                    <span>Schedule in {activeArea.name}</span>
                    <ArrowRight
                      className="h-4 w-4 text-amber-300 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Attributable Customer Proof */}
      <section
        id="reviews"
        className="border-b border-slate-200 bg-[#F4F7FA] py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-sky-800">
              Verified Local Outcomes
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
              Trusted across Young County homes, storefronts &amp; lake residences.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.author}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <p className="font-mono text-xs font-semibold text-amber-700">
                    {item.outcome}
                  </p>
                  <blockquote className="mt-3.5 text-base leading-relaxed text-slate-700">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-5 border-t border-slate-100 pt-4">
                  <p className="font-display text-base font-bold text-[#0B1F3A]">
                    {item.author}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-600">
                    {item.roleOrProperty}{' '}
                    <span aria-hidden="true" className="mx-1 text-slate-300">
                      ·
                    </span>{' '}
                    {item.location}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
