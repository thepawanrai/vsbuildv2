import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { SERVICES } from '../data/services';
import { trackEvent } from '../utils/analytics';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './FloatingWhatsApp';
import { SocialLinksBar } from './SocialLinksBar';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#000000] text-white border-t border-white/15">
      {/* Main Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand Column */}
        <div className="sm:col-span-2 lg:col-span-1 space-y-4">
          <Link
            to="/"
            className="inline-block bg-white rounded-xl px-3.5 py-2.5 shadow-sm"
            aria-label="VS Buildscape Home"
          >
            <img
              src={SITE_CONFIG.logoPath}
              alt="VS Buildscape"
              width={200}
              height={53}
              className="h-10 w-auto object-contain"
            />
          </Link>
          <p className="text-sm text-white leading-relaxed">
            Integrated property solutions in Lucknow across architecture,
            residential construction with material, renovation, interior design,
            and real estate services.
          </p>
        </div>

        {/* Company Links */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
            Company
          </h3>
          <ul className="space-y-2.5 text-sm text-white">
            <li>
              <Link to="/" className="hover:text-[var(--brand-accent-light)] transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about-us"
                className="hover:text-[var(--brand-accent-light)] transition-colors"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                to="/team"
                className="hover:text-[var(--brand-accent-light)] transition-colors"
              >
                Our Team
              </Link>
            </li>
            <li>
              <Link
                to="/projects"
                className="hover:text-[var(--brand-accent-light)] transition-colors"
              >
                Portfolio
              </Link>
            </li>
            <li>
              <Link
                to="/gallery"
                className="hover:text-[var(--brand-accent-light)] transition-colors"
              >
                Gallery
              </Link>
            </li>
            <li>
              <Link
                to="/blog"
                className="hover:text-[var(--brand-accent-light)] transition-colors"
              >
                Blog
              </Link>
            </li>
            <li>
              <Link
                to="/testimonials"
                className="hover:text-[var(--brand-accent-light)] transition-colors"
              >
                Testimonials
              </Link>
            </li>
            <li>
              <Link
                to="/faqs"
                className="hover:text-[var(--brand-accent-light)] transition-colors"
              >
                FAQs
              </Link>
            </li>
          </ul>
        </div>

        {/* Service Links */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
            Our Services
          </h3>
          <ul className="space-y-2.5 text-sm text-white">
            <li>
              <Link
                to="/services"
                className="hover:text-[var(--brand-accent-light)] transition-colors"
              >
                Services Overview
              </Link>
            </li>
            {SERVICES.map((service) => (
              <li key={service.id}>
                <Link
                  to={service.path}
                  className="hover:text-[var(--brand-accent-light)] transition-colors"
                >
                  {service.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Programs & Legal Menu */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
            Connect &amp; Legal
          </h3>
          <ul className="space-y-2.5 text-sm text-white">
            <li>
              <Link
                to="/contact-us"
                className="hover:text-[var(--brand-accent-light)] transition-colors"
              >
                Contact Us
              </Link>
            </li>
            <li>
              <Link
                to="/visiting-card"
                className="hover:text-[var(--brand-accent-light)] transition-colors"
              >
                Digital Visiting Card
              </Link>
            </li>
            <li>
              <Link
                to="/refer-and-earn"
                className="hover:text-[var(--brand-accent-light)] transition-colors"
              >
                Refer &amp; Earn
              </Link>
            </li>
            <li>
              <Link
                to="/channel-partner"
                className="hover:text-[var(--brand-accent-light)] transition-colors"
              >
                Become a Channel Partner
              </Link>
            </li>
            <li>
              <Link
                to="/careers"
                className="hover:text-[var(--brand-accent-light)] transition-colors"
              >
                Careers / Hiring
              </Link>
            </li>
            <li>
              <Link
                to="/legal"
                className="hover:text-[var(--brand-accent-light)] transition-colors"
              >
                Legal
              </Link>
            </li>
            <li>
              <Link
                to="/privacy-policy"
                className="hover:text-[var(--brand-accent-light)] transition-colors"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                to="/terms-and-conditions"
                className="hover:text-[var(--brand-accent-light)] transition-colors"
              >
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link
                to="/cancellation-policy"
                className="hover:text-[var(--brand-accent-light)] transition-colors"
              >
                Cancellation Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
            Contact Details
          </h3>
          <ul className="space-y-3 text-sm text-white">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[var(--brand-accent-light)] shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.officeAddress}</span>
            </li>
            <li>
              <a
                href={SITE_CONFIG.phoneHref}
                onClick={() =>
                  trackEvent('phone_click', { location: 'footer' })
                }
                className="flex items-center gap-2.5 hover:text-[var(--brand-accent-light)] transition-colors"
              >
                <Phone className="w-4 h-4 text-[var(--brand-accent-light)] shrink-0" />
                <span className="tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={SITE_CONFIG.emailHref}
                onClick={() =>
                  trackEvent('email_click', { location: 'footer' })
                }
                className="flex items-center gap-2.5 hover:text-[var(--brand-accent-light)] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[var(--brand-accent-light)] shrink-0" />
                <span>{SITE_CONFIG.email}</span>
              </a>
            </li>
            <li>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', { location: 'footer' })
                }
                className="flex items-center gap-2.5 hover:text-[var(--brand-accent-light)] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[var(--brand-accent-light)] shrink-0" />
                <span>WhatsApp: {SITE_CONFIG.phoneDisplay}</span>
              </a>
            </li>
          </ul>

          <div className="pt-2">
            <p className="text-xs uppercase tracking-wider text-white mb-3">
              Connect With Us
            </p>
            <SocialLinksBar variant="dark" location="footer" />
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white">
          <p className="text-center sm:text-left">
            © {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            Developed by{' '}
            <a
              href="https://www.pracharprasar.co"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white hover:text-[var(--brand-accent-light)] underline decoration-white/60 underline-offset-4 hover:decoration-[var(--brand-accent-light)] transition-colors"
            >
              Prachar Prasar
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
