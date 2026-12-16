import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ConsultationBanner } from '../components/ConsultationBanner';
import {
  AnimatedCounter,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { PageHero } from '../components/PageHero';
import { SectionHeading } from '../components/SectionHeading';
import { SeoHead } from '../components/SeoHead';
import { SmartImage } from '../components/SmartImage';
import { TeamCard } from '../components/TeamCard';
import { SITE_CONFIG } from '../data/siteConfig';
import { TEAM_MEMBERS } from '../data/team';

export default function AboutPage() {
  const founder = TEAM_MEMBERS[0];

  return (
    <>
      <SeoHead
        title="About VS Buildscape | Building Trust in Lucknow Real Estate & Construction"
        description="Learn about VS Buildscape (VS Buildtech) in Lucknow, led by Founder & CEO Shalabh Asanshu with 10 years of real estate industry experience."
        path="/about-us"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about-us' },
        ]}
      />

      <PageHero
        kicker={`About ${SITE_CONFIG.brandName}`}
        title="Building More Than Structures. Building Trust."
        description={`Operating as ${SITE_CONFIG.brandName} (${SITE_CONFIG.legalName}) in ${SITE_CONFIG.fullLocation}, we bring architecture, residential construction, renovation, interior design, and real estate advisory together under one accountable roof.`}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      {/* Company Introduction & Business Approach */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#14161D]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <Reveal className="lg:col-span-6 space-y-6">
            <SectionHeading
              kicker="Company Introduction"
              heading="An Integrated Property Partner in Lucknow"
            />
            <p className="text-base text-[#343941] leading-relaxed">
              With {SITE_CONFIG.businessExperience} of business experience and
              leadership backed by {SITE_CONFIG.founderExperience} in the real
              estate industry, {SITE_CONFIG.brandName} was formed to remove the
              fragmentation homeowners and property buyers typically face.
            </p>
            <p className="text-base text-[#343941] leading-relaxed">
              Instead of coordinating separate architects, contractors,
              interior teams, and property advisors, our clients work with a
              single coordinated organization where business development,
              project management, and customer relationship teams collaborate on
              every requirement.
            </p>

            <div className="pt-4 space-y-3">
              <h3 className="text-lg font-bold text-[#0B0B0F] dark:text-white">
                Our Business Approach
              </h3>
              {[
                'Listening carefully to plot, budget, and lifestyle priorities before recommending solutions.',
                'Offering end-to-end continuity from property purchase or architectural design through construction and interiors.',
                'Maintaining direct, transparent communication through dedicated team roles.',
              ].map((point) => (
                <div key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#0B0B0F] dark:text-white shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base text-[#2F3033] dark:text-[#D1D5DB]">{point}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="h-full min-h-[320px] rounded-[24px] overflow-hidden border border-[#E5E8EC] dark:border-white/12">
              <SmartImage
                src="/src/assets/images/service_architecture_studio_1797317967997.jpg"
                alt="Architectural blueprints and scale model planning at VS Buildscape"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission (Clearly positioned as proposed brand direction copy) */}
      <section className="py-16 lg:py-20 bg-[#F4F6F9] dark:bg-[#101218]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Guiding Direction"
            heading="Our Vision &"
            headingLightSuffix="Mission"
            description="Statement framework guiding how our teams serve residential homeowners and real estate clients in Lucknow."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[24px] bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 p-7 sm:p-8">
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#2F3033] dark:text-[#D1D5DB]">
                Our Vision
              </p>
              <h3 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-3">
                Dependable, Integrated Residential Spaces
              </h3>
              <p className="text-sm sm:text-base text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
                To be a trusted property partner in Lucknow known for combining
                thoughtful architecture, reliable residential construction,
                meaningful interiors, and transparent real estate guidance.
              </p>
            </div>
            <div className="rounded-[24px] bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 p-7 sm:p-8">
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#2F3033] dark:text-[#D1D5DB]">
                Our Mission
              </p>
              <h3 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-3">
                Simplifying Every Step of Your Property Journey
              </h3>
              <p className="text-sm sm:text-base text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
                To deliver practical, customer-centric solutions across every
                vertical, supported by dedicated project coordination, quality
                workmanship, and lasting client relationships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Profile */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#14161D]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <div className="aspect-[4/5] rounded-[24px] overflow-hidden border border-[#E5E8EC] dark:border-white/12 bg-[#23242A]">
              <SmartImage
                src={founder.image}
                alt={founder.imageAlt}
                width={1080}
                height={1350}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#2F3033] dark:text-[#D1D5DB]">
              Leadership · {founder.experienceBadge}
            </p>
            <h2 className="text-3xl font-bold text-[#0B0B0F] dark:text-white">
              {founder.name}, {founder.role}
            </h2>
            <p className="text-base sm:text-lg text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
              {founder.description}
            </p>
            <p className="text-base text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
              Under his guidance, {SITE_CONFIG.brandName} bridges real estate
              market realities in Lucknow with hands-on architectural planning,
              construction with material, and residential interior execution.
            </p>
            <div className="pt-2">
              <Link
                to="/services"
                className="btn-pill btn-pill--dark"
              >
                <span>Explore Our Five Service Verticals</span>
                <ArrowRight className="w-4 h-4 btn-arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Team & Experience */}
      <section className="py-16 lg:py-24 bg-[#F7F9FC] dark:bg-[#181B24]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12">
            <SectionHeading
              kicker="Our Core Team"
              heading="Dedicated Roles for Planning, Execution & Care"
            />
          </Reveal>
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <StaggerItem key={member.id}>
                <TeamCard member={member} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="py-14 bg-[#0B0B0F] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Reveal className="rounded-[24px] bg-[#23242A] border border-white/15 p-7">
            <p className="text-4xl font-bold text-[var(--brand-accent-light)] tabular-nums">
              <AnimatedCounter target={5} suffix="+ Years" />
            </p>
            <p className="mt-1 text-base font-semibold text-white">
              Business Experience in Real Estate &amp; Construction
            </p>
          </Reveal>
          <Reveal
            delay={0.1}
            className="rounded-[24px] bg-[#23242A] border border-white/15 p-7"
          >
            <p className="text-4xl font-bold text-[var(--brand-accent-light)] tabular-nums">
              <AnimatedCounter target={10} suffix=" Years" />
            </p>
            <p className="mt-1 text-base font-semibold text-white">
              Founder&apos;s Real Estate Industry Experience
            </p>
          </Reveal>
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
