import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  Calculator,
  Check,
  CheckCircle2,
  ClipboardList,
  Compass,
  Hammer,
  HardHat,
  HeartHandshake,
  KeyRound,
  Layers,
  Mail,
  MapPin,
  Paintbrush,
  Phone,
  Plus,
  Search,
  Users,
  X,
} from 'lucide-react';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { ConstructionCostCalculator } from '../components/ConstructionCostCalculator';
import { ContactForm } from '../components/ContactForm';
import { ConsultationBanner } from '../components/ConsultationBanner';
import { FAQAccordion } from '../components/FAQAccordion';
import { WhatsAppIcon } from '../components/FloatingWhatsApp';
import {
  AnimatedCounter,
  EASE_ARCHITECTURAL,
  Reveal,
} from '../components/MotionPrimitives';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';
import { SeoHead } from '../components/SeoHead';
import { ServiceCard } from '../components/ServiceCard';
import { SmartImage } from '../components/SmartImage';
import { TeamCard } from '../components/TeamCard';
import { TestimonialCard } from '../components/TestimonialCard';
import { HOME_FAQS } from '../data/faqs';
import {
  PROJECTS,
  getActiveProjectCategories,
  type ProjectCategory,
} from '../data/projects';
import {
  REAL_ESTATE_MANDATE_CORRIDORS,
  SERVICES,
} from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { TEAM_MEMBERS } from '../data/team';
import { VERIFIED_TESTIMONIALS } from '../data/testimonials';
import { trackEvent } from '../utils/analytics';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const HERO_PILLS = [
  {
    icon: Compass,
    title: 'Architecture',
    subtitle: 'Floor plans & elevations',
    to: '/services/architecture',
  },
  {
    icon: HardHat,
    title: 'Construction',
    subtitle: 'With material ₹1,299+',
    to: '/services/residential-construction',
  },
  {
    icon: Hammer,
    title: 'Renovation',
    subtitle: 'Modern structural upgrades',
    to: '/services/renovation-remodeling',
  },
  {
    icon: Paintbrush,
    title: 'Interior Design',
    subtitle: 'Tailored living spaces',
    to: '/services/interior-design',
  },
  {
    icon: Building2,
    title: 'Real Estate',
    subtitle: 'Sales mandates · 3 roads',
    to: '/services/real-estate',
  },
  {
    icon: Calculator,
    title: 'Cost Calculator',
    subtitle: 'Instant home estimate',
    to: '#construction-cost-calculator',
  },
] as const;

interface PillarItem {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  listHeading: string;
  highlights: string[];
  ctaLabel: string;
  to: string;
  icon: typeof Compass;
  featured?: boolean;
  cornerTone: 'cool' | 'warm';
}

const THREE_PILLARS: PillarItem[] = [
  {
    id: 'pillar-design-interiors',
    kicker: 'VERTICAL 01 · ARCHITECTURE & INTERIORS',
    title: 'Design & Interiors',
    subtitle: 'Architectural Planning, Remodeling & Living Spaces',
    description:
      'We conceptualize functional 2D floor plans, modern exterior elevations, structural home renovations, and tailored residential interiors. Every layout is planned around natural light, ventilation, and practical site buildability.',
    listHeading: 'KEY CAPABILITIES:',
    highlights: [
      'Custom architectural floor plans & modern elevation concepts',
      'Complete home renovation & structural remodeling upgrades',
      'Bespoke living rooms, modular kitchens & bedroom interiors',
    ],
    ctaLabel: 'Explore Design & Interiors',
    to: '/services/architecture',
    icon: Compass,
    featured: true,
    cornerTone: 'cool',
  },
  {
    id: 'pillar-construction',
    kicker: 'VERTICAL 02 · CONSTRUCTION',
    title: 'Residential Construction',
    subtitle: 'Turnkey Home Building With Material on Your Plot',
    description:
      'Own a plot in Lucknow and want a stress-free home building experience? We execute residential construction strictly with material starting from 800 sq. ft., managing civil RCC, MEP plumbing and electrical, and finishing.',
    listHeading: 'CONSTRUCTION PACKAGES:',
    highlights: [
      'Standard ₹1,299/sq. ft. (structure only with material)',
      'Premium ₹1,999/sq. ft. (fully finished residence)',
      'Luxury ₹2,599/sq. ft. (luxury furnishing & finishing)',
    ],
    ctaLabel: 'Explore Construction',
    to: '/services/residential-construction',
    icon: Hammer,
    cornerTone: 'warm',
  },
  {
    id: 'pillar-real-estate',
    kicker: 'VERTICAL 03 · MANDATE SALES',
    title: 'Real Estate Mandate',
    subtitle: 'Exclusive Project Sales & Advisory in Lucknow',
    description:
      'We represent residential builders and landowners as their Real Estate Sales Mandate partner along Lucknow-Kanpur Road, Lucknow-Raebareli Road, and Lucknow-Sultanpur Road, alongside property sale and purchase advisory.',
    listHeading: 'MANDATE OFFERINGS:',
    highlights: [
      'Sales mandates on Lucknow-Kanpur, Raebareli & Sultanpur Roads',
      'Structured buyer outreach, site visits & closure support',
      'Property sale, purchase & build-feasibility advisory',
    ],
    ctaLabel: 'Explore Real Estate Mandate',
    to: '/services/real-estate',
    icon: Briefcase,
    cornerTone: 'cool',
  },
];

interface WhyFeature {
  id: string;
  icon: typeof Award;
  kicker: string;
  title: string;
  shortDesc: string;
  fullDetails: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

const WHY_CHOOSE_FEATURES: WhyFeature[] = [
  {
    id: 'leadership',
    icon: Award,
    kicker: '01 · Experience',
    title: 'Experienced Leadership',
    shortDesc:
      'Leadership backed by 10 years of real estate industry experience in Lucknow.',
    fullDetails:
      'Led by Founder & CEO Shalabh Asanshu alongside 5+ years of VS Buildtech business operations, every client project benefits from practical local market insight, regulatory clarity, and accountable oversight.',
    highlights: [
      '10 years of founder experience in real estate',
      '5+ years of established operations under VS Buildtech',
      'Clear communication from site visit to handover',
    ],
    image: '/src/assets/images/service_architecture_studio_1797317967997.jpg',
    imageAlt: 'Architectural blueprints and consultation table',
  },
  {
    id: 'integrated',
    icon: Layers,
    kicker: '02 · Integrated Scope',
    title: 'Comprehensive Solutions',
    shortDesc:
      'Architecture, construction, renovation, interiors, and real estate under one roof.',
    fullDetails:
      'Instead of coordinating separate architects, contractors, interior vendors, and real estate advisors, VS Buildscape brings all five property verticals into a single aligned workflow.',
    highlights: [
      'Unified design-to-execution accountability',
      'Smoother transitions between structure and interiors',
      'Fewer vendor handoff delays and rework',
    ],
    image: '/src/assets/images/service_residential_construction_1797317969218.jpg',
    imageAlt: 'Contemporary residential home exterior in Lucknow',
  },
  {
    id: 'material',
    icon: HardHat,
    kicker: '03 · Clear Pricing',
    title: 'Construction With Material',
    shortDesc:
      'Three transparent residential packages: Standard (₹1,299), Premium (₹1,999), and Luxury (₹2,599)/sq. ft.',
    fullDetails:
      'We execute residential construction strictly with material starting from a minimum built-up area of 800 sq. ft., giving homeowners predictable budgeting and clear scope before work begins.',
    highlights: [
      'Standard ₹1,299/sq. ft.: structure only with material',
      'Premium ₹1,999/sq. ft.: fully finished home',
      'Luxury ₹2,599/sq. ft.: luxury furnishing & finishing',
    ],
    image: '/src/assets/images/hero_luxury_residence_1797317966313.jpg',
    imageAlt: 'Residential villa exterior construction showcase',
  },
  {
    id: 'coordination',
    icon: Users,
    kicker: '04 · Dedicated Team',
    title: 'Professional Coordination',
    shortDesc:
      'Dedicated business development, project management, and CRM roles.',
    fullDetails:
      'Your project is supported by structured client management, project supervision, and relationship coordination so questions are answered promptly and schedules stay transparent.',
    highlights: [
      'Dedicated CRM & Client Experience lead',
      'Project Management & Site Operations supervision',
      'Direct phone, email, and WhatsApp responsiveness',
    ],
    image: '/src/assets/images/service_renovation_remodeling_1797317968421.jpg',
    imageAlt: 'Structural renovation and site coordination',
  },
  {
    id: 'centric',
    icon: HeartHandshake,
    kicker: '05 · Personalization',
    title: 'Customer-Centric Approach',
    shortDesc:
      'Tailored layouts, material selections, and budgets designed around your family.',
    fullDetails:
      'Every plot orientation, family lifestyle, and renovation goal is unique. We listen closely during discovery to craft spaces that respect your aesthetic taste, Vastu preferences, and budget.',
    highlights: [
      'Custom architectural layouts tailored to your plot',
      'Transparent written scope before execution',
      'Responsive feedback loops during every stage',
    ],
    image: '/src/assets/images/service_interior_design_1797317968794.jpg',
    imageAlt: 'Custom living room and interior finishings',
  },
  {
    id: 'lucknow',
    icon: MapPin,
    kicker: '06 · Local Presence',
    title: 'Lucknow Market Understanding',
    shortDesc:
      'Rooted in Lucknow with active real estate sales mandates on Lucknow-Kanpur, Raebareli, and Sultanpur Roads.',
    fullDetails:
      'Understanding Lucknow neighbourhoods, local plot bylaws, and active real estate sales mandate corridors along Lucknow-Kanpur Road, Lucknow-Raebareli Road, and Lucknow-Sultanpur Road enables faster execution and smarter property decisions.',
    highlights: [
      'Office at LGF 96 Omaxe Avenue, Lucknow',
      'Sales mandates on Kanpur, Raebareli & Sultanpur Roads',
      'Real estate advisory for developers and homebuyers',
    ],
    image: '/src/assets/images/service_real_estate_1797317969593.jpg',
    imageAlt: 'Residential neighbourhood and real estate property in Lucknow',
  },
];

interface WorkStep {
  number: string;
  title: string;
  icon: typeof Search;
  summary: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
}

const WORK_PROCESS: WorkStep[] = [
  {
    number: '01',
    title: 'Discover',
    icon: Search,
    summary:
      "Understand the customer's vision, plot specifications, functional requirements, and target budget before drawing a single line.",
    deliverables: [
      'Site visit or property evaluation across Lucknow',
      'Detailed discussion of rooms, lifestyle needs, and timeline',
      'Initial construction package & budget alignment (min. 800 sq. ft.)',
    ],
    image: '/src/assets/images/service_architecture_studio_1797317967997.jpg',
    imageAlt: 'Initial architectural consultation and project discovery',
  },
  {
    number: '02',
    title: 'Plan',
    icon: ClipboardList,
    summary:
      'Develop the architectural floor plan, structural approach, material specification, interior moodboard, or real estate strategy.',
    deliverables: [
      'Custom 2D floor plans & 3D exterior/interior concepts',
      'Clear with-material specification & milestone schedule',
      'Transparent project agreement before site mobilization',
    ],
    image: '/src/assets/images/service_interior_design_1797317968794.jpg',
    imageAlt: 'Detailed space planning and interior design strategy',
  },
  {
    number: '03',
    title: 'Execute',
    icon: Hammer,
    summary:
      'Coordinate residential construction, civil remodeling, interior fabrication, or real estate documentation with accountable supervision.',
    deliverables: [
      'Milestone-led site execution & quality supervision',
      'Coordinated material procurement for your chosen tier',
      'Regular client updates via CRM & dedicated site manager',
    ],
    image: '/src/assets/images/service_renovation_remodeling_1797317968421.jpg',
    imageAlt: 'Coordinated civil construction and site execution',
  },
  {
    number: '04',
    title: 'Deliver',
    icon: KeyRound,
    summary:
      'Complete final finishing inspections and walk through your completed property or handover ready for your family to move in.',
    deliverables: [
      'Thorough finishing, MEP, and snag review before handover',
      'Final documentation and key handover in Lucknow',
      'Continued client relationship & post-handover support',
    ],
    image: '/src/assets/images/service_residential_construction_1797317969218.jpg',
    imageAlt: 'Finished contemporary residence ready for handover',
  },
];

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | ProjectCategory
  >('All');
  const [activeStep, setActiveStep] = useState(0);
  const [activeWhyModal, setActiveWhyModal] = useState<WhyFeature | null>(null);
  const whyTrackRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const activeCategories = getActiveProjectCategories();
  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const currentStep = WORK_PROCESS[activeStep];
  const progressPercent = (activeStep / (WORK_PROCESS.length - 1)) * 100;

  useEffect(() => {
    if (!activeWhyModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveWhyModal(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeWhyModal]);

  const scrollWhyTrack = (direction: 'prev' | 'next') => {
    const el = whyTrackRef.current;
    if (!el) return;
    const scrollAmount = Math.min(el.clientWidth * 0.8, 420);
    el.scrollBy({
      left: direction === 'next' ? scrollAmount : -scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <SeoHead
        title="VS Buildscape | Architecture, Construction & Real Estate in Lucknow"
        description="VS Buildscape offers integrated architecture, residential construction with material, renovation, interior design, and real estate services in Lucknow, Uttar Pradesh."
        path="/"
        faqSchema={HOME_FAQS}
      />

      {/* SECTION 1: POLAR WHITE ARCHITECTURAL HERO */}
      <section className="relative bg-white dark:bg-[#14161D] border-b border-[#E5E8EC] dark:border-white/12 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-16 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_ARCHITECTURAL }}
              className="lg:col-span-6 space-y-6"
            >
              <h1 className="text-[clamp(2.35rem,4.4vw,3.85rem)] tracking-[-0.025em] leading-[1.08] text-[#0B0B0F] dark:text-white">
                <span className="block font-bold">Building Your Dreams.</span>
                <span className="block font-bold">Creating Spaces</span>
                <span className="block font-light text-[#2F3033] dark:text-[#D1D5DB]">That Inspire.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed max-w-xl">
                From architectural planning and residential construction with
                material to home renovation, bespoke interiors, and real estate
                services, VS Buildscape delivers your vision in Lucknow under
                one roof.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('consultation_cta_click', { location: 'hero' });
                    window.dispatchEvent(
                      new CustomEvent('vs:open-callback-popup'),
                    );
                  }}
                  className="btn-pill btn-pill--dark btn-pill--lg"
                >
                  <span>Get a Free Consultation</span>
                  <ArrowRight className="w-4 h-4 btn-arrow" />
                </button>

                <a
                  href="#construction-cost-calculator"
                  className="btn-pill btn-pill--outline btn-pill--lg"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Home Cost Calculator</span>
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', { location: 'hero' })
                  }
                  className="btn-pill btn-pill--outline hover:border-[#1F9D55] hover:bg-[#1F9D55]"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#1F9D55]" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </motion.div>

            {/* Right Floating Architectural Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE_ARCHITECTURAL }}
              className="lg:col-span-6 relative"
            >
              <div className="relative animate-hero-float">
                <div className="relative rounded-[28px] overflow-hidden border border-[#E5E8EC] dark:border-white/12 shadow-[0_28px_60px_-24px_rgba(11,11,15,0.2)] aspect-[16/11] bg-[#F4F6F9] dark:bg-[#101218]">
                  <SmartImage
                    src={SITE_CONFIG.heroImage}
                    alt="Contemporary residential villa designed and constructed in Lucknow"
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                  {/* Soft vignette blend */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0B0B0F]/30 via-transparent to-white/10" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom 6-Item Feature Strip with Circular Orange Badges */}
          <div className="mt-12 pt-8 border-t border-[#E5E8EC] dark:border-white/12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-0 lg:divide-x lg:divide-[#E5E8EC]">
            {HERO_PILLS.map((item) => {
              const Icon = item.icon;
              const isHash = item.to.startsWith('#');
              const content = (
                <div className="group flex items-center gap-3 lg:px-4 first:lg:pl-0 last:lg:pr-0 py-1">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--brand-accent)] text-white shrink-0 transition-transform duration-200 group-hover:scale-110">
                    <Icon className="w-5 h-5" strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#0B0B0F] dark:text-white truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#2F3033] dark:text-[#D1D5DB] truncate">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );

              return isHash ? (
                <a key={item.title} href={item.to} className="block">
                  {content}
                </a>
              ) : (
                <Link key={item.title} to={item.to} className="block">
                  {content}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: OUR THREE PILLARS OF EXCELLENCE */}
      <section className="py-16 lg:py-22 bg-white dark:bg-[#14161D] border-b border-[#E5E8EC] dark:border-white/12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.15] text-[#0B0B0F] dark:text-white">
                Our Three Pillars of Excellence
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
                VS Buildscape is backed by 5+ years of VS Buildtech operations
                and our founder&apos;s 10 years of real estate experience in
                Lucknow. We serve families, plot owners, and project developers
                through three integrated verticals.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {THREE_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.id} delay={idx * 0.06} className="h-full">
                  <article
                    className={`group relative h-full overflow-hidden rounded-[24px] bg-white dark:bg-[#14161D] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 border hover:-translate-y-1 hover:border-[var(--brand-accent)] hover:shadow-[0_22px_46px_-22px_rgba(11,11,15,0.18)] ${
                      pillar.featured
                        ? 'border-[#0B0B0F] dark:border-white/30 shadow-[0_18px_40px_-24px_rgba(11,11,15,0.2)]'
                        : 'border-[#E5E8EC] dark:border-white/12 shadow-[0_12px_32px_-24px_rgba(11,11,15,0.12)]'
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full ${
                        pillar.cornerTone === 'warm'
                          ? 'bg-[var(--brand-accent-tint)] dark:bg-[var(--brand-accent)]/12'
                          : 'bg-[#F4F6F9] dark:bg-white/[0.04]'
                      }`}
                    />

                    <div className="relative">
                      <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#0B0B0F] dark:bg-[#1E212B] dark:border dark:border-white/15 text-[var(--brand-accent-light)] mb-6 shadow-sm">
                        <Icon className="w-5 h-5" strokeWidth={1.9} />
                      </span>

                      <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#2F3033] dark:text-[#D1D5DB] tabular-nums">
                        {pillar.kicker}
                      </p>

                      <h3 className="mt-2 text-2xl font-bold text-[#0B0B0F] dark:text-white tracking-tight">
                        {pillar.title}
                      </h3>

                      <p className="mt-1 text-sm font-semibold text-[var(--brand-accent-text)]">
                        {pillar.subtitle}
                      </p>

                      <p className="mt-4 text-sm text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
                        {pillar.description}
                      </p>

                      <div className="mt-6 pt-5 border-t border-[#E5E8EC] dark:border-white/12">
                        <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-[#0B0B0F] dark:text-white mb-3.5">
                          {pillar.listHeading}
                        </p>
                        <ul className="space-y-2.5">
                          {pillar.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-[#2F3033] dark:text-[#D1D5DB] leading-snug"
                            >
                              <CheckCircle2
                                className="w-4 h-4 text-[#0B0B0F] dark:text-white shrink-0 mt-0.5"
                                strokeWidth={2}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="relative mt-7 pt-5 border-t border-[#E5E8EC] dark:border-white/12">
                      <Link
                        to={pillar.to}
                        onClick={() =>
                          trackEvent('service_enquiry_cta_click', {
                            service: pillar.title,
                          })
                        }
                        className="btn-pill btn-pill--dark w-full justify-center text-xs font-bold uppercase tracking-[0.04em] whitespace-nowrap"
                      >
                        <span>{pillar.ctaLabel}</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: METALLIC POLAR STATS & COMPANY INTRODUCTION CARD */}
      <section className="py-16 lg:py-20 bg-[#FBFCFE] dark:bg-[#0B0B0F]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="stats-card p-7 sm:p-10 lg:p-12 shadow-[0_18px_46px_-28px_rgba(11,11,15,0.18)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <SectionHeading
                    kicker="Who We Are"
                    heading="More Than Construction."
                    headingLightSuffix="We Build Your Vision."
                    description="At VS Buildscape, every space begins with clarity. With 5+ years of real estate business experience and founder Shalabh Asanshu's decade of industry experience, we align planning, execution, and client communication under one accountable team."
                  />

                  {/* Divided Stat Counters */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-[#C9CCD2] dark:sm:divide-white/15 pt-2">
                    <div className="sm:pr-6">
                      <p className="text-3xl sm:text-4xl font-bold text-[#0B0B0F] dark:text-white tracking-tight">
                        <AnimatedCounter target={5} suffix="+ Years" />
                      </p>
                      <p className="mt-1 text-xs sm:text-sm font-medium text-[#2F3033] dark:text-[#D1D5DB]">
                        VS Buildtech Operations in Lucknow
                      </p>
                    </div>

                    <div className="sm:px-6">
                      <p className="text-3xl sm:text-4xl font-bold text-[#0B0B0F] dark:text-white tracking-tight">
                        <AnimatedCounter target={10} suffix=" Years" />
                      </p>
                      <p className="mt-1 text-xs sm:text-sm font-medium text-[#2F3033] dark:text-[#D1D5DB]">
                        Founder&apos;s Real Estate Experience
                      </p>
                    </div>

                    <div className="sm:pl-6">
                      <p className="text-3xl sm:text-4xl font-bold text-[#0B0B0F] dark:text-white tracking-tight tabular-nums">
                        <AnimatedCounter target={5} suffix=" Verticals" />
                      </p>
                      <p className="mt-1 text-xs sm:text-sm font-medium text-[#2F3033] dark:text-[#D1D5DB]">
                        End-to-End Property Solutions
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3.5">
                    <Link to="/about-us" className="btn-pill btn-pill--dark">
                      <span>Discover Our Story</span>
                      <ArrowRight className="w-4 h-4 btn-arrow" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-[22px] overflow-hidden border border-[#E2E6EC] dark:border-white/12 shadow-md aspect-[4/3] bg-[#23242A]">
                    <SmartImage
                      src="/src/assets/images/service_residential_construction_1797317969218.jpg"
                      alt="Modern residential architecture and construction showcase in Lucknow"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 3: OUR SERVICES */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#14161D] border-y border-[#E5E8EC] dark:border-white/12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <SectionHeading
                kicker="Our Services"
                heading="Everything Your Property Needs."
                headingLightSuffix="All Under One Roof."
                description="From conceptualizing your dream home to building, renovating, designing, and managing property transactions, we deliver tailored property solutions."
              />
              <Link
                to="/services"
                className="btn-pill btn-pill--outline shrink-0 self-start md:self-auto"
              >
                <span>View All Services</span>
                <ArrowRight className="w-4 h-4 btn-arrow" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => (
              <Reveal
                key={service.id}
                delay={idx * 0.05}
                className={idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <ServiceCard service={service} featured={idx === 0} />
              </Reveal>
            ))}
          </div>

          {/* Real Estate Sales Mandate Corridors Strip */}
          <Reveal delay={0.1}>
            <div className="mt-10 rounded-[28px] bg-[#F7F9FC] dark:bg-[#181B24] border border-[#E5E8EC] dark:border-white/12 p-7 sm:p-9 lg:p-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-7 border-b border-[#E5E8EC] dark:border-white/12">
                <div className="space-y-2 max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-[0.09em] text-[var(--brand-accent)]">
                    Real Estate Sales Mandates · Lucknow
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#0B0B0F] dark:text-white tracking-tight">
                    Dedicated Project Sales Mandates on Three Prominent Roads
                  </h3>
                  <p className="text-sm sm:text-base text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
                    VS Buildscape executes end-to-end real estate sales mandates for residential and plotted projects across Lucknow’s fastest-growing highway corridors.
                  </p>
                </div>
                <Link
                  to="/services/real-estate"
                  onClick={() =>
                    trackEvent('service_enquiry_cta_click', {
                      service: 'Real Estate Mandate Corridors',
                    })
                  }
                  className="btn-pill btn-pill--dark shrink-0 self-start lg:self-auto"
                >
                  <span>Explore Sales Mandates</span>
                  <ArrowRight className="w-4 h-4 btn-arrow" />
                </Link>
              </div>

              <div className="pt-7 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-[#E5E8EC] dark:md:divide-white/12">
                {REAL_ESTATE_MANDATE_CORRIDORS.map((corridor) => (
                  <div
                    key={corridor.id}
                    className="md:px-6 first:md:pl-0 last:md:pr-0 space-y-2"
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--brand-accent)] tabular-nums">
                      {corridor.number} · {corridor.focusLabel}
                    </p>
                    <h4 className="text-lg sm:text-xl font-bold text-[#0B0B0F] dark:text-white tracking-tight flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[var(--brand-accent)] shrink-0" />
                      <span>{corridor.roadName}</span>
                    </h4>
                    <p className="text-xs font-medium text-[#2F3033] dark:text-[#D1D5DB]">
                      {corridor.corridorTag}
                    </p>
                    <p className="text-sm text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed pt-1">
                      {corridor.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE WORK PROCESS STEPPER */}
      <section className="py-16 lg:py-24 bg-[#F4F6F9] dark:bg-[#101218] border-b border-[#E5E8EC] dark:border-white/12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <SectionHeading
                kicker="Our Work Process"
                heading="From Your Idea"
                headingLightSuffix="to Your Dream Space."
                description="Step through our four-stage workflow keeping architecture, construction execution, and client communication seamlessly aligned."
              />

              {/* Desktop Carousel Prev/Next Controls */}
              <div className="hidden lg:flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  aria-label="Previous workflow step"
                  onClick={() =>
                    setActiveStep((prev) =>
                      prev === 0 ? WORK_PROCESS.length - 1 : prev - 1,
                    )
                  }
                  className="arrow-btn"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next workflow step"
                  onClick={() =>
                    setActiveStep((prev) => (prev + 1) % WORK_PROCESS.length)
                  }
                  className="arrow-btn"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </Reveal>

          {/* Desktop Interactive Stepper Track + Detail Card */}
          <div className="hidden lg:block">
            <div className="relative px-10 mb-10">
              {/* Background Line */}
              <div
                aria-hidden="true"
                className="absolute top-11 left-16 right-16 h-1 rounded-full bg-[#E2E6EC] dark:bg-white/15"
              />
              {/* Animated Orange Progress Fill */}
              <div
                aria-hidden="true"
                className="absolute top-11 left-16 h-1 rounded-full bg-[var(--brand-accent)] transition-all duration-500"
                style={{
                  width: `calc((100% - 8rem) * ${progressPercent / 100})`,
                  transitionTimingFunction: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
                }}
              />

              <div
                role="tablist"
                aria-label="VS Buildscape work process stages"
                className="relative grid grid-cols-4 gap-4"
              >
                {WORK_PROCESS.map((step, idx) => {
                  const Icon = step.icon;
                  const isActive = idx === activeStep;
                  const isCompleted = idx < activeStep;

                  return (
                    <button
                      key={step.number}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveStep(idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowRight') {
                          setActiveStep((idx + 1) % WORK_PROCESS.length);
                        } else if (e.key === 'ArrowLeft') {
                          setActiveStep(
                            idx === 0 ? WORK_PROCESS.length - 1 : idx - 1,
                          );
                        }
                      }}
                      className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
                    >
                      <span
                        className={`relative w-[88px] h-[88px] rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                          isActive
                            ? 'bg-[#0B0B0F] dark:bg-[var(--brand-accent)] border-[var(--brand-accent)] text-white shadow-[0_14px_30px_-10px_rgba(11,11,15,0.45)] scale-105'
                            : isCompleted
                              ? 'bg-white dark:bg-[#14161D] border-[var(--brand-accent)] text-[#0B0B0F] dark:text-white group-hover:bg-[var(--brand-accent-soft)]'
                              : 'bg-white dark:bg-[#14161D] border-[#E2E6EC] dark:border-white/12 text-[#0B0B0F] dark:text-white group-hover:bg-[var(--brand-accent-soft)] group-hover:border-[var(--brand-accent)]'
                        }`}
                      >
                        <Icon
                          className={`w-7 h-7 transition-transform duration-300 ${
                            isActive ? '' : 'group-hover:-rotate-8'
                          }`}
                          strokeWidth={1.8}
                        />
                        <span
                          className={`absolute -top-1 -right-1 w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center tabular-nums shadow-sm ${
                            isActive
                              ? 'bg-[var(--brand-accent)] text-white'
                              : 'bg-[#0B0B0F] dark:bg-[#232630] text-white'
                          }`}
                        >
                          {step.number}
                        </span>
                      </span>

                      <span
                        className={`mt-4 text-base tracking-tight transition-colors ${
                          isActive
                            ? 'font-bold text-[#0B0B0F] dark:text-white'
                            : 'font-medium text-[#2F3033] dark:text-[#D1D5DB] group-hover:text-[#0B0B0F] dark:group-hover:text-white'
                        }`}
                      >
                        {step.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Step Detail Card (Supports Touch Swipe) */}
            <div
              onTouchStart={(e) => {
                touchStartXRef.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                const startX = touchStartXRef.current;
                const endX = e.changedTouches[0]?.clientX;
                if (startX == null || endX == null) return;
                const delta = endX - startX;
                if (Math.abs(delta) > 45) {
                  setActiveStep((prev) =>
                    delta < 0
                      ? (prev + 1) % WORK_PROCESS.length
                      : prev === 0
                        ? WORK_PROCESS.length - 1
                        : prev - 1,
                  );
                }
                touchStartXRef.current = null;
              }}
              key={currentStep.number}
              className="animate-process-in rounded-[28px] bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 shadow-[0_18px_42px_-24px_rgba(11,11,15,0.16)] overflow-hidden grid grid-cols-12 items-center"
            >
              <div className="col-span-7 p-10 space-y-5">
                <div className="inline-flex items-center gap-3">
                  <span className="px-3.5 py-1 rounded-full bg-[var(--brand-accent)] text-white text-xs font-bold tabular-nums">
                    Stage {currentStep.number}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-wider text-[#2F3033] dark:text-[#D1D5DB]">
                    VS Buildscape Workflow
                  </span>
                </div>

                <h3 className="text-3xl font-bold text-[#0B0B0F] dark:text-white tracking-tight">
                  {currentStep.number}. {currentStep.title}
                </h3>

                <p className="text-base text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
                  {currentStep.summary}
                </p>

                <ul className="space-y-2.5 pt-2">
                  {currentStep.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#0B0B0F] dark:text-white"
                    >
                      <span className="w-5 h-5 rounded-full bg-[var(--brand-accent)] text-white inline-flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Link
                    to="/contact-us"
                    onClick={() =>
                      trackEvent('consultation_cta_click', {
                        location: `process_step_${currentStep.number}`,
                      })
                    }
                    className="btn-pill btn-pill--dark"
                  >
                    <span>Start With Stage 01</span>
                    <ArrowRight className="w-4 h-4 btn-arrow" />
                  </Link>
                </div>
              </div>

              <div className="col-span-5 h-full min-h-[360px] bg-[#23242A]">
                <SmartImage
                  src={currentStep.image}
                  alt={currentStep.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Vertical Orange Rail Timeline */}
          <div className="lg:hidden relative space-y-6">
            <div
              aria-hidden="true"
              className="absolute left-5 top-6 bottom-6 w-[3px] rounded-full bg-[var(--brand-accent)]"
            />
            {WORK_PROCESS.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="relative pl-14">
                  <span className="absolute left-0 top-1 w-10 h-10 rounded-full bg-[#0B0B0F] border-2 border-[var(--brand-accent)] text-[var(--brand-accent-light)] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="rounded-[22px] bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 p-5 shadow-sm space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-[#0B0B0F] dark:text-white">
                        {step.number}. {step.title}
                      </h3>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[var(--brand-accent)] text-white tabular-nums">
                        Stage {step.number}
                      </span>
                    </div>
                    <p className="text-sm text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
                      {step.summary}
                    </p>
                    <ul className="space-y-1.5 pt-1">
                      {step.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs font-medium text-[#0B0B0F] dark:text-white"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0B0B0F] dark:text-white shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: INTERACTIVE TRANSFORMATION SPOTLIGHT */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#14161D] border-b border-[#E5E8EC] dark:border-white/12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-5 space-y-5">
            <SectionHeading
              kicker="From Blueprint to Reality"
              heading="See How Planning"
              headingLightSuffix="Transforms Living Space."
              description="Drag the interactive comparison handle to explore how architectural floor plans, civil remodeling, and bespoke interior finishes come together under one coordinated team."
            />
            <p className="text-xs text-[#2F3033] dark:text-[#D1D5DB]">
              Illustrative comparison between architectural planning/remodeling
              and finished contemporary interior design concepts.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/services/renovation-remodeling"
                className="btn-pill btn-pill--dark"
              >
                <span>Explore Renovation</span>
                <ArrowRight className="w-4 h-4 btn-arrow" />
              </Link>
              <Link
                to="/services/interior-design"
                className="btn-pill btn-pill--outline"
              >
                <span>Interior Design</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <BeforeAfterSlider
              beforeImage="/src/assets/images/service_architecture_studio_1797317967997.jpg"
              beforeAlt="Architectural floor plans and scale residential model"
              beforeLabel="01. Planning & Blueprint Concept"
              afterImage="/src/assets/images/service_interior_design_1797317968794.jpg"
              afterAlt="Finished modern living room and modular kitchen interior"
              afterLabel="02. Finished Interior Concept"
            />
          </Reveal>
        </div>
      </section>

      {/* SECTION 6: RESIDENTIAL CONSTRUCTION PRICING & HOME COST CALCULATOR */}
      <ConstructionCostCalculator background="gray" />

      {/* SECTION 7: WHY CHOOSE VS BUILDSCAPE CAROUSEL + MODAL */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#14161D] border-b border-[#E5E8EC] dark:border-white/12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <SectionHeading
                kicker="Our Strengths"
                heading="Why Choose"
                headingLightSuffix="VS Buildscape?"
                description="Built to bring clarity, coordination, and accountable execution across every stage of your property journey in Lucknow. Tap + on any card for details."
              />

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  aria-label="Scroll strengths left"
                  onClick={() => scrollWhyTrack('prev')}
                  className="arrow-btn"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Scroll strengths right"
                  onClick={() => scrollWhyTrack('next')}
                  className="arrow-btn"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </Reveal>

          <div
            ref={whyTrackRef}
            className="no-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-1 px-1"
          >
            {WHY_CHOOSE_FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.id}
                  className="group snap-start shrink-0 w-[85vw] sm:w-[360px] lg:w-[380px] rounded-[28px] bg-[#F7F9FC] dark:bg-[#181B24] border border-[#E5E8EC] dark:border-white/12 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--brand-accent)] hover:shadow-[0_22px_48px_-22px_rgba(11,11,15,0.18)]"
                >
                  <div className="p-7 pb-4 space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--brand-accent)] text-white">
                        <Icon className="w-5 h-5" strokeWidth={1.9} />
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveWhyModal(feature)}
                        aria-label={`Read details about ${feature.title}`}
                        className="w-10 h-10 rounded-full bg-[#0B0B0F] dark:bg-white text-white dark:text-[#0B0B0F] hover:bg-[var(--brand-accent)] dark:hover:bg-[var(--brand-accent)] hover:text-white dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>

                    <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#2F3033] dark:text-[#D1D5DB]">
                      {feature.kicker}
                    </p>
                    <h3 className="text-xl font-bold text-[#0B0B0F] dark:text-white tracking-tight">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
                      {feature.shortDesc}
                    </p>
                  </div>

                  {/* Gradient-masked bottom architectural image */}
                  <div
                    onClick={() => setActiveWhyModal(feature)}
                    className="relative h-44 mt-2 cursor-pointer overflow-hidden"
                  >
                    <SmartImage
                      src={feature.image}
                      alt={feature.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-b from-[#F7F9FC] via-[#F7F9FC]/35 dark:from-[#181B24] dark:via-[#181B24]/35 to-transparent"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: PROJECT PORTFOLIO */}
      <section className="py-16 lg:py-24 bg-[#FBFCFE] dark:bg-[#0B0B0F] border-b border-[#E5E8EC] dark:border-white/12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <SectionHeading
                kicker="Portfolio Showcase"
                heading="Our Work."
                headingLightSuffix="Our Commitment."
                description="Illustrative architectural, construction, renovation, interior, and real estate concepts demonstrating our multi-vertical capabilities. Verified client project photography is clearly labeled separately once supplied."
              />
              <Link
                to="/projects"
                className="btn-pill btn-pill--outline shrink-0 self-start lg:self-auto"
              >
                <span>Open Full Portfolio</span>
                <ArrowRight className="w-4 h-4 btn-arrow" />
              </Link>
            </div>
          </Reveal>

          {/* Interactive Category Filter Pill Buttons */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-10 flex flex-wrap items-center gap-2.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'All'}
              onClick={() => setSelectedCategory('All')}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === 'All'
                  ? 'bg-[#0B0B0F] dark:bg-[var(--brand-accent)] text-white shadow-sm'
                  : 'bg-[#F4F6F9] dark:bg-[#101218] text-[#2F3033] dark:text-[#D1D5DB] hover:bg-[var(--brand-accent)] hover:text-white'
              }`}
            >
              All Projects
            </button>
            {activeCategories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-[#0B0B0F] dark:bg-[var(--brand-accent)] text-white shadow-sm'
                    : 'bg-[#F4F6F9] dark:bg-[#101218] text-[#2F3033] dark:text-[#D1D5DB] hover:bg-[var(--brand-accent)] hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: EASE_ARCHITECTURAL }}
              className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION 9: MEET OUR TEAM */}
      <section className="py-16 lg:py-24 bg-[#F4F6F9] dark:bg-[#101218] border-b border-[#E5E8EC] dark:border-white/12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <SectionHeading
                kicker="Meet Our Team"
                heading="The People"
                headingLightSuffix="Behind Your Vision."
                description="Behind every successful project is a team that understands planning, execution, and customer relationships."
              />
              <Link
                to="/team"
                className="btn-pill btn-pill--outline shrink-0 self-start md:self-auto"
              >
                <span>View Full Team</span>
                <ArrowRight className="w-4 h-4 btn-arrow" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 0.06}>
                <TeamCard member={member} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: CLIENT TESTIMONIALS */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#14161D] border-b border-[#E5E8EC] dark:border-white/12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <SectionHeading
                kicker="Client Testimonials"
                heading="What Our Clients"
                headingLightSuffix="Say About Us."
                description="Feedback from homeowners and property buyers across Lucknow who worked with our architecture, construction, renovation, interiors, and real estate teams."
              />
              <Link
                to="/testimonials"
                className="btn-pill btn-pill--outline shrink-0 self-start md:self-auto"
              >
                <span>View All Testimonials</span>
                <ArrowRight className="w-4 h-4 btn-arrow" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VERIFIED_TESTIMONIALS.slice(0, 3).map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <TestimonialCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: CONSULTATION BANNER */}
      <ConsultationBanner openPopup />

      {/* SECTION 11: FAQ */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#14161D] border-b border-[#E5E8EC] dark:border-white/12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10">
            <SectionHeading
              align="center"
              kicker="Frequently Asked Questions"
              heading="Clarity Before"
              headingLightSuffix="You Build."
              description="Answers to common questions about our architecture, construction with material, renovation, interior design, and real estate services in Lucknow."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <FAQAccordion items={HOME_FAQS} />
          </Reveal>
        </div>
      </section>

      {/* SECTION 12: CONTACT */}
      <section id="contact-section" className="py-16 lg:py-24 bg-[#F4F6F9] dark:bg-[#101218]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-5 space-y-6">
            <SectionHeading
              kicker="Contact Us"
              heading="Let's Build Something"
              headingLightSuffix="Great Together."
              description="Tell us about your next project. Our team is ready to understand your requirements and discuss the right solution."
            />

            <div className="rounded-[24px] bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 p-6 sm:p-7 space-y-5 shadow-sm">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#2F3033] dark:text-[#D1D5DB]">
                  Office Address
                </p>
                <p className="text-base font-bold text-[#0B0B0F] dark:text-white mt-1.5">
                  {SITE_CONFIG.legalName} / {SITE_CONFIG.brandName}
                </p>
                <p className="text-sm text-[#2F3033] dark:text-[#D1D5DB] mt-1">
                  {SITE_CONFIG.officeAddress}
                </p>
              </div>

              <div className="pt-4 border-t border-[#EEF1F5] dark:border-white/10 space-y-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  onClick={() =>
                    trackEvent('phone_click', { location: 'home_contact' })
                  }
                  className="flex items-center gap-3 text-sm font-semibold text-[#0B0B0F] dark:text-white hover:underline decoration-[var(--brand-accent)] decoration-2 underline-offset-4 transition-colors"
                >
                  <span className="w-9 h-9 rounded-full bg-[var(--brand-accent)] flex items-center justify-center text-white shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <span className="tabular-nums">
                    Phone: {SITE_CONFIG.phoneDisplay}
                  </span>
                </a>

                <a
                  href={SITE_CONFIG.emailHref}
                  onClick={() =>
                    trackEvent('email_click', { location: 'home_contact' })
                  }
                  className="flex items-center gap-3 text-sm font-semibold text-[#0B0B0F] dark:text-white hover:underline decoration-[var(--brand-accent)] decoration-2 underline-offset-4 transition-colors"
                >
                  <span className="w-9 h-9 rounded-full bg-[var(--brand-accent)] flex items-center justify-center text-white shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <span className="break-all">
                    Email: {SITE_CONFIG.email}
                  </span>
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', { location: 'home_contact' })
                  }
                  className="flex items-center gap-3 text-sm font-semibold text-[#0B0B0F] dark:text-white hover:text-[#1F9D55] transition-colors"
                >
                  <span className="w-9 h-9 rounded-full bg-[#1F9D55]/15 flex items-center justify-center text-[#1F9D55] shrink-0">
                    <WhatsAppIcon className="w-4 h-4" />
                  </span>
                  <span className="tabular-nums">
                    WhatsApp: {SITE_CONFIG.phoneDisplay}
                  </span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </section>

      {/* Why Choose Feature Modal Dialog */}
      <AnimatePresence>
        {activeWhyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="why-modal-heading"
            onClick={() => setActiveWhyModal(null)}
            className="fixed inset-0 z-[85] bg-[#0B0B0F]/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-[28px] bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 shadow-2xl overflow-hidden"
            >
              <div className="relative h-48 bg-[#23242A]">
                <SmartImage
                  src={activeWhyModal.image}
                  alt={activeWhyModal.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F]/80 via-[#0B0B0F]/25 to-transparent" />
                <button
                  type="button"
                  onClick={() => setActiveWhyModal(null)}
                  aria-label="Close detail dialog"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white dark:bg-[#14161D] text-[#0B0B0F] dark:text-white hover:bg-[var(--brand-accent)] hover:text-white flex items-center justify-center shadow-md cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="inline-block px-3 py-1 rounded-full bg-[var(--brand-accent)] text-white text-[11px] font-bold uppercase tracking-wider mb-1.5">
                    {activeWhyModal.kicker}
                  </span>
                  <h3
                    id="why-modal-heading"
                    className="text-2xl font-bold text-white tracking-tight"
                  >
                    {activeWhyModal.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <p className="text-sm sm:text-base text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
                  {activeWhyModal.fullDetails}
                </p>

                <ul className="space-y-2.5 pt-2 border-t border-[#EEF1F5] dark:border-white/10">
                  {activeWhyModal.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#0B0B0F] dark:text-white"
                    >
                      <span className="w-5 h-5 rounded-full bg-[var(--brand-accent)] text-white inline-flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    to="/contact-us"
                    onClick={() => setActiveWhyModal(null)}
                    className="btn-pill btn-pill--dark"
                  >
                    <span>Book Consultation</span>
                    <ArrowRight className="w-4 h-4 btn-arrow" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setActiveWhyModal(null)}
                    className="btn-pill btn-pill--outline"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
