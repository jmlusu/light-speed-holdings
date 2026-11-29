import React, { useCallback, useRef, useState } from 'react';
import { Send, CheckCircle2, Mail } from 'lucide-react';
import { useTurnstile } from '../hooks/useTurnstile';
import { ENQUIRY_RESPONSE_COPY, ENQUIRY_GENERIC_ERROR, enquiryPayload } from '../lib/enquiry';
import { trackJourneyEvent } from '../hooks/useJourneyEvents';

interface NewsletterSignupProps {
  theme: 'light' | 'dark';
  id?: string;
}

/**
 * Newsletter lead capture. Posts to /api/enquiry with form: contact and
 * enquiryType: Newsletter subscription so the edge Turnstile action stays
 * within EXPECTED_ACTIONS (contact | briefing).
 */
export const NewsletterSignup: React.FC<NewsletterSignupProps> = ({ theme, id }) => {
  const isLight = theme === 'light';
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const startedRef = useRef(false);
  const { containerRef, siteKey, reset } = useTurnstile(
    'contact',
    useCallback((token: string) => setTurnstileToken(token), [])
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!startedRef.current) {
      startedRef.current = true;
      trackJourneyEvent({ eventType: 'newsletter_started', journeyStage: 'conversion' });
    }
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          enquiryPayload(
            {
              form: 'contact',
              name: formData.name,
              organization: 'Newsletter subscriber',
              email: formData.email,
              enquiryType: 'Newsletter subscription',
              message: 'Opted in to LightSpeed newsletter updates.'
            },
            turnstileToken,
            honeypot
          )
        )
      });
      if (res.status === 201) {
        setSubmitted(true);
        trackJourneyEvent({ eventType: 'newsletter_completed', journeyStage: 'conversion' });
      } else {
        const data = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
        setSubmitError(data?.error?.message ?? ENQUIRY_GENERIC_ERROR);
      }
    } catch {
      setSubmitError(ENQUIRY_GENERIC_ERROR);
    } finally {
      setSubmitting(false);
      reset();
    }
  };

  if (submitted) {
    return (
      <section
        id={id}
        aria-labelledby={id ? `${id}-heading` : undefined}
        className={`px-6 lg:px-12 max-w-7xl mx-auto w-full py-12 sm:py-16 ${
          isLight ? 'text-ls-navy' : 'text-ls-white'
        }`}
      >
        <div className="flex items-start gap-5 rounded-3xl border-l-2 border-ls-cyan bg-ls-cyan/10 p-8 sm:p-10">
          <CheckCircle2 className="mt-0.5 w-6 h-6 shrink-0 text-ls-cyan" aria-hidden="true" />
          <div>
            <h2
              id={id ? `${id}-heading` : undefined}
              className="font-display text-xl sm:text-2xl font-bold tracking-tight"
            >
              You are on the list
            </h2>
            <p className={`mt-2 text-sm sm:text-base leading-relaxed ${isLight ? 'text-ls-grey-dark' : 'text-ls-grey-light-text'}`}>
              We will send evidence-led updates on agentic AI governance and AI-native transformation.
              No noise.
            </p>
            <p className={`mt-3 text-xs leading-relaxed ${isLight ? 'text-ls-grey-dark' : 'text-ls-grey-light-text'}`}>
              One confirmation step remains: we verify your email address before the first issue goes
              out. Double opt-in, nothing arrives unconfirmed. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-heading` : undefined}
      className={`px-6 lg:px-12 max-w-7xl mx-auto w-full py-12 sm:py-16 ${
        isLight ? 'text-ls-navy' : 'text-ls-white'
      }`}
    >
      <div className="rounded-3xl bg-ls-navy px-8 sm:px-14 py-12 sm:py-16 text-ls-white">
        <div className="max-w-2xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 font-body text-[11px] font-bold uppercase tracking-widest text-ls-red-bright">
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>NEWSLETTER</span>
          </div>
          <h2 id={id ? `${id}-heading` : undefined} className="mt-5 font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
            Stay Ahead of the Canon
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-ls-grey-light-text">
            Research notes, governance frameworks, and operating updates, written for boards, not engineers.
          </p>

          <form onSubmit={handleSubmit} className="mt-9 space-y-4 text-left max-w-lg mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-[11px] font-bold tracking-widest text-ls-grey-light-text mb-1.5">
                  NAME
                </span>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => setFormData((f) => ({ ...f, name: e.target.value }))}
                  className="w-full rounded-lg border border-ls-white/10 bg-ls-white/5 px-4 py-3 text-sm text-ls-white placeholder:text-ls-grey-light-text/70 focus:outline-none focus:ring-1 focus:ring-ls-cyan"
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="block text-[11px] font-bold tracking-widest text-ls-grey-light-text mb-1.5">
                  EMAIL
                </span>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={(e) => setFormData((f) => ({ ...f, email: e.target.value }))}
                  className="w-full rounded-lg border border-ls-white/10 bg-ls-white/5 px-4 py-3 text-sm text-ls-white placeholder:text-ls-grey-light-text/70 focus:outline-none focus:ring-1 focus:ring-ls-cyan"
                  placeholder="you@company.com"
                />
              </label>
            </div>

            <div className="sr-only" aria-hidden="true">
              <label>
                Website
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </label>
            </div>
            <div ref={containerRef} className="scale-90 origin-left" />

            {submitError && (
              <p role="alert" className="text-xs text-ls-red font-medium">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || Boolean(siteKey && !turnstileToken)}
              className="btn-milled btn-milled-primary inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ls-red px-6 py-2.5 text-[11px] font-bold uppercase tracking-wider text-ls-white transition-colors hover:bg-ls-red/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ls-cyan focus-visible:outline-offset-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'Subscribing…' : 'Subscribe'}
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <p className="text-center text-[11px] text-ls-grey-light-text">
              {ENQUIRY_RESPONSE_COPY} Unsubscribe anytime.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSignup;
