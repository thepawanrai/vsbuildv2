import { useEffect, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  User,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { trackEvent } from '../utils/analytics';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './FloatingWhatsApp';
import { EASE_ARCHITECTURAL } from './MotionPrimitives';
import { SmartImage } from './SmartImage';

const SESSION_KEY = 'vs_buildscape_exit_popup_shown';

function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

export function ExitIntentPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState(''); // honeypot
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<
    'idle' | 'success' | 'smtp_unconfigured'
  >('idle');

  const location = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleCustomOpen = () => {
      setErrorMsg('');
      setStatus('idle');
      setIsOpen(true);
    };

    window.addEventListener('vs:open-callback-popup', handleCustomOpen);
    return () => {
      window.removeEventListener('vs:open-callback-popup', handleCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (
      location.pathname === '/contact-us' ||
      location.pathname === '/contact' ||
      location.pathname === '/visiting-card' ||
      location.pathname === '/card'
    ) {
      return;
    }

    try {
      if (sessionStorage.getItem(SESSION_KEY) === '1') {
        return;
      }
    } catch {
      // Ignore storage access errors in restricted contexts
    }

    let armed = false;
    const armTimer = window.setTimeout(() => {
      armed = true;
    }, 3500);

    const openOnce = () => {
      try {
        if (sessionStorage.getItem(SESSION_KEY) === '1') return;
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage errors
      }
      setIsOpen(true);
    };

    const handleMouseLeave = (e: MouseEvent) => {
      if (!armed) return;
      if (e.clientY <= 12 && !e.relatedTarget) {
        openOnce();
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);

    // Touch-device fallback where mouseleave does not fire
    let mobileTimer: number | undefined;
    if (window.innerWidth < 768) {
      mobileTimer = window.setTimeout(() => {
        openOnce();
      }, 35000);
    }

    return () => {
      window.clearTimeout(armTimer);
      if (mobileTimer) window.clearTimeout(mobileTimer);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const closePopup = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore
    }
    setIsOpen(false);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg('');

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    const trimmedEmail = email.trim();
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    const mobileDigits = normalizeIndianMobile(mobileNumber);
    if (!/^[6-9]\d{9}$/.test(mobileDigits)) {
      setErrorMsg(
        'Please enter a valid 10-digit Indian mobile number (starting with 6–9).',
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          mobileNumber: mobileDigits,
          email: trimmedEmail,
          serviceRequired: 'Residential Construction',
          projectLocation: 'Lucknow, Uttar Pradesh',
          estimatedBudget: 'Callback requested via Consultation Popup',
          message:
            'Callback requested via website consultation popup for home construction / property requirements in Lucknow.',
          companyWebsite,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        code?: string;
        message?: string;
      };

      if (response.ok) {
        setStatus('success');
        trackEvent('contact_form_submit_success', {
          service: 'Exit Popup Callback',
        });
        return;
      }

      if (
        response.status === 503 &&
        data.code === 'SMTP_NOT_CONFIGURED'
      ) {
        setStatus('smtp_unconfigured');
        return;
      }

      setErrorMsg(
        data.message ||
          'Unable to send request right now. Please connect via WhatsApp or call us directly.',
      );
    } catch {
      setErrorMsg(
        'Network error while submitting. Please connect directly via WhatsApp or phone.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappCallbackUrl = buildWhatsAppUrl(
    `Hello VS Buildscape, I would like a callback regarding home construction / property planning in Lucknow.\nName: ${fullName.trim() || 'Not provided'}\nEmail: ${email.trim() || 'Not provided'}\nMobile: +91 ${normalizeIndianMobile(mobileNumber) || mobileNumber}`,
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-popup-heading"
          className="fixed inset-0 z-[90] bg-[#0B0B0F]/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closePopup}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: EASE_ARCHITECTURAL }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-[24px] bg-white dark:bg-[#14161D] overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
          >
            {/* Left Image Column */}
            <div className="relative hidden md:block md:col-span-5 bg-[#23242A] min-h-[440px]">
              <SmartImage
                src="/src/assets/images/service_residential_construction_1797317969218.jpg"
                alt="Modern residential house built in Lucknow by VS Buildscape"
                loading="eager"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F]/90 via-[#0B0B0F]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-lg font-bold text-[var(--brand-accent-light)] tracking-tight">
                  {SITE_CONFIG.brandName}
                </p>
                <p className="text-xs sm:text-sm text-white/95 mt-0.5 leading-snug">
                  Architecture, Construction &amp; Interiors in {SITE_CONFIG.city}
                </p>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="md:col-span-7 p-6 sm:p-8 lg:p-9 relative flex flex-col justify-center">
              <button
                type="button"
                onClick={closePopup}
                aria-label="Close callback popup"
                className="absolute top-4 right-4 w-9 h-9 rounded-full text-[#2F3033] dark:text-[#D1D5DB] hover:bg-[#F4F6F9] dark:hover:bg-[#1E212B] hover:text-[#0B0B0F] dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2F3033] dark:text-[#D1D5DB]">
                Home Construction in {SITE_CONFIG.city}
              </p>
              <h2
                id="exit-popup-heading"
                className="mt-2 text-2xl sm:text-[1.75rem] font-bold text-[#0B0B0F] dark:text-white tracking-tight leading-tight pr-6"
              >
                Plan your home in {SITE_CONFIG.city}
              </h2>
              <p className="mt-2 text-sm text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
                Share your details and our team will get in touch with you.
              </p>

              {status === 'success' ? (
                <div className="mt-6 rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 p-5 space-y-3">
                  <div className="flex items-start gap-2.5 text-emerald-900 dark:text-emerald-100">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold">
                        Callback Request Submitted
                      </p>
                      <p className="text-xs sm:text-sm text-emerald-800 dark:text-emerald-200 mt-1">
                        Thank you, {fullName}. Our team will connect with you
                        shortly.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={closePopup}
                    className="btn-pill btn-pill--dark w-full"
                  >
                    Return to Website
                  </button>
                </div>
              ) : status === 'smtp_unconfigured' ? (
                <div className="mt-6 rounded-2xl border border-[var(--brand-accent)] bg-[#F7F9FC] dark:bg-[#181B24] p-5 space-y-3">
                  <p className="text-sm font-bold text-[#0B0B0F] dark:text-white">
                    Connect Directly on WhatsApp or Phone
                  </p>
                  <p className="text-xs text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
                    Email relay is not active on this preview server yet. Tap
                    below to send your pre-filled callback request on WhatsApp
                    instantly.
                  </p>
                  <a
                    href={whatsappCallbackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('whatsapp_click', {
                        location: 'exit_popup_fallback',
                      })
                    }
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1F9D55] hover:bg-[#198346] text-white text-sm font-semibold py-3 px-5 transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Send Callback via WhatsApp</span>
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-3" noValidate>
                  {/* Honeypot field */}
                  <input
                    type="text"
                    name="companyWebsite"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="relative">
                    <User className="w-4 h-4 text-[#6B7280] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full name"
                      aria-label="Full name"
                      className="w-full rounded-xl bg-white dark:bg-[#0E1015] border border-[#C9CCD2] dark:border-white/20 focus:border-[#0B0B0F] dark:focus:border-[var(--brand-accent)] focus:ring-2 focus:ring-[var(--brand-accent)]/30 focus:outline-none pl-11 pr-4 py-3 text-sm text-[#0B0B0F] dark:text-white placeholder-[#6B7280] dark:placeholder-[#9CA3AF] transition-colors"
                    />
                  </div>

                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#6B7280] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address (optional)"
                      aria-label="Email address (optional)"
                      className="w-full rounded-xl bg-white dark:bg-[#0E1015] border border-[#C9CCD2] dark:border-white/20 focus:border-[#0B0B0F] dark:focus:border-[var(--brand-accent)] focus:ring-2 focus:ring-[var(--brand-accent)]/30 focus:outline-none pl-11 pr-4 py-3 text-sm text-[#0B0B0F] dark:text-white placeholder-[#6B7280] dark:placeholder-[#9CA3AF] transition-colors"
                    />
                  </div>

                  <div className="flex items-center rounded-xl bg-white dark:bg-[#0E1015] border border-[#C9CCD2] dark:border-white/20 focus-within:border-[#0B0B0F] dark:focus-within:border-[var(--brand-accent)] focus-within:ring-2 focus-within:ring-[var(--brand-accent)]/30 transition-colors overflow-hidden">
                    <span className="inline-flex items-center gap-2 pl-4 pr-3 py-3 text-sm font-medium text-[#0B0B0F] dark:text-white border-r border-[#E5E8EC] dark:border-white/12 shrink-0">
                      <Phone className="w-4 h-4 text-[#6B7280]" />
                      <span className="tabular-nums">+91</span>
                    </span>
                    <input
                      type="tel"
                      name="mobileNumber"
                      required
                      inputMode="numeric"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="Mobile number"
                      aria-label="Mobile number"
                      className="w-full bg-transparent px-3.5 py-3 text-sm text-[#0B0B0F] dark:text-white placeholder-[#6B7280] dark:placeholder-[#9CA3AF] focus:outline-none tabular-nums"
                    />
                  </div>

                  {errorMsg && (
                    <p className="flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errorMsg}</span>
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-pill btn-pill--dark btn-pill--lg w-full mt-1 disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Request a call back</span>
                        <ArrowRight className="w-4 h-4 btn-arrow" />
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* Verified VS Buildscape Trust Highlights */}
              <div className="mt-5 space-y-1.5 text-center">
                <p className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#0B0B0F] dark:text-white w-full">
                  <span className="w-4 h-4 rounded-full bg-[var(--brand-accent)] inline-flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                  </span>
                  <span>Construction with material starting ₹1,299/sq. ft.</span>
                </p>
                <p className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#0B0B0F] dark:text-white w-full">
                  <span className="w-4 h-4 rounded-full bg-[var(--brand-accent)] inline-flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                  </span>
                  <span>10 years of founder&apos;s real estate experience</span>
                </p>
              </div>

              <div className="mt-3 text-center">
                <button
                  type="button"
                  onClick={closePopup}
                  className="text-xs text-[#2F3033] dark:text-[#D1D5DB] hover:text-[#0B0B0F] dark:hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  Not now? Close this, you can fill it anytime later.
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
