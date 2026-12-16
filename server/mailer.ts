import nodemailer from 'nodemailer';

export interface EnquiryPayload {
  fullName: string;
  mobileNumber: string;
  email?: string;
  serviceRequired: string;
  projectLocation: string;
  estimatedBudget?: string;
  message?: string;
}

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim() &&
      process.env.CONTACT_EMAIL?.trim(),
  );
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendEnquiryEmail(payload: EnquiryPayload): Promise<void> {
  const port = Number(process.env.SMTP_PORT || '587');
  const secure = port === 465;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST!.trim(),
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER!.trim(),
      pass: process.env.SMTP_PASS!.trim(),
    },
  });

  const fromAddress =
    process.env.EMAIL_FROM?.trim() || process.env.SMTP_USER!.trim();
  const toAddress = process.env.CONTACT_EMAIL!.trim();

  const subject = `New Website Enquiry: ${payload.serviceRequired} (${payload.fullName})`;

  const textBody = [
    'VS Buildscape: New Customer Enquiry',
    '====================================',
    `Full Name: ${payload.fullName}`,
    `Mobile Number: +91 ${payload.mobileNumber}`,
    `Email Address: ${payload.email || 'Not provided'}`,
    `Service Required: ${payload.serviceRequired}`,
    `Project Location: ${payload.projectLocation}`,
    `Estimated Budget: ${payload.estimatedBudget || 'Not specified'}`,
    '',
    'Message:',
    payload.message || 'Not provided',
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #111318; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden;">
      <div style="background-color: #111318; color: #ffffff; padding: 20px 24px; border-bottom: 3px solid #FF7900;">
        <h2 style="margin: 0; font-size: 18px;">VS Buildscape: New Website Enquiry</h2>
        <p style="margin: 4px 0 0; font-size: 13px; color: #C5CBD2;">Building Your Dreams</p>
      </div>
      <div style="padding: 24px; background-color: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #6b7280; width: 160px;">Full Name</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(payload.fullName)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Mobile Number</td><td style="padding: 8px 0; font-weight: 600;">+91 ${escapeHtml(payload.mobileNumber)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Email Address</td><td style="padding: 8px 0;">${escapeHtml(payload.email || 'Not provided')}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Service Required</td><td style="padding: 8px 0; color: #FF7900; font-weight: 600;">${escapeHtml(payload.serviceRequired)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Project Location</td><td style="padding: 8px 0;">${escapeHtml(payload.projectLocation)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Estimated Budget</td><td style="padding: 8px 0;">${escapeHtml(payload.estimatedBudget || 'Not specified')}</td></tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background-color: #F3F4F6; border-radius: 6px;">
          <p style="margin: 0 0 6px; font-size: 12px; color: #6b7280; text-transform: uppercase;">Project Details / Message</p>
          <p style="margin: 0; white-space: pre-wrap; line-height: 1.5;">${escapeHtml(payload.message || 'Not provided')}</p>
        </div>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: fromAddress,
    to: toAddress,
    ...(payload.email ? { replyTo: payload.email } : {}),
    subject,
    text: textBody,
    html: htmlBody,
  });
}
