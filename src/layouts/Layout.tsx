import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { ExitIntentPopup } from '../components/ExitIntentPopup';
import { FloatingLeftControls } from '../components/FloatingLeftControls';
import { FloatingQuickActions } from '../components/FloatingQuickActions';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { applyThemeMode, getSavedThemeMode } from '../utils/theme';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  const isStandaloneCard =
    normalizedPath === '/visiting-card' || normalizedPath === '/card';

  useEffect(() => {
    if (isStandaloneCard) {
      document.documentElement.classList.remove('dark');
    } else {
      applyThemeMode(getSavedThemeMode());
    }
  }, [isStandaloneCard]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFCFE] dark:bg-[#0B0B0F] text-[#2F3033] dark:text-[#E5E7EB] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[var(--brand-accent)] focus:text-white focus:px-4 focus:py-2 focus:rounded-full focus:text-sm focus:font-bold"
      >
        Skip to main content
      </a>
      {!isStandaloneCard && <Header />}
      <main id="main-content" className="flex-1">
        {children}
      </main>
      {!isStandaloneCard && <Footer />}
      {!isStandaloneCard && <FloatingLeftControls />}
      {!isStandaloneCard && <FloatingQuickActions />}
      {!isStandaloneCard && <ExitIntentPopup />}
    </div>
  );
}
