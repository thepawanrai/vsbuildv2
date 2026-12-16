export interface NavLinkItem {
  label: string;
  to: string;
  hasDropdown?: boolean;
}

export type SocialPlatform =
  | 'facebook'
  | 'instagram'
  | 'youtube'
  | 'gmb'
  | 'whatsapp';

export const SITE_CONFIG = {
  legalName: 'VS Buildtech',
  brandName: 'VS Buildscape',
  tagline: 'Building Your Dreams.',
  city: 'Lucknow',
  state: 'Uttar Pradesh',
  country: 'India',
  streetAddress: 'LGF 96 Omaxe Avenue',
  officeAddress: 'LGF 96 Omaxe Avenue, Lucknow, Uttar Pradesh, India',
  fullLocation: 'Lucknow, Uttar Pradesh, India',
  phoneDisplay: '+91 9919833592',
  phoneHref: 'tel:+919919833592',
  email: 'contact@vsbuildscape.com',
  emailHref: 'mailto:contact@vsbuildscape.com',
  whatsappNumber: '919919833592',
  whatsappBaseUrl: 'https://wa.me/919919833592',
  founderName: 'Shalabh Asanshu',
  businessExperience: '5+ Years',
  founderExperience: '10 Years',
  logoPath: '/logo/vs-buildscape-logo.png',
  faviconPath: '/logo/favicon.png',
  heroImage: '/src/assets/images/hero_luxury_residence_1797317966313.jpg',
  socialLinks: [
    {
      name: 'Facebook',
      platform: 'facebook',
      href: 'https://www.facebook.com/VSBuildscape/',
    },
    {
      name: 'Instagram',
      platform: 'instagram',
      href: 'https://www.instagram.com/vsbuildscape',
    },
    {
      name: 'YouTube',
      platform: 'youtube',
      href: 'https://www.youtube.com/@VSBuildscape',
    },
    {
      name: 'Google My Business',
      platform: 'gmb',
      href: 'https://www.google.com/maps/search/?api=1&query=VS+Buildscape+LGF+96+Omaxe+Avenue+Lucknow+Uttar+Pradesh+India',
    },
    {
      name: 'WhatsApp',
      platform: 'whatsapp',
      href: 'https://wa.me/919919833592',
    },
  ] as const,
  analytics: {
    ga4Id: import.meta.env.VITE_GA4_ID || '',
    gtmId: import.meta.env.VITE_GTM_ID || '',
    metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
  },
} as const;

export const MAIN_NAVIGATION: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Services', to: '/services', hasDropdown: true },
  { label: 'Projects', to: '/projects' },
  { label: 'Our Team', to: '/team' },
  { label: 'Contact Us', to: '/contact-us' },
];

export const ENQUIRY_SERVICE_OPTIONS = [
  'Architecture',
  'Residential Construction',
  'Renovation & Remodeling',
  'Interior Design',
  'Real Estate Mandate',
  'Property Sale',
  'Property Purchase',
  'Career Application',
  'Referral Submission',
  'Channel Partner Enquiry',
  'Client Feedback',
  'Other',
] as const;

export type EnquiryServiceOption = (typeof ENQUIRY_SERVICE_OPTIONS)[number];
