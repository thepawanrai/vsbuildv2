import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Info } from 'lucide-react';
import { ConsultationBanner } from '../components/ConsultationBanner';
import { PageHero } from '../components/PageHero';
import { ProjectCard } from '../components/ProjectCard';
import { SeoHead } from '../components/SeoHead';
import {
  PROJECTS,
  getActiveProjectCategories,
  type ProjectCategory,
} from '../data/projects';

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | ProjectCategory
  >('All');

  const activeCategories = getActiveProjectCategories();
  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <>
      <SeoHead
        title="Projects & Portfolio | VS Buildscape Lucknow"
        description="Explore VS Buildscape's portfolio structure across architecture, residential construction, home renovation, interior design, and real estate in Lucknow."
        path="/projects"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
        ]}
      />

      <PageHero
        kicker="Our Work & Capabilities"
        title="Our Work. Our Commitment."
        description="Browse project concepts across our five verticals. Every item supports category filtering, multi-image galleries, and detailed project breakdowns."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Projects' }]}
      />

      <section className="py-16 lg:py-24 bg-[#F4F6F9] dark:bg-[#101218]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Transparent Sample Disclosure Banner */}
          <div className="mb-8 rounded-2xl bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 p-4 sm:p-5 flex items-start gap-3">
            <span className="w-7 h-7 rounded-full bg-[var(--brand-accent)] text-white flex items-center justify-center shrink-0">
              <Info className="w-4 h-4" />
            </span>
            <p className="text-xs sm:text-sm text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
              <strong className="text-[#0B0B0F] dark:text-white">Portfolio Note:</strong>{' '}
              The entries shown below are clearly marked{' '}
              <em>Illustrative Showcase Concepts</em> representing the types of
              work VS Buildscape undertakes across architecture, construction,
              renovation, interiors, and real estate. Verified project
              photographs will be published here as they are added.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2.5 mb-8"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'All'}
              onClick={() => setSelectedCategory('All')}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === 'All'
                  ? 'bg-[#0B0B0F] dark:bg-[var(--brand-accent)] text-white'
                  : 'bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 text-[#2F3033] dark:text-[#D1D5DB] hover:bg-[var(--brand-accent)] hover:text-white'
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
                    ? 'bg-[#0B0B0F] dark:bg-[var(--brand-accent)] text-white'
                    : 'bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 text-[#2F3033] dark:text-[#D1D5DB] hover:bg-[var(--brand-accent)] hover:text-white'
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
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
