import { useState, type FormEvent } from 'react';
import { AlertCircle, ArrowUpRight, Check, CheckCircle2, Copy, Download, Loader2 } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { SectionHeader } from './SectionHeader';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error' | 'mailto';
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject line.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be restricted in non-HTTPS contexts
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (FORMSPREE_ENDPOINT && FORMSPREE_ENDPOINT.trim().length > 0) {
      setSubmitting(true);
      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Request failed');
        setFeedback({
          type: 'success',
          message: 'Your message was sent successfully. I will reply soon.',
        });
        setForm({ name: '', email: '', subject: '', message: '' });
      } catch {
        setFeedback({
          type: 'error',
          message:
            'Could not send via the configured endpoint. Please email me directly at ' +
            PROFILE.email +
            '.',
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Honest mailto fallback — never fakes a backend submission
    const subject = encodeURIComponent(form.subject.trim());
    const body = encodeURIComponent(
      `Hi Saketh,\n\n${form.message.trim()}\n\n—\nFrom: ${form.name.trim()}\nReply-to: ${form.email.trim()}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFeedback({
      type: 'mailto',
      message:
        'No backend mail endpoint is configured yet, so your email client was opened with your pre-filled draft to ' +
        PROFILE.email +
        '. Please press Send there to deliver it.',
    });
  };

  return (
    <section id="contact" className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          index="07"
          eyebrow="Get In Touch"
          title="Let's build"
          accentText="together."
          description="Open to internship conversations, software engineering collaborations, and learning opportunities."
        />

        {/* Monumental Direct Email Row */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#f4f2eb]/14 pb-8">
          <a
            href={`mailto:${PROFILE.email}`}
            className="link-underline break-all font-display text-[clamp(1.5rem,4.5vw,3.4rem)] font-medium tracking-[-0.03em] text-[#f4f2eb] transition-colors hover:text-[#d4ff32]"
          >
            {PROFILE.email}
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 border border-[#f4f2eb]/18 px-4 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#f4f2eb] transition-colors hover:border-[#d4ff32] hover:text-[#d4ff32]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#d4ff32]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-12 grid gap-14 lg:grid-cols-12">
          {/* Left Direct Channels & Socials */}
          <div className="space-y-8 lg:col-span-4">
            <dl className="border-t border-[#f4f2eb]/12">
              <div className="border-b border-[#f4f2eb]/10 py-4">
                <dt className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#66635b]">
                  Phone
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={PROFILE.phoneHref}
                    className="font-mono-tech text-sm text-[#f4f2eb] transition-colors hover:text-[#d4ff32]"
                  >
                    {PROFILE.phone}
                  </a>
                </dd>
              </div>
              <div className="border-b border-[#f4f2eb]/10 py-4">
                <dt className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#66635b]">
                  Location
                </dt>
                <dd className="mt-1.5 text-sm text-[#f4f2eb]">{PROFILE.location}</dd>
              </div>
            </dl>

            <div className="flex flex-col gap-3">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="external"
                className="group flex items-center justify-between border border-[#f4f2eb]/14 px-4 py-3.5 text-sm font-medium text-[#f4f2eb] transition-colors hover:border-[#d4ff32] hover:text-[#d4ff32]"
              >
                <span className="inline-flex items-center gap-3">
                  <FaLinkedinIn className="h-4 w-4" />
                  Connect on LinkedIn
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="external"
                className="group flex items-center justify-between border border-[#f4f2eb]/14 px-4 py-3.5 text-sm font-medium text-[#f4f2eb] transition-colors hover:border-[#d4ff32] hover:text-[#d4ff32]"
              >
                <span className="inline-flex items-center gap-3">
                  <FaGithub className="h-4 w-4" />
                  Follow on GitHub
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="group flex items-center justify-between border border-[#f4f2eb]/14 px-4 py-3.5 text-sm font-medium text-[#f4f2eb] transition-colors hover:border-[#d4ff32] hover:text-[#d4ff32]"
              >
                <span className="inline-flex items-center gap-3">
                  <Download className="h-4 w-4 text-[#d4ff32]" />
                  Download Resume (PDF)
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right Minimal Bottom-Border Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-8 lg:col-span-7 lg:col-start-6">
            <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#66635b]">
              <span>Direct Inquiry</span>
              <span>
                {FORMSPREE_ENDPOINT ? 'Backend endpoint active' : 'Email draft fallback'}
              </span>
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#98958b]"
                >
                  01 / Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className={`mt-2 w-full border-b bg-transparent py-3 text-[15px] text-[#f4f2eb] placeholder-[#66635b] transition-colors focus:outline-none ${
                    errors.name
                      ? 'border-rose-400'
                      : 'border-[#f4f2eb]/20 focus:border-[#d4ff32]'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1.5 font-mono-tech text-[11px] text-rose-300">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#98958b]"
                >
                  02 / Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className={`mt-2 w-full border-b bg-transparent py-3 text-[15px] text-[#f4f2eb] placeholder-[#66635b] transition-colors focus:outline-none ${
                    errors.email
                      ? 'border-rose-400'
                      : 'border-[#f4f2eb]/20 focus:border-[#d4ff32]'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1.5 font-mono-tech text-[11px] text-rose-300">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#98958b]"
              >
                03 / Subject *
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, subject: e.target.value }));
                  if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                }}
                placeholder="Internship / Collaboration / Say hello"
                aria-invalid={Boolean(errors.subject)}
                className={`mt-2 w-full border-b bg-transparent py-3 text-[15px] text-[#f4f2eb] placeholder-[#66635b] transition-colors focus:outline-none ${
                  errors.subject
                    ? 'border-rose-400'
                    : 'border-[#f4f2eb]/20 focus:border-[#d4ff32]'
                }`}
              />
              {errors.subject && (
                <p className="mt-1.5 font-mono-tech text-[11px] text-rose-300">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#98958b]"
              >
                04 / Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, message: e.target.value }));
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Tell me about the role, project, or idea..."
                aria-invalid={Boolean(errors.message)}
                className={`mt-2 w-full resize-none border-b bg-transparent py-3 text-[15px] text-[#f4f2eb] placeholder-[#66635b] transition-colors focus:outline-none ${
                  errors.message
                    ? 'border-rose-400'
                    : 'border-[#f4f2eb]/20 focus:border-[#d4ff32]'
                }`}
              />
              {errors.message && (
                <p className="mt-1.5 font-mono-tech text-[11px] text-rose-300">
                  {errors.message}
                </p>
              )}
            </div>

            {feedback && (
              <div
                role="status"
                className={`flex items-start gap-2.5 border p-4 text-xs leading-relaxed ${
                  feedback.type === 'error'
                    ? 'border-rose-400/40 bg-rose-500/10 text-rose-200'
                    : 'border-[#d4ff32]/40 bg-[#d4ff32]/10 text-[#f4f2eb]'
                }`}
              >
                {feedback.type === 'error' ? (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                ) : (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4ff32]" />
                )}
                <span>{feedback.message}</span>
              </div>
            )}

            <MagneticButton strength={0.3}>
              <button
                type="submit"
                disabled={submitting}
                className="group inline-flex items-center gap-2.5 bg-[#d4ff32] px-7 py-4 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0c0c0b] transition-colors hover:bg-[#e3ff6b] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>
                      {FORMSPREE_ENDPOINT ? 'Send Message' : 'Open Email Draft'}
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </>
                )}
              </button>
            </MagneticButton>
          </form>
        </div>
      </div>
    </section>
  );
}
