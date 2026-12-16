import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import {
  ENQUIRY_SERVICE_OPTIONS,
  SITE_CONFIG,
} from '../data/siteConfig';
import { trackEvent } from '../utils/analytics';
import {
  buildEnquiryWhatsAppMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './FloatingWhatsApp';

interface ContactFormProps {
  defaultService?: string;
  compact?: boolean;
}

interface FormState {
  fullName: string;
  mobileNumber: string;
  email: string;
  serviceRequired: string;
  projectLocation: string;
  estimatedBudget: string;
  message: string;
  companyWebsite: string; // honeypot
}

function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

export function ContactForm({
  defaultService = 'Residential Construction',
  compact = false,
}: ContactFormProps) {
  const [searchParams] = useSearchParams();
  const paramService = searchParams.get('service');
  const paramEstimate = searchParams.get('estimate');
  const paramNote = searchParams.get('note');

  const initialService =
    paramService &&
    (ENQUIRY_SERVICE_OPTIONS as readonly string[]).includes(paramService)
      ? paramService
      : defaultService;

  const [form, setForm] = useState<FormState>({
    fullName: '',
    mobileNumber: '',
    email: '',
    serviceRequired: initialService,
    projectLocation: '',
    estimatedBudget: paramEstimate || '',
    message: paramNote || '',
    companyWebsite: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    type: 'success' | 'error' | 'smtp_unconfigured';
    message: string;
  } | null>(null);

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateFrontend = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    const mobileDigits = normalizeIndianMobile(form.mobileNumber);
    if (!/^[6-9]\d{9}$/.test(mobileDigits)) {
      errors.mobileNumber =
        'Enter a valid 10-digit Indian mobile number (starting with 6–9).';
    }
    const trimmedEmail = form.email.trim();
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!form.serviceRequired) {
      errors.serviceRequired = 'Please select a service.';
    }
    if (form.projectLocation.trim().length < 2) {
      errors.projectLocation =
        'Please specify the project location (e.g. Gomti Nagar, Lucknow).';
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitResult(null);
    const errors = validateFrontend();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      const firstErrorField = Object.keys(errors)[0];
      if (firstErrorField && typeof document !== 'undefined') {
        document.getElementById(firstErrorField)?.focus();
      }
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        code?: string;
        message?: string;
        fieldErrors?: Record<string, string>;
      };

      if (response.ok && data.ok) {
        setSubmitResult({
          type: 'success',
          message:
            data.message ||
            'Thank you! Your enquiry has been submitted to VS Buildscape.',
        });
        trackEvent('contact_form_submit_success', {
          service: form.serviceRequired,
        });
        setForm({
          fullName: '',
          mobileNumber: '',
          email: '',
          serviceRequired: defaultService,
          projectLocation: '',
          estimatedBudget: '',
          message: '',
          companyWebsite: '',
        });
      } else {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitResult({
          type:
            data.code === 'SMTP_NOT_CONFIGURED' ? 'smtp_unconfigured' : 'error',
          message:
            data.message ||
            'We could not submit your enquiry right now. Please connect on WhatsApp.',
        });
      }
    } catch {
      setSubmitResult({
        type: 'error',
        message:
          'Unable to reach the server right now. Please connect directly on WhatsApp or call +91 9919833592.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappFallbackUrl = buildWhatsAppUrl(
    buildEnquiryWhatsAppMessage({
      fullName: form.fullName,
      mobileNumber: form.mobileNumber,
      serviceRequired: form.serviceRequired,
      projectLocation: form.projectLocation,
      estimatedBudget: form.estimatedBudget,
      message: form.message,
    }),
  );

  const inputBase =
    'w-full rounded-xl border border-[#C9CCD2] dark:border-white/20 bg-white dark:bg-[#0E1015] px-4 py-3 text-sm text-[#0B0B0F] dark:text-white placeholder:text-[#2F3033]/55 dark:placeholder:text-[#9CA3AF] focus:border-[#0B0B0F] dark:focus:border-[var(--brand-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-accent)]/30 transition-colors';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 rounded-[24px] p-6 sm:p-8 shadow-[0_14px_38px_-22px_rgba(11,11,15,0.16)] space-y-5"
    >
      {/* Honeypot trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Company Website</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.companyWebsite}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, companyWebsite: e.target.value }))
          }
        />
      </div>

      <div
        className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-5`}
      >
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-[#0B0B0F] dark:text-white mb-1.5"
          >
            Full Name <span className="text-red-600 dark:text-red-400">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            placeholder="Your full name"
            value={form.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            className={inputBase}
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-red-700 dark:text-red-400">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="mobileNumber"
            className="block text-sm font-medium text-[#0B0B0F] dark:text-white mb-1.5"
          >
            Mobile Number <span className="text-red-600 dark:text-red-400">*</span>
          </label>
          <input
            id="mobileNumber"
            name="mobileNumber"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            placeholder="+91 98XXXXXXXX"
            value={form.mobileNumber}
            onChange={(e) => updateField('mobileNumber', e.target.value)}
            className={`${inputBase} tabular-nums`}
          />
          {fieldErrors.mobileNumber && (
            <p className="mt-1 text-xs text-red-700 dark:text-red-400">
              {fieldErrors.mobileNumber}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-[#0B0B0F] dark:text-white mb-1.5"
          >
            Email Address{' '}
            <span className="text-[#2F3033]/70 dark:text-[#9CA3AF]">(Optional)</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Optional: you@example.com"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            className={inputBase}
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-red-700 dark:text-red-400">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="serviceRequired"
            className="block text-sm font-medium text-[#0B0B0F] dark:text-white mb-1.5"
          >
            Service Required <span className="text-red-600 dark:text-red-400">*</span>
          </label>
          <select
            id="serviceRequired"
            name="serviceRequired"
            required
            value={form.serviceRequired}
            onChange={(e) => updateField('serviceRequired', e.target.value)}
            className={inputBase}
          >
            {ENQUIRY_SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldErrors.serviceRequired && (
            <p className="mt-1 text-xs text-red-700 dark:text-red-400">
              {fieldErrors.serviceRequired}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="projectLocation"
            className="block text-sm font-medium text-[#0B0B0F] dark:text-white mb-1.5"
          >
            Project Location <span className="text-red-600 dark:text-red-400">*</span>
          </label>
          <input
            id="projectLocation"
            name="projectLocation"
            type="text"
            autoComplete="address-level2"
            required
            placeholder="e.g. Gomti Nagar, Lucknow"
            value={form.projectLocation}
            onChange={(e) => updateField('projectLocation', e.target.value)}
            className={inputBase}
          />
          {fieldErrors.projectLocation && (
            <p className="mt-1 text-xs text-red-700 dark:text-red-400">
              {fieldErrors.projectLocation}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="estimatedBudget"
            className="block text-sm font-medium text-[#0B0B0F] dark:text-white mb-1.5"
          >
            Estimated Budget <span className="text-[#2F3033]/70 dark:text-[#9CA3AF]">(Optional)</span>
          </label>
          <input
            id="estimatedBudget"
            name="estimatedBudget"
            type="text"
            placeholder="Optional: e.g. Depends on scope"
            value={form.estimatedBudget}
            onChange={(e) => updateField('estimatedBudget', e.target.value)}
            className={inputBase}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-[#0B0B0F] dark:text-white mb-1.5"
        >
          Project Details / Message{' '}
          <span className="text-[#2F3033]/70 dark:text-[#9CA3AF]">(Optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Optional: share plot size, construction, renovation, interior, or real estate requirement..."
          value={form.message}
          onChange={(e) => updateField('message', e.target.value)}
          className={inputBase}
        />
        {fieldErrors.message && (
          <p className="mt-1 text-xs text-red-700 dark:text-red-400">{fieldErrors.message}</p>
        )}
      </div>

      {submitResult && (
        <div
          role="status"
          className={`rounded-2xl border p-4 text-sm ${
            submitResult.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100'
              : 'bg-[var(--brand-accent-soft)] border-[var(--brand-accent)] text-[#0B0B0F] dark:text-white'
          }`}
        >
          <div className="flex items-start gap-3">
            {submitResult.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-[#0B0B0F] dark:text-white shrink-0 mt-0.5" />
            )}
            <div className="space-y-2.5">
              <p className="font-medium leading-relaxed">
                {submitResult.message}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={whatsappFallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', {
                      location: 'contact_form_followup',
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#1F9D55] hover:bg-[#198346] text-white text-xs font-semibold px-4 py-2 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Send Details via WhatsApp</span>
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  onClick={() =>
                    trackEvent('phone_click', {
                      location: 'contact_form_followup',
                    })
                  }
                  className="text-xs font-semibold text-[#0B0B0F] dark:text-white underline underline-offset-4"
                >
                  Call {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="btn-pill btn-pill--dark btn-pill--lg disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Submit Enquiry</span>
            </>
          )}
        </button>

        <a
          href={whatsappFallbackUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent('whatsapp_click', { location: 'contact_form_direct' })
          }
          className="btn-pill btn-pill--outline btn-pill--lg hover:border-[#1F9D55] hover:bg-[#1F9D55]"
        >
          <WhatsAppIcon className="w-4 h-4 text-[#1F9D55]" />
          <span>Or Send via WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
