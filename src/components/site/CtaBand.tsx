import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../Reveal';
import { CTAS } from '../../data/ctas';
import { ENQUIRY_RESPONSE_COPY } from '../../lib/enquiry';
import { trackJourneyEvent } from '../../hooks/useJourneyEvents';

interface CtaBandProps {
  theme: 'light' | 'dark';
  title?: string;
  text?: string;
  ctaLabel?: string;
  ctaTo?: string;
  id?: string;
  onRequestBriefing?: (summary?: string) => void;
  ctaLevel?: 'primary' | 'secondary' | 'lowFriction';
}

/**
 * Closing CTA band used at the bottom of interior pages. Default copy points
 * at the "Start a Conversation" entry; override per page when a specific CTA
 * (e.g. "Explore AI Company Builder") carries more weight.
 */
export const CtaBand: React.FC<CtaBandProps> = ({
  theme,
  title = CTAS.primary.label,
  text = 'Tell us where your organisation stands today. We will tell you whether we can help and what you need to start.',
  ctaLabel = CTAS.primary.label,
  ctaTo = CTAS.primary.to,
  id,
  onRequestBriefing,
  ctaLevel = 'primary',
}) => {
  const isLight = theme === 'light';
  const ctaClasses = {
    primary:
      'btn-milled btn-milled-primary inline-flex items-center justify-center gap-2 rounded-lg bg-ls-red px-6 py-2.5 text-[11px] font-bold uppercase tracking-wider text-ls-white transition-colors hover:bg-ls-red/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ls-cyan focus-visible:outline-offset-2 cursor-pointer',
    secondary: `btn-milled btn-milled-secondary inline-flex items-center justify-center gap-2 rounded-lg border px-6 py-2.5 text-[11px] font-bold uppercase tracking-wider transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ls-cyan focus-visible:outline-offset-2 cursor-pointer ${
      isLight ? 'border-ls-navy/20 text-ls-navy hover:bg-ls-navy/5' : 'border-ls-white/25 text-ls-white hover:bg-ls-white/10'
    }`,
    lowFriction:
      'btn-milled inline-flex items-center justify-center gap-2 rounded-lg bg-ls-cyan/10 px-5 py-2 text-[11px] font-bold uppercase tracking-wider text-ls-cyan transition-colors hover:bg-ls-cyan/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ls-cyan focus-visible:outline-offset-2 cursor-pointer',
  }[ctaLevel];

  const trackCta = (): void => {
    trackJourneyEvent({
      eventType: 'cta_clicked',
      cta: ctaLabel,
      journeyStage: 'intent',
      metadata: onRequestBriefing ? { target: 'briefing' } : { to: ctaTo },
    });
  };

  return (
    <section
      id={id}
      aria-label="Call to action"
      className="px-6 lg:px-12 pt-20 sm:pt-24 pb-24 sm:pb-32 max-w-7xl mx-auto w-full"
    >
      <Reveal>
        <div
          className={`relative overflow-hidden rounded-3xl px-8 sm:px-16 py-14 sm:py-20 text-center ring-1 ${
            isLight
              ? 'bg-ls-white text-ls-navy ring-ls-navy/5'
              : 'bg-ls-navy text-ls-white ring-ls-white/10'
          }`}
        >
          {/* Subtle Architectural Visual Overlay */}
          <div className="absolute inset-0 pointer-events-none select-none opacity-20 dark:opacity-25 z-0">
            <img
              src="/assets/images/pharos_cta_pure_1793817814419.avif"
              alt="Architectural visualization of research-to-enterprise bridge"
              className="w-full h-full object-cover object-center filter saturate-110"
              loading="lazy"
            />
            <div className={`absolute inset-0 ${
              isLight
                ? 'bg-gradient-to-t from-white via-white/85 to-white/95'
                : 'bg-gradient-to-t from-[#070A40] via-[#070A40]/80 to-[#070A40]/90'
            }`} />
          </div>

          <div className="relative z-10 mx-auto max-w-2xl">
            <span className={`block font-body text-[11px] font-bold uppercase tracking-widest ${
              isLight ? 'text-ls-red-ink' : 'text-ls-red-bright'
            }`}>
              THE NEXT STEP
            </span>
            <h2 className="mt-5 font-display text-3xl sm:text-5xl font-bold tracking-tight leading-tight">{title}</h2>
            <p className={`mt-5 text-base sm:text-lg leading-relaxed ${
              isLight ? 'text-ls-grey-ink' : 'text-ls-grey-light-text'
            }`}>
              {text}
            </p>
            <div className="mt-9">
              {onRequestBriefing ? (
                <button
                  type="button"
                  onClick={() => {
                    trackCta();
                    onRequestBriefing(ctaLabel);
                  }}
                  className={ctaClasses}
                >
                  {ctaLabel}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              ) : (
                <Link
                  to={ctaTo}
                  className={ctaClasses}
                  onClick={trackCta}
                >
                  {ctaLabel}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              )}
              <p className={`mt-4 font-body text-xs ${
                isLight ? 'text-ls-grey-dark' : 'text-ls-grey-light-text'
              }`}>
                {ENQUIRY_RESPONSE_COPY}
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default CtaBand;
