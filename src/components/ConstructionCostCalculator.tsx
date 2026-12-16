import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Layers,
  Ruler,
} from 'lucide-react';
import {
  CONSTRUCTION_PRICING_TIERS,
  formatInr,
  formatInrShort,
  type ConstructionTierId,
} from '../data/constructionPricing';
import { trackEvent } from '../utils/analytics';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './FloatingWhatsApp';
import { SectionHeading } from './SectionHeading';

const MIN_BUILT_UP_AREA = 800;
const MAX_BUILT_UP_AREA = 25000;

const FLOOR_OPTIONS = [
  { floors: 1, label: 'Ground Only (1)' },
  { floors: 2, label: 'G + 1 (2 Floors)' },
  { floors: 3, label: 'G + 2 (3 Floors)' },
  { floors: 4, label: 'G + 3 (4 Floors)' },
] as const;

const AREA_PRESETS = [800, 1000, 1250, 1500, 2000, 2500] as const;

interface ConstructionCostCalculatorProps {
  sectionId?: string;
  background?: 'white' | 'gray';
}

export function ConstructionCostCalculator({
  sectionId = 'construction-cost-calculator',
  background = 'white',
}: ConstructionCostCalculatorProps) {
  const [selectedTierId, setSelectedTierId] =
    useState<ConstructionTierId>('premium');
  const [areaInput, setAreaInput] = useState<string>(String(MIN_BUILT_UP_AREA));
  const [floors, setFloors] = useState<number>(1);

  const activeTier = useMemo(
    () =>
      CONSTRUCTION_PRICING_TIERS.find((t) => t.id === selectedTierId) ||
      CONSTRUCTION_PRICING_TIERS[1],
    [selectedTierId],
  );

  const parsedInput = Number(areaInput);
  const isBelowMinimum =
    areaInput.trim() === '' ||
    Number.isNaN(parsedInput) ||
    parsedInput < MIN_BUILT_UP_AREA;

  const effectiveAreaPerFloor = isBelowMinimum
    ? MIN_BUILT_UP_AREA
    : Math.min(MAX_BUILT_UP_AREA, Math.round(parsedInput));

  const totalBuiltUpArea = Math.max(
    MIN_BUILT_UP_AREA,
    Math.round(effectiveAreaPerFloor * floors),
  );
  const totalEstimatedCost = totalBuiltUpArea * activeTier.ratePerSqFt;

  const estimateSummary = `${activeTier.name} (${formatInr(activeTier.ratePerSqFt)}/sq. ft.) · ${totalBuiltUpArea.toLocaleString('en-IN')} sq. ft. (${floors} ${floors === 1 ? 'floor' : 'floors'}) · Estimated ${formatInr(totalEstimatedCost)}`;

  const whatsappEstimateMessage = `Hello VS Buildscape, I used your Home Cost Calculator and would like a consultation:\n- Package: ${activeTier.name} (${activeTier.scopeTitle})\n- Rate: ${formatInr(activeTier.ratePerSqFt)} / sq. ft.\n- Area per Floor: ${effectiveAreaPerFloor.toLocaleString('en-IN')} sq. ft.\n- Floors: ${floors}\n- Total Built-up Area: ${totalBuiltUpArea.toLocaleString('en-IN')} sq. ft.\n- Estimated Cost: ${formatInr(totalEstimatedCost)} (${formatInrShort(totalEstimatedCost)})`;

  const enquiryUrl = `/contact-us?service=${encodeURIComponent(
    'Residential Construction',
  )}&estimate=${encodeURIComponent(
    `${formatInr(totalEstimatedCost)} (${activeTier.name})`,
  )}&note=${encodeURIComponent(
    `Home Cost Calculator Estimate: ${estimateSummary}`,
  )}`;

  return (
    <section
      id={sectionId}
      className={`py-20 lg:py-24 border-b border-[#E5E8EC] dark:border-white/12 scroll-mt-24 ${
        background === 'gray' ? 'bg-[#F4F6F9] dark:bg-[#101218]' : 'bg-[#FBFCFE] dark:bg-[#0B0B0F]'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            kicker="Construction With Material · Pricing & Calculator"
            heading="Residential Construction Pricing &"
            headingLightSuffix="Home Cost Calculator."
            description="We execute residential construction exclusively with material (minimum 800 sq. ft. built-up area). Compare our three per-square-foot standards below and calculate an indicative budget for your home."
          />
          <Link
            to="/services/residential-construction"
            className="btn-pill btn-pill--outline shrink-0 self-start lg:self-auto"
          >
            <span>Construction Service Details</span>
            <ArrowRight className="w-4 h-4 btn-arrow" />
          </Link>
        </div>

        {/* 3 Pricing Standards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CONSTRUCTION_PRICING_TIERS.map((tier) => {
            const isSelected = tier.id === selectedTierId;
            return (
              <div
                key={tier.id}
                onClick={() => setSelectedTierId(tier.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedTierId(tier.id);
                  }
                }}
                aria-pressed={isSelected}
                className={`h-full rounded-[28px] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 cursor-pointer border-2 ${
                  isSelected
                    ? 'bg-[#0B0B0F] text-white border-[var(--brand-accent)] shadow-[0_24px_48px_-20px_rgba(11,11,15,0.4)] -translate-y-1'
                    : 'bg-white dark:bg-[#14161D] text-[#0B0B0F] dark:text-white border-[#E5E8EC] dark:border-white/12 hover:border-[var(--brand-accent)] hover:-translate-y-1 hover:shadow-[0_18px_38px_-18px_rgba(11,11,15,0.14)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <p
                      className={`text-xs font-bold uppercase tracking-[0.1em] tabular-nums ${
                        isSelected ? 'text-[var(--brand-accent-light)]' : 'text-[#0B0B0F] dark:text-white'
                      }`}
                    >
                      {tier.number} · {tier.name}
                    </p>
                    {tier.featured && (
                      <span
                        className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          isSelected
                            ? 'bg-[var(--brand-accent)] text-white'
                            : 'bg-[#F4F6F9] dark:bg-[#101218] text-[#0B0B0F] dark:text-white'
                        }`}
                      >
                        Popular
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl sm:text-4xl font-bold tracking-tight tabular-nums">
                      {formatInr(tier.ratePerSqFt)}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        isSelected ? 'text-white' : 'text-[#2F3033] dark:text-[#D1D5DB]'
                      }`}
                    >
                      / sq. ft.
                    </span>
                  </div>

                  <p
                    className={`mt-2 text-sm font-bold ${
                      isSelected ? 'text-[var(--brand-accent-light)]' : 'text-[#0B0B0F] dark:text-white'
                    }`}
                  >
                    {tier.scopeTitle}
                  </p>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isSelected ? 'text-white' : 'text-[#2F3033] dark:text-[#D1D5DB]'
                    }`}
                  >
                    {tier.summary}
                  </p>

                  <ul
                    className={`mt-5 pt-5 border-t space-y-2.5 text-sm ${
                      isSelected
                        ? 'border-white/15 text-white'
                        : 'border-[#EEF1F5] dark:border-white/10 text-[#2F3033] dark:text-[#D1D5DB]'
                    }`}
                  >
                    {tier.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isSelected ? 'text-[var(--brand-accent-light)]' : 'text-[#0B0B0F] dark:text-white'
                          }`}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <span
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs sm:text-sm font-bold transition-colors ${
                      isSelected
                        ? 'bg-[var(--brand-accent)] text-white'
                        : 'bg-[#F4F6F9] dark:bg-[#1E212B] text-[#0B0B0F] dark:text-white hover:bg-[#0B0B0F] dark:hover:bg-[var(--brand-accent)] hover:text-white'
                    }`}
                  >
                    <Calculator className="w-4 h-4" />
                    <span>
                      {isSelected
                        ? 'Selected in Calculator Below'
                        : `Calculate With ${tier.name}`}
                    </span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Home / Project Cost Calculator */}
        <div className="relative rounded-[28px] bg-[#0B0B0F] text-white border border-white/10 overflow-hidden shadow-2xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #C9CCD2 1px, transparent 1px), linear-gradient(to bottom, #C9CCD2 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Calculator Controls */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-7 border-b lg:border-b-0 lg:border-r border-white/15">
              <div className="flex items-center gap-3.5">
                <span className="w-11 h-11 rounded-full bg-[var(--brand-accent)] text-white flex items-center justify-center shrink-0">
                  <Calculator className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[var(--brand-accent-light)]">
                    Interactive Home Cost Calculator
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    Estimate Your Construction Budget
                  </h3>
                </div>
              </div>

              {/* Step 1: Select Construction Package */}
              <div className="space-y-2.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-white">
                  1. Choose Construction With Material Standard
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {CONSTRUCTION_PRICING_TIERS.map((tier) => {
                    const active = tier.id === selectedTierId;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedTierId(tier.id)}
                        className={`rounded-2xl px-4 py-3 text-left border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[var(--brand-accent)] border-[var(--brand-accent)] text-white'
                            : 'bg-[#23242A] border-white/15 text-white hover:border-[var(--brand-accent)]'
                        }`}
                      >
                        <p className="text-xs font-bold uppercase tracking-wider">
                          {tier.name}
                        </p>
                        <p className="text-base font-bold tabular-nums mt-0.5">
                          {formatInr(tier.ratePerSqFt)}/sq.ft
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Built-up Area per Floor (Default & Minimum: 800 sq. ft.) */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <label
                      htmlFor="calc-area-input"
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white"
                    >
                      <Ruler className="w-3.5 h-3.5 text-[var(--brand-accent-light)]" />
                      <span>2. Built-Up Area Per Floor (Min. 800 sq. ft.)</span>
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      id="calc-area-input"
                      type="number"
                      min={MIN_BUILT_UP_AREA}
                      max={MAX_BUILT_UP_AREA}
                      step={50}
                      value={areaInput}
                      onChange={(e) => setAreaInput(e.target.value)}
                      onBlur={() => {
                        if (isBelowMinimum) {
                          setAreaInput(String(MIN_BUILT_UP_AREA));
                        } else if (parsedInput > MAX_BUILT_UP_AREA) {
                          setAreaInput(String(MAX_BUILT_UP_AREA));
                        }
                      }}
                      className="w-28 rounded-xl bg-[#23242A] border border-white/20 focus:border-[var(--brand-accent)] focus:outline-none px-3 py-1.5 text-sm font-bold text-white text-right tabular-nums"
                    />
                    <span className="text-xs text-white">sq. ft.</span>
                  </div>
                </div>

                {isBelowMinimum && (
                  <p className="text-xs text-[var(--brand-accent-light)]">
                    Minimum built-up area is {MIN_BUILT_UP_AREA} sq. ft., so the estimate is
                    calculated at {MIN_BUILT_UP_AREA} sq. ft.
                  </p>
                )}

                <input
                  type="range"
                  min={MIN_BUILT_UP_AREA}
                  max={5000}
                  step={50}
                  aria-label="Built-up area per floor slider"
                  value={Math.min(5000, effectiveAreaPerFloor)}
                  onChange={(e) => setAreaInput(e.target.value)}
                  className="w-full accent-[var(--brand-accent)] cursor-pointer"
                />

                <div className="flex flex-wrap gap-2">
                  {AREA_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAreaInput(String(preset))}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer tabular-nums ${
                        effectiveAreaPerFloor === preset
                          ? 'bg-[var(--brand-accent)] text-white'
                          : 'bg-[#23242A] border border-white/15 text-white hover:border-[var(--brand-accent)]'
                      }`}
                    >
                      {preset.toLocaleString('en-IN')} sq. ft.
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Number of Floors */}
              <div className="space-y-2.5">
                <label className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white">
                  <Layers className="w-3.5 h-3.5 text-[var(--brand-accent-light)]" />
                  <span>3. Number of Floors</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {FLOOR_OPTIONS.map((opt) => {
                    const active = floors === opt.floors;
                    return (
                      <button
                        key={opt.floors}
                        type="button"
                        onClick={() => setFloors(opt.floors)}
                        className={`rounded-full px-3 py-2.5 text-xs font-bold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-white text-[#0B0B0F] border-white'
                            : 'bg-[#23242A] border-white/15 text-white hover:border-[var(--brand-accent)]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Live Estimate Output */}
            <div className="lg:col-span-5 bg-[#23242A]/90 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <p className="text-xs font-bold uppercase tracking-widest text-[var(--brand-accent-light)]">
                  Indicative Project Summary
                </p>

                <div className="rounded-2xl bg-[#0B0B0F] border border-white/15 p-5 space-y-2">
                  <p className="text-xs text-white">
                    Estimated Total Construction Cost
                  </p>
                  <p className="text-3xl sm:text-4xl font-bold text-white tracking-tight tabular-nums">
                    {formatInr(totalEstimatedCost)}
                  </p>
                  <p className="text-sm font-bold text-[var(--brand-accent-light)] tabular-nums">
                    Approx. {formatInrShort(totalEstimatedCost)}
                  </p>
                </div>

                <dl className="space-y-3 text-sm border-t border-white/15 pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-white">Selected Standard</dt>
                    <dd className="font-semibold text-white text-right">
                      {activeTier.name} ·{' '}
                      {activeTier.scopeTitle.replace(' (With Material)', '')}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-white">Rate Per Sq. Ft.</dt>
                    <dd className="font-semibold text-white tabular-nums">
                      {formatInr(activeTier.ratePerSqFt)} / sq. ft.
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-white">Area × Floors</dt>
                    <dd className="font-semibold text-white tabular-nums">
                      {effectiveAreaPerFloor.toLocaleString('en-IN')} × {floors}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/15">
                    <dt className="text-white font-semibold">
                      Total Built-Up Area
                    </dt>
                    <dd className="font-bold text-[var(--brand-accent-light)] tabular-nums">
                      {totalBuiltUpArea.toLocaleString('en-IN')} sq. ft.
                    </dd>
                  </div>
                </dl>

                <p className="text-xs text-white leading-relaxed">
                  Minimum built-up area: 800 sq. ft. Indicative estimate based
                  on built-up area multiplied by our{' '}
                  {activeTier.name.toLowerCase()} with-material rate. Final
                  quotation follows site inspection, drawings, and written
                  specification sign-off.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <Link
                  to={enquiryUrl}
                  onClick={() =>
                    trackEvent('consultation_cta_click', {
                      location: 'cost_calculator',
                      tier: activeTier.name,
                    })
                  }
                  className="btn-pill btn-pill--accent btn-pill--lg w-full"
                >
                  <span>Book Consultation With This Estimate</span>
                  <ArrowRight className="w-4 h-4 btn-arrow" />
                </Link>

                <a
                  href={buildWhatsAppUrl(whatsappEstimateMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', {
                      location: 'cost_calculator',
                      tier: activeTier.name,
                    })
                  }
                  className="btn-pill btn-pill--outline-dark btn-pill--lg w-full"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#1F9D55]" />
                  <span>Share Estimate on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
