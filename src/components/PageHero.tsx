import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Breadcrumbs, type BreadcrumbItem } from './Breadcrumbs';
import { EASE_ARCHITECTURAL } from './MotionPrimitives';

interface PageHeroProps {
  kicker: string;
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  children?: ReactNode;
  maxWidthClass?: string;
}

export function PageHero({
  kicker,
  title,
  description,
  breadcrumbs,
  children,
  maxWidthClass = 'max-w-7xl',
}: PageHeroProps) {
  return (
    <section className="relative bg-[#0B0B0F] text-white overflow-hidden py-16 lg:py-24 border-b border-white/10">
      {/* Subtle architectural blueprint grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #C9CCD2 1px, transparent 1px), linear-gradient(to bottom, #C9CCD2 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[var(--brand-accent)]/15 blur-3xl"
      />

      <div className={`relative mx-auto ${maxWidthClass} px-4 sm:px-6 lg:px-8`}>
        <Breadcrumbs light items={breadcrumbs} />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_ARCHITECTURAL }}
          className="max-w-3xl"
        >
          <p className="mb-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-light)]">
            {kicker}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.1] text-white">
            {title}
          </h1>
          {description && (
            <p className="mt-5 text-base sm:text-lg text-white leading-relaxed">
              {description}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
