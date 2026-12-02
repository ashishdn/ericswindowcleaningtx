import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  SERVICES,
  ServiceCategory,
  ServiceId,
} from '../data/businessData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceId: ServiceId) => void;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'residential', label: 'Residential' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'exterior', label: 'Gutter & Solar' },
];

const RESIDENTIAL_INCLUDED_GRID = [
  { label: 'Interior Hand-Squeegee', detail: 'Shoe covers & drop cloths included' },
  { label: '4-Story Exterior Pole', detail: '000 PPM pure water, zero ladders' },
  { label: 'Screens & Window Tracks', detail: 'Washed, brushed & vacuumed dry' },
  { label: 'Lakefront Hard-Water Safe', detail: 'Gentle on stone & cedar trim' },
];

function ArchitecturalServiceVisual({ serviceId }: { serviceId: ServiceId }) {
  if (serviceId === 'solar-panels') {
    return (
      <div className="relative flex h-44 w-full items-center justify-between overflow-hidden border-b border-slate-200 bg-gradient-to-br from-[#0B1F3A] via-[#132E53] to-sky-900 p-6 text-white">
        <div className="max-w-[60%]">
          <p className="font-mono text-xs font-medium text-amber-300">
            000 PPM Deionized Rinse
          </p>
          <p className="mt-1.5 font-display text-lg font-bold leading-snug text-white">
            Restore full sunlight &amp; panel efficiency
          </p>
          <p className="mt-1 text-xs text-sky-100/90">
            Zero soap residue · Warranty-safe soft brush
          </p>
        </div>
        {/* Clean Geometric Solar Array SVG */}
        <svg
          viewBox="0 0 110 90"
          className="h-24 w-28 shrink-0 text-sky-300/90"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="8"
            y="14"
            width="94"
            height="62"
            rx="4"
            stroke="currentColor"
            strokeWidth="2"
            fill="#071526"
          />
          <line x1="39" y1="14" x2="39" y2="76" stroke="currentColor" strokeWidth="1.5" />
          <line x1="71" y1="14" x2="71" y2="76" stroke="currentColor" strokeWidth="1.5" />
          <line x1="8" y1="35" x2="102" y2="35" stroke="currentColor" strokeWidth="1.5" />
          <line x1="8" y1="55" x2="102" y2="55" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="92" cy="18" r="10" fill="#F59E0B" fillOpacity="0.22" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-44 w-full items-center justify-between overflow-hidden border-b border-slate-200 bg-gradient-to-br from-slate-900 via-[#162C46] to-slate-800 p-6 text-white">
      <div className="max-w-[62%]">
        <p className="font-mono text-xs font-medium text-amber-300">
          Detail Glass &amp; Lighting Care
        </p>
        <p className="mt-1.5 font-display text-lg font-bold leading-snug text-white">
          Coach lanterns, skylights &amp; mineral spots
        </p>
        <p className="mt-1 text-xs text-slate-200">
          Precision hand-detailing for high-visibility fixtures
        </p>
      </div>
      {/* Clean Architectural Lantern & Glass SVG */}
      <svg
        viewBox="0 0 100 90"
        className="h-24 w-24 shrink-0 text-amber-300"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M50 10L74 26H26L50 10Z"
          stroke="currentColor"
          strokeWidth="2"
          fill="#0B1F3A"
        />
        <rect
          x="32"
          y="26"
          width="36"
          height="42"
          stroke="currentColor"
          strokeWidth="2"
          fill="#10294A"
        />
        <line x1="50" y1="26" x2="50" y2="68" stroke="#7DD3FC" strokeWidth="1.5" />
        <circle cx="50" cy="47" r="7" fill="#FBBF24" fillOpacity="0.85" />
        <path d="M36 74H64" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const visibleServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="bg-[#F4F7FA] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Category Segmented Filter */}
        <div className="flex flex-col justify-between gap-5 border-b border-slate-200 pb-7 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-sky-800">
              Clear Service Categories
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
              Exterior &amp; glass services tailored for Texas properties.
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-slate-600">
              Filter by category or select any service below to pre-fill your instant estimate and booking request.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter services by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`min-h-[40px] rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                    isSelected
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B1F3A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced Bento Grid with Zero Awkward Empty Gaps */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {visibleServices.map((service) => {
            const isAllMode = activeCategory === 'all';
            const isWideFeatured = service.featured && isAllMode;

            // Balanced column spans in All mode:
            // Row 1: Card 01 (col-span-7) + Card 02 (col-span-5)
            // Row 2: Card 03 (col-span-4) + Card 04 (col-span-4) + Card 05 (col-span-4)
            const spanClass = isAllMode
              ? isWideFeatured
                ? 'md:col-span-2 lg:col-span-7 lg:grid lg:grid-cols-12'
                : service.id === 'commercial-storefronts'
                  ? 'lg:col-span-5'
                  : 'lg:col-span-4'
              : 'lg:col-span-6';

            return (
              <article
                key={service.id}
                className={`flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-150 hover:border-sky-300 ${spanClass}`}
              >
                {service.image ? (
                  <div
                    className={`relative overflow-hidden bg-slate-900 ${
                      isWideFeatured
                        ? 'h-56 lg:col-span-5 lg:h-full'
                        : 'h-44 w-full border-b border-slate-200'
                    }`}
                  >
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt ?? service.title}
                      fallbackTitle={service.title}
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071324]/75 to-transparent"
                    />
                    <p className="absolute bottom-3 left-4 font-mono text-xs font-medium text-amber-300">
                      {service.number} · {service.category.toUpperCase()}
                    </p>
                  </div>
                ) : (
                  <ArchitecturalServiceVisual serviceId={service.id} />
                )}

                <div
                  className={`flex flex-1 flex-col justify-between p-5 sm:p-6 ${
                    isWideFeatured ? 'lg:col-span-7' : ''
                  }`}
                >
                  <div>
                    <p className="text-xs font-semibold text-sky-800">
                      {service.categoryLabel}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#0B1F3A] sm:text-2xl">
                      {service.number}. {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {service.summary}
                    </p>

                    {isWideFeatured ? (
                      /* Structured 2x2 scope grid fills the wide card naturally with zero dead space */
                      <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {RESIDENTIAL_INCLUDED_GRID.map((item) => (
                          <div
                            key={item.label}
                            className="rounded-lg border border-slate-200/80 bg-[#F7F9FC] px-3.5 py-2.5"
                          >
                            <p className="flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A]">
                              <Check
                                className="h-3.5 w-3.5 shrink-0 text-sky-700"
                                aria-hidden="true"
                              />
                              <span>{item.label}</span>
                            </p>
                            <p className="mt-0.5 text-xs text-slate-600">
                              {item.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <ul className="mt-4 space-y-2">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-slate-700"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-sky-700"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <span className="font-mono text-xs font-medium text-slate-700 tabular-nums">
                      {service.unitLabel}
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectServiceForBooking(service.id)}
                      className="group inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-gradient-to-b from-[#13325B] to-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-[1px] hover:from-sky-600 hover:to-sky-700 hover:shadow-[0_6px_14px_-4px_rgba(3,105,161,0.4)] active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                    >
                      <span>Book This Service</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-amber-300 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
