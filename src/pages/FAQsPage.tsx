import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ConsultationBanner } from '../components/ConsultationBanner';
import { FAQAccordion } from '../components/FAQAccordion';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { FAQ_CATEGORIES } from '../data/faqs';

export default function FAQsPage() {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');

  const allFaqItems = FAQ_CATEGORIES.flatMap((group) => group.items);
  const visibleGroups =
    selectedGroup === 'all'
      ? FAQ_CATEGORIES
      : FAQ_CATEGORIES.filter((group) => group.id === selectedGroup);

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions (FAQs) | VS Buildscape Lucknow"
        description="Find clear answers on VS Buildscape's architectural planning, residential construction with material, renovation, interior design, real estate, and partner programs."
        path="/faqs"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'FAQs', path: '/faqs' },
        ]}
        faqSchema={allFaqItems}
      />

      <PageHero
        kicker="Help & Clarity"
        title="Frequently Asked Questions."
        description="Answers to common questions about our integrated property services, construction quotations, timelines, and partnerships in Lucknow."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'FAQs' }]}
      />

      <section className="py-16 lg:py-24 bg-[#F4F6F9] dark:bg-[#101218]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div
            role="tablist"
            aria-label="Filter FAQs by category"
            className="flex flex-wrap items-center gap-2.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedGroup === 'all'}
              onClick={() => setSelectedGroup('all')}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                selectedGroup === 'all'
                  ? 'bg-[#0B0B0F] dark:bg-[var(--brand-accent)] text-white'
                  : 'bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 text-[#2F3033] dark:text-[#D1D5DB] hover:bg-[var(--brand-accent)] hover:text-white'
              }`}
            >
              All Topics
            </button>
            {FAQ_CATEGORIES.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selectedGroup === group.id}
                onClick={() => setSelectedGroup(group.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedGroup === group.id
                    ? 'bg-[#0B0B0F] dark:bg-[var(--brand-accent)] text-white'
                    : 'bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 text-[#2F3033] dark:text-[#D1D5DB] hover:bg-[var(--brand-accent)] hover:text-white'
                }`}
              >
                {group.title}
              </button>
            ))}
          </div>

          <div className="space-y-10">
            {visibleGroups.map((group) => (
              <div
                key={group.id}
                className="bg-white dark:bg-[#14161D] rounded-[24px] border border-[#E5E8EC] dark:border-white/12 p-6 sm:p-8"
              >
                <h2 className="text-xl sm:text-2xl font-bold text-[#0B0B0F] dark:text-white mb-5">
                  {group.title}
                </h2>
                <FAQAccordion items={group.items} />
              </div>
            ))}
          </div>

          <div className="rounded-[24px] bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-[#0B0B0F] dark:text-white">
                Have a specific project question?
              </h3>
              <p className="text-sm text-[#2F3033] dark:text-[#D1D5DB] mt-1">
                Our team in Lucknow is happy to discuss your plot, renovation,
                or property query directly.
              </p>
            </div>
            <Link to="/contact-us" className="btn-pill btn-pill--dark shrink-0">
              <span>Ask Our Team</span>
              <ArrowRight className="w-4 h-4 btn-arrow" />
            </Link>
          </div>
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
