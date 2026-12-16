import { Gift, Handshake, PhoneCall } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { WhatsAppIcon } from '../components/FloatingWhatsApp';
import { PageHero } from '../components/PageHero';
import { SectionHeading } from '../components/SectionHeading';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../data/siteConfig';
import { trackEvent } from '../utils/analytics';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const REFERRAL_STEPS = [
  {
    step: '01',
    icon: PhoneCall,
    title: 'Share Your Referral',
    description:
      'Submit your contact details and your friend or colleague’s property requirement through our form or on WhatsApp.',
  },
  {
    step: '02',
    icon: Handshake,
    title: 'Consultation & Project Engagement',
    description:
      'Our team connects with the referred homeowner or buyer to discuss architecture, construction, renovation, interiors, or real estate needs.',
  },
  {
    step: '03',
    icon: Gift,
    title: 'Referral Appreciation',
    description:
      'Once an eligible engagement is formalized and confirmed under VS Buildscape’s referral guidelines, our team coordinates your referral benefit directly.',
  },
];

export default function ReferAndEarnPage() {
  return (
    <>
      <SeoHead
        title="Refer a Friend & Earn | VS Buildscape Lucknow"
        description="Refer friends or family planning house construction, architectural design, renovation, interiors, or property transactions in Lucknow to VS Buildscape."
        path="/refer-and-earn"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Refer & Earn', path: '/refer-and-earn' },
        ]}
      />

      <PageHero
        kicker="Referral Program"
        title="Refer a Friend. Grow Together."
        description={`Know someone in Lucknow planning to build a home, remodel an existing residence, design interiors, or buy or sell property? Introduce them to ${SITE_CONFIG.brandName}.`}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Refer & Earn' }]}
      >
        <div className="flex flex-wrap gap-3">
          <a
            href="#referral-form"
            className="btn-pill btn-pill--accent"
          >
            Submit a Referral
          </a>
          <a
            href={buildWhatsAppUrl(
              'Hello VS Buildscape, I would like to refer a friend for your services in Lucknow and learn about your Refer & Earn terms.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent('whatsapp_click', { location: 'refer_hero' })
            }
            className="btn-pill btn-pill--outline-dark gap-2"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
            <span>Refer via WhatsApp</span>
          </a>
        </div>
      </PageHero>

      <section className="py-16 lg:py-24 bg-[#F4F6F9] dark:bg-[#101218]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="How It Works"
            heading="Three Simple Steps"
            headingLightSuffix="to Refer Someone"
            description="Applicable across Architecture, Residential Construction, Renovation & Remodeling, Interior Design, and Real Estate Services."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {REFERRAL_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 hover:border-[var(--brand-accent)] rounded-[24px] p-6 sm:p-7 transition-colors"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--brand-accent)] text-white">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="inline-flex items-center rounded-full bg-[#0B0B0F] dark:bg-[#1E212B] dark:border dark:border-white/15 px-3 py-1 text-xs font-bold text-[var(--brand-accent-light)] tabular-nums">
                      Step {item.step}
                    </span>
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

          <p className="mt-6 text-xs text-[#2F3033] dark:text-[#D1D5DB]">
            Note: Specific referral rewards and eligibility terms depend on the
            type and scope of the confirmed service engagement and are shared
            transparently with you by our team prior to formal onboarding.
          </p>
        </div>
      </section>

      <section id="referral-form" className="py-16 lg:py-24 bg-[#FBFCFE] dark:bg-[#0B0B0F]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <SectionHeading
              align="center"
              kicker="Submit Referral"
              heading="Introduce"
              headingLightSuffix="Your Contact"
              description="Enter your details below and include your friend’s name, phone number, and required service in the message box."
            />
          </div>
          <ContactForm defaultService="Referral Submission" />
        </div>
      </section>
    </>
  );
}
