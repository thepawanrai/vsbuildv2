import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FAQItem } from '../data/faqs';

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E5E8EC] dark:divide-white/12 border-t border-b border-[#E5E8EC] dark:border-white/12 bg-white dark:bg-[#14161D]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="py-1">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-4 py-5 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]"
            >
              <span className="text-base sm:text-lg font-bold text-[#0B0B0F] dark:text-white group-hover:underline decoration-[var(--brand-accent)] decoration-2 underline-offset-4 transition-colors">
                {item.question}
              </span>
              <span
                className={`inline-flex items-center justify-center w-8 h-8 rounded-full shrink-0 transition-colors duration-200 ${
                  isOpen
                    ? 'bg-[var(--brand-accent)] text-white'
                    : 'bg-[#F4F6F9] dark:bg-[#101218] text-[#0B0B0F] dark:text-white group-hover:bg-[var(--brand-accent)] group-hover:text-white'
                }`}
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </span>
            </button>
            {isOpen && (
              <div className="pb-5 pr-10 text-sm sm:text-base text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed animate-process-in">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
