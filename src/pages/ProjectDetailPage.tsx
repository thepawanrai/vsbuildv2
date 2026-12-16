import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ConsultationBanner } from '../components/ConsultationBanner';
import { Reveal } from '../components/MotionPrimitives';
import { ProjectCard } from '../components/ProjectCard';
import { SeoHead } from '../components/SeoHead';
import { SmartImage } from '../components/SmartImage';
import { PROJECTS, getProjectBySlug } from '../data/projects';

export default function ProjectDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const relatedProjects = PROJECTS.filter((p) => p.id !== project.id).slice(
    0,
    3,
  );

  return (
    <>
      <SeoHead
        title={`${project.name} | VS Buildscape Portfolio`}
        description={project.shortDescription}
        path={`/projects/${project.slug}`}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
          { name: project.name, path: `/projects/${project.slug}` },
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
        <Reveal className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              { label: 'Home', to: '/' },
              { label: 'Projects', to: '/projects' },
              { label: project.name },
            ]}
          />
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-white mb-3">
            <span className="font-bold text-[var(--brand-accent-light)]">
              {project.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.location}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-4xl">
            {project.name}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white max-w-3xl leading-relaxed">
            {project.shortDescription}
          </p>
        </Reveal>
      </section>

      <section className="py-14 lg:py-20 bg-white dark:bg-[#14161D]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {project.isSampleConcept && (
            <div className="rounded-2xl bg-[#F4F6F9] dark:bg-[#101218] border border-[#E5E8EC] dark:border-white/12 p-4 sm:p-5 flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-[var(--brand-accent)] text-white flex items-center justify-center shrink-0">
                <Info className="w-4 h-4" />
              </span>
              <p className="text-sm text-[#2F3033] dark:text-[#D1D5DB]">{project.sampleNotice}</p>
            </div>
          )}

          {/* Featured Image */}
          <div className="aspect-[16/9] rounded-[24px] overflow-hidden border border-[#E5E8EC] dark:border-white/12 bg-[#23242A]">
            <SmartImage
              src={project.featuredImage}
              alt={project.featuredImageAlt}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Description & Scope */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl font-bold text-[#0B0B0F] dark:text-white">
                Concept Overview
              </h2>
              {project.fullDescription.map((para) => (
                <p
                  key={para}
                  className="text-base text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="lg:col-span-5 rounded-[24px] bg-[#F4F6F9] dark:bg-[#101218] border border-[#E5E8EC] dark:border-white/12 p-6 sm:p-7">
              <h3 className="text-lg font-bold text-[#0B0B0F] dark:text-white mb-4">
                Scope Highlights
              </h3>
              <ul className="space-y-3">
                {project.scopeHighlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#0B0B0F] dark:text-white shrink-0 mt-0.5" />
                    <span className="text-sm text-[#2F3033] dark:text-[#D1D5DB]">{highlight}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-5 border-t border-[#E5E8EC] dark:border-white/12">
                <Link to="/contact-us" className="btn-pill btn-pill--dark">
                  <span>Enquire About Similar Work</span>
                  <ArrowRight className="w-4 h-4 btn-arrow" />
                </Link>
              </div>
            </div>
          </div>

          {/* Gallery */}
          <div>
            <h2 className="text-2xl font-bold text-[#0B0B0F] dark:text-white mb-6">
              Visual Gallery
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.gallery.map((item, idx) => (
                <figure
                  key={`${item.src}-${idx}`}
                  className="rounded-[24px] overflow-hidden border border-[#E5E8EC] dark:border-white/12 bg-[#F7F9FC] dark:bg-[#181B24]"
                >
                  <div className="aspect-[4/3]">
                    <SmartImage
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-5 py-3 text-xs sm:text-sm text-[#2F3033] dark:text-[#D1D5DB]">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div>
            <Link
              to="/projects"
              className="btn-pill btn-pill--outline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Projects</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="py-16 bg-[#F4F6F9] dark:bg-[#101218] border-t border-[#E5E8EC] dark:border-white/12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0B0B0F] dark:text-white mb-8">
            Related Portfolio Concepts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((related) => (
              <ProjectCard key={related.id} project={related} />
            ))}
          </div>
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
