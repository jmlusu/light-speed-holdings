import React from 'react';
import { companyIdentity } from '../data/shipped/company';

interface OurStorySectionProps {
  theme: 'light' | 'dark';
}

/**
 * Our Story — the central corporate narrative of the page.
 *
 * Five movements: the constraint LightSpeed was founded against, the
 * conviction behind AI-native building, the premise stated plainly, the
 * architecture that operationalises it, and the regional ambition. The
 * progression rail is read from `data/shipped/company.ts`. No milestones are
 * asserted because the repository documents none worth publishing.
 */
export const OurStorySection: React.FC<OurStorySectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const bodyText = isLight ? 'text-ls-grey-ink' : 'text-slate-300';
  const headingInk = isLight ? 'text-ls-navy' : 'text-white';
  const accentInk = isLight ? 'text-ls-red-ink' : 'text-ls-red-bright';
  const rule = isLight ? 'border-ls-navy/15' : 'border-white/15';

  return (
    <section
      id="our-story"
      className={`px-6 lg:px-12 py-20 lg:py-28 w-full overflow-hidden scroll-mt-28 ${
        isLight ? 'bg-ls-grey-light text-ls-navy' : 'bg-ls-navy-secondary text-white'
      }`}
      aria-label="Our Story"
    >
      <div className="max-w-7xl mx-auto space-y-14 lg:space-y-20">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-5">
            <span
              className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] ${accentInk}`}
            >
              <span className="w-2 h-2 bg-ls-red" aria-hidden="true" />
              Our Story
            </span>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.95] font-display">
              Intelligence, built in.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className={`text-base md:text-lg leading-relaxed ${bodyText}`}>
              The problem we started from, the conviction we built on, and the ambition we are
              building toward.
            </p>
          </div>
        </div>

        {/* The starting point and the conviction — with the cinematic plate */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className={`text-base md:text-lg leading-relaxed ${bodyText}`}>
              Founded in {companyIdentity.location} in {companyIdentity.foundedYear}, LightSpeed
              Holdings began from a practical observation: the organisations that need intelligent
              systems most — SMEs, NGOs, schools, clinics and cooperatives — are the ones an
              enterprise industry prices out of reach. The conditions here make it harder still:
              modest devices, intermittent connections, strict data-protection duties, and
              hard-earned scepticism about what AI actually delivers.
            </p>
            <p className={`text-base md:text-lg leading-relaxed ${bodyText}`}>
              So we started from a conviction rather than a product. Most organisations meet AI as
              a tool — a chat window with a budget. The durable gain comes when intelligence
              becomes part of the operating structure itself: software that owns defined work,
              inside boundaries set by people who remain accountable for it. That is what we mean
              by an AI-native company — not automation bolted onto an old business, but an
              operating model designed around intelligence from its first line.
            </p>
          </div>
          <div className="lg:col-span-5">
            <figure className="relative overflow-hidden aspect-[16/10]">
              <img
                src="/assets/images/hero_cinematic_landscape_day.avif"
                alt="Cinematic highway with cyan and red light trails winding through a mountain valley — decorative imagery"
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ls-navy/70 via-transparent to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute bottom-4 left-4 right-4 text-[10px] font-bold tracking-[0.24em] uppercase text-white">
                Malawi first. Prove it. Then the world.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* The premise */}
        <blockquote className="border-l-2 border-ls-red pl-6 sm:pl-8 max-w-4xl">
          <p
            className={`text-2xl md:text-4xl font-bold tracking-[-0.02em] leading-tight font-display ${headingInk}`}
          >
            LightSpeed does not advise on agentic operating models in the abstract — it operates
            one.
          </p>
          <cite
            className={`mt-4 block text-[10px] font-bold tracking-[0.24em] uppercase not-italic ${accentInk}`}
          >
            The premise we work from
          </cite>
        </blockquote>

        {/* The architecture and the ambition — with the progression rail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <span className={`block text-xs font-bold uppercase tracking-[0.28em] ${accentInk}`}>
              Geographic progression
            </span>
            <ol className="mt-5">
              {companyIdentity.geographicProgression.map((step, index) => (
                <li
                  key={step}
                  className={`flex items-baseline gap-5 border-t ${rule} py-5 last:border-b`}
                >
                  <span className={`text-[11px] font-bold tracking-[0.2em] ${accentInk}`}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`text-2xl md:text-3xl font-bold tracking-[-0.02em] font-display ${headingInk}`}
                  >
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 space-y-6">
            <p className={`text-base md:text-lg leading-relaxed ${bodyText}`}>
              So we built the company the way we build for clients. The AI Company Builder turns a
              written registry of roles into generated, role-bounded agents; HAOMTGV gives those
              agents a seven-layer constitution to operate inside; five approval tiers keep
              consequential work behind a human decision; and every action is written to an
              append-only audit trail sealed with SHA-256. The AI Venture Studio carries new ventures
              from thesis and validation through product build and launch on the same
              infrastructure, while Pharos — our research practice — tests the thinking in
              public. One operating model, proven on ourselves first.
            </p>
            <p className={`text-base md:text-lg leading-relaxed ${bodyText}`}>
              The ambition is deliberately regional. Malawi is the proving ground — the hardest
              conditions, and the ones we know best. Systems built here, for modest devices and
              weak connections, are systems that can work anywhere in the region. From there the
              path is written into the company&rsquo;s identity: Malawi, then SADC, then Africa.
              We are building for institutions that will be judged not on demonstrations, but on
              what they can sustain.
            </p>
            <p className={`pt-4 text-sm font-bold tracking-[0.18em] uppercase ${accentInk}`}>
              We believe the next generation of successful businesses will be built differently.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStorySection;
