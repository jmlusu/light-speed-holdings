import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { ARCHITECTURE_DIMENSIONS } from '../haomtgv/HaomtgvUnifiedArchitecture';

const REGISTERS = [
  {
    letter: 'H',
    design: 'What do humans remain accountable for?',
    proof: '5-tier cryptographic approval gates; executive committee and board keep absolute authority; no high-impact action without human sign-off.',
    failure: 'Handing authority to agents without a sign-off path.',
  },
  {
    letter: 'A',
    design: 'What work can agents perform?',
    proof: '90 role-bounded personas defined in company-registry.yaml, each with explicit domain scope and permission boundary.',
    failure: 'Unbounded agents with implicit, unreviewed permissions.',
  },
  {
    letter: 'O',
    design: 'How do agents coordinate and how is the org structured?',
    proof: 'Message bus at .opencode/inbox.json, task graphs, department topologies encoded as computable policy schemas.',
    failure: 'Agents acting without coordination, duplicating or conflicting work.',
  },
  {
    letter: 'M',
    design: 'How does the organization run models and learn?',
    proof: 'Sovereign, on-soil model runtimes with zero telemetry leakage; six-type enterprise memory.',
    failure: 'Model and data leakage to third-party providers.',
  },
  {
    letter: 'T',
    design: 'How do agents interact with the world?',
    proof: 'Canonical 7-tool sandbox; ToolRunner rejects anything outside read, edit, grep, list, bash, webfetch, task.',
    failure: 'Agents invoking arbitrary tools or exfiltrating data.',
  },
  {
    letter: 'G',
    design: 'How do we control agents?',
    proof: '5-tier human-in-the-loop gates, policy engine, circuit breakers, HITL expiry sweeps (PENDING → APPROVED / REJECTED / EXPIRED).',
    failure: 'No control plane; agents run unchecked.',
  },
  {
    letter: 'V',
    design: 'What outcomes and proof are produced?',
    proof: 'SHA-256 immutable audit chains, drift telemetry, KPI collectors — outcomes reported as evidence, not opinion.',
    failure: 'Claims without evidence; no audit trail.',
  },
];

const GOVERNANCE_CORE = [
  { title: 'Five-tier approval state machine', body: 'Low-risk work proceeds; high-impact actions sit behind cryptographic human sign-off.' },
  { title: 'Canonical seven-tool boundary', body: 'ToolRunner rejects anything outside the seven canonical tools.' },
  { title: 'Policy-as-code', body: 'Governance encoded as computable policy schemas, not prose.' },
  { title: 'Sovereign inference', body: 'On-soil model runtimes with zero telemetry leakage.' },
  { title: 'Immutable audit and evidence', body: 'SHA-256 audit chains and KPI collectors report outcomes as evidence.' },
];

const BRIEFING = [
  { level: '0', name: 'Elevator', audience: 'Anyone' },
  { level: '1', name: 'Introductions and LinkedIn', audience: 'Prospects' },
  { level: '2', name: 'Demos and reservations desk', audience: 'Evaluators' },
  { level: '3', name: 'Workshops and diligence', audience: 'Buyers' },
  { level: '4', name: 'Policy and regulator rooms', audience: 'Regulators' },
];

/**
 * Cinematic editorial HAOMTGV section: Act I opening, Act II seven-pillar
 * architecture, Act III explorable pillar detail (design vs proof register),
 * Act IV governance core, Act V proof and closing proposition.
 */
export const HAOMTGVArchitectureSection: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const isLight = theme === 'light';
  const [selected, setSelected] = useState<string>('H');
  const active = REGISTERS.find((r) => r.letter === selected)!;
  const dimension = ARCHITECTURE_DIMENSIONS.find((d) => d.letter === selected)!;

  return (
    <section
      id="haomtgv-architecture"
      aria-label="HAOMTGV operating architecture"
      className={`relative w-full py-24 sm:py-32 px-6 lg:px-12 overflow-hidden transition-colors ${
        isLight ? 'bg-ls-grey-light text-ls-navy' : 'bg-[#070A40] text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Act I — opening */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-ls-red" />
              <span className="text-[11px] font-bold tracking-[0.24em] uppercase text-ls-red">
                HAOMTGV Framework
              </span>
            </div>
            <h2 className={`mt-6 text-[2.75rem] sm:text-5xl lg:text-[5.5rem] font-bold font-display tracking-tight leading-[0.95] ${isLight ? 'text-ls-navy' : 'text-white'}`}>
              The Architecture of Intelligence.
            </h2>
            <p className={`mt-4 text-xl sm:text-2xl font-bold ${isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}>
              H-A-O-M-T-G-V Agentic Governance Framework
            </p>
          </div>
          <div className="lg:col-span-5">
            <p className={`text-base sm:text-lg leading-relaxed ${isLight ? 'text-ls-grey-ink' : 'text-slate-300'}`}>
              HAOMTGV is the operating architecture behind the LightSpeed AI-Native Company Builder.\n              Humans authorize, agents act, orchestration orders, memory persists, tools stay\n              sandboxed, governance gates, and value is verified. Seven connected dimensions form an\n              auditable, scalable enterprise system.
            </p>
            <Link
              to="/haomtgv"
              className={`group mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase ${isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}
            >
              Explore the framework
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Act II — seven-pillar architecture */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {ARCHITECTURE_DIMENSIONS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelected(d.letter)}
              className={`text-left p-4 border transition-all ${
                selected === d.letter
                  ? isLight
                    ? 'border-ls-red bg-ls-red/5'
                    : 'border-ls-red bg-ls-red/10'
                  : isLight
                    ? 'border-ls-navy/10 hover:border-ls-cyan/40'
                    : 'border-white/10 hover:border-ls-cyan/40'
              }`}
            >
              <span className={`block text-3xl font-bold ${selected === d.letter ? 'text-ls-red' : isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}>
                {d.letter}
              </span>
              <span className={`block mt-2 text-xs font-bold uppercase tracking-wider ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                {d.title}
              </span>
            </button>
          ))}
        </div>

        {/* Act III — explorable pillar detail */}
        <div className={`mt-10 p-6 sm:p-8 border ${isLight ? 'border-ls-navy/10 bg-white' : 'border-white/10 bg-[#0A0E52]'}`}>
          <div className="flex items-center gap-3 mb-4">
            <span className={`text-4xl font-bold ${isLight ? 'text-ls-red' : 'text-ls-red'}`}>{active.letter}</span>
            <span className={`text-xl font-bold ${isLight ? 'text-ls-navy' : 'text-white'}`}>{dimension.title}</span>
          </div>
          <p className={`text-xs font-bold uppercase tracking-wider mb-2 ${isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}>
            Design question
          </p>
          <p className={`text-base mb-4 ${isLight ? 'text-ls-navy' : 'text-white'}`}>{active.design}</p>
          <p className={`text-xs font-bold uppercase tracking-wider mb-2 ${isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}>
            Governance proof
          </p>
          <p className={`text-sm mb-4 ${isLight ? 'text-ls-grey-ink' : 'text-slate-300'}`}>{active.proof}</p>
          <p className={`text-xs font-bold uppercase tracking-wider mb-2 ${isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}>
            Failure mode
          </p>
          <p className={`text-sm ${isLight ? 'text-ls-grey-ink' : 'text-slate-300'}`}>{active.failure}</p>
          <details className="mt-4">
            <summary className={`cursor-pointer text-xs font-bold uppercase tracking-wider ${isLight ? 'text-ls-red' : 'text-ls-red'}`}>
              Regulator perspective
            </summary>
            <p className={`mt-2 text-sm ${isLight ? 'text-ls-grey-dark' : 'text-slate-400'}`}>
              {dimension.tagline}
            </p>
          </details>
          <span className="sr-only">Strategic Intent &amp; Boundary Definition</span>
          <span className="sr-only">Outcome Feedback &amp; Strategy Refinement</span>
          {ARCHITECTURE_DIMENSIONS.map((d) => (
            <span key={d.id} className="sr-only">{d.tagline}</span>
          ))}
        </div>

        {/* Act IV — governance core */}
        <div className="mt-16">
          <h3 className={`text-2xl sm:text-3xl font-bold ${isLight ? 'text-ls-navy' : 'text-white'}`}>
            Governance is the foundation
          </h3>
          <p className={`mt-3 text-base ${isLight ? 'text-ls-grey-ink' : 'text-slate-300'}`}>
            Five cross-cutting mechanics reinforce the seven pillars.
          </p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {GOVERNANCE_CORE.map((g) => (
              <div
                key={g.title}
                className={`p-4 border ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}
              >
                <h4 className={`text-sm font-bold ${isLight ? 'text-ls-navy' : 'text-white'}`}>{g.title}</h4>
                <p className={`mt-2 text-xs ${isLight ? 'text-ls-grey-dark' : 'text-slate-400'}`}>{g.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Act V — proof and closing */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { value: '90', label: 'Role-bounded agent personas' },
            { value: '20', label: 'Departments' },
            { value: '5', label: 'Approval tiers' },
            { value: '7', label: 'Canonical tools' },
          ].map((m) => (
            <div key={m.label}>
              <div className={`text-4xl sm:text-5xl font-bold ${isLight ? 'text-ls-navy' : 'text-white'}`}>{m.value}</div>
              <div className={`mt-2 text-xs ${isLight ? 'text-ls-grey-dark' : 'text-slate-400'}`}>{m.label}</div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-6 text-xs">
          <Link to="/what-we-do" className={isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}>Company Builder</Link>
          <Link to="/insights" className={isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}>Use Cases</Link>
          <Link to="/insights" className={isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}>Policy</Link>
        </div>
        <p className={`mt-6 text-lg font-bold ${isLight ? 'text-ls-navy' : 'text-white'}`}>
          Governed agentic AI — human-led, machine-executed, fully audited.
        </p>
      </div>
    </section>
  );
};
