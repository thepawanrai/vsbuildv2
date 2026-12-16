import { Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { WhatsAppIcon } from '../components/FloatingWhatsApp';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { SocialLinksBar } from '../components/SocialLinksBar';
import { SITE_CONFIG } from '../data/siteConfig';
import { trackEvent } from '../utils/analytics';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function ContactPage() {
  return (
    <>
      <SeoHead
        title="Contact Us | Get a Free Consultation | VS Buildscape Lucknow"
        description="Contact VS Buildscape (VS Buildtech) in Lucknow for architecture, residential construction, renovation, interior design, and real estate enquiries. Call or WhatsApp +91 9919833592."
        path="/contact-us"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact-us' },
        ]}
      />

      <PageHero
        kicker="Start a Conversation"
        title="Let's Build Something Great Together."
        description="Tell us about your next project. Our team is ready to understand your requirements and discuss the right solution."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />

      <section className="py-16 lg:py-24 bg-[#F4F6F9] dark:bg-[#101218]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[24px] bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 p-6 sm:p-7 space-y-6 shadow-sm">
              <div>
                <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#2F3033] dark:text-[#D1D5DB]">
                  Business Details
                </p>
                <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mt-1">
                  {SITE_CONFIG.brandName} ({SITE_CONFIG.legalName})
                </h2>
                <p className="text-sm text-[#2F3033] dark:text-[#D1D5DB] mt-1">
                  {SITE_CONFIG.tagline}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#EEF1F5] dark:border-white/10">
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-full bg-[var(--brand-accent)] flex items-center justify-center text-white shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#2F3033] dark:text-[#D1D5DB]">
                      Office Address
                    </p>
                    <p className="text-sm font-semibold text-[#0B0B0F] dark:text-white mt-0.5">
                      {SITE_CONFIG.officeAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-full bg-[var(--brand-accent)] flex items-center justify-center text-white shrink-0">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#2F3033] dark:text-[#D1D5DB]">
                      Primary Contact Number
                    </p>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      onClick={() =>
                        trackEvent('phone_click', { location: 'contact_page' })
                      }
                      className="text-base font-bold text-[#0B0B0F] dark:text-white hover:underline decoration-[var(--brand-accent)] decoration-2 underline-offset-4 transition-colors tabular-nums"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-full bg-[var(--brand-accent)] flex items-center justify-center text-white shrink-0">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#2F3033] dark:text-[#D1D5DB]">
                      Email Address
                    </p>
                    <a
                      href={SITE_CONFIG.emailHref}
                      onClick={() =>
                        trackEvent('email_click', { location: 'contact_page' })
                      }
                      className="text-base font-bold text-[#0B0B0F] dark:text-white hover:underline decoration-[var(--brand-accent)] decoration-2 underline-offset-4 transition-colors break-all"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#1F9D55]/15 flex items-center justify-center text-[#1F9D55] shrink-0">
                    <WhatsAppIcon className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#2F3033] dark:text-[#D1D5DB]">
                      WhatsApp Direct
                    </p>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent('whatsapp_click', {
                          location: 'contact_page',
                        })
                      }
                      className="text-base font-bold text-[#1F9D55] hover:underline tabular-nums"
                    >
                      Chat on {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EEF1F5] dark:border-white/10 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  onClick={() =>
                    trackEvent('phone_click', { location: 'contact_cta_btn' })
                  }
                  className="btn-pill btn-pill--dark"
                >
                  <Phone className="w-4 h-4 text-[var(--brand-accent-light)]" />
                  <span>Call Now</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', {
                      location: 'contact_cta_btn',
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#1F9D55] hover:bg-[#198346] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>

              <div className="pt-4 border-t border-[#EEF1F5] dark:border-white/10 space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#2F3033] dark:text-[#D1D5DB]">
                  Follow &amp; Connect
                </p>
                <SocialLinksBar
                  variant="light"
                  showLabels
                  location="contact_page"
                />
              </div>
            </div>

            {/* Office Location Map */}
            <div className="rounded-[24px] bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 p-6 sm:p-7 space-y-4 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B0B0F] dark:text-white">
                  Office Location
                </h3>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE_CONFIG.officeAddress)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#0B0B0F] dark:text-white underline decoration-[var(--brand-accent)] decoration-2 underline-offset-4"
                >
                  Open in Maps
                </a>
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#E5E8EC] dark:border-white/12 bg-[#F4F6F9] dark:bg-[#101218] aspect-[16/10]">
                <iframe
                  title="VS Buildscape Office Location, LGF 96 Omaxe Avenue, Lucknow"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(SITE_CONFIG.officeAddress)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
              <p className="text-xs text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
                {SITE_CONFIG.officeAddress}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
