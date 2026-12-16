import { SITE_CONFIG } from '../data/siteConfig';

export type AnalyticsEventName =
  | 'whatsapp_click'
  | 'phone_click'
  | 'email_click'
  | 'social_click'
  | 'contact_form_submit_success'
  | 'service_enquiry_cta_click'
  | 'consultation_cta_click'
  | 'save_vcard_click'
  | 'share_card_click'
  | 'chatbot_open'
  | 'theme_color_change'
  | 'scroll_to_top';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
    fbq?: (...args: unknown[]) => void;
  }
}

let initialized = false;

export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  const { ga4Id, gtmId, metaPixelId } = SITE_CONFIG.analytics;

  if (gtmId) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.appendChild(script);
  }

  if (ga4Id) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push({ args });
    };
    window.gtag('js', new Date());
    window.gtag('config', ga4Id);
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
    document.head.appendChild(script);
  }

  if (metaPixelId) {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
    window.fbq?.('init', metaPixelId);
    window.fbq?.('track', 'PageView');
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | undefined> = {},
): void {
  if (typeof window === 'undefined') return;

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params });
  }

  if (typeof window.fbq === 'function') {
    if (eventName === 'contact_form_submit_success') {
      window.fbq('track', 'Lead', params);
    } else {
      window.fbq('trackCustom', eventName, params);
    }
  }
}
