import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ConsultationBanner } from '../components/ConsultationBanner';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { SmartImage } from '../components/SmartImage';
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  type BlogCategory,
} from '../data/blog';

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | BlogCategory>(
    'All',
  );

  const visibleCategories = BLOG_CATEGORIES.filter((cat) =>
    BLOG_ARTICLES.some((article) => article.category === cat),
  );

  const filtered =
    activeCategory === 'All'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === activeCategory);

  return (
    <>
      <SeoHead
        title="Blog & Insights | Construction, Architecture & Real Estate | VS Buildscape"
        description="Read practical guides on residential construction with material, architectural planning, home renovation, interior design, and real estate in Lucknow."
        path="/blog"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ]}
      />

      <PageHero
        kicker="Knowledge & Guides"
        title="Insights for Smarter Building & Property Decisions."
        description="Practical articles from VS Buildscape covering architectural planning, residential construction with material, remodeling, interiors, and property advisory in Lucknow."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Blog' }]}
      />

      <section className="py-16 lg:py-24 bg-[#F4F6F9] dark:bg-[#101218]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter articles by topic"
            className="flex flex-wrap items-center gap-2.5 mb-10"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'All'}
              onClick={() => setActiveCategory('All')}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === 'All'
                  ? 'bg-[#0B0B0F] dark:bg-[var(--brand-accent)] text-white'
                  : 'bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 text-[#2F3033] dark:text-[#D1D5DB] hover:bg-[var(--brand-accent)] hover:text-white'
              }`}
            >
              All Articles
            </button>
            {visibleCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-[#0B0B0F] dark:bg-[var(--brand-accent)] text-white'
                    : 'bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 text-[#2F3033] dark:text-[#D1D5DB] hover:bg-[var(--brand-accent)] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((article) => (
              <article
                key={article.id}
                className="group bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 hover:border-[var(--brand-accent)] rounded-[24px] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-18px_rgba(11,11,15,0.16)]"
              >
                <div>
                  <Link
                    to={`/blog/${article.slug}`}
                    className="block aspect-[16/10] overflow-hidden bg-[#23242A]"
                  >
                    <SmartImage
                      src={article.image}
                      alt={article.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#2F3033] dark:text-[#D1D5DB] mb-2.5">
                      <span className="inline-flex items-center gap-1.5 font-bold text-[#0B0B0F] dark:text-white">
                        <span className="w-2 h-2 rounded-full bg-[var(--brand-accent)]" />
                        {article.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.author}</span>
                    </div>
                    <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white tracking-tight mb-3">
                      <Link
                        to={`/blog/${article.slug}`}
                        className="hover:underline decoration-[var(--brand-accent)] decoration-2 underline-offset-4"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="text-sm sm:text-base text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-6 sm:px-7 pb-6">
                  <Link
                    to={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#F4F6F9] dark:bg-[#101218] group-hover:bg-[var(--brand-accent)] text-[#0B0B0F] dark:text-white group-hover:text-white px-4 py-2 text-xs font-bold transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
