import { MapPin } from 'lucide-react';
import { SITE_CONFIG, type SocialPlatform } from '../data/siteConfig';
import { trackEvent } from '../utils/analytics';
import { WhatsAppIcon } from './FloatingWhatsApp';

function SocialPlatformIcon({
  platform,
  className = 'w-4 h-4',
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  switch (platform) {
    case 'facebook':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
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
          className={className}
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case 'youtube':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81ZM9.6 15.6V8.4l6.25 3.6-6.25 3.6Z" />
        </svg>
      );
    case 'gmb':
      return <MapPin className={className} aria-hidden="true" />;
    case 'whatsapp':
      return <WhatsAppIcon className={className} />;
  }
}

interface SocialLinksBarProps {
  variant?: 'dark' | 'light';
  showLabels?: boolean;
  location: string;
}

export function SocialLinksBar({
  variant = 'light',
  showLabels = false,
  location,
}: SocialLinksBarProps) {
  const isDark = variant === 'dark';

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {SITE_CONFIG.socialLinks.map((social) => (
        <a
          key={social.platform}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${SITE_CONFIG.brandName} on ${social.name}`}
          title={social.name}
          onClick={() =>
            trackEvent(
              social.platform === 'whatsapp' ? 'whatsapp_click' : 'social_click',
              { location, platform: social.name },
            )
          }
          className={`inline-flex items-center justify-center gap-2 rounded-full border transition-all duration-200 ${
            showLabels ? 'px-3.5 py-2 text-xs font-medium' : 'w-9 h-9'
          } ${
            isDark
              ? 'border-white/20 bg-white/10 text-white hover:border-[var(--brand-accent)] hover:bg-[var(--brand-accent)] hover:text-white'
              : 'border-[#E2E6EC] dark:border-white/12 bg-[#F4F6F9] dark:bg-[#101218] text-[#0B0B0F] dark:text-white hover:border-[var(--brand-accent)] hover:bg-[var(--brand-accent)] hover:text-white'
          }`}
        >
          <SocialPlatformIcon platform={social.platform} className="w-4 h-4 shrink-0" />
          {showLabels && <span>{social.name}</span>}
        </a>
      ))}
    </div>
  );
}
