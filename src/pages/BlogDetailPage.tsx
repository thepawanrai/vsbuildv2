import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ConsultationBanner } from '../components/ConsultationBanner';
import { Reveal } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';
import { SmartImage } from '../components/SmartImage';
import { BLOG_ARTICLES, getBlogBySlug } from '../data/blog';

export default function BlogDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const article = getBlogBySlug(slug);

  if (!article) {
    return <Navigate to="/blog" replace />;
  }

  const related = BLOG_ARTICLES.filter((a) => a.id !== article.id).slice(0, 2);

  return (
    <>
      <SeoHead
        title={`${article.title} | VS Buildscape Blog`}
        description={article.excerpt}
        path={`/blog/${article.slug}`}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: article.category, path: `/blog/${article.slug}` },
        ]}
      />

      <section className="relative bg-[#0B0B0F] text-white py-14 lg:py-20 overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #C9CCD2 1px, transparent 1px), linear-gradient(to bottom, #C9CCD2 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <Reveal className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              { label: 'Home', to: '/' },
              { label: 'Blog', to: '/blog' },
              { label: article.category },
            ]}
          />
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-white mb-3">
            <span className="font-bold text-[var(--brand-accent-light)]">
              {article.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>{article.author}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
            {article.title}
          </h1>
        </Reveal>
      </section>

      <article className="py-12 lg:py-16 bg-white dark:bg-[#14161D]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="aspect-[16/9] rounded-[24px] overflow-hidden border border-[#E5E8EC] dark:border-white/12 bg-[#23242A]">
            <SmartImage
              src={article.image}
              alt={article.imageAlt}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>

          <p className="text-lg text-[#0B0B0F] dark:text-white font-medium leading-relaxed">
            {article.excerpt}
          </p>

          <div className="space-y-8 pt-2">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-2xl font-bold text-[#0B0B0F] dark:text-white">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-base text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="pt-6 border-t border-[#E5E8EC] dark:border-white/12 flex flex-wrap items-center justify-between gap-4">
            <Link to="/blog" className="btn-pill btn-pill--outline">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Articles</span>
            </Link>
            <Link to="/contact-us" className="btn-pill btn-pill--dark">
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4 btn-arrow" />
            </Link>
          </div>
        </div>
      </article>

      <section className="py-14 bg-[#F4F6F9] dark:bg-[#101218] border-t border-[#E5E8EC] dark:border-white/12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-[#0B0B0F] dark:text-white mb-6">
            More Guides From VS Buildscape
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/blog/${item.slug}`}
                className="rounded-2xl bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 p-5 hover:border-[var(--brand-accent)] transition-colors block"
              >
                <p className="text-xs font-bold text-[#0B0B0F] dark:text-white inline-flex items-center gap-1.5 mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-[var(--brand-accent)]" />
                  <span>
                    {item.category} · {item.readTime}
                  </span>
                </p>
                <h3 className="text-base font-bold text-[#0B0B0F] dark:text-white">
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
