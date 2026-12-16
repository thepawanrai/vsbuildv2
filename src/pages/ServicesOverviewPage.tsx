import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../components/MotionPrimitives';
import { PageHero } from '../components/PageHero';
import { ConsultationBanner } from '../components/ConsultationBanner';
import { SectionHeading } from '../components/SectionHeading';
import { SeoHead } from '../components/SeoHead';
import { SmartImage } from '../components/SmartImage';
import { REAL_ESTATE_MANDATE_CORRIDORS, SERVICES } from '../data/services';
import { trackEvent } from '../utils/analytics';

export default function ServicesOverviewPage() {
  return (
    <>
      <SeoHead
        title="Services Overview | Architecture, Construction, Interiors & Real Estate | VS Buildscape"
        description="Explore VS Buildscape's five integrated service verticals in Lucknow: Architecture, Residential Construction, Renovation, Interior Design, and Real Estate."
        path="/services"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]}
      />

      <PageHero
        kicker="Integrated Property Solutions"
        title="Five Specialized Verticals Under One Roof."
        description="Whether you are buying land, planning a new home, constructing with material, remodeling an existing residence, or designing custom interiors in Lucknow, each vertical connects seamlessly."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
      />

      <section className="py-16 lg:py-24 bg-[#F4F6F9] dark:bg-[#101218]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.05}>
              <article className="group bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 hover:border-[var(--brand-accent)] rounded-[28px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch transition-all duration-300 hover:shadow-[0_22px_48px_-22px_rgba(11,11,15,0.16)]">
                <div
                  className={`lg:col-span-5 relative min-h-[260px] overflow-hidden bg-[#23242A] ${
                    index % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <SmartImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
                  <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[#2F3033] dark:text-[#D1D5DB] tabular-nums">
                    Service {service.number}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0B0B0F] dark:text-white tracking-tight mb-4">
                    {service.title}
                  </h2>
                  <p className="text-base text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed mb-6">
                    {service.cardDescription}
                  </p>
                  {service.slug === 'real-estate' && (
                    <div className="mb-6 pt-4 border-t border-[#EEF1F5] dark:border-white/10">
                      <p className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--brand-accent)] mb-2">
                        Primary Sales Mandate Corridors in Lucknow
                      </p>
                      <p className="text-sm font-semibold text-[#0B0B0F] dark:text-white">
                        {REAL_ESTATE_MANDATE_CORRIDORS.map((c) => c.roadName).join(' · ')}
                      </p>
                    </div>
                  )}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7 text-sm text-[#2F3033] dark:text-[#D1D5DB]">
                    {service.deliverables.map((item) => (
                      <li key={item.title} className="font-medium">
                        · {item.title}
                      </li>
                    ))}
                  </ul>
                  <div>
                    <Link
                      to={service.path}
                      onClick={() =>
                        trackEvent('service_enquiry_cta_click', {
                          service: service.shortTitle,
                        })
                      }
                      className="btn-pill btn-pill--dark"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 btn-arrow" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-[#14161D]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            kicker="Not Sure Where to Start?"
            heading="Discuss Your Property Goals With Our Team"
            description="Reach out via consultation form or WhatsApp and we will guide you to the right service combination."
          />
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
