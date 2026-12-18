import React, { useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy, Mail, Send, User } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const ContactSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validateClient = (): FormErrors => {
    const errors: FormErrors = {};
    const name = form.fullName.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (name.length < 2 || name.length > 100) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (subject.length < 3 || subject.length > 150) {
      errors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (message.length < 10 || message.length > 3000) {
      errors.message = 'Please write a message of at least 10 characters.';
    }
    return errors;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitStatus(null);

    const errors = validateClient();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: FormErrors;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setSubmitStatus({
          type: 'error',
          text:
            payload.error ||
            'Unable to send your message right now. Please try emailing directly.',
        });
        return;
      }

      setSubmitStatus({
        type: 'success',
        text: payload.message || 'Your message has been sent successfully.',
      });
      setForm({ fullName: '', email: '', subject: '', message: '' });
      setFieldErrors({});
    } catch {
      setSubmitStatus({
        type: 'error',
        text: 'Network error while sending your message. Please try again or use direct email.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-medium text-violet-300">Get in Touch</p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Contact Madhu G C
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
            Open to internships, academic collaborations, data analytics discussions, and entry-level opportunities in data science and software development.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Contact Card (Name & Email only, strictly no location/address) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="font-display text-xl font-semibold text-white">
                Direct Contact
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Reach out directly via email or send a message using the inquiry form.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                    <User className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Name</p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {PORTFOLIO_PROFILE.name}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-300">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-slate-400">Email</p>
                    <a
                      href={`mailto:${PORTFOLIO_PROFILE.email}`}
                      className="mt-0.5 block truncate text-sm font-semibold text-emerald-300 transition-colors hover:text-emerald-200"
                    >
                      {PORTFOLIO_PROFILE.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/8 pt-6">
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-200 border border-emerald-400/30 transition-colors hover:bg-emerald-500/25"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Email Client</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/12 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, fullName: e.target.value }));
                      if (fieldErrors.fullName) {
                        setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
                      }
                    }}
                    placeholder="Your full name"
                    className="mt-2 block w-full rounded-lg border border-white/12 bg-[#0B0912]/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-violet-400 focus:outline-none"
                  />
                  {fieldErrors.fullName && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-300">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (fieldErrors.email) {
                        setFieldErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="you@example.com"
                    className="mt-2 block w-full rounded-lg border border-white/12 bg-[#0B0912]/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-violet-400 focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-300">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, subject: e.target.value }));
                    if (fieldErrors.subject) {
                      setFieldErrors((prev) => ({ ...prev, subject: undefined }));
                    }
                  }}
                  placeholder="Opportunity, collaboration, or project inquiry"
                  className="mt-2 block w-full rounded-lg border border-white/12 bg-[#0B0912]/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-violet-400 focus:outline-none"
                />
                {fieldErrors.subject && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-300">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (fieldErrors.message) {
                      setFieldErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder="Write your message..."
                  className="mt-2 block w-full resize-y rounded-lg border border-white/12 bg-[#0B0912]/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-violet-400 focus:outline-none"
                />
                {fieldErrors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-300">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {submitStatus && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-lg border p-3.5 text-sm ${
                    submitStatus.type === 'success'
                      ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                      : 'border-rose-400/35 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  {submitStatus.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
                  )}
                  <span>{submitStatus.text}</span>
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
