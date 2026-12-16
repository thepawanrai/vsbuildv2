import { Building2, CheckCircle2, Handshake, Layers } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { WhatsAppIcon } from '../components/FloatingWhatsApp';
import { PageHero } from '../components/PageHero';
import { SectionHeading } from '../components/SectionHeading';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../data/siteConfig';
import { trackEvent } from '../utils/analytics';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const PARTNER_BENEFITS = [
  {
    icon: Layers,
    title: 'Five Integrated Verticals',
    description:
      'Collaborate across property mandates, residential sales/purchases, house construction with material, architecture, renovation, and interior design.',
  },
  {
    icon: Building2,
    title: 'Experienced Lucknow Leadership',
    description:
      'Partner with a team backed by 5+ years of business presence and 10 years of founder experience in real estate.',
  },
  {
    icon: Handshake,
    title: 'Dedicated Business Coordination',
    description:
      'Clear communication through our Business Development and Customer Relationship teams for every introduced client.',
  },
];

export default function ChannelPartnerPage() {
  return (
    <>
      <SeoHead
        title="Become a Channel Partner | VS Buildscape Lucknow"
        description="Partner with VS Buildscape (VS Buildtech) in Lucknow as a real estate associate, property consultant, or architectural collaborator."
        path="/channel-partner"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Become a Channel Partner', path: '/channel-partner' },
        ]}
      />

      <PageHero
        kicker={`B2B & Associate Network · ${SITE_CONFIG.city}`}
        title="Become a Channel Partner With VS Buildscape."
        description="Are you a real estate consultant, property advisor, independent architect, or local business associate in Lucknow? Collaborate with us to deliver complete property and construction solutions."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Become a Channel Partner' },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <a
            href="#partner-register"
            className="btn-pill btn-pill--accent"
          >
            Register as a Partner
          </a>
          <a
            href={buildWhatsAppUrl(
              'Hello VS Buildscape, I would like to connect with your Business Development team to become a Channel Partner in Lucknow.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent('whatsapp_click', { location: 'partner_hero' })
            }
            className="btn-pill btn-pill--outline-dark gap-2"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
            <span>Connect on WhatsApp</span>
          </a>
        </div>
      </PageHero>

      <section className="py-16 lg:py-24 bg-[#F4F6F9] dark:bg-[#101218]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            kicker="Why Partner With Us"
            heading="Built for Transparent,"
            headingLightSuffix="Long-Term Collaboration"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PARTNER_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 hover:border-[var(--brand-accent)] rounded-[24px] p-6 sm:p-7 transition-colors"
                >
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--brand-accent)] text-white mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-bold text-[#0B0B0F] dark:text-white mb-2">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 rounded-[24px] p-6 sm:p-8">
            <h3 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-5">
              Who Can Apply as a Channel Partner?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                'Real Estate Brokers & Property Advisors',
                'Independent Architects & Consultants',
                'Landowners & Mandate Associates',
                'Home Loan & Property Service Professionals',
              ].map((profile) => (
                <div key={profile} className="flex items-start gap-3">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--brand-accent)] text-white shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-sm font-medium text-[#2F3033] dark:text-[#D1D5DB]">
                    {profile}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="partner-register" className="py-16 lg:py-24 bg-[#FBFCFE] dark:bg-[#0B0B0F]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <SectionHeading
              align="center"
              kicker="Partner Onboarding"
              heading="Submit Your"
              headingLightSuffix="Channel Partner Enquiry"
              description="Share your background, operating locality in Lucknow, and areas of collaboration. Our Business Development Manager will connect with you."
            />
          </div>
          <ContactForm defaultService="Channel Partner Enquiry" />
        </div>
      </section>
    </>
  );
}
