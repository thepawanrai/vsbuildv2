import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  IdCard,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { SERVICES } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { trackEvent } from '../utils/analytics';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './FloatingWhatsApp';
import { EASE_ARCHITECTURAL } from './MotionPrimitives';

type DropdownKey = 'services' | null;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileSection, setMobileSection] = useState<DropdownKey>(null);

  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
    setMobileSection(null);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(e.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const isServicesActive = location.pathname.startsWith('/services');

  return (
    <>
      {/* Top Contact Utility Header - Crisp Pure White Text */}
      <div className="bg-[#0B0B0F] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={SITE_CONFIG.emailHref}
              onClick={() =>
                trackEvent('email_click', { location: 'top_header' })
              }
              className="inline-flex items-center gap-1.5 text-white hover:text-[var(--brand-accent-light)] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[var(--brand-accent-light)] shrink-0" />
              <span>{SITE_CONFIG.email}</span>
            </a>
            <span aria-hidden="true" className="hidden sm:inline text-white/40">
              |
            </span>
            <a
              href={SITE_CONFIG.phoneHref}
              onClick={() =>
                trackEvent('phone_click', { location: 'top_header' })
              }
              className="inline-flex items-center gap-1.5 text-white hover:text-[var(--brand-accent-light)] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[var(--brand-accent-light)] shrink-0" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
          <p className="hidden md:inline-flex items-center gap-1.5 text-white">
            <MapPin className="w-3.5 h-3.5 text-[var(--brand-accent-light)] shrink-0" />
            <span>{SITE_CONFIG.officeAddress}</span>
          </p>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-200 ${
          scrolled
            ? 'bg-white/95 dark:bg-[#11131A]/95 backdrop-blur-md shadow-[0_8px_28px_-12px_rgba(11,11,15,0.14)] border-b border-[#E5E8EC] dark:border-white/12'
            : 'bg-white dark:bg-[#14161D] border-b border-[#EEF1F5] dark:border-white/10'
        }`}
      >
        <div ref={navContainerRef} className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-[72px] lg:h-[82px] flex items-center justify-between gap-4">
            {/* Left: Primary Brand Logo */}
            <Link
              to="/"
              className="shrink-0 flex items-center dark:bg-white dark:rounded-xl dark:px-2.5 dark:py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-accent)]"
              aria-label="VS Buildscape Home"
            >
              <img
                src={SITE_CONFIG.logoPath}
                alt="VS Buildscape"
                width={200}
                height={53}
                className="h-9 sm:h-10 lg:h-11 w-auto object-contain"
              />
            </Link>

            {/* Center: Single-Row Desktop Navigation with Animated Orange Underline */}
            <nav
              aria-label="Main navigation"
              className="hidden lg:flex items-center gap-5 xl:gap-7"
            >
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `nav-link-underline text-[15px] font-medium whitespace-nowrap shrink-0 py-2.5 transition-colors ${
                    isActive
                      ? 'is-active text-[#0B0B0F] dark:text-white'
                      : 'text-[#2F3033] dark:text-[#D1D5DB] hover:text-[#0B0B0F] dark:hover:text-white'
                  }`
                }
              >
                Home
              </NavLink>

              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown('services')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <div className="flex items-center gap-0.5">
                  <Link
                    to="/services"
                    className={`nav-link-underline text-[15px] font-medium whitespace-nowrap shrink-0 py-2.5 transition-colors ${
                      isServicesActive
                        ? 'is-active text-[#0B0B0F] dark:text-white'
                        : 'text-[#2F3033] dark:text-[#D1D5DB] hover:text-[#0B0B0F] dark:hover:text-white'
                    }`}
                  >
                    Services
                  </Link>
                  <button
                    type="button"
                    aria-label="Toggle Services menu"
                    aria-expanded={openDropdown === 'services'}
                    onClick={() =>
                      setOpenDropdown((prev) =>
                        prev === 'services' ? null : 'services',
                      )
                    }
                    className="p-0.5 text-[#2F3033] dark:text-[#D1D5DB] hover:text-[#0B0B0F] dark:hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        openDropdown === 'services' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>

                <AnimatePresence>
                  {openDropdown === 'services' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.18, ease: EASE_ARCHITECTURAL }}
                      role="menu"
                      className="absolute left-0 top-full pt-2.5 w-76 z-50"
                    >
                      <div className="bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 rounded-2xl shadow-[0_18px_40px_-14px_rgba(11,11,15,0.18)] py-2 overflow-hidden">
                        <Link
                          to="/services"
                          role="menuitem"
                          className="block px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0B0B0F] dark:text-white hover:bg-[#F7F9FC] dark:hover:bg-[#1E212B] border-b border-[#EEF1F5] dark:border-white/10"
                        >
                          All Services Overview
                        </Link>
                        {SERVICES.map((service) => (
                          <Link
                            key={service.id}
                            to={service.path}
                            role="menuitem"
                            className={`flex items-center justify-between px-4 py-2.5 text-sm transition-colors ${
                              location.pathname === service.path
                                ? 'bg-[#F4F6F9] dark:bg-[#101218] text-[#0B0B0F] dark:text-white font-semibold'
                                : 'text-[#2F3033] dark:text-[#D1D5DB] hover:bg-[#F7F9FC] dark:hover:bg-[#1E212B] hover:text-[#0B0B0F] dark:hover:text-white'
                            }`}
                          >
                            <span>{service.shortTitle}</span>
                            {location.pathname === service.path && (
                              <span className="w-2 h-2 rounded-full bg-[var(--brand-accent)]" />
                            )}
                          </Link>
                        ))}
                        <Link
                          to="/services/residential-construction#construction-pricing"
                          role="menuitem"
                          className="block px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0B0B0F] dark:text-white bg-[var(--brand-accent-soft)] hover:bg-[var(--brand-accent-soft-hover)] border-t border-[#EEF1F5] dark:border-white/10 transition-colors"
                        >
                          Home Cost Calculator →
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <NavLink
                to="/projects"
                className={({ isActive }) =>
                  `nav-link-underline text-[15px] font-medium whitespace-nowrap shrink-0 py-2.5 transition-colors ${
                    isActive
                      ? 'is-active text-[#0B0B0F] dark:text-white'
                      : 'text-[#2F3033] dark:text-[#D1D5DB] hover:text-[#0B0B0F] dark:hover:text-white'
                  }`
                }
              >
                Projects
              </NavLink>

              <NavLink
                to="/team"
                className={({ isActive }) =>
                  `nav-link-underline text-[15px] font-medium whitespace-nowrap shrink-0 py-2.5 transition-colors ${
                    isActive
                      ? 'is-active text-[#0B0B0F] dark:text-white'
                      : 'text-[#2F3033] dark:text-[#D1D5DB] hover:text-[#0B0B0F] dark:hover:text-white'
                  }`
                }
              >
                Team
              </NavLink>

              <NavLink
                to="/gallery"
                className={({ isActive }) =>
                  `nav-link-underline text-[15px] font-medium whitespace-nowrap shrink-0 py-2.5 transition-colors ${
                    isActive
                      ? 'is-active text-[#0B0B0F] dark:text-white'
                      : 'text-[#2F3033] dark:text-[#D1D5DB] hover:text-[#0B0B0F] dark:hover:text-white'
                  }`
                }
              >
                Gallery
              </NavLink>

              <NavLink
                to="/about-us"
                className={({ isActive }) =>
                  `nav-link-underline text-[15px] font-medium whitespace-nowrap shrink-0 py-2.5 transition-colors ${
                    isActive
                      ? 'is-active text-[#0B0B0F] dark:text-white'
                      : 'text-[#2F3033] dark:text-[#D1D5DB] hover:text-[#0B0B0F] dark:hover:text-white'
                  }`
                }
              >
                About
              </NavLink>

              <NavLink
                to="/contact-us"
                className={({ isActive }) =>
                  `nav-link-underline text-[15px] font-medium whitespace-nowrap shrink-0 py-2.5 transition-colors ${
                    isActive
                      ? 'is-active text-[#0B0B0F] dark:text-white'
                      : 'text-[#2F3033] dark:text-[#D1D5DB] hover:text-[#0B0B0F] dark:hover:text-white'
                  }`
                }
              >
                Contact
              </NavLink>
            </nav>

            {/* Right Zone (Desktop): Visiting Card Icon + Primary Pill CTA */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <Link
                to="/visiting-card"
                aria-label="Open Digital Visiting Card"
                title="Digital Visiting Card"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#F4F6F9] dark:bg-[#101218] text-[#0B0B0F] dark:text-white hover:bg-[var(--brand-accent)] hover:text-white transition-colors shrink-0"
              >
                <IdCard className="w-4 h-4" />
              </Link>

              <Link
                to="/contact-us"
                onClick={() =>
                  trackEvent('consultation_cta_click', { location: 'header' })
                }
                className="btn-pill btn-pill--dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4 btn-arrow" />
              </Link>
            </div>

            {/* Right Zone (Mobile & Tablet) */}
            <div className="flex lg:hidden items-center gap-2 shrink-0">
              <a
                href={SITE_CONFIG.phoneHref}
                aria-label={`Call ${SITE_CONFIG.phoneDisplay}`}
                onClick={() =>
                  trackEvent('phone_click', { location: 'mobile_header' })
                }
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-deep)] text-white transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={
                  mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
                }
                aria-expanded={mobileOpen}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0B0B0F] dark:bg-white text-white dark:text-[#0B0B0F] cursor-pointer"
              >
                {mobileOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Drawer */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: EASE_ARCHITECTURAL }}
                className="lg:hidden pb-4"
              >
                <nav
                  aria-label="Mobile navigation"
                  className="rounded-2xl bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 shadow-2xl px-5 py-4 space-y-1 max-h-[calc(100vh-7rem)] overflow-y-auto"
                >
                  <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                      `block py-3 px-2 text-base font-medium border-b border-[#EEF1F5] dark:border-white/10 ${
                        isActive ? 'text-[#0B0B0F] dark:text-white font-bold' : 'text-[#2F3033] dark:text-[#D1D5DB]'
                      }`
                    }
                  >
                    Home
                  </NavLink>

                  {/* Mobile Services Accordion */}
                  <div className="border-b border-[#EEF1F5] dark:border-white/10 pb-1">
                    <button
                      type="button"
                      onClick={() =>
                        setMobileSection((prev) =>
                          prev === 'services' ? null : 'services',
                        )
                      }
                      aria-expanded={mobileSection === 'services'}
                      className="w-full flex items-center justify-between py-3 px-2 text-base font-medium text-[#0B0B0F] dark:text-white cursor-pointer"
                    >
                      <span>Services</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileSection === 'services' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {mobileSection === 'services' && (
                      <div className="pl-4 pb-2 space-y-1">
                        <Link
                          to="/services"
                          className="block py-2 px-2 text-sm font-semibold text-[#0B0B0F] dark:text-white"
                        >
                          All Services Overview
                        </Link>
                        {SERVICES.map((service) => (
                          <Link
                            key={service.id}
                            to={service.path}
                            className="block py-2 px-2 text-sm text-[#2F3033] dark:text-[#D1D5DB] hover:text-[#0B0B0F] dark:hover:text-white"
                          >
                            {service.shortTitle}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  <NavLink
                    to="/projects"
                    className={({ isActive }) =>
                      `block py-3 px-2 text-base font-medium border-b border-[#EEF1F5] dark:border-white/10 ${
                        isActive ? 'text-[#0B0B0F] dark:text-white font-bold' : 'text-[#2F3033] dark:text-[#D1D5DB]'
                      }`
                    }
                  >
                    Projects
                  </NavLink>

                  <NavLink
                    to="/team"
                    className={({ isActive }) =>
                      `block py-3 px-2 text-base font-medium border-b border-[#EEF1F5] dark:border-white/10 ${
                        isActive ? 'text-[#0B0B0F] dark:text-white font-bold' : 'text-[#2F3033] dark:text-[#D1D5DB]'
                      }`
                    }
                  >
                    Team
                  </NavLink>

                  <NavLink
                    to="/gallery"
                    className={({ isActive }) =>
                      `block py-3 px-2 text-base font-medium border-b border-[#EEF1F5] dark:border-white/10 ${
                        isActive ? 'text-[#0B0B0F] dark:text-white font-bold' : 'text-[#2F3033] dark:text-[#D1D5DB]'
                      }`
                    }
                  >
                    Gallery
                  </NavLink>

                  <NavLink
                    to="/about-us"
                    className={({ isActive }) =>
                      `block py-3 px-2 text-base font-medium border-b border-[#EEF1F5] dark:border-white/10 ${
                        isActive ? 'text-[#0B0B0F] dark:text-white font-bold' : 'text-[#2F3033] dark:text-[#D1D5DB]'
                      }`
                    }
                  >
                    About
                  </NavLink>

                  <NavLink
                    to="/contact-us"
                    className={({ isActive }) =>
                      `block py-3 px-2 text-base font-medium border-b border-[#EEF1F5] dark:border-white/10 ${
                        isActive ? 'text-[#0B0B0F] dark:text-white font-bold' : 'text-[#2F3033] dark:text-[#D1D5DB]'
                      }`
                    }
                  >
                    Contact
                  </NavLink>

                  <div className="pt-4 space-y-3">
                    <Link
                      to="/contact-us"
                      onClick={() =>
                        trackEvent('consultation_cta_click', {
                          location: 'mobile_menu',
                        })
                      }
                      className="btn-pill btn-pill--dark w-full justify-between"
                    >
                      <span>Get a Quote</span>
                      <ArrowRight className="w-4 h-4 btn-arrow" />
                    </Link>

                    <div className="grid grid-cols-2 gap-2.5">
                      <a
                        href={SITE_CONFIG.phoneHref}
                        onClick={() =>
                          trackEvent('phone_click', { location: 'mobile_menu' })
                        }
                        className="flex items-center justify-center gap-2 rounded-full border border-[#E5E8EC] dark:border-white/12 text-[#0B0B0F] dark:text-white font-medium py-2.5 px-3 text-xs sm:text-sm"
                      >
                        <Phone className="w-4 h-4 text-[#0B0B0F] dark:text-white" />
                        <span>Call Now</span>
                      </a>
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('whatsapp_click', {
                            location: 'mobile_menu',
                          })
                        }
                        className="flex items-center justify-center gap-2 rounded-full border border-[#E5E8EC] dark:border-white/12 text-[#0B0B0F] dark:text-white font-medium py-2.5 px-3 text-xs sm:text-sm"
                      >
                        <WhatsAppIcon className="w-4 h-4 text-[#1F9D55]" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
