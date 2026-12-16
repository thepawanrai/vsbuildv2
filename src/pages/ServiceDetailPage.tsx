import { Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, MapPin, Phone } from 'lucide-react';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ConstructionCostCalculator } from '../components/ConstructionCostCalculator';
import { ConsultationBanner } from '../components/ConsultationBanner';
import { ContactForm } from '../components/ContactForm';
import { FAQAccordion } from '../components/FAQAccordion';
import { WhatsAppIcon } from '../components/FloatingWhatsApp';
import { EASE_ARCHITECTURAL, Reveal } from '../components/MotionPrimitives';
import { SectionHeading } from '../components/SectionHeading';
import { SeoHead } from '../components/SeoHead';
import { SmartImage } from '../components/SmartImage';
import { PROJECTS } from '../data/projects';
import {
  REAL_ESTATE_MANDATE_CORRIDORS,
  SERVICES,
  getServiceBySlug,
} from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { trackEvent } from '../utils/analytics';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function ServiceDetailPage({ slug }: { slug: string }) {
  const service = getServiceBySlug(slug);
  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);
  const showInlineEnquiryForm =
    slug === 'residential-construction' || slug === 'real-estate';
  const showInteriorGallery = slug === 'interior-design';

  const interiorGalleryImages = PROJECTS.filter(
    (p) => p.category === 'Interior Design' || p.category === 'Renovation',
  ).flatMap((p) => p.gallery);

  return (
    <>
      <SeoHead
        title={service.seoTitle}
        description={service.seoDescription}
        path={service.path}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: service.shortTitle, path: service.path },
        ]}
        serviceSchema={{
          name: service.title,
          description: service.seoDescription,
          serviceType: service.shortTitle,
        }}
        faqSchema={service.faqs}
      />

      {/* Service Hero */}
      <section className="relative bg-[#0B0B0F] text-white overflow-hidden py-16 lg:py-24 border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #C9CCD2 1px, transparent 1px), linear-gradient(to bottom, #C9CCD2 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_ARCHITECTURAL }}
            className="lg:col-span-7"
          >
            <Breadcrumbs
              light
              items={[
                { label: 'Home', to: '/' },
                { label: 'Services', to: '/services' },
                { label: service.shortTitle },
              ]}
            />
            <p className="mb-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.1em] text-[var(--brand-accent-light)] tabular-nums">
              Service {service.number} · {SITE_CONFIG.city}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-tight text-white">
              {service.heroHeading}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white leading-relaxed max-w-2xl">
              {service.heroSubheading}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to={showInlineEnquiryForm ? '#service-enquiry' : '/contact-us'}
                onClick={() =>
                  trackEvent('service_enquiry_cta_click', {
                    service: service.shortTitle,
                  })
                }
                className="btn-pill btn-pill--accent btn-pill--lg"
              >
                <span>Request Consultation</span>
                <ArrowRight className="w-4 h-4 btn-arrow" />
              </Link>
              <a
                href={buildWhatsAppUrl(service.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', {
                    location: `service_${service.slug}`,
                  })
                }
                className="btn-pill btn-pill--outline-dark btn-pill--lg"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#1F9D55]" />
                <span>Discuss on WhatsApp</span>
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                onClick={() =>
                  trackEvent('phone_click', {
                    location: `service_${service.slug}`,
                  })
                }
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[var(--brand-accent-light)] px-2 py-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-[var(--brand-accent-light)]" />
                <span className="tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE_ARCHITECTURAL }}
            className="lg:col-span-5"
          >
            <div className="aspect-[4/3] rounded-[24px] overflow-hidden border border-white/15 bg-[#23242A]">
              <SmartImage
                src={service.image}
                alt={service.imageAlt}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Introduction & Deliverables */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#14161D]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5 space-y-5">
            <SectionHeading kicker="Overview" heading={service.title} />
            {service.overviewParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <h3 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-6">
              {service.deliverablesTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {service.deliverables.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[22px] border border-[#E5E8EC] dark:border-white/12 bg-[#F7F9FC] dark:bg-[#181B24] p-6 hover:border-[var(--brand-accent)] transition-colors"
                >
                  <div className="flex items-start gap-2.5 mb-2">
                    <CheckCircle2 className="w-5 h-5 text-[#0B0B0F] dark:text-white shrink-0 mt-0.5" />
                    <h4 className="text-base font-bold text-[#0B0B0F] dark:text-white">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-sm text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed pl-7">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Prominent Lucknow Sales Mandate Roads (when on Real Estate page) */}
      {slug === 'real-estate' && (
        <section className="py-16 lg:py-24 bg-[#F4F6F9] dark:bg-[#101218] border-t border-[#E5E8EC] dark:border-white/12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <SectionHeading
                  kicker="Active Project Mandates"
                  heading="Three Prominent Lucknow Roads"
                  headingLightSuffix="We Represent."
                  description="VS Buildscape executes dedicated real estate sales mandates for residential and plotted projects across Lucknow-Kanpur Road, Lucknow-Raebareli Road, and Lucknow-Sultanpur Road."
                />
                <a
                  href="#service-enquiry"
                  onClick={() =>
                    trackEvent('service_enquiry_cta_click', {
                      service: 'Real Estate Sales Mandate',
                    })
                  }
                  className="btn-pill btn-pill--dark shrink-0 self-start md:self-auto"
                >
                  <span>Discuss Project Mandate</span>
                  <ArrowRight className="w-4 h-4 btn-arrow" />
                </a>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {REAL_ESTATE_MANDATE_CORRIDORS.map((corridor, idx) => (
                <Reveal key={corridor.id} delay={idx * 0.06}>
                  <article className="h-full rounded-[26px] bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 hover:border-[var(--brand-accent)] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-22px_rgba(11,11,15,0.16)]">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <p className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--brand-accent)] tabular-nums">
                          Corridor {corridor.number} · {corridor.focusLabel}
                        </p>
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[var(--brand-accent-soft)] text-[var(--brand-accent)] shrink-0">
                          <MapPin className="w-4 h-4" />
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-[#0B0B0F] dark:text-white tracking-tight">
                        {corridor.roadName}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#2F3033] dark:text-[#D1D5DB]">
                        {corridor.corridorTag}
                      </p>

                      <p className="mt-4 text-sm text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
                        {corridor.summary}
                      </p>

                      <ul className="mt-5 pt-5 border-t border-[#EEF1F5] dark:border-white/10 space-y-2.5">
                        {corridor.mandateScope.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm font-medium text-[#0B0B0F] dark:text-white"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[var(--brand-accent)] shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-5 border-t border-[#EEF1F5] dark:border-white/10 flex flex-wrap items-center gap-3">
                      <a
                        href="#service-enquiry"
                        onClick={() =>
                          trackEvent('service_enquiry_cta_click', {
                            service: corridor.roadName,
                          })
                        }
                        className="btn-pill btn-pill--dark"
                      >
                        <span>Enquire Now</span>
                        <ArrowRight className="w-4 h-4 btn-arrow" />
                      </a>
                      <a
                        href={buildWhatsAppUrl(corridor.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('whatsapp_click', {
                            location: `mandate_${corridor.id}`,
                          })
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B0B0F] dark:text-white hover:text-[#1F9D55] px-2 py-2 transition-colors whitespace-nowrap"
                      >
                        <WhatsAppIcon className="w-4 h-4 text-[#1F9D55]" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Service Process */}
      <section
        className={`py-16 lg:py-20 ${
          slug === 'real-estate'
            ? 'bg-white dark:bg-[#14161D] border-t border-[#EEF1F5] dark:border-white/10'
            : 'bg-[#F4F6F9] dark:bg-[#101218]'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              kicker="How We Work"
              heading={`Our ${service.shortTitle}`}
              headingLightSuffix="Workflow"
            />
          </Reveal>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.processSteps.map((step, index) => (
              <Reveal
                key={step.step}
                delay={index * 0.06}
                className="rounded-[22px] bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 hover:border-[var(--brand-accent)] p-6 transition-colors"
              >
                <span className="inline-block px-3 py-1 rounded-full bg-[var(--brand-accent)] text-white text-xs font-bold tabular-nums mb-3">
                  Step {step.step}
                </span>
                <h3 className="text-lg font-bold text-[#0B0B0F] dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Residential Construction Pricing & Calculator (when on Residential Construction page) */}
      {slug === 'residential-construction' && (
        <ConstructionCostCalculator
          sectionId="construction-pricing"
          background="white"
        />
      )}

      {/* Renovation Before/After Comparison (when on Renovation page) */}
      {slug === 'renovation-remodeling' && (
        <section className="py-16 lg:py-20 bg-white dark:bg-[#14161D] border-t border-[#EEF1F5] dark:border-white/10">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
            <Reveal>
              <SectionHeading
                align="center"
                kicker="Transformation Comparison"
                heading="Remodeling Concept"
                headingLightSuffix="Comparison"
                description="Drag the slider to compare a structural planning phase against a refreshed modern living transformation."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <BeforeAfterSlider
                beforeImage="/src/assets/images/service_residential_construction_1797317969218.jpg"
                beforeAlt="Structural build and residential shell stage"
                beforeLabel="Before / Structural Stage"
                afterImage="/src/assets/images/service_home_renovation_1797317968684.jpg"
                afterAlt="Modern renovated sunlit indoor-outdoor living room"
                afterLabel="After / Renovated Living Concept"
              />
            </Reveal>
          </div>
        </section>
      )}

      {/* Interior Design Gallery (when on Interior Design page) */}
      {showInteriorGallery && (
        <section className="py-16 lg:py-20 bg-white dark:bg-[#14161D]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              kicker="Illustrative Design Gallery"
              heading="Material & Spatial"
              headingLightSuffix="Inspiration"
              description="Representative interior design visuals illustrating our design sensibility across living rooms, modular kitchens, and sunlit lounges."
            />
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {interiorGalleryImages.slice(0, 4).map((img, i) => (
                <figure
                  key={`${img.src}-${i}`}
                  className="rounded-[24px] overflow-hidden border border-[#E5E8EC] dark:border-white/12 bg-[#F7F9FC] dark:bg-[#181B24]"
                >
                  <div className="aspect-[4/3]">
                    <SmartImage
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-5 py-3.5 text-xs sm:text-sm text-[#2F3033] dark:text-[#D1D5DB]">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Inline Enquiry Form (on Residential Construction & Real Estate pages) */}
      {showInlineEnquiryForm && (
        <section
          id="service-enquiry"
          className={`py-16 lg:py-24 ${
            slug === 'real-estate'
              ? 'bg-[#F4F6F9] dark:bg-[#101218] border-t border-[#E5E8EC] dark:border-white/12'
              : 'bg-white dark:bg-[#14161D]'
          }`}
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <SectionHeading
                align="center"
                kicker="Direct Enquiry"
                heading={`Enquire About ${service.shortTitle}`}
                description="Share your project details below or connect instantly on WhatsApp to speak with our Lucknow team."
              />
            </div>
            <ContactForm defaultService={service.enquiryDefaultValue} />
          </div>
        </section>
      )}

      {/* Service FAQs */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#14161D] border-t border-[#EEF1F5] dark:border-white/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <SectionHeading
              align="center"
              kicker="Questions & Answers"
              heading={`${service.shortTitle} FAQs`}
            />
          </div>
          <FAQAccordion items={service.faqs} />
        </div>
      </section>

      {/* Related Services */}
      <section className="py-14 bg-[#F4F6F9] dark:bg-[#101218] border-t border-[#E5E8EC] dark:border-white/12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-bold text-[#0B0B0F] dark:text-white mb-5">
            Explore Other VS Buildscape Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                to={other.path}
                className="group rounded-2xl bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 p-4 hover:border-[var(--brand-accent)] transition-colors flex items-center justify-between gap-2"
              >
                <span className="text-sm font-bold text-[#0B0B0F] dark:text-white">
                  {other.shortTitle}
                </span>
                <ArrowRight className="w-4 h-4 text-[#0B0B0F] dark:text-white group-hover:translate-x-1 transition-transform shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ConsultationBanner whatsappMessage={service.whatsappMessage} />
    </>
  );
}
