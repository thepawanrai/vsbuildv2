import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Info, Maximize2, X } from 'lucide-react';
import { ConsultationBanner } from '../components/ConsultationBanner';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { SmartImage } from '../components/SmartImage';
import { GALLERY_ITEMS } from '../data/gallery';
import { ALL_PROJECT_CATEGORIES, type ProjectCategory } from '../data/projects';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | ProjectCategory
  >('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleCategories = ALL_PROJECT_CATEGORIES.filter((cat) =>
    GALLERY_ITEMS.some((item) => item.category === cat),
  );

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <>
      <SeoHead
        title="Gallery | Architectural & Interior Visual Showcase | VS Buildscape"
        description="Browse architectural, residential construction, home renovation, interior design, and real estate showcase visuals from VS Buildscape."
        path="/gallery"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
        ]}
      />

      <PageHero
        kicker="Visual Showcase"
        title="Design & Architectural Gallery."
        description="Explore spatial aesthetics, residential elevations, renovation transformations, and interior finishes across our five property verticals."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
      />

      <section className="py-16 lg:py-24 bg-[#F4F6F9] dark:bg-[#101218]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 rounded-2xl bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 p-4 sm:p-5 flex items-start gap-3">
            <span className="w-7 h-7 rounded-full bg-[var(--brand-accent)] text-white flex items-center justify-center shrink-0">
              <Info className="w-4 h-4" />
            </span>
            <p className="text-xs sm:text-sm text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
              <strong className="text-[#0B0B0F] dark:text-white">Gallery Disclosure:</strong>{' '}
              The images below are illustrative architectural and interior
              showcase visuals representing our service verticals. Completed
              client site photographs will be labeled individually as supplied.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery by vertical"
            className="flex flex-wrap items-center gap-2.5 mb-8"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'All'}
              onClick={() => {
                setSelectedCategory('All');
                setLightboxIndex(null);
              }}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === 'All'
                  ? 'bg-[#0B0B0F] dark:bg-[var(--brand-accent)] text-white'
                  : 'bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 text-[#2F3033] dark:text-[#D1D5DB] hover:bg-[var(--brand-accent)] hover:text-white'
              }`}
            >
              All Visuals
            </button>
            {visibleCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#0B0B0F] dark:bg-[var(--brand-accent)] text-white'
                    : 'bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 text-[#2F3033] dark:text-[#D1D5DB] hover:bg-[var(--brand-accent)] hover:text-white'
                }`}
              >
                {cat}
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
              {filteredItems.map((item, idx) => (
                <figure
                  key={item.id}
                  className="group bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 hover:border-[var(--brand-accent)] rounded-[24px] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-18px_rgba(11,11,15,0.16)]"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Open full view of ${item.title}`}
                    className="relative block w-full aspect-[4/3] overflow-hidden bg-[#23242A] cursor-pointer text-left"
                  >
                    <SmartImage
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#0B0B0F]/85 text-white group-hover:bg-[var(--brand-accent)] group-hover:text-white transition-colors">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>
                  <figcaption className="p-5 sm:p-6">
                    <p className="text-xs font-bold text-[#0B0B0F] dark:text-white inline-flex items-center gap-1.5 mb-1">
                      <span className="w-2 h-2 rounded-full bg-[var(--brand-accent)]" />
                      <span>
                        {item.category}
                        {item.isIllustrative ? ' · Illustrative Concept' : ''}
                      </span>
                    </p>
                    <h2 className="text-base font-bold text-[#0B0B0F] dark:text-white mb-1">
                      {item.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#2F3033] dark:text-[#D1D5DB]">
                      {item.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-[70] bg-[#0B0B0F]/95 flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery lightbox"
              className="absolute top-4 right-4 w-11 h-11 rounded-full bg-[#23242A] text-white hover:bg-[var(--brand-accent)] hover:text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredItems.length) %
                        filteredItems.length,
                    )
                  }
                  aria-label="Previous image"
                  className="hidden sm:flex absolute left-4 w-11 h-11 rounded-full bg-[#23242A] text-white hover:bg-[var(--brand-accent)] hover:text-white items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                  }
                  aria-label="Next image"
                  className="hidden sm:flex absolute right-4 w-11 h-11 rounded-full bg-[#23242A] text-white hover:bg-[var(--brand-accent)] hover:text-white items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div className="max-w-4xl w-full space-y-4">
              <div className="aspect-[16/10] bg-black rounded-2xl overflow-hidden">
                <SmartImage
                  src={activeItem.image}
                  alt={activeItem.alt}
                  loading="eager"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-center text-white space-y-1">
                <p className="text-xs uppercase tracking-wider text-[var(--brand-accent-light)] font-bold">
                  {activeItem.category}
                </p>
                <p className="text-lg font-bold">{activeItem.title}</p>
                <p className="text-sm text-white">{activeItem.caption}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConsultationBanner />
    </>
  );
}
