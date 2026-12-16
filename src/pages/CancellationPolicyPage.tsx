import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../data/siteConfig';

export default function CancellationPolicyPage() {
  return (
    <>
      <SeoHead
        title="Cancellation Policy | VS Buildscape"
        description="Cancellation Policy for VS Buildscape (VS Buildtech) detailing consultation scheduling, project scope changes, and written service agreement terms."
        path="/cancellation-policy"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Cancellation Policy', path: '/cancellation-policy' },
        ]}
      />

      <PageHero
        kicker="Policy"
        title="Cancellation Policy"
        description={`${SITE_CONFIG.brandName} (${SITE_CONFIG.legalName}) · ${SITE_CONFIG.fullLocation}`}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Cancellation Policy' },
        ]}
        maxWidthClass="max-w-4xl"
      />

      <section className="py-14 lg:py-20 bg-[#FBFCFE] dark:bg-[#0B0B0F]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed text-sm sm:text-base">
          <div>
            <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-2">
              1. Consultation &amp; Enquiry Requests
            </h2>
            <p>
              Initial consultations, site visit requests, and service enquiries
              submitted through this website, phone, or WhatsApp carry no
              obligation. You may reschedule or withdraw an initial consultation
              request at any time prior to entering a formal service agreement.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-2">
              2. Signed Project &amp; Service Agreements
            </h2>
            <p>
              Once a client formally engages {SITE_CONFIG.legalName} (operating
              as {SITE_CONFIG.brandName}) for architectural planning,
              residential construction, renovation, interior design, or real
              estate services, all cancellation terms, milestone settlements,
              and notice requirements are governed strictly by the mutually
              executed written contract or work order.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-2">
              3. Work Completed &amp; Material Procurement
            </h2>
            <p>
              In the event of a formal cancellation or scope modification under
              an active project engagement, any architectural drawings already
              prepared, site supervision milestones completed, or materials
              procured specifically for the client&apos;s project are accounted
              for according to the agreed project schedule and written terms.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-2">
              4. Real Estate Transactions
            </h2>
            <p>
              Real estate advisory, property buying, or selling engagements are
              subject to the specific booking, allotment, or brokerage terms
              documented between the participating parties at the time of
              transaction.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-2">
              5. Requesting a Cancellation or Schedule Change
            </h2>
            <p>
              To reschedule a consultation or discuss cancellation terms for an
              active engagement, please contact our team directly at{' '}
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
