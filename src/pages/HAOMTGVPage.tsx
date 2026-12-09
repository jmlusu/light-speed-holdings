import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  HaomtgvBlueprintHero,
  HaomtgvInfographic,
  HaomtgvGlyphGallery,
} from '../components/haomtgv';
import { ApprovalMatrixWalkthrough } from '../components/haomtgv/ApprovalMatrixWalkthrough';
import { Reveal } from '../motion';

interface HAOMTGVPageProps {
  theme: 'light' | 'dark';
  onRequestBriefing?: (summary?: string) => void;
}

// Micro-illustration gallery data from HaomtGVPage.tsx — canonical-only, not mirrored
const MICRO_ILLUSTRATIONS: Record<string, { svg: string; alt: string }> = {
  human: {
    svg: '/assets/diagrams/micro-illustrations/glyph-human.svg',
    alt: 'Human glyph: stylized figure with forward-pointing arrow',
  },
  agents: {
    svg: '/assets/diagrams/micro-illustrations/glyph-agents.svg',
    alt: 'Agents glyph: interlocking geometric forms representing AI agent roles',
  },
  orchestration: {
    svg: '/assets/diagrams/micro-illustrations/glyph-orchestration.svg',
    alt: 'Orchestration glyph: flow lines connecting nodes representing MessageBus routing',
  },
  memory: {
    svg: '/assets/diagrams/micro-illustrations/glyph-memory.svg',
    alt: 'Memory glyph: layered cylinders representing 6 memory types',
  },
  tools: {
    svg: '/assets/diagrams/micro-illustrations/glyph-tools.svg',
    alt: 'Tools glyph: wrench/terminal hybrid representing isolated execution environments',
  },
  governance: {
    svg: '/assets/diagrams/micro-illustrations/glyph-governance.svg',
    alt: 'Governance glyph: shield with checkmark representing 5-tier approval and audit',
  },
  value: {
    svg: '/assets/diagrams/micro-illustrations/glyph-value.svg',
    alt: 'Value glyph: upward-trending chart with diamond representing measurable business outcomes',
  },
};

// Pillar definitions — standalone page variant
interface Pillar {
  letter: string;
  title: string;
  description: string;
  icon: keyof typeof MICRO_ILLUSTRATIONS;
}

const PILLARS: Pillar[] = [
  {
    letter: 'H',
    title: 'Human',
    description:
      'People set intent, own outcomes, and hold final decision authority. Agents propose; humans decide what ships.',
  },
  {
    letter: 'A',
    title: 'Agents',
    description:
      'Specialized AI roles with explicit scopes, tools, and approval thresholds. Not a single general-purpose bot.',
  },
  {
    letter: 'O',
    title: 'Orchestration',
    description:
      'Deterministic routing of tasks, data, and decisions across workflows so multi-step work stays auditable end to end.',
  },
  {
    letter: 'M',
    title: 'Memory',
    description:
      'Persistent contextual state across long-running work, so agents recall before they act, not from a blank slate.',
  },
  {
    letter: 'T',
    title: 'Tools',
    description:
      'Isolated execution environments for APIs, data, and actions: the only way agents touch the outside world.',
  },
  {
    letter: 'G',
    title: 'Governance',
    description:
      'A control layer woven through the model: five-tier human approval, append-only audit receipts, and risk-classified actions.',
  },
  {
    letter: 'V',
    title: 'Value',
    description:
      'Measured business outcomes (cost, latency, quality, and adoption) fed back into strategy, not vanity metrics.',
  },
];

export const HaomtgvPage: React.FC<HAOMTGVPageProps> = ({ theme, onRequestBriefing }) => {
  const isLight = theme === 'light';
  const active = PILLARS[0]; // first pillar selected by default

  return (
    <div className={`min-h-screen ${isLight ? 'bg-ls-grey-light text-ls-navy' : 'bg-ls-navy-dark text-ls-white'}`}>
      <Reveal variant="fade">
        <section className={`relative px-6 lg:px-12 py-24 lg:py-32 overflow-hidden bg-gradient-to-b ${isLight ? 'from-ls-navy to-ls-navy-dark text-white' : 'from-ls-navy-dark to-[#050B1A] text-white'}`}>
          <div className="max-w-7xl mx-auto">
            <div className="flex gap-1 mb-8" aria-hidden="true">
              <div style={{ backgroundColor: '#070A40' }} className="h-1 flex-1" />
              <div style={{ backgroundColor: '#E63946' }} className="h-1 flex-1" />
              <div style={{ backgroundColor: '#00BFFF' }} className="h-1 flex-1" />
            </div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] text-ls-red mb-6">
              <span className="w-2 h-2 bg-ls-red" />
              <span>OPERATING ARCHITECTURE</span>
            </span>
            <h1 id="haomtgv-title" className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-[-0.04em] leading-[0.9] font-display">
              H-A-O-M-T-G-V
            </h1>
            <p className="mt-4 text-xl md:text-2xl font-bold text-ls-cyan max-w-3xl">
              Human Authority. Governed Agents. Measured Value.
            </p>
            <p className="mt-2 text-base text-slate-300">ASPIRE. ACT. ACHIEVE.</p>
            <div className="mt-6 flex flex-wrap gap-4">
              <button type="button" onClick={() => onRequestBriefing?.('HAOMTGV Operating Architecture Briefing')} className="px-6 py-3 bg-ls-red text-white font-bold text-xs tracking-widest uppercase">
                Request Architecture Briefing
              </button>
              <a href="#dimensions-explorer" className="px-6 py-3 border border-white/30 text-white font-bold text-xs tracking-widest uppercase">Explore 7 Dimensions</a>
              <a href="#governance-matrix" className="px-6 py-3 border border-white/30 text-white font-bold text-xs tracking-widest uppercase">Approval Matrix</a>
            </div>
          </div>
        </section>

        {/* ============================================================
           Visual Gallery — HaomTGV Blueprint Hero + 7 Pillar Cards + Infographic + Glyph Gallery
           ============================================================ */}
        <section className="py-24 sm:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <HaomtgvBlueprintHero />

            <section
              className="py-16 sm:py-24 bg-ls-white dark:bg-ls-navy/80"
              aria-label="HAOMTGV 7-layer pillar cards"
            >
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-4">
                  {PILLARS.map((pillar) => (
                    <div
                      key={pillar.letter}
                      className="rounded-3xl p-6 border flex flex-col gap-4 border-ls-grey-dark dark:border-ls-white/15 shadow-md transition-shadow hover-shadow-xl hover:-translate-y-1"
                    >
                      {/* Letter badge with red border for Governance */}
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className="flex w-10 h-10 items-center justify-center rounded-full border border-ls-red/40 bg-ls-red/10 font-display font-black text-ls-red text-lg"
                          >
                            {pillar.letter}
                          </span>
                          <h3 className="font-display font-bold text-base tracking-tight">
                            {pillar.title}
                          </h3>
                        </div>

                        {/* Micro-illustration */}
                        <img
                          src={MICRO_ILLUSTRATIONS[pillar.icon].svg}
                          alt={MICRO_ILLUSTRATIONS[pillar.icon].alt}
                          className="w-5 h-5 text-ls-cyan"
                        />
                      </div>

                      <p className="text-xs leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Full HAOMTGV Infographic (Type B - vertical) */}
            <HaomtgvInfographic theme={theme} />

            {/* Micro-illustration gallery (Type K - 7 glyphs) */}
            <HaomtgvGlyphGallery theme={theme} />
          </div>
        </section>

        {/* ============================================================
           Governance & Dimension Explorer (from original page)
           ============================================================ */}
        <section className={`px-6 lg:px-12 py-20 lg:py-28 ${isLight ? 'bg-ls-grey-light' : 'bg-[#0A0E52]'}`}>
          <div className="max-w-7xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-ls-red mb-3">ARCHITECTURE PRINCIPLES</p>
            <h2 className={`text-4xl md:text-6xl font-bold tracking-[-0.03em] leading-[0.95] font-display mb-4 ${isLight ? 'text-ls-navy' : 'text-white'}`}>
              Governed Enterprise Execution
            </h2>
          </div>
        </section>

        <section id="dimensions-explorer" className="px-6 lg:px-12 py-20 lg:py-28 max-w-7xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-ls-red mb-3">THE SEVEN DIMENSIONS</p>
          <h2 className={`text-4xl md:text-6xl font-bold tracking-[-0.03em] leading-[0.95] font-display mb-4 ${isLight ? 'text-ls-navy' : 'text-white'}`}>
            Unified Operating Architecture
          </h2>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {PILLARS.map((p) => (
              <button
                key={p.letter}
                type="button"
                onClick={() => {}}
                className={`text-left p-4 border transition-all ${isLight ? 'border-ls-navy/10 hover:border-ls-cyan/40' : 'border-white/10 hover:border-ls-cyan/40'}`}>
                <span className={`block text-3xl font-bold ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                  {p.letter}
                </span>
                <span className={`block mt-2 text-xs font-bold uppercase tracking-wider ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                  {p.name}
                </span>
              </button>
            ))}
          </div>
          <div className={`mt-8 p-6 sm:p-8 border ${isLight ? 'border-ls-navy/10 bg-white' : 'border-white/10 bg-[#0A0E52]'}`}>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl font-bold text-ls-red">H</span>
              <span className={`text-xl font-bold ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                Humans authorize
              </span>
            </div>
            <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}>Design question</p>
            <p className={`text-base mb-4 ${isLight ? 'text-ls-navy' : 'text-white'}`}>
              What do humans remain accountable for?
            </p>
            <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}>Meaning</p>
            <p className={`text-sm mb-4 ${isLight ? 'text-ls-grey-ink' : 'text-slate-300'}`}>
              Authority starts with a named person and stays there. Humans set intent, own outcomes, and sign off on anything irreversible; agents are delegates, never principals. Delegation is revocable by design.
            </p>
            <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}>Governance proof</p>
            <p className={`text-sm mb-4 ${isLight ? 'text-ls-grey-ink' : 'text-slate-300'}`}>
              A 5-tier approval matrix. Low-risk work proceeds; high-impact actions, treasury disbursements, and policy changes sit behind cryptographic human sign-off.
            </p>
            <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}>Failure mode</p>
            <p className={`text-sm mb-4 ${isLight ? 'text-ls-grey-ink' : 'text-slate-300'}`}>
              Handing authority to agents without a sign-off path.
            </p>
            <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}>Regulator perspective</p>
            <p className={`text-sm ${isLight ? 'text-ls-grey-dark' : 'text-slate-400'}`}>
              Named human accountability, revocable delegation, cryptographic sign-off on high-impact actions.
            </p>
          </div>
        </section>

        <section id="governance-matrix" className={`px-6 lg:px-12 py-20 lg:py-28 ${isLight ? 'bg-ls-grey-light' : 'bg-[#0A0E52]'}`}>
          <div className="max-w-7xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-ls-red mb-3">CONTINUOUS GOVERNANCE</p>
            <h2 className={`text-4xl md:text-6xl font-bold tracking-[-0.03em] leading-[0.95] font-display mb-4 ${isLight ? 'text-ls-navy' : 'text-white'}`}>
              The Five-Tier Human Approval Matrix
            </h2>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { title: 'Five-tier approval state machine', body: 'Low-risk work proceeds; high-impact actions sit behind cryptographic human sign-off.' },
                { title: 'Canonical seven-tool boundary', body: 'ToolRunner rejects anything outside the seven canonical tools.' },
                { title: 'Policy-as-code', body: 'Governance encoded as computable policy schemas, not prose.' },
                { title: 'Sovereign inference', body: 'On-soil model runtimes with zero telemetry leakage.' },
                { title: 'Immutable audit and evidence', body: 'SHA-256 audit chains and KPI collectors report outcomes as evidence.' },
              ].map((g) => (
                <div
                  key={g.title}
                  className={`p-4 border ${isLight ? 'border-ls-navy/10 bg-white' : 'border-white/10 bg-[#070A40]'}`}
                >
                  <h3 className={`text-sm font-bold ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                    {g.title}
                  </h3>
                  <p className={`mt-2 text-xs ${isLight ? 'text-ls-grey-dark' : 'text-slate-400'}`}>
                    {g.body}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <ApprovalMatrixWalkthrough theme={theme} />
            </div>
          </div>
        </section>

        <section className="px-6 lg:px-12 py-20 lg:py-28 max-w-7xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-ls-red mb-3">CLOSED-LOOP EXECUTION</p>
          <h2 className={`text-4xl md:text-6xl font-bold tracking-[-0.03em] leading-[0.95] font-display mb-4 ${isLight ? 'text-ls-navy' : 'text-white'}`}>
            How the Architecture Executes Work
          </h2>
        </section>

        <section className={`px-6 lg:px-12 py-20 lg:py-28 ${isLight ? 'bg-ls-navy text-white' : 'bg-ls-navy-dark text-white'}`}>
          <div className="max-w-7xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-ls-red mb-3">ENTERPRISE DEPLOYMENT</p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-[-0.03em] leading-[0.95] font-display mb-4">
              Ready to Deploy Governed AI in Your Organization?
            </h2>
            <button type="button" onClick={() => onRequestBriefing?.('HAOMTGV Operating Architecture Briefing')} className="mt-6 px-8 py-4 bg-ls-red text-white font-bold text-xs tracking-widest uppercase">
              Contact Us
            </button>
            <div className="mt-8 flex flex-wrap gap-6 text-sm">
              <a href="/sectors" className="text-ls-cyan hover:underline">Sectors</a>
              <a href="/solutions" className="text-ls-cyan hover:underline">Solutions</a>
              <a href="/what-we-do" className="text-ls-cyan hover:underline">What We Do</a>
              <a href="/insights" className="text-ls-cyan hover:underline">Pharos</a>
            </div>
            <div className="flex gap-1 mt-12 max-w-7xl mx-auto" aria-hidden="true">
              <div style={{ backgroundColor: '#070A40' }} className="h-1 flex-1" />
              <div style={{ backgroundColor: '#E63946' }} className="h-1 flex-1" />
              <div style={{ backgroundColor: '#00BFFF' }} className="h-1 flex-1" />
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
};

export default HaomtgvPage;
