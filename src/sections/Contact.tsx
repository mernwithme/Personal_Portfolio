import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { Reveal, SectionHeader } from '../components/MotionPrimitives';
import { ResumeButton } from '../components/ResumeButton';
import { personalInfo } from '../data/portfolio';

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;
const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;

type FormStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'sent'; message: string }
  | { type: 'fallback'; mailtoHref: string; message: string }
  | { type: 'error'; message: string };

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<FormStatus>({ type: 'idle' });
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const buildMailtoHref = () => {
    const subject = formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`;
    const body = [
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      '',
      formData.message.trim(),
    ].join('\n');

    return `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      setStatus({
        type: 'error',
        message: 'Please fill out your name, email, subject, and message.',
      });
      return;
    }

    setStatus({ type: 'submitting' });
    try {
      if (FORMSPREE_ENDPOINT) {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formData),
        });
        if (!res.ok) {
          throw new Error('Formspree delivery failed.');
        }
        setStatus({
          type: 'sent',
          message: `Message delivered to ${personalInfo.email}. Thank you for reaching out.`,
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
        return;
      }

      if (WEB3FORMS_KEY) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message: formData.message,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data?.success) {
          throw new Error('Web3Forms delivery failed.');
        }
        setStatus({
          type: 'sent',
          message: `Message delivered to ${personalInfo.email}. Thank you for reaching out.`,
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
        return;
      }

      // Default: Vercel Serverless / local dev /api/contact backed by Gmail SMTP
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      });

      const contentType = res.headers.get('content-type') || '';
      const data = contentType.includes('application/json') ? await res.json() : null;

      if (res.ok && data?.ok) {
        setStatus({
          type: 'sent',
          message: data.message || `Your message has been delivered to ${personalInfo.email}.`,
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
        return;
      }

      if (res.status === 400 && data?.message) {
        setStatus({ type: 'error', message: data.message });
        return;
      }

      const mailtoHref = buildMailtoHref();
      setStatus({
        type: 'fallback',
        mailtoHref,
        message:
          data?.message ||
          'Direct email delivery is not configured on this server yet. Use the pre-filled email draft below to send directly.',
      });
    } catch {
      const mailtoHref = buildMailtoHref();
      setStatus({
        type: 'fallback',
        mailtoHref,
        message:
          'Unable to reach the email delivery endpoint right now. Please use the pre-filled email draft below.',
      });
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="06"
            eyebrow="Contact"
            title="Have an opportunity or an interesting project? Let's connect."
            subtitle="Open to Full Stack Developer, MERN Stack Developer, and Software Engineering roles."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left column: Direct contact methods + Resume */}
          <Reveal className="lg:col-span-5 space-y-4">
            <div className="hover-card rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="p-2.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--accent)] shrink-0">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] block">
                    Email
                  </span>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors truncate block"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(personalInfo.email, 'email')}
                aria-label="Copy email address"
                title="Copy email address"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors shrink-0 cursor-pointer"
              >
                {copiedField === 'email' ? (
                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            <div className="hover-card rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="p-2.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--accent)] shrink-0">
                  <Phone className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] block">
                    Phone
                  </span>
                  <a
                    href={personalInfo.phoneHref}
                    className="text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors block"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(personalInfo.phone, 'phone')}
                aria-label="Copy phone number"
                title="Copy phone number"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors shrink-0 cursor-pointer"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-card rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex items-center justify-between gap-2 hover:border-[var(--accent)] group"
              >
                <div className="flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-[var(--accent)]" />
                  <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                    LinkedIn
                  </span>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors" />
              </a>

              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-card rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex items-center justify-between gap-2 hover:border-[var(--accent)] group"
              >
                <div className="flex items-center gap-2.5">
                  <Github className="h-4 w-4 text-[var(--accent)]" />
                  <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                    GitHub
                  </span>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors" />
              </a>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] block">
                  Curriculum Vitae
                </span>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                  Download the PDF copy of my resume for role details and academic background.
                </p>
              </div>
              <ResumeButton variant="secondary" />
            </div>
          </Reveal>

          {/* Right column: Contact form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
                <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  Send a Message
                </h3>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  Delivers to {personalInfo.email}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Recruiter or Hiring Manager"
                    className="w-full h-11 px-3.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="w-full h-11 px-3.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                  placeholder="Full Stack Developer Opportunity / Project Inquiry"
                  className="w-full h-11 px-3.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Share role details, team context, or project scope..."
                  className="w-full p-3.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none resize-y"
                />
              </div>

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-md border border-red-500/30 bg-red-500/10 p-3.5 text-xs sm:text-sm text-red-700 dark:text-red-300"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'sent' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs sm:text-sm text-emerald-800 dark:text-emerald-300"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'fallback' && (
                <div
                  role="status"
                  className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-4 space-y-3"
                >
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {status.message}
                  </p>
                  <a
                    href={status.mailtoHref}
                    className="hover-btn inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[var(--accent)] text-xs sm:text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Open Pre-filled Email Draft</span>
                  </a>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="hover-btn inline-flex items-center justify-center gap-2 h-11 px-5 rounded-md bg-[var(--accent)] text-sm font-medium text-white hover:bg-[var(--accent-hover)] cursor-pointer disabled:opacity-60"
                >
                  <Send className="h-4 w-4 hover-icon-shift" />
                  <span>{status.type === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </button>
                <span className="text-xs text-[var(--text-muted)]">
                  Replies to {personalInfo.email}
                </span>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
