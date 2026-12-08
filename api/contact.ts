import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactEnv {
  GMAIL_USER?: string;
  GMAIL_APP_PASSWORD?: string;
  CONTACT_TO_EMAIL?: string;
}

export interface ContactResult {
  status: number;
  body: {
    ok: boolean;
    configured?: boolean;
    message: string;
  };
}

const DEFAULT_RECIPIENT = 'nithishkumar6442@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export async function processContactSubmission(
  rawPayload: Partial<ContactPayload> | null | undefined,
  env: ContactEnv
): Promise<ContactResult> {
  const name = typeof rawPayload?.name === 'string' ? rawPayload.name.trim() : '';
  const email = typeof rawPayload?.email === 'string' ? rawPayload.email.trim() : '';
  const subject = typeof rawPayload?.subject === 'string' ? rawPayload.subject.trim() : '';
  const message = typeof rawPayload?.message === 'string' ? rawPayload.message.trim() : '';

  if (!name || !email || !subject || !message) {
    return {
      status: 400,
      body: {
        ok: false,
        message: 'All fields (name, email, subject, message) are required.',
      },
    };
  }

  if (!EMAIL_REGEX.test(email)) {
    return {
      status: 400,
      body: {
        ok: false,
        message: 'Please provide a valid email address.',
      },
    };
  }

  if (name.length > 120 || email.length > 200 || subject.length > 200 || message.length > 5000) {
    return {
      status: 400,
      body: {
        ok: false,
        message: 'One or more fields exceed the maximum allowed length.',
      },
    };
  }

  const gmailUser = env.GMAIL_USER?.trim();
  const gmailPass = env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '').trim();
  const recipient = env.CONTACT_TO_EMAIL?.trim() || gmailUser || DEFAULT_RECIPIENT;

  if (!gmailUser || !gmailPass) {
    return {
      status: 503,
      body: {
        ok: false,
        configured: false,
        message:
          'Server SMTP delivery is not configured yet (set GMAIL_USER and GMAIL_APP_PASSWORD in .env or Vercel).',
      },
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

    await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: recipient,
      replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
      subject: `[Portfolio] ${subject}`,
      text: [
        'New portfolio contact message',
        '-----------------------------',
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        '',
        message,
      ].join('\n'),
      html: `
        <div style="font-family: Inter, Arial, sans-serif; color: #141413; max-width: 600px; line-height: 1.6;">
          <h2 style="margin: 0 0 12px; font-size: 18px; border-bottom: 1px solid #e3e0d7; padding-bottom: 8px;">
            New Portfolio Contact Inquiry
          </h2>
          <p style="margin: 6px 0;"><strong>Name:</strong> ${safeName}</p>
          <p style="margin: 6px 0;"><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
          <p style="margin: 6px 0;"><strong>Subject:</strong> ${safeSubject}</p>
          <div style="margin-top: 16px; padding: 14px; background: #f7f6f2; border: 1px solid #e3e0d7; border-radius: 6px;">
            ${safeMessage}
          </div>
        </div>
      `,
    });

    return {
      status: 200,
      body: {
        ok: true,
        configured: true,
        message: `Your message has been delivered to ${recipient}.`,
      },
    };
  } catch (err) {
    console.error('Contact email delivery error:', err);
    return {
      status: 502,
      body: {
        ok: false,
        configured: true,
        message: 'Email delivery failed on the mail server. Please use the email draft fallback below.',
      },
    };
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, message: 'Method not allowed.' });
  }

  let payload: Partial<ContactPayload> | null = null;
  try {
    payload = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  } catch {
    return res.status(400).json({ ok: false, message: 'Invalid JSON request body.' });
  }

  const result = await processContactSubmission(payload, {
    GMAIL_USER: process.env.GMAIL_USER,
    GMAIL_APP_PASSWORD: process.env.GMAIL_APP_PASSWORD,
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
  });

  return res.status(result.status).json(result.body);
}
