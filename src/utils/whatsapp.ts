import { SITE_CONFIG } from '../data/siteConfig';

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello VS Buildscape, I would like to request a free consultation and discuss my property requirements.';

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = customMessage?.trim() || DEFAULT_WHATSAPP_MESSAGE;
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}

export function buildEnquiryWhatsAppMessage(fields: {
  fullName?: string;
  mobileNumber?: string;
  serviceRequired?: string;
  projectLocation?: string;
  estimatedBudget?: string;
  message?: string;
}): string {
  const lines = [
    'Hello VS Buildscape, I would like to discuss a project enquiry:',
    fields.fullName ? `Name: ${fields.fullName}` : '',
    fields.mobileNumber ? `Mobile: ${fields.mobileNumber}` : '',
    fields.serviceRequired ? `Service: ${fields.serviceRequired}` : '',
    fields.projectLocation ? `Location: ${fields.projectLocation}` : '',
    fields.estimatedBudget ? `Estimated Budget: ${fields.estimatedBudget}` : '',
    fields.message ? `Details: ${fields.message}` : '',
  ].filter(Boolean);

  return lines.join('\n');
}
