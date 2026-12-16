import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, Moon, Sun } from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import {
  applyThemeMode,
  getSavedThemeMode,
  type ThemeMode,
} from '../utils/theme';
import { EASE_ARCHITECTURAL } from './MotionPrimitives';

export function FloatingLeftControls() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [themeMode, setThemeMode] = useState<ThemeMode>(() =>
    getSavedThemeMode(),
  );

  useEffect(() => {
    applyThemeMode(themeMode);
  }, [themeMode]);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 280);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
    trackEvent('scroll_to_top', { scrollY: String(Math.round(window.scrollY)) });
  };

  const handleToggleTheme = () => {
    const nextMode: ThemeMode = themeMode === 'light' ? 'dark' : 'light';
    setThemeMode(nextMode);
    applyThemeMode(nextMode);
    trackEvent('theme_color_change', { mode: nextMode });
  };

  const isDark = themeMode === 'dark';

  return (
    <div className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-2.5">
      {/* Scroll-to-Top Circular Button (appears when scrolled down) */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
            onClick={handleScrollToTop}
            aria-label="Scroll to top"
            title="Back to top"
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#0B0B0F] dark:bg-white text-white dark:text-[#0B0B0F] hover:bg-[var(--brand-accent)] dark:hover:bg-[var(--brand-accent)] dark:hover:text-white border border-white/15 dark:border-white/20 shadow-lg inline-flex items-center justify-center transition-colors duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Light / Dark Theme Toggle Circular CTA */}
      <button
        type="button"
        onClick={handleToggleTheme}
        aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        aria-pressed={isDark}
        title={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white dark:bg-[#16181F] text-[#0B0B0F] dark:text-[#FBBF24] border border-[#E5E8EC] dark:border-white/15 hover:border-[var(--brand-accent)] dark:hover:border-[var(--brand-accent)] shadow-lg inline-flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]"
      >
        {isDark ? (
          <Sun className="w-5 h-5" />
        ) : (
          <Moon className="w-5 h-5" />
        )}
      </button>
    </div>
  );
}
