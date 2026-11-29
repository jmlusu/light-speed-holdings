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
  const cardBg = isLight ? 'bg-ls-white text-ls-navy shadow-sm border border-slate-200' : 'bg-ls-navy/80 text-white shadow-xl border border-slate-800';
  const secondaryText = isLight ? 'text-ls-grey-dark' : 'text-slate-300';
  const mutedText = isLight ? 'text-ls-grey-dark/80' : 'text-slate-400';

  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <section className={`relative overflow-hidden ${isLight ? 'bg-ls-navy text-ls-white' : 'bg-ls-navy text-ls-white'}`}>
        <div className="absolute inset-0 pointer-events-none select-none z-0" style={{ backgroundColor: isLight ? '#070A40' : '#070A40' }} />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24 sm:py-32 relative z-10">
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-ls-red shadow-xs shadow-ls-red animate-pulse" />
              <span className="font-body font-bold text-xs sm:text-sm tracking-[0.22em] uppercase text-ls-red">
                THOUGHT LEADERSHIP & POLICY
              </span>
            </div>

            {/* H1 Headline */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.2rem] xl:text-[4.65rem] font-black tracking-tight font-display leading-[1.08] text-ls-white mb-6 animate-fade-in-up delay-100">
              Pharos: Illuminating Governed Agentic AI in Africa.
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg md:text-xl font-normal leading-relaxed text-slate-300 mb-8 animate-fade-in-up delay-200">
              The thought-leadership practice and policy engine of Lightspeed Holdings.
              Defining the standards for autonomous operations, human accountability,
              and contextual sovereignty in the SADC region.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-4 animate-fade-in-up delay-500">
              {/* Primary CTA — Red background, white text */}
              <Link
                to="/pharos/framework"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-bold text-xs tracking-widest bg-ls-red-cta hover:bg-ls-red-ink text-ls-white shadow-lg shadow-ls-red/30 hover:shadow-ls-red/50 transition-all cursor-pointer active:scale-[0.98]"
              >
                <span>Read the Framework</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </Link>

              {/* Secondary CTA — Transparent background, white border, white text */}
              <Link
                to="/pharos/partner"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-bold text-xs tracking-widest transition-all bg-transparent border border-white text-white shadow-none cursor-pointer active:scale-[0.98]"
              >
                <span>Partner with Pharos</span>
                <ArrowRight className="w-3 h-3 text-white" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What is Pharos? Section */}
      <section className="py-24 sm:py-32 px-6 lg:px-12 max-w-7xl mx-auto w-full">
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 max-w-7xl mx-auto">
            {/* Decorative element */}
            <div className="absolute -top-4 -left-4 w-64 h-64 rounded-full bg-ls-red/5 blur-3xl opacity-70 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>

        <div className="relative z-10">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2.5 mb-4 text-xs uppercase tracking-widest text-ls-red">
            <span className="w-2 h-2 rounded-full bg-ls-red shadow-xs shadow-ls-red" />
            <span>BEYOND THE COPILOT ERA</span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight mt-2 mb-6 text-ls-navy">
            What is Pharos?
          </h2>

          {/* Paragraphs */}
          <div className="space-y-6 max-w-2xl">
            <p className="text-lg leading-relaxed text-ls-grey-dark mb-6">
              Pharos is the intellectual engine of Lightspeed Holdings, dedicated to
              evidence-led thought leadership and policy development for agentic AI.
              We bridge the gap between cutting-edge research and practical governance,
              producing frameworks, briefs, and whitepapers that shape regional and
              global standards for autonomous operations.
            </p>

            <p className="text-lg leading-relaxed text-ls-grey-dark">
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

      {/* SADC Agentic AI Governance Framework Section */}
      <section className={`py-24 sm:py-32 px-6 lg:px-12 max-w-7xl mx-auto w-full ${isLight ? 'bg-ls-white' : 'bg-ls-navy-dark'}`}>
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 max-w-7xl mx-auto">
            {/* Decorative abstract pattern */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-ls-red/5 blur-3xl opacity-50 group-hover:opacity-80 transition-opacity" />
          </div>
        </div>

        <div className="relative z-10 pt-8">
          {/* Headline */}
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-ls-navy mb-4">
            A Policy Framework for Autonomous Operations
          </h2>

          {/* Subtitle */}
          <p className="text-lg text-ls-grey-dark mb-8">
            Status: Proposed &amp; Iterating
          </p>

          {/* Three Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Pillar 1: Human Accountability by Design */}
            <div className={`p-6 rounded-2xl ${cardBg} transition-all hover:shadow-md hover:-translate-y-1`}
              aria-label="Human Accountability by Design"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-ls-red/10 flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 text-ls-red" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-display text-ls-navy">Human Accountability by Design</h3>
                  <p className="text-sm text-ls-grey-dark mt-1">Every agent action is bounded by explicit human decision authority. The five-tier approval matrix escalates strategic decisions to named executives, keeping accountability transparent and enforceable.</p>
                </div>
              </div>
            </div>

            {/* Pillar 2: Cryptographic Evidence & Auditability */}
            <div className={`p-6 rounded-2xl ${cardBg} transition-all hover:shadow-md hover:-translate-y-1`}
              aria-label="Cryptographic Evidence & Auditability"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-ls-cyan/10 flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 text-ls-cyan" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-display text-ls-navy">Cryptographic Evidence &amp; Auditability</h3>
                  <p className="text-sm text-ls-grey-dark mt-1">Append-only memory stores, verified tool usage trails, and deterministic routing ensure that every agent decision is traceable and auditable. Compliance checks and audit records form part of the architecture.</p>
                </div>
              </div>
            </div>

            {/* Pillar 3: Contextual Sovereignty & Data Residency */}
            <div className={`p-6 rounded-2xl ${cardBg} transition-all hover:shadow-md hover:-translate-y-1`}
              aria-label="Contextual Sovereignty & Data Residency"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-ls-cyan/10 flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 text-ls-cyan" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-display text-ls-navy">Contextual Sovereignty &amp; Data Residency</h3>
                  <p className="text-sm text-ls-grey-dark mt-1">Local compute capability, data residency options, and tenant isolation by default. We design systems and agents to improve from operational feedback while respecting jurisdictional data governance requirements.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Thought Leadership & Insights Section */}
      <section className="py-24 sm:py-32 px-6 lg:px-12 max-w-7xl mx-auto w-full bg-ls-grey-light">
        <div className="relative z-10">
          {/* Headline */}
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-ls-navy mb-8">
            Evidence Before Assertion
          </h2>

          {/* Featured Article Card */}
          <div className={`p-8 sm:p-10 rounded-3xl transition-all duration-300 ease-in-out ${cardBg} border border-slate-200 hover:shadow-md hover:-translate-y-1`}
            aria-label="Featured Article: What Is an AI-Native Organization?"
          >
            <div className="flex items-start gap-4">
              {/* Tag */}
              <span className="w-8 h-8 rounded-md flex items-center justify-center text-xs font-semibold uppercase tracking-widest bg-ls-red/10 text-ls-red">
                RESEARCH
              </span>

              <div className="flex-1 pt-1">
                <h3 className="text-xl font-bold font-display text-ls-navy">
                  What Is an AI-Native Organization?
                </h3>
                <p className="text-base leading-relaxed mt-2 text-ls-grey-dark">
                  Defining the organizational design principles that distinguish AI-native
                  enterprises from traditional companies simply adding AI features.
                  From agentic workflow governance to human-in-the-loop decision frameworks,
                  Pharos examines what it truly means to operate natively with autonomous
                  agents at scale.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200/50">
              <Link
                to="/insights"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-xs tracking-widest bg-ls-red hover:bg-ls-red-ink text-ls-white shadow-sm transition-all cursor-pointer active:scale-[0.98]"
              >
                <span>Read the Article →</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-32 px-6 lg:px-12 max-w-7xl mx-auto w-full bg-white">
        <div className="relative z-10">
          {/* Decorative element */}
          <div className="absolute inset-0 max-w-7xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30" />
          </div>
        </div>

        <div className="relative max-w-3xl mx-auto text-center">
          {/* Headline */}
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-ls-navy mb-8">
            Shape the Future of Governed AI
          </h2>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* Primary CTA */}
            <Link
              to="/pharos/partner"
              className="w-full sm:w-auto rounded-full px-8 py-3.5 font-bold text-xs tracking-widest bg-ls-red-cta hover:bg-ls-red-ink text-ls-white shadow-lg shadow-ls-red/30 hover:shadow-ls-red/50 transition-all cursor-pointer active:scale-[0.98]"
            >
              Partner with Pharos
            </Link>

            {/* Secondary CTA */}
            <Link
              to="/insights"
              className="w-full sm:w-auto rounded-full px-8 py-3.5 font-bold text-xs tracking-widest bg-transparent border border-white text-white shadow-none hover:border-white/30 transition-all cursor-pointer active:scale-[0.98]"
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
