import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../data/siteConfig';

export default function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | VS Buildscape"
        description="Privacy Policy for VS Buildscape (VS Buildtech) detailing how website enquiries and contact details are collected and handled."
        path="/privacy-policy"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ]}
      />

      <PageHero
        kicker="Policy"
        title="Privacy Policy"
        description={`${SITE_CONFIG.brandName} (${SITE_CONFIG.legalName}) · ${SITE_CONFIG.fullLocation}`}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
        maxWidthClass="max-w-4xl"
      />

      <section className="py-14 lg:py-20 bg-[#FBFCFE] dark:bg-[#0B0B0F]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed text-sm sm:text-base">
          <div>
            <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-2">
              1. Information We Collect Through Enquiries
            </h2>
            <p>
              When you submit a consultation or project enquiry on this website,
              we collect the details you voluntarily enter in the form: your
              full name, mobile number, email address, selected service, project
              location, optional estimated budget, and project message.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-2">
              2. How Your Information Is Used
            </h2>
            <p>
              Your enquiry details are used solely to review your requirements,
              contact you via phone, email, or WhatsApp regarding architecture,
              residential construction, renovation, interior design, or real
              estate services, and coordinate your requested consultation.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-2">
              3. Enquiry Submission &amp; Third-Party Channels
            </h2>
            <p>
              Form submissions are transmitted to our backend enquiry endpoint
              for email notification delivery when SMTP is configured. If you
              choose to connect via WhatsApp or telephone, your communication is
              handled through those respective communication platforms.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-2">
              4. Analytics Configuration
            </h2>
            <p>
              This website supports optional analytics integrations (such as
              Google Analytics or Meta Pixel) when explicitly enabled by the
              website administrator via configuration variables. No tracking
              scripts are active unless configured.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-2">
              5. Contact Regarding Your Data
            </h2>
            <p>
              If you have questions about an enquiry you submitted or wish to
              request updates or removal of your correspondence, please contact{' '}
              {SITE_CONFIG.brandName} at{' '}
              <a
                href={SITE_CONFIG.phoneHref}
                className="font-semibold text-[#0B0B0F] dark:text-white underline decoration-[var(--brand-accent)] decoration-2 underline-offset-4 hover:opacity-80"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
