import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import QRCode from 'qrcode';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  Copy,
  Download,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  Share2,
  Star,
  Store,
  UserPlus,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/FloatingWhatsApp';
import { EASE_ARCHITECTURAL } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';
import { SmartImage } from '../components/SmartImage';
import { SITE_CONFIG } from '../data/siteConfig';
import { TEAM_MEMBERS } from '../data/team';
import { trackEvent } from '../utils/analytics';
import { buildWhatsAppUrl } from '../utils/whatsapp';

function BrandSocialGlyph({
  platform,
}: {
  platform: 'whatsapp' | 'facebook' | 'instagram' | 'youtube' | 'gmb';
}) {
  switch (platform) {
    case 'whatsapp':
      return <WhatsAppIcon className="w-5 h-5" />;
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
          <path d="M22 12.07C22 6.49 17.52 2 12 2S2 6.49 2 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.9h-2.34V22c4.78-.75 8.43-4.91 8.43-9.93Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
          <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81ZM9.6 15.6V8.4l6.25 3.6-6.25 3.6Z" />
        </svg>
      );
    case 'gmb':
      return <Store className="w-5 h-5" aria-hidden="true" />;
  }
}

export default function DigitalVisitingCardPage() {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedField, setCopiedField] = useState<'url' | 'phone' | 'email' | null>(
    null,
  );
  const [vcardSaved, setVcardSaved] = useState(false);

  const founder = TEAM_MEMBERS[0];
  const cardUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/visiting-card`
      : 'https://vsbuildscape.com/visiting-card';

  const websiteDisplay = 'vsbuildscape.com';

  const gmbUrl =
    SITE_CONFIG.socialLinks.find((s) => s.platform === 'gmb')?.href ||
    'https://www.google.com/maps/search/?api=1&query=VS+Buildscape+LGF+96+Omaxe+Avenue+Lucknow+Uttar+Pradesh+India';

  useEffect(() => {
    QRCode.toDataURL(cardUrl, {
      width: 360,
      margin: 2,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#0B1D2E',
        light: '#FFFFFF',
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch(() => setQrDataUrl(''));
  }, [cardUrl]);

  const handleDownloadVCard = () => {
    const vcardLines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${SITE_CONFIG.founderName} - ${SITE_CONFIG.brandName}`,
      'N:Asanshu;Shalabh;;;',
      `ORG:${SITE_CONFIG.brandName} (${SITE_CONFIG.legalName})`,
      `TITLE:${founder.role}`,
      `TEL;TYPE=CELL,VOICE:${SITE_CONFIG.phoneDisplay}`,
      `EMAIL;TYPE=INTERNET,WORK:${SITE_CONFIG.email}`,
      `ADR;TYPE=WORK:;;${SITE_CONFIG.streetAddress};${SITE_CONFIG.city};${SITE_CONFIG.state};;India`,
      `URL:${typeof window !== 'undefined' ? window.location.origin : 'https://vsbuildscape.com'}`,
      'NOTE:Architecture | Residential Construction (With Material) | Renovation | Interior Design | Real Estate Services',
      'END:VCARD',
    ].join('\r\n');

    const blob = new Blob([vcardLines], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'VS-Buildscape-Shalabh-Asanshu.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setVcardSaved(true);
    trackEvent('save_vcard_click', { location: 'visiting_card_primary' });
    setTimeout(() => setVcardSaved(false), 2600);
  };

  const handleDownloadQrPng = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = 'VS-Buildscape-Digital-Card-QR.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyText = async (
    value: string,
    field: 'url' | 'phone' | 'email',
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleShare = async () => {
    trackEvent('share_card_click', { location: 'visiting_card_primary' });
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${SITE_CONFIG.founderName} | ${SITE_CONFIG.brandName} Digital Visiting Card`,
          text: `${SITE_CONFIG.brandName} (${SITE_CONFIG.tagline}) | Architecture, Residential Construction, Renovation, Interior Design & Real Estate Services in Lucknow.`,
          url: cardUrl,
        });
        return;
      } catch {
        // User cancelled or unsupported
      }
    }
    await handleCopyText(cardUrl, 'url');
  };

  const socialButtons = [
    {
      platform: 'whatsapp' as const,
      label: 'WhatsApp',
      href: buildWhatsAppUrl(
        'Hello VS Buildscape, I viewed your digital visiting card and would like to connect.',
      ),
      bgClass: 'bg-[#25D366] hover:bg-[#1FB858] text-white',
    },
    {
      platform: 'facebook' as const,
      label: 'Facebook',
      href:
        SITE_CONFIG.socialLinks.find((s) => s.platform === 'facebook')?.href ||
        'https://www.facebook.com/VSBuildscape/',
      bgClass: 'bg-[#1877F2] hover:bg-[#1464D0] text-white',
    },
    {
      platform: 'instagram' as const,
      label: 'Instagram',
      href:
        SITE_CONFIG.socialLinks.find((s) => s.platform === 'instagram')?.href ||
        'https://www.instagram.com/vsbuildscape',
      bgClass:
        'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:opacity-90 text-white',
    },
    {
      platform: 'youtube' as const,
      label: 'YouTube',
      href:
        SITE_CONFIG.socialLinks.find((s) => s.platform === 'youtube')?.href ||
        'https://www.youtube.com/@VSBuildscape',
      bgClass: 'bg-[#FF0000] hover:bg-[#DC0000] text-white',
    },
    {
      platform: 'gmb' as const,
      label: 'Google Business Profile',
      href: gmbUrl,
      bgClass: 'bg-[#0B1D2E] hover:bg-[#16324A] text-white',
    },
  ];

  return (
    <>
      <SeoHead
        title="Digital Visiting Card | Shalabh Asanshu | VS Buildscape Lucknow"
        description="Official digital visiting card of Shalabh Asanshu (Founder & CEO, VS Buildscape Lucknow). Call or WhatsApp +91 9919833592, save vCard contact, scan QR code, and book a free site consultation."
        path="/visiting-card"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Digital Visiting Card', path: '/visiting-card' },
        ]}
      />

      <div className="min-h-screen bg-[#F4F6F9] flex items-center justify-center py-6 px-4 sm:py-10">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_ARCHITECTURAL }}
          aria-label="VS Buildscape Digital Visiting Card"
          className="w-full max-w-[430px]"
        >
          <div className="rounded-[30px] bg-white border border-[#E5E8EC] shadow-[0_20px_50px_-18px_rgba(11,11,15,0.16)] overflow-hidden">
            {/* Curved Top Banner with White Brand Logo Pill */}
            <div className="relative bg-gradient-to-br from-[#0B1D2E] via-[#13293D] to-[#2B1F19] pt-6 pb-20 px-6 flex flex-col items-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 w-44 h-44 rounded-full bg-[#F75C03]/25 blur-2xl"
              />

              <Link
                to="/"
                aria-label="VS Buildscape Home"
                className="relative z-10 inline-flex items-center justify-center rounded-xl bg-white px-5 py-2.5 shadow-md"
              >
                <img
                  src={SITE_CONFIG.logoPath}
                  alt="VS Buildscape"
                  width={168}
                  height={44}
                  className="h-8 w-auto object-contain"
                />
              </Link>

              {/* Smooth S-Wave Bottom Divider */}
              <svg
                viewBox="0 0 430 48"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute bottom-0 left-0 w-full h-10 text-white"
              >
                <path
                  fill="currentColor"
                  d="M0,26 C115,52 315,0 430,28 L430,48 L0,48 Z"
                />
              </svg>
            </div>

            {/* Overlapping Circular Executive Portrait */}
            <div className="relative -mt-16 flex justify-center px-6">
              <div className="w-28 h-28 rounded-full p-1 bg-[#F75C03] ring-4 ring-white shadow-lg overflow-hidden">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#23242A]">
                  <SmartImage
                    src={founder.image}
                    alt={founder.imageAlt}
                    width={1080}
                    height={1350}
                    loading="eager"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Identity Header */}
            <div className="px-6 pt-3 pb-5 text-center">
              <div className="inline-flex items-center justify-center gap-1.5">
                <h1 className="text-[22px] font-bold text-[#0B1D2E] tracking-tight">
                  {founder.name}
                </h1>
                <BadgeCheck
                  className="w-5 h-5 text-[#16A34A] shrink-0"
                  aria-label="Verified Executive Profile"
                />
              </div>
              <p className="mt-0.5 text-sm font-semibold text-[#F75C03]">
                {founder.role}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#5A6270]">
                {SITE_CONFIG.brandName} ({SITE_CONFIG.legalName}) · {SITE_CONFIG.city}
              </p>
            </div>

            {/* 4 Stacked Contact Detail Cards */}
            <div className="px-5 space-y-2.5">
              {/* Phone Row */}
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#E5E8EC] bg-white hover:border-[#F75C03]/50 px-3.5 py-2.5 transition-colors">
                <a
                  href={SITE_CONFIG.phoneHref}
                  onClick={() =>
                    trackEvent('phone_click', { location: 'visiting_card_row' })
                  }
                  className="flex items-center gap-3 min-w-0 flex-1 group"
                >
                  <span className="w-9 h-9 rounded-full bg-[#0B1D2E] text-white flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-medium text-[#0B1D2E] group-hover:text-[#F75C03] transition-colors tabular-nums truncate">
                    {SITE_CONFIG.phoneDisplay}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyText(SITE_CONFIG.phoneDisplay, 'phone')
                  }
                  aria-label="Copy phone number"
                  className="w-9 h-9 rounded-full hover:bg-[#F4F6F9] text-[#5A6270] hover:text-[#0B1D2E] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Email Row */}
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#E5E8EC] bg-white hover:border-[#F75C03]/50 px-3.5 py-2.5 transition-colors">
                <a
                  href={SITE_CONFIG.emailHref}
                  onClick={() =>
                    trackEvent('email_click', { location: 'visiting_card_row' })
                  }
                  className="flex items-center gap-3 min-w-0 flex-1 group"
                >
                  <span className="w-9 h-9 rounded-full bg-[#0B1D2E] text-white flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-medium text-[#0B1D2E] group-hover:text-[#F75C03] transition-colors truncate">
                    {SITE_CONFIG.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopyText(SITE_CONFIG.email, 'email')}
                  aria-label="Copy email address"
                  className="w-9 h-9 rounded-full hover:bg-[#F4F6F9] text-[#5A6270] hover:text-[#0B1D2E] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Website Row */}
              <Link
                to="/"
                className="flex items-center justify-between gap-2 rounded-2xl border border-[#E5E8EC] bg-white hover:border-[#F75C03]/50 px-3.5 py-2.5 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-[#0B1D2E] text-white flex items-center justify-center shrink-0">
                    <Globe className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-medium text-[#0B1D2E] group-hover:text-[#F75C03] transition-colors truncate">
                    {websiteDisplay}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#5A6270] group-hover:text-[#F75C03] shrink-0" />
              </Link>

              {/* Office Address Row */}
              <a
                href={gmbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-2xl border border-[#E5E8EC] bg-white hover:border-[#F75C03]/50 px-3.5 py-2.5 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-[#0B1D2E] text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <span className="text-xs sm:text-[13px] font-medium text-[#2F3033] group-hover:text-[#0B1D2E] leading-snug">
                    {SITE_CONFIG.officeAddress}
                  </span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-[#5A6270] group-hover:text-[#F75C03] shrink-0" />
              </a>
            </div>

            {/* Connect With Us Divider + 5 Brand-Colored Circular Icons */}
            <div className="px-5 pt-6 pb-5">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px flex-1 bg-[#E5E8EC]" />
                <span className="text-xs font-semibold text-[#5A6270]">
                  Connect With Us
                </span>
                <span className="h-px flex-1 bg-[#E5E8EC]" />
              </div>

              <div className="flex items-center justify-center gap-3">
                {socialButtons.map((item) => (
                  <a
                    key={item.platform}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${SITE_CONFIG.brandName} on ${item.label}`}
                    title={item.label}
                    onClick={() =>
                      trackEvent(
                        item.platform === 'whatsapp'
                          ? 'whatsapp_click'
                          : 'social_click',
                        { location: 'visiting_card_icons', platform: item.label },
                      )
                    }
                    className={`w-11 h-11 rounded-full flex items-center justify-center shadow-xs transition-transform duration-150 hover:-translate-y-0.5 ${item.bgClass}`}
                  >
                    <BrandSocialGlyph platform={item.platform} />
                  </a>
                ))}
              </div>
            </div>

            {/* Centered QR Code with Brand Emblem + Caption */}
            <div className="px-5 pb-5 flex flex-col items-center">
              <div className="relative rounded-2xl border border-[#E5E8EC] bg-white p-3 shadow-xs">
                {qrDataUrl ? (
                  <>
                    <img
                      src={qrDataUrl}
                      alt="QR code to view and save VS Buildscape contact"
                      width={176}
                      height={176}
                      className="w-44 h-44 rounded-lg block"
                    />
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      <div className="w-9 h-9 rounded-lg bg-white p-1 shadow-sm border border-[#E5E8EC] flex items-center justify-center">
                        <img
                          src={SITE_CONFIG.faviconPath}
                          alt=""
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="w-44 h-44 rounded-lg bg-[#F4F6F9] flex items-center justify-center text-xs text-[#5A6270]">
                    Generating QR...
                  </div>
                )}
              </div>

              <p className="mt-2.5 text-xs text-[#5A6270] text-center">
                Scan QR code to view &amp; save contact
              </p>
              <button
                type="button"
                onClick={handleDownloadQrPng}
                disabled={!qrDataUrl}
                className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0B1D2E] hover:text-[#F75C03] disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download QR PNG</span>
              </button>
            </div>

            {/* 3 Stacked Full-Width Pill Action Buttons */}
            <div className="px-5 pb-5 space-y-2.5">
              <button
                type="button"
                onClick={handleDownloadVCard}
                className="w-full min-h-[48px] rounded-full bg-[#0B1D2E] hover:bg-[#16324A] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
              >
                {vcardSaved ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Contact Saved (.vcf)</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4 text-[#F75C03]" />
                    <span>Save Contact</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="w-full min-h-[48px] rounded-full bg-white border border-[#0B1D2E] hover:bg-[#F4F6F9] text-[#0B1D2E] text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4 text-[#5A6270]" />
                <span>
                  {copiedField === 'url' ? 'Card Link Copied!' : 'Share Card'}
                </span>
              </button>

              <Link
                to="/contact-us"
                onClick={() =>
                  trackEvent('consultation_cta_click', {
                    location: 'visiting_card_primary_cta',
                  })
                }
                className="w-full min-h-[48px] rounded-full bg-[#F75C03] hover:bg-[#E05202] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <span>Book Free Site Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Bottom Google My Business 5-Star Review Card */}
            <div className="px-5 pb-6">
              <div className="rounded-2xl border border-[#F75C03]/35 bg-[#FFFBF7] p-5 text-center space-y-2.5">
                <div
                  className="flex items-center justify-center gap-1"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-5 h-5 fill-[#F59E0B] text-[#F59E0B]"
                    />
                  ))}
                </div>

                <h2 className="text-sm font-bold text-[#0B1D2E]">
                  Review Us on Google My Business
                </h2>

                <p className="text-xs text-[#5A6270] leading-relaxed">
                  Satisfied with our architectural planning, construction, or
                  property consultation? Share your feedback on our Google
                  listing.
                </p>

                <a
                  href={gmbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('social_click', {
                      location: 'visiting_card_gmb_review',
                      platform: 'Google My Business Review',
                    })
                  }
                  className="mt-1 w-full min-h-[44px] rounded-full bg-[#167942] hover:bg-[#126436] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <Star className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]" />
                  <span>Leave a Google Review</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </>
  );
}
