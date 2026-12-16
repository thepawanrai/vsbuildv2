import { useState } from 'react';
import { Briefcase, CheckCircle2, MapPin } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { WhatsAppIcon } from '../components/FloatingWhatsApp';
import { PageHero } from '../components/PageHero';
import { SectionHeading } from '../components/SectionHeading';
import { SeoHead } from '../components/SeoHead';
import { CAREER_OPPORTUNITIES } from '../data/careers';
import { SITE_CONFIG } from '../data/siteConfig';
import { trackEvent } from '../utils/analytics';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState<string>(
    CAREER_OPPORTUNITIES[0].title,
  );

  const handleApplyClick = (roleTitle: string) => {
    setSelectedRole(roleTitle);
    const formEl = document.getElementById('careers-apply-form');
    formEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SeoHead
        title="Careers & Hiring | Join VS Buildscape Lucknow"
        description="Explore career opportunities and talent roles at VS Buildscape (VS Buildtech) in Lucknow across architecture, construction project management, business development, and client care."
        path="/careers"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Careers', path: '/careers' },
        ]}
      />

      <PageHero
        kicker={`Careers & Hiring · ${SITE_CONFIG.city}`}
        title="Build Meaningful Spaces With Us."
        description="We are always pleased to connect with thoughtful architects, site coordinators, business development professionals, and customer relationship specialists in Lucknow."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Careers' }]}
      />

      <section className="py-16 lg:py-24 bg-[#F4F6F9] dark:bg-[#101218]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Opportunities"
            heading="Open Roles & Talent"
            headingLightSuffix="Expressions of Interest"
            description="Select any role below to submit your details or connect with our team via WhatsApp to share your profile."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {CAREER_OPPORTUNITIES.map((role) => (
              <article
                key={role.id}
                className="bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 hover:border-[var(--brand-accent)] rounded-[24px] p-6 sm:p-7 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#2F3033] dark:text-[#D1D5DB] mb-2">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#0B0B0F] dark:text-white">
                      <span className="w-2 h-2 rounded-full bg-[var(--brand-accent)]" />
                      {role.department}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{role.engagementType}</span>
                  </div>
                  <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-2">
                    {role.title}
                  </h2>
                  <p className="flex items-center gap-1.5 text-xs text-[#2F3033] dark:text-[#D1D5DB] mb-4">
                    <MapPin className="w-3.5 h-3.5 text-[#0B0B0F] dark:text-white" />
                    <span>{role.location}</span>
                  </p>
                  <p className="text-sm sm:text-base text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed mb-5">
                    {role.summary}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {role.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="flex items-start gap-2 text-sm text-[#0B0B0F] dark:text-white"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0B0B0F] dark:text-white shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#EEF1F5] dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => handleApplyClick(role.title)}
                    className="btn-pill btn-pill--dark"
                  >
                    <Briefcase className="w-4 h-4 text-[var(--brand-accent-light)]" />
                    <span>Apply for This Role</span>
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello VS Buildscape, I am interested in the ${role.title} opportunity in Lucknow and would like to share my profile.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('whatsapp_click', {
                        location: `career_${role.id}`,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1F9D55] hover:underline"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Send CV via WhatsApp</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="careers-apply-form" className="py-16 lg:py-24 bg-white dark:bg-[#14161D]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <SectionHeading
              align="center"
              kicker="Submit Your Application"
              heading={`Apply: ${selectedRole}`}
              description="Share your background, experience, and contact details below. You can also send your resume directly via WhatsApp."
            />
          </div>
          <ContactForm defaultService="Career Application" />
        </div>
      </section>
    </>
  );
}
