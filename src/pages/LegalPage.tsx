import { Link } from 'react-router-dom';
import { ArrowRight, Ban, FileText, Scale, ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../data/siteConfig';

export default function LegalPage() {
  return (
    <>
      <SeoHead
        title="Legal & Policies | VS Buildscape"
        description="Official legal hub for VS Buildscape (VS Buildtech) in Lucknow including Privacy Policy, Terms & Conditions, and website content disclosures."
        path="/legal"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Legal', path: '/legal' },
        ]}
      />

      <PageHero
        kicker="Compliance & Disclosures"
        title="Legal & Policy Information"
        description={`${SITE_CONFIG.brandName} (${SITE_CONFIG.legalName}) · ${SITE_CONFIG.fullLocation}`}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Legal' }]}
        maxWidthClass="max-w-5xl"
      />

      <section className="py-14 lg:py-20 bg-[#F4F6F9] dark:bg-[#101218]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              to="/privacy-policy"
              className="group bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 rounded-[24px] p-6 sm:p-7 hover:border-[var(--brand-accent)] transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--brand-accent)] text-white mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-2">
                  Privacy Policy
                </h2>
                <p className="text-sm text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
                  Explains how enquiry details submitted through forms, phone,
                  or WhatsApp are collected and used to respond to your
                  project requirements.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0B0F] dark:text-white group-hover:underline decoration-[var(--brand-accent)] decoration-2 underline-offset-4">
                <span>Read Privacy Policy</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>

            <Link
              to="/terms-and-conditions"
              className="group bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 rounded-[24px] p-6 sm:p-7 hover:border-[var(--brand-accent)] transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--brand-accent)] text-white mb-4">
                  <FileText className="w-5 h-5" />
                </span>
                <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-2">
                  Terms &amp; Conditions
                </h2>
                <p className="text-sm text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
                  Covers website usage, project quotation scope, illustrative
                  showcase disclosures, and brand intellectual property rights.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0B0F] dark:text-white group-hover:underline decoration-[var(--brand-accent)] decoration-2 underline-offset-4">
                <span>Read Terms &amp; Conditions</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>

            <Link
              to="/cancellation-policy"
              className="group bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 rounded-[24px] p-6 sm:p-7 hover:border-[var(--brand-accent)] transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--brand-accent)] text-white mb-4">
                  <Ban className="w-5 h-5" />
                </span>
                <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-2">
                  Cancellation Policy
                </h2>
                <p className="text-sm text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
                  Outlines consultation rescheduling, scope updates, and
                  written agreement governance for active project engagements.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0B0F] dark:text-white group-hover:underline decoration-[var(--brand-accent)] decoration-2 underline-offset-4">
                <span>Read Cancellation Policy</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>

          <div className="bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 rounded-[24px] p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--brand-accent)] text-white shrink-0">
                <Scale className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white">
                Company Identification &amp; Website Disclosures
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#2F3033] dark:text-[#D1D5DB] pt-3 border-t border-[#E5E8EC] dark:border-white/12">
              <div>
                <p className="font-semibold text-[#0B0B0F] dark:text-white">Business Name</p>
                <p>{SITE_CONFIG.legalName}</p>
              </div>
              <div>
                <p className="font-semibold text-[#0B0B0F] dark:text-white">
                  Customer-Facing Brand
                </p>
                <p>{SITE_CONFIG.brandName}</p>
              </div>
              <div>
                <p className="font-semibold text-[#0B0B0F] dark:text-white">Office Address</p>
                <p>{SITE_CONFIG.officeAddress}</p>
              </div>
              <div>
                <p className="font-semibold text-[#0B0B0F] dark:text-white">Primary Contact</p>
                <p className="tabular-nums">{SITE_CONFIG.phoneDisplay}</p>
              </div>
              <div>
                <p className="font-semibold text-[#0B0B0F] dark:text-white">Official Email</p>
                <p>
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="font-semibold text-[#0B0B0F] dark:text-white underline decoration-[var(--brand-accent)] decoration-2 underline-offset-4 hover:opacity-80"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5E8EC] dark:border-white/12 text-xs sm:text-sm text-[#2F3033] dark:text-[#D1D5DB] space-y-2 leading-relaxed">
              <p>
                <strong>Illustrative Content Notice:</strong> Portfolio and
                gallery imagery currently labeled as Illustrative Showcase
                Concepts demonstrate design capabilities and do not represent
                completed client residences unless explicitly stated.
              </p>
              <p>
                <strong>No Unverified Claims:</strong> Statutory registration
                numbers or project-specific guarantees are issued strictly in
                formal written business agreements and are not fabricated on
                this website.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
