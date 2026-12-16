import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { SmartImage } from './SmartImage';

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group flex flex-col justify-between bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 rounded-[24px] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--brand-accent)] hover:shadow-[0_20px_44px_-18px_rgba(11,11,15,0.16)]">
      <div>
        <Link
          to={`/projects/${project.slug}`}
          className="block relative aspect-[4/3] overflow-hidden bg-[#23242A]"
        >
          <SmartImage
            src={project.featuredImage}
            alt={project.featuredImageAlt}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1 bg-[var(--brand-accent)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
          />
        </Link>
        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#2F3033] dark:text-[#D1D5DB] mb-2.5">
            <span className="inline-flex items-center gap-1.5 font-bold text-[#0B0B0F] dark:text-white">
              <span className="w-2 h-2 rounded-full bg-[var(--brand-accent)]" />
              {project.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.location}</span>
            {project.isSampleConcept && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#3A3B40] dark:text-[#D1D5DB]">
                  Illustrative Sample
                </span>
              </>
            )}
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-[#0B0B0F] dark:text-white tracking-[-0.015em] mb-2">
            <Link
              to={`/projects/${project.slug}`}
              className="hover:underline decoration-[var(--brand-accent)] decoration-2 underline-offset-4"
            >
              {project.name}
            </Link>
          </h3>
          <p className="text-sm text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
            {project.shortDescription}
          </p>
        </div>
      </div>

      <div className="px-6 sm:px-7 pb-6 pt-1">
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 rounded-full bg-[#F4F6F9] dark:bg-[#101218] group-hover:bg-[var(--brand-accent)] text-[#0B0B0F] dark:text-white group-hover:text-white px-4 py-2 text-xs font-bold transition-colors"
        >
          <span>View Concept Details</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
