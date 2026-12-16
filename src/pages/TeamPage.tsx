import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ConsultationBanner } from '../components/ConsultationBanner';
import { Reveal } from '../components/MotionPrimitives';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { SmartImage } from '../components/SmartImage';
import { SITE_CONFIG } from '../data/siteConfig';
import { TEAM_MEMBERS } from '../data/team';

export default function TeamPage() {
  return (
    <>
      <SeoHead
        title="Our Team | Leadership & Project Coordination | VS Buildscape"
        description="Meet the leadership and project coordination team behind VS Buildscape in Lucknow: Shalabh Asanshu, Anita Singh, Shailendra Kumar, and Manisha Kumari."
        path="/team"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Our Team', path: '/team' },
        ]}
      />

      <PageHero
        kicker="Meet Our Team"
        title="The People Behind Your Vision."
        description={`Behind every successful project is a team that understands planning, execution, and customer relationships. Meet the dedicated professionals leading ${SITE_CONFIG.brandName} in ${SITE_CONFIG.city}.`}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Team' }]}
      />

      <section className="py-16 lg:py-24 bg-[#F4F6F9] dark:bg-[#101218]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {TEAM_MEMBERS.map((member, index) => (
            <Reveal key={member.id} delay={index * 0.05}>
              <article className="group bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 hover:border-[var(--brand-accent)] rounded-[24px] overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch transition-all duration-300 hover:shadow-[0_20px_44px_-18px_rgba(11,11,15,0.16)]">
                <div
                  className={`md:col-span-4 lg:col-span-3 bg-[#23242A] overflow-hidden ${
                    index % 2 === 1 ? 'md:order-2' : ''
                  }`}
                >
                  <div className="aspect-[4/5] md:h-full">
                    <SmartImage
                      src={member.image}
                      alt={member.imageAlt}
                      width={1080}
                      height={1350}
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div className="md:col-span-8 lg:col-span-9 p-7 sm:p-10 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm mb-2">
                    <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#0B0B0F] dark:text-white">
                      <span className="w-2 h-2 rounded-full bg-[var(--brand-accent)]" />
                      {member.role}
                    </span>
                    {member.experienceBadge && (
                      <>
                        <span aria-hidden="true" className="text-[#C9CCD2]">
                          ·
                        </span>
                        <span className="font-semibold text-[#2F3033] dark:text-[#D1D5DB]">
                          {member.experienceBadge}
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0B0B0F] dark:text-white tracking-tight mb-4">
                    {member.name}
                  </h2>
                  <p className="text-base text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed mb-6 max-w-2xl">
                    {member.description}
                  </p>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 pt-4 border-t border-[#EEF1F5] dark:border-white/10">
                    {member.focusAreas.map((area) => (
                      <div
                        key={area}
                        className="flex items-center gap-2 text-sm text-[#0B0B0F] dark:text-white font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0B0B0F] dark:text-white" />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          <div className="pt-4 text-center">
            <Link to="/contact-us" className="btn-pill btn-pill--dark btn-pill--lg">
              <span>Connect With Our Team</span>
              <ArrowRight className="w-4 h-4 btn-arrow" />
            </Link>
          </div>
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
