import { MessageSquareQuote, Star } from 'lucide-react';
import type { TestimonialItem } from '../data/testimonials';

export function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <blockquote className="h-full bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 hover:border-[var(--brand-accent)]/50 rounded-[24px] p-7 flex flex-col justify-between shadow-xs transition-colors">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--brand-accent)] text-white shrink-0">
            <MessageSquareQuote className="w-5 h-5" />
          </span>
          <div
            className="flex items-center gap-0.5"
            aria-label={`${item.rating} out of 5 stars`}
          >
            {Array.from({ length: item.rating }).map((_, idx) => (
              <Star
                key={idx}
                className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
              />
            ))}
          </div>
        </div>

        <p className="text-[15px] sm:text-base text-[#0B0B0F] dark:text-white leading-relaxed">
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>

      <footer className="mt-6 pt-4 border-t border-[#EEF1F5] dark:border-white/10">
        <p className="text-sm font-bold text-[#0B0B0F] dark:text-white">{item.clientName}</p>
        <p className="text-xs font-medium text-[#2F3033] dark:text-[#D1D5DB] mt-0.5">
          {item.projectScope}
        </p>
        <p className="text-xs text-[#5A6270] dark:text-[#9CA3AF] mt-1">
          {item.service} · {item.location} · {item.dateLabel}
        </p>
      </footer>
    </blockquote>
  );
}
