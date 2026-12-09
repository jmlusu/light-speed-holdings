import React from 'react';
import { humanAuthorityStatement } from '../data/shipped/company';

interface PhilosophySectionProps {
  theme: 'light' | 'dark';
}

const PRINCIPLES = [
  {
    title: 'Human intent sets the boundary',
    body:
      'The Human CEO owns operational intent and final decision authority. Scope, risk appetite and escalation paths are written down before an agent runs.',
  },
  {
    title: 'Agents execute inside it',
    body:
      'Every agent action operates within human-set boundaries and permission scope. Autonomy is delegated, never assumed, and never a substitute for accountability.',
  },
  {
    title: 'Evidence decides what scales',
    body:
      'No client-facing deliverable ships without human sign-off. Governance is not a brake on adoption — it is the precondition that makes adoption safe and durable.',
  },
];

/**
 * Philosophy as an editorial spread: the governing principle stated verbatim,
 * the Calm Intelligence argument, three operating commitments, and the
 * philosophy triptych as the section's single image.
 *
 * "AI executes. Humans decide." is rendered from `humanAuthorityStatement`
 * rather than retyped, so it cannot drift from the canonical wording.
 */
export const PhilosophySection: React.FC<PhilosophySectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const bodyText = isLight ? 'text-ls-grey-ink' : 'text-slate-300';
  const headingInk = isLight ? 'text-ls-navy' : 'text-white';
  const cardBorder = isLight ? 'border-ls-navy/10' : 'border-white/10';
  const accentInk = isLight ? 'text-ls-red-ink' : 'text-ls-red-bright';

  return (
    <section
      className={`px-6 lg:px-12 py-20 lg:py-28 w-full overflow-hidden ${
        isLight ? 'bg-ls-grey-light text-ls-navy' : 'bg-ls-navy-secondary text-white'
      }`}
      aria-label="Philosophy"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <figure className="relative overflow-hidden aspect-[4/3]">
            <img
              src="/assets/images/philosophy_triptych_clean_1793818099752.avif"
              alt="Abstract triptych of three architectural panels — decorative imagery"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <figcaption
              className={`absolute bottom-0 left-0 right-0 px-4 py-3 text-[10px] font-bold tracking-[0.22em] uppercase ${
                isLight ? 'bg-ls-grey-light text-ls-navy/70' : 'bg-ls-navy-secondary text-white/70'
              }`}
            >
              Intent · Execution · Accountability
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-7 space-y-8">
          <span className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] ${accentInk}`}>
            <span className="w-2 h-2 bg-ls-red" aria-hidden="true" />
            Philosophy
          </span>

          <h2
            id="hp-philosophy-title"
            className={`text-4xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.95] font-display ${headingInk}`}
          >
            Calm Intelligence
          </h2>

          <blockquote className="border-l-2 border-ls-red pl-5 sm:pl-6">
            <p className={`text-2xl md:text-3xl font-bold tracking-[-0.02em] leading-tight font-display ${headingInk}`}>
              “{humanAuthorityStatement}”
            </p>
            <cite className={`mt-3 block text-[10px] font-bold tracking-[0.24em] uppercase not-italic ${accentInk}`}>
              The governing principle
            </cite>
          </blockquote>

          <p className="text-base md:text-lg leading-relaxed">
            Calm Intelligence is our operating philosophy: capability that is deliberate, bounded
            and legible rather than fast and opaque. Autonomy is granted in writing, scoped to a
            role, and revocable. The result is AI that can be trusted in regulated,
            high-consequence work — from Malawi to SADC and beyond.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
            {PRINCIPLES.map((principle) => (
              <div key={principle.title} className={`border-t pt-4 ${cardBorder}`}>
                <h3 className={`text-sm font-bold leading-snug ${headingInk}`}>{principle.title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${bodyText}`}>{principle.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
