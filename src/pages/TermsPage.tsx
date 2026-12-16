import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../data/siteConfig';

export default function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms & Conditions | VS Buildscape"
        description="Website Terms and Conditions for VS Buildscape (VS Buildtech) in Lucknow, Uttar Pradesh."
        path="/terms-and-conditions"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Terms & Conditions', path: '/terms-and-conditions' },
        ]}
      />

      <PageHero
        kicker="Policy"
        title="Terms & Conditions"
        description={`${SITE_CONFIG.brandName} (${SITE_CONFIG.legalName}) · ${SITE_CONFIG.fullLocation}`}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Terms & Conditions' },
        ]}
        maxWidthClass="max-w-4xl"
      />

      <section className="py-14 lg:py-20 bg-[#FBFCFE] dark:bg-[#0B0B0F]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed text-sm sm:text-base">
          <div>
            <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-2">
              1. Informational Purpose
            </h2>
            <p>
              This website is operated by {SITE_CONFIG.legalName} under the
              customer-facing brand {SITE_CONFIG.brandName} to present our
              architecture, residential construction, renovation, interior
              design, and real estate services in {SITE_CONFIG.fullLocation}.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-2">
              2. Project Estimates &amp; Quotations
            </h2>
            <p>
              All service descriptions on this website are general overviews.
              Actual project timelines, material specifications, architectural
              scope, and pricing depend on individual site conditions, plot
              dimensions, design choices, and formal written agreements entered
              into between the client and {SITE_CONFIG.legalName}.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-2">
              3. Illustrative Showcase Imagery
            </h2>
            <p>
              Portfolio items marked as Illustrative Showcase Concepts are
              representative visuals used to demonstrate service categories and
              design sensibility and do not represent specific completed client
              properties unless explicitly labeled otherwise.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-2">
              4. Intellectual Property
            </h2>
            <p>
              The {SITE_CONFIG.brandName} logo, brand identity, and website
              content belong to {SITE_CONFIG.legalName} and may not be
              reproduced or redistributed without prior permission.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-2">
              5. Contact
            </h2>
            <p>
              For questions regarding these terms or any proposed engagement,
              please contact us at{' '}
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
