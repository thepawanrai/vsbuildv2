import { useMemo, useState } from 'react';
import { ConsultationBanner } from '../components/ConsultationBanner';
import { ContactForm } from '../components/ContactForm';
import { PageHero } from '../components/PageHero';
import { SectionHeading } from '../components/SectionHeading';
import { SeoHead } from '../components/SeoHead';
import { TestimonialCard } from '../components/TestimonialCard';
import {
  VERIFIED_TESTIMONIALS,
  type TestimonialItem,
} from '../data/testimonials';

type ServiceFilter = 'All' | TestimonialItem['service'];

export default function TestimonialsPage() {
  const [selectedService, setSelectedService] = useState<ServiceFilter>('All');

  const serviceFilters = useMemo<ServiceFilter[]>(() => {
    const present = Array.from(
      new Set(VERIFIED_TESTIMONIALS.map((item) => item.service)),
    );
    return ['All', ...present];
  }, []);

  const filteredTestimonials = useMemo(() => {
    if (selectedService === 'All') return VERIFIED_TESTIMONIALS;
    return VERIFIED_TESTIMONIALS.filter(
      (item) => item.service === selectedService,
    );
  }, [selectedService]);

  return (
    <>
      <SeoHead
        title="Client Testimonials & Feedback | VS Buildscape Lucknow"
        description="Read client testimonials and experiences working with VS Buildscape across architecture, residential construction, renovation, interiors, and real estate in Lucknow."
        path="/testimonials"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Testimonials', path: '/testimonials' },
        ]}
      />

      <PageHero
        kicker="Client Stories"
        title="Client Experiences & Verified Feedback."
        description="See what Lucknow homeowners and property buyers say about working with VS Buildscape across architecture, construction with material, renovation, interiors, and real estate."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Testimonials' }]}
      />

      <section className="py-16 lg:py-24 bg-[#F4F6F9] dark:bg-[#101218] border-b border-[#E5E8EC] dark:border-white/12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              kicker="Homeowner & Buyer Reviews"
              heading="Trusted Across"
              headingLightSuffix="Lucknow."
              description="Filter client reviews by service vertical to see how our team coordinates planning, execution, and handover."
            />
            <p className="text-xs sm:text-sm font-semibold text-[#2F3033] dark:text-[#D1D5DB] tabular-nums shrink-0">
              Showing {filteredTestimonials.length} of{' '}
              {VERIFIED_TESTIMONIALS.length} client reviews
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter testimonials by service"
            className="flex flex-wrap items-center gap-2 mb-8"
          >
            {serviceFilters.map((service) => {
              const active = selectedService === service;
              return (
                <button
                  key={service}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedService(service)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0B0B0F] dark:bg-[var(--brand-accent)] text-white shadow-xs'
                      : 'bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 text-[#2F3033] dark:text-[#D1D5DB] hover:border-[var(--brand-accent)] hover:text-[#0B0B0F] dark:hover:text-white'
                  }`}
                >
                  {service === 'All' ? 'All Services' : service}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTestimonials.map((item) => (
              <TestimonialCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white dark:bg-[#14161D]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <SectionHeading
              align="center"
              kicker="Worked With Us?"
              heading="Share Your Experience With VS Buildscape"
              description="If you have worked with our team on a home build, renovation, interior project, or property transaction, we welcome your feedback."
            />
          </div>
          <ContactForm defaultService="Client Feedback" />
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
