import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ServiceItem } from '../data/services';
import { trackEvent } from '../utils/analytics';
import { SmartImage } from './SmartImage';

interface ServiceCardProps {
  service: ServiceItem;
  featured?: boolean;
}

export function ServiceCard({ service, featured = false }: ServiceCardProps) {
  return (
    <article
      className={`group relative h-full flex flex-col justify-between bg-[#F7F9FC] dark:bg-[#181B24] border border-[#E5E8EC] dark:border-white/12 rounded-[28px] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--brand-accent)] hover:shadow-[0_22px_48px_-20px_rgba(11,11,15,0.16)] ${
        featured ? 'md:col-span-2 lg:col-span-2' : ''
      }`}
    >
      <div>
        <div
          className={`relative overflow-hidden bg-[#23242A] ${
            featured ? 'aspect-[16/9] md:aspect-[21/10]' : 'aspect-[4/3]'
          }`}
        >
          <SmartImage
            src={service.image}
            alt={service.imageAlt}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1 bg-[var(--brand-accent)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
          />
        </div>
        <div className="p-6 sm:p-8">
          <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#2F3033] dark:text-[#D1D5DB] tabular-nums">
            {service.number}. {service.shortTitle}
          </p>
          <h3 className="text-xl sm:text-2xl font-bold text-[#0B0B0F] dark:text-white tracking-[-0.02em] mb-3">
            {service.title}
          </h3>
          <p className="text-sm sm:text-base text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
            {service.cardDescription}
          </p>
        </div>
      </div>

      <div className="px-6 sm:px-8 pb-7 pt-2">
        <Link
          to={service.path}
          onClick={() =>
            trackEvent('service_enquiry_cta_click', {
              service: service.shortTitle,
            })
          }
          className="btn-pill btn-pill--dark"
        >
          <span>{service.ctaLabel}</span>
          <ArrowRight className="w-4 h-4 btn-arrow" />
        </Link>
      </div>
    </article>
  );
}
