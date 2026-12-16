import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { trackEvent } from '../utils/analytics';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './FloatingWhatsApp';
import { Reveal } from './MotionPrimitives';
import { SmartImage } from './SmartImage';

interface ConsultationBannerProps {
  heading?: string;
  description?: string;
  whatsappMessage?: string;
  openPopup?: boolean;
}

export function ConsultationBanner({
  heading = 'Your Dream Space Starts With a Conversation.',
  description = "Planning a new home, renovating your property, designing your interiors, or exploring real estate opportunities? Let's discuss your requirements.",
  whatsappMessage,
  openPopup = false,
}: ConsultationBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#0B0B0F] py-20 lg:py-24 border-t border-white/10">
      <div className="absolute inset-0">
        <SmartImage
          src={SITE_CONFIG.heroImage}
          alt="Contemporary residential architecture by VS Buildscape"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0F]/95 via-[#0B0B0F]/85 to-[#0B0B0F]/75" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="mb-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-light)]">
              Start Your Project
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-white leading-tight">
              {heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white leading-relaxed">
              {description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {openPopup ? (
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('consultation_cta_click', {
                      location: 'cta_banner',
                    });
                    window.dispatchEvent(
                      new CustomEvent('vs:open-callback-popup'),
                    );
                  }}
                  className="btn-pill btn-pill--accent btn-pill--lg"
                >
                  <span>Get a Free Consultation</span>
                  <ArrowRight className="w-4 h-4 btn-arrow" />
                </button>
              ) : (
                <Link
                  to="/contact-us"
                  onClick={() =>
                    trackEvent('consultation_cta_click', {
                      location: 'cta_banner',
                    })
                  }
                  className="btn-pill btn-pill--accent btn-pill--lg"
                >
                  <span>Get a Free Consultation</span>
                  <ArrowRight className="w-4 h-4 btn-arrow" />
                </Link>
              )}
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', { location: 'cta_banner' })
                }
                className="btn-pill btn-pill--outline-dark btn-pill--lg"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#1F9D55]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
