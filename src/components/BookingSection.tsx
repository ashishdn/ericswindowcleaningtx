import { FormEvent, useMemo, useState } from 'react';
import { Check, CheckCircle2, Phone } from 'lucide-react';
import {
  BUSINESS_CONTACT,
  SERVICE_AREAS,
  SERVICES,
  ServiceId,
} from '../data/businessData';

interface BookingSectionProps {
  selectedServices: ServiceId[];
  onToggleService: (serviceId: ServiceId) => void;
  selectedArea: string;
  onChangeArea: (area: string) => void;
}

type PropertyType = 'residential' | 'lakefront' | 'commercial';
type StoryCount = '1' | '2' | '3-4';

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  services?: string;
}

export function BookingSection({
  selectedServices,
  onToggleService,
  selectedArea,
  onChangeArea,
}: BookingSectionProps) {
  const [propertyType, setPropertyType] = useState<PropertyType>('residential');
  const [stories, setStories] = useState<StoryCount>('1');
  const [paneCount, setPaneCount] = useState<number>(20);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredWindow, setPreferredWindow] = useState('Morning (8am – 12pm)');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedConfirmation, setSubmittedConfirmation] = useState<{
    referenceCode: string;
    estimatedRange: string;
    name: string;
    area: string;
    serviceNames: string[];
  } | null>(null);

  const estimate = useMemo(() => {
    const activeIds: ServiceId[] =
      selectedServices.length > 0 ? selectedServices : ['residential-windows'];

    let baseMin = 0;

    if (activeIds.includes('residential-windows')) {
      const perPane = propertyType === 'lakefront' ? 9.5 : 8;
      baseMin += Math.max(135, Math.round(paneCount * perPane));
    }
    if (activeIds.includes('commercial-storefronts')) {
      baseMin += Math.max(75, Math.round(paneCount * 4.5));
    }
    if (activeIds.includes('gutter-clearing')) {
      baseMin += propertyType === 'lakefront' ? 185 : 145;
    }
    if (activeIds.includes('solar-panels')) {
      baseMin += 160;
    }
    if (activeIds.includes('fixtures-hard-water')) {
      baseMin += 65;
    }

    const storyMultiplier = stories === '3-4' ? 1.25 : stories === '2' ? 1.12 : 1;
    const adjustedMin = Math.round((baseMin * storyMultiplier) / 5) * 5;
    const adjustedMax = Math.round((adjustedMin * 1.18) / 5) * 5;

    return {
      min: adjustedMin,
      max: adjustedMax,
      formatted: `$${adjustedMin} – $${adjustedMax}`,
    };
  }, [paneCount, propertyType, selectedServices, stories]);

  const validateForm = (): boolean => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    const digitsOnly = phone.replace(/\D/g, '');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone number (e.g. 940-555-0192).';
    }
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address so we can send your quote.';
    }
    if (selectedServices.length === 0) {
      nextErrors.services = 'Select at least one service to request an estimate.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      const selectedTitles = SERVICES.filter((s) =>
        selectedServices.includes(s.id)
      ).map((s) => s.title);

      setSubmittedConfirmation({
        referenceCode: `ESC-${Math.floor(1000 + Math.random() * 9000)}`,
        estimatedRange: estimate.formatted,
        name: fullName.trim(),
        area: selectedArea,
        serviceNames: selectedTitles,
      });
      setIsSubmitting(false);
    }, 280);
  };

  const handleResetConfirmation = () => {
    setSubmittedConfirmation(null);
    setErrors({});
  };

  return (
    <section
      id="book-estimate"
      className="bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-sky-800">
            Instant Estimate &amp; Scheduling
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
            Request your free on-site or text estimate.
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-slate-600">
            Configure your property details for an instant ballpark range, then submit your preferred route window. Eric or a family crew member replies the same business day.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Deep Harbour Navy Interactive Estimate Calculator */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-xl bg-[#0B1F3A] p-6 text-white sm:p-7">
              <div>
                <div className="border-b border-slate-700/80 pb-5">
                  <p className="text-xs font-medium text-sky-200">
                    Estimated Range (Before Final Walk-Around)
                  </p>
                  <p className="mt-1 font-mono text-3xl font-bold tracking-tight text-amber-300 tabular-nums sm:text-4xl">
                    {estimate.formatted}
                  </p>
                  <p className="mt-1.5 text-xs text-slate-300">
                    Includes pure-water exterior rinse, eco-safe detailing, and zero surprise fees.
                  </p>
                </div>

                {/* Property Type */}
                <div className="mt-5">
                  <span className="block text-sm font-semibold text-white">
                    Property Type
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'residential', label: 'Home' },
                        { id: 'lakefront', label: 'Lakefront' },
                        { id: 'commercial', label: 'Commercial' },
                      ] as const
                    ).map((item) => {
                      const active = propertyType === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setPropertyType(item.id)}
                          className={`min-h-[42px] rounded-lg border px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                            active
                              ? 'border-sky-400 bg-sky-600 text-white'
                              : 'border-slate-700 bg-[#10294A] text-slate-200 hover:border-slate-500'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Stories / Reach Height */}
                <div className="mt-5">
                  <span className="block text-sm font-semibold text-white">
                    Building Height
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: '1', label: '1 Story' },
                        { id: '2', label: '2 Stories' },
                        { id: '3-4', label: '3–4 Stories' },
                      ] as const
                    ).map((item) => {
                      const active = stories === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setStories(item.id)}
                          className={`min-h-[42px] rounded-lg border px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                            active
                              ? 'border-amber-400 bg-amber-500 text-slate-950 font-semibold'
                              : 'border-slate-700 bg-[#10294A] text-slate-200 hover:border-slate-500'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Window / Pane Count Range */}
                <div className="mt-5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="pane-count-range"
                      className="text-sm font-semibold text-white"
                    >
                      Approximate Window Panes
                    </label>
                    <span className="font-mono text-sm font-semibold text-amber-300 tabular-nums">
                      {paneCount} panes
                    </span>
                  </div>
                  <input
                    id="pane-count-range"
                    type="range"
                    min={8}
                    max={65}
                    step={1}
                    value={paneCount}
                    onChange={(e) => setPaneCount(Number(e.target.value))}
                    className="mt-2.5 h-2 w-full cursor-pointer accent-amber-400"
                  />
                  <div className="mt-1 flex justify-between font-mono text-xs text-slate-300 tabular-nums">
                    <span>8 (Storefront)</span>
                    <span>65 (Large estate)</span>
                  </div>
                </div>
              </div>

              {/* Direct Call Fallback */}
              <div className="mt-6 border-t border-slate-700/80 pt-4">
                <p className="text-sm font-medium text-slate-200">
                  Prefer a direct phone quote?
                </p>
                <a
                  href={BUSINESS_CONTACT.phoneHref}
                  className="mt-1.5 inline-flex min-h-[40px] items-center gap-2 font-mono text-base font-semibold text-amber-300 tabular-nums hover:text-amber-200"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{BUSINESS_CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Booking Request Form */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7">
              {submittedConfirmation ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex h-full flex-col justify-between py-2"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 text-emerald-700">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                      <span className="text-sm font-semibold">
                        Estimate Request Received
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold text-[#0B1F3A]">
                      Thank you, {submittedConfirmation.name}.
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-slate-600">
                      We have logged your request for{' '}
                      <strong className="font-semibold text-[#0B1F3A]">
                        {submittedConfirmation.area}
                      </strong>{' '}
                      and will confirm your exact appointment window by phone or email today.
                    </p>

                    <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-slate-200 py-5 sm:grid-cols-2">
                      <div>
                        <dt className="text-xs font-medium text-slate-500">
                          Reference Number
                        </dt>
                        <dd className="mt-1 font-mono text-base font-semibold text-[#0B1F3A] tabular-nums">
                          {submittedConfirmation.referenceCode}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-slate-500">
                          Estimated Ballpark
                        </dt>
                        <dd className="mt-1 font-mono text-base font-semibold text-sky-800 tabular-nums">
                          {submittedConfirmation.estimatedRange}
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-xs font-medium text-slate-500">
                          Requested Services
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-slate-900">
                          {submittedConfirmation.serviceNames.join(' · ')}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleResetConfirmation}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 cursor-pointer"
                    >
                      Edit or Add Another Property
                    </button>
                    <a
                      href={BUSINESS_CONTACT.phoneHref}
                      className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-sky-800 hover:underline"
                    >
                      <span>Need urgent scheduling? Call {BUSINESS_CONTACT.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Multi-select services */}
                  <div>
                    <span className="block text-sm font-semibold text-[#0B1F3A]">
                      Services Needed
                    </span>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {SERVICES.map((service) => {
                        const checked = selectedServices.includes(service.id);
                        return (
                          <button
                            key={service.id}
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            onClick={() => onToggleService(service.id)}
                            className={`flex min-h-[42px] items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                              checked
                                ? 'border-sky-700 bg-sky-50 text-[#0B1F3A]'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                checked
                                  ? 'border-sky-700 bg-sky-700 text-white'
                                  : 'border-slate-300 bg-white'
                              }`}
                            >
                              {checked && <Check className="h-3 w-3" />}
                            </span>
                            <span className="truncate">{service.title}</span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.services && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.services}
                      </p>
                    )}
                  </div>

                  {/* Contact Grid */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-semibold text-[#0B1F3A]"
                      >
                        Full Name
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Sarah Mitchell"
                        aria-invalid={Boolean(errors.fullName)}
                        className="mt-1 block min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950 placeholder:text-slate-400 focus:border-sky-700 focus:outline-2 focus:outline-sky-700/20"
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-sm font-semibold text-[#0B1F3A]"
                      >
                        Phone Number
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(940) 555-0148"
                        aria-invalid={Boolean(errors.phone)}
                        className="mt-1 block min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-950 placeholder:font-sans placeholder:text-slate-400 focus:border-sky-700 focus:outline-2 focus:outline-sky-700/20"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-sm font-semibold text-[#0B1F3A]"
                      >
                        Email Address
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-1 block min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950 placeholder:text-slate-400 focus:border-sky-700 focus:outline-2 focus:outline-sky-700/20"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-area"
                        className="block text-sm font-semibold text-[#0B1F3A]"
                      >
                        City or Lake Community
                      </label>
                      <select
                        id="booking-area"
                        value={selectedArea}
                        onChange={(e) => onChangeArea(e.target.value)}
                        className="mt-1 block min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950 focus:border-sky-700 focus:outline-2 focus:outline-sky-700/20"
                      >
                        {SERVICE_AREAS.map((area) => (
                          <option key={area.id} value={area.name}>
                            {area.name}
                          </option>
                        ))}
                        <option value="Other North Texas Location">
                          Other North Texas Location
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Preferred Timing + Notes */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-window"
                        className="block text-sm font-semibold text-[#0B1F3A]"
                      >
                        Preferred Arrival Window
                      </label>
                      <select
                        id="booking-window"
                        value={preferredWindow}
                        onChange={(e) => setPreferredWindow(e.target.value)}
                        className="mt-1 block min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950 focus:border-sky-700 focus:outline-2 focus:outline-sky-700/20"
                      >
                        <option value="Morning (8am – 12pm)">Morning (8am – 12pm)</option>
                        <option value="Afternoon (12pm – 4pm)">Afternoon (12pm – 4pm)</option>
                        <option value="Before Storefront Opens (Early AM)">
                          Before Storefront Opens (Early AM)
                        </option>
                        <option value="Flexible / First Available">
                          Flexible / First Available
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-notes"
                        className="block text-sm font-semibold text-[#0B1F3A]"
                      >
                        Gate Code or Access Notes (Optional)
                      </label>
                      <input
                        id="booking-notes"
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g. Lake side patio, screen wash"
                        className="mt-1 block min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950 placeholder:text-slate-400 focus:border-sky-700 focus:outline-2 focus:outline-sky-700/20"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-600">
                      No payment due until every pane passes your walk-around inspection.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-gradient-to-b from-sky-600 to-sky-700 px-7 py-2.5 text-base font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-[1px] hover:from-sky-500 hover:to-sky-600 hover:shadow-[0_8px_20px_-6px_rgba(3,105,161,0.5)] active:translate-y-0 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                    >
                      {isSubmitting ? 'Sending Request...' : 'Request Free Estimate'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
