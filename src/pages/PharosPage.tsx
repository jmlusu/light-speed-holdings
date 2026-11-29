import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface PharosPageProps {
  theme: 'light' | 'dark';
  onRequestBriefing?: (summary?: string) => void;
}

/**
 * Pharos Page — Thought-leadership and policy framework page.
 *
 * Structure (in order):
 * 1. Hero section: Dark navy background, headline "Pharos: Illuminating Governed Agentic AI in Africa",
 *    subheadline about being the thought-leadership practice, two CTA buttons
 * 2. "What is Pharos?" section: White background, centered max-width container,
 *    eyebrow "BEYOND THE COPILOT ERA", headline "What is Pharos?", two paragraphs
 * 3. "SADC Agentic AI Governance Framework" section: Dark navy background,
 *    headline "A Policy Framework for Autonomous Operations", subtitle "Status: Proposed & Iterating",
 *    three pillars in cards
 * 4. "Thought Leadership & Insights" section: Light gray background,
 *    headline "Evidence Before Assertion", featured article card
 * 5. CTA section: White background, headline "Shape the Future of Governed AI", two buttons
 */

export const PharosPage: React.FC<PharosPageProps> = ({ theme, onRequestBriefing }) => {
  const isLight = theme === 'light';
  const containerBg = isLight ? 'bg-ls-white text-ls-navy' : 'bg-ls-navy-dark text-white';
  const secondaryText = isLight ? 'text-ls-grey-dark' : 'text-slate-300';
  const mutedText = isLight ? 'text-ls-grey-dark/80' : 'text-slate-400';

  return (
    <div className={`relative min-h-screen ${containerBg}`}>
      {/* Hero Section — cinematic, image-led editorial opener */}
      <section className="relative overflow-hidden bg-ls-navy text-ls-white">
        <img
          src="/assets/images/pharos_ai_governance_1793514972204.avif"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center rounded-none"
        />
        <div className={`absolute inset-0 ${isLight ? 'bg-gradient-to-r from-[#070A40] via-[#070A40]/85 to-[#070A40]/35' : 'bg-gradient-to-r from-[#070A40] via-[#070A40]/90 to-[#070A40]/50'}`} aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070A40]/90 via-transparent to-transparent" aria-hidden="true" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-28 sm:py-40 relative z-10">
          <div className="max-w-4xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-8">
              <span className="w-8 h-px bg-ls-red" aria-hidden="true" />
              <span className="font-body font-bold text-[11px] sm:text-xs tracking-[0.22em] uppercase text-ls-red">
                THOUGHT LEADERSHIP & POLICY
              </span>
            </div>

            {/* H1 Headline */}
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] font-black tracking-[-0.035em] leading-[0.96] text-balance text-ls-white mb-8 animate-fade-in-up delay-100">
              Pharos: Illuminating Governed Agentic AI in Africa.
            </h1>

            {/* Subheadline */}
            <p className="max-w-2xl text-base sm:text-lg md:text-xl font-normal leading-relaxed text-slate-300 mb-10 animate-fade-in-up delay-200">
              The thought-leadership practice and policy engine of Lightspeed Holdings.
              Defining the standards for autonomous operations, human accountability,
              and contextual sovereignty in the SADC region.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2 animate-fade-in-up delay-500">
              {/* Primary CTA — Red background, white text */}
              <Link
                to="/pharos/framework"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-bold text-xs tracking-widest bg-ls-red hover:bg-ls-red-ink text-ls-white shadow-lg shadow-ls-red/20 transition-all cursor-pointer active:scale-[0.98]"
              >
                <span>Read the Framework</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </Link>

              {/* Secondary CTA — Transparent background, white border, white text */}
              <Link
                to="/pharos/partner"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-bold text-xs tracking-widest transition-all bg-transparent border border-white/60 text-white hover:bg-white/10 cursor-pointer active:scale-[0.98]"
              >
                <span>Partner with Pharos</span>
                <ArrowRight className="w-3 h-3 text-white" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What is Pharos? Section — editorial two-column statement */}
      <section className={`py-24 sm:py-32 px-6 lg:px-12 ${isLight ? 'bg-ls-white' : 'bg-ls-navy-dark'}`}>
        <div className="max-w-7xl mx-auto w-full grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-ls-red">
              <span className="w-2 h-2 rounded-full bg-ls-red" />
              <span>BEYOND THE COPILOT ERA</span>
            </div>
            <h2 className={`font-display text-3xl md:text-5xl font-bold tracking-tight leading-[1.05] mt-5 ${isLight ? 'text-ls-navy' : 'text-ls-white'}`}>
              What is Pharos?
            </h2>
          </div>

          <div className={`lg:col-span-8 space-y-7 max-w-3xl border-l lg:pl-10 ${isLight ? 'border-ls-red/30' : 'border-white/10'}`}>
            <p className={`text-lg leading-relaxed ${secondaryText}`}>
              Pharos is the intellectual engine of Lightspeed Holdings, dedicated to
              evidence-led thought leadership and policy development for agentic AI.
              We bridge the gap between cutting-edge research and practical governance,
              producing frameworks, briefs, and whitepapers that shape regional and
              global standards for autonomous operations.
            </p>

            <p className={`text-lg leading-relaxed ${secondaryText}`}>
              Unlike software upgrades, Pharos focuses on organizational design and
              governance architecture. We examine how enterprises can integrate AI
              agents into their operations while maintaining human accountability,
              ensuring cryptographic evidence and auditability, and respecting
              contextual sovereignty and data residency requirements across
              diverse regulatory landscapes.
            </p>
          </div>
        </div>
      </section>

      {/* SADC Agentic AI Governance Framework — an editorial ledger, not a card grid */}
      <section className={`py-24 sm:py-32 px-6 lg:px-12 ${isLight ? 'bg-ls-grey-light' : 'bg-ls-navy'}`}>
        <div className="max-w-7xl mx-auto w-full">
          <div className="max-w-3xl border-t-2 border-ls-red pt-6">
            <h2 className={`font-display text-3xl md:text-5xl font-bold tracking-tight leading-[1.05] ${isLight ? 'text-ls-navy' : 'text-ls-white'}`}>
              A Policy Framework for Autonomous Operations
            </h2>
            <p className={`text-base mt-4 ${mutedText}`}>
              Status: Proposed &amp; Iterating
            </p>
          </div>

          <div className="mt-12 max-w-5xl">
            {/* Pillar 1: Human Accountability by Design */}
            <div className={`grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-5 sm:gap-8 py-8 border-b ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}
              aria-label="Human Accountability by Design"
            >
              <div className="w-10 h-10 rounded-lg bg-ls-red/10 flex items-center justify-center shrink-0">
                <ArrowRight className="w-4 h-4 text-ls-red" />
              </div>
              <div className="max-w-3xl">
                <h3 className={`text-xl font-bold font-display ${isLight ? 'text-ls-navy' : 'text-ls-white'}`}>Human Accountability by Design</h3>
                <p className={`text-sm leading-relaxed mt-3 ${secondaryText}`}>Every agent action is bounded by explicit human decision authority. The five-tier approval matrix escalates strategic decisions to named executives, keeping accountability transparent and enforceable.</p>
              </div>
            </div>

            {/* Pillar 2: Cryptographic Evidence & Auditability */}
            <div className={`grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-5 sm:gap-8 py-8 border-b ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}
              aria-label="Cryptographic Evidence & Auditability"
            >
              <div className="w-10 h-10 rounded-lg bg-ls-cyan/10 flex items-center justify-center shrink-0">
                <ArrowRight className="w-4 h-4 text-ls-cyan" />
              </div>
              <div className="max-w-3xl">
                <h3 className={`text-xl font-bold font-display ${isLight ? 'text-ls-navy' : 'text-ls-white'}`}>Cryptographic Evidence &amp; Auditability</h3>
                <p className={`text-sm leading-relaxed mt-3 ${secondaryText}`}>Append-only memory stores, verified tool usage trails, and deterministic routing ensure that every agent decision is traceable and auditable. Compliance checks and audit records form part of the architecture.</p>
              </div>
            </div>

            {/* Pillar 3: Contextual Sovereignty & Data Residency */}
            <div className={`grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-5 sm:gap-8 py-8 border-b ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}
              aria-label="Contextual Sovereignty & Data Residency"
            >
              <div className="w-10 h-10 rounded-lg bg-ls-cyan/10 flex items-center justify-center shrink-0">
                <ArrowRight className="w-4 h-4 text-ls-cyan" />
              </div>
              <div className="max-w-3xl">
                <h3 className={`text-xl font-bold font-display ${isLight ? 'text-ls-navy' : 'text-ls-white'}`}>Contextual Sovereignty &amp; Data Residency</h3>
                <p className={`text-sm leading-relaxed mt-3 ${secondaryText}`}>Local compute capability, data residency options, and tenant isolation by default. We design systems and agents to improve from operational feedback while respecting jurisdictional data governance requirements.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Thought Leadership & Insights — asymmetric image-led feature */}
      <section className={`py-24 sm:py-32 px-6 lg:px-12 ${isLight ? 'bg-ls-white' : 'bg-ls-navy-dark'}`}>
        <div className="max-w-7xl mx-auto w-full">
          <div className={`border-b pb-6 mb-10 ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}>
            <h2 className={`font-display text-3xl md:text-5xl font-bold tracking-tight leading-[1.05] ${isLight ? 'text-ls-navy' : 'text-ls-white'}`}>
              Evidence Before Assertion
            </h2>
          </div>

          <div className={`grid lg:grid-cols-5 overflow-hidden rounded-2xl border transition-all duration-300 ease-in-out ${isLight ? 'border-ls-navy/10 bg-ls-white' : 'border-white/10 bg-ls-navy/60'}`}
            aria-label="Featured Article: What Is an AI-Native Organization?"
          >
            <div className="lg:col-span-2 relative aspect-[16/10] lg:aspect-auto lg:min-h-[22rem] overflow-hidden bg-slate-950">
              <img
                src="/assets/images/pharos_canonical_architecture_1793817675241.avif"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-center rounded-none"
              />
            </div>

            <div className="lg:col-span-3 p-8 sm:p-12 flex flex-col justify-center">
              <span className="w-8 h-8 rounded-md flex items-center justify-center text-xs font-semibold uppercase tracking-widest bg-ls-red/10 text-ls-red">
                RESEARCH
              </span>

              <h3 className={`text-xl sm:text-2xl font-bold font-display mt-5 ${isLight ? 'text-ls-navy' : 'text-ls-white'}`}>
                What Is an AI-Native Organization?
              </h3>
              <p className={`text-base leading-relaxed mt-3 ${secondaryText}`}>
                Defining the organizational design principles that distinguish AI-native
                enterprises from traditional companies simply adding AI features.
                From agentic workflow governance to human-in-the-loop decision frameworks,
                Pharos examines what it truly means to operate natively with autonomous
                agents at scale.
              </p>

              <div className={`mt-8 pt-6 border-t ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}>
                <Link
                  to="/insights"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-xs tracking-widest bg-ls-red hover:bg-ls-red-ink text-ls-white transition-all cursor-pointer active:scale-[0.98]"
                >
                  <span>Read the Article →</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section — calm closing note */}
      <section className={`py-24 sm:py-32 px-6 lg:px-12 max-w-7xl mx-auto w-full border-t ${isLight ? 'bg-ls-grey-light border-ls-navy/10' : 'bg-ls-navy-dark border-white/10'}`}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className={`font-display text-3xl md:text-5xl font-bold tracking-tight leading-[1.05] ${isLight ? 'text-ls-navy' : 'text-ls-white'}`}>
            Shape the Future of Governed AI
          </h2>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/pharos/partner"
              className="w-full sm:w-auto rounded-full px-8 py-3.5 font-bold text-xs tracking-widest bg-ls-red hover:bg-ls-red-ink text-ls-white transition-all cursor-pointer active:scale-[0.98]"
            >
              Partner with Pharos
            </Link>

            <Link
              to="/insights"
              className={`w-full sm:w-auto rounded-full px-8 py-3.5 font-bold text-xs tracking-widest bg-transparent border transition-all cursor-pointer active:scale-[0.98] ${isLight ? 'border-ls-navy/25 text-ls-navy hover:bg-ls-navy/5' : 'border-white/25 text-ls-white hover:bg-white/10'}`}
            >
              Subscribe to Insights
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PharosPage;
