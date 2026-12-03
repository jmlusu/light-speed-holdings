import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ApprovalMatrixWalkthrough } from '../components/haomtgv/ApprovalMatrixWalkthrough';
import { Reveal } from '../motion';

interface HAOMTGVPageProps {
  theme: 'light' | 'dark';
  onRequestBriefing?: (summary?: string) => void;
}

const PILLARS = [
  { letter: 'H', name: 'Humans authorize', design: 'What do humans remain accountable for?', meaning: 'Authority starts with a named person and stays there. Humans set intent, own outcomes, and sign off on anything irreversible; agents are delegates, never principals. Delegation is revocable by design.', proof: 'A 5-tier approval matrix. Low-risk work proceeds; high-impact actions, treasury disbursements, and policy changes sit behind cryptographic human sign-off.', failure: 'Handing authority to agents without a sign-off path.', regulator: 'Named human accountability, revocable delegation, cryptographic sign-off on high-impact actions.' },
  { letter: 'A', name: 'Agents act', design: 'What work can agents perform?', meaning: 'Agents are role-bounded executors. Each persona has an explicit domain scope and permission boundary; no agent holds implicit authority beyond its charter.', proof: '90 role-bounded personas defined in company-registry.yaml, each with explicit domain scope and permission boundary.', failure: 'Unbounded agents with implicit, unreviewed permissions.', regulator: 'Documented agent roles, scoped permissions, least-privilege access.' },
  { letter: 'O', name: 'Orchestration orders', design: 'How do agents coordinate and how is the org structured?', meaning: 'A deterministic task graph decomposes human intent into ordered, checkpointed work. Departments are encoded as computable policy schemas, not prose.', proof: 'Message bus at .opencode/inbox.json, task graphs, department topologies encoded as computable policy schemas.', failure: 'Agents acting without coordination, duplicating or conflicting work.', regulator: 'Auditable task graphs, deterministic routing, department topology records.' },
  { letter: 'M', name: 'Memory persists', design: 'How does the organization run models and learn?', meaning: 'Sovereign, on-soil model runtimes with zero telemetry leakage. Six-type enterprise memory persists context across cycles so agents retrieve relevant information before acting.', proof: 'Sovereign, on-soil model runtimes with zero telemetry leakage; six-type enterprise memory.', failure: 'Model and data leakage to third-party providers.', regulator: 'Data residency controls, no telemetry leakage, auditable model runtime.' },
  { letter: 'T', name: 'Tools stay sandboxed', design: 'How do agents interact with the world?', meaning: 'A canonical seven-tool sandbox. ToolRunner rejects anything outside read, edit, grep, list, bash, webfetch, task. Isolated execution boundaries control external actions.', proof: 'Canonical 7-tool sandbox; ToolRunner rejects anything outside the seven canonical tools.', failure: 'Agents invoking arbitrary tools or exfiltrating data.', regulator: 'Canonical tool boundary, sandboxed execution, scoped API access.' },
  { letter: 'G', name: 'Governance gates', design: 'How do we control agents?', meaning: 'Five-tier human-in-the-loop gates, policy engine, circuit breakers, HITL expiry sweeps (PENDING → APPROVED / REJECTED / EXPIRED). No agent bypasses Tier 5.', proof: '5-tier human-in-the-loop gates, policy engine, circuit breakers, HITL expiry sweeps.', failure: 'No control plane; agents run unchecked.', regulator: 'Tiered approval gates, policy-as-code, circuit breakers, audit records.' },
  { letter: 'V', name: 'Value verified', design: 'What outcomes and proof are produced?', meaning: 'SHA-256 immutable audit chains, drift telemetry, KPI collectors. Outcomes reported as evidence, not opinion.', proof: 'SHA-256 immutable audit chains, drift telemetry, KPI collectors — outcomes reported as evidence, not opinion.', failure: 'Claims without evidence; no audit trail.', regulator: 'Immutable audit chains, KPI evidence, reproducible outcomes.' },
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

const PROOF_MAP = [
  { pillar: 'H', ref: '5-tier cryptographic approval gates; executive committee and board keep absolute authority' },
  { pillar: 'A', ref: '90 role-bounded personas in company-registry.yaml' },
  { pillar: 'O', ref: 'Message bus at .opencode/inbox.json, task graphs, department topologies' },
  { pillar: 'M', ref: 'Sovereign, on-soil model runtimes with zero telemetry leakage; six-type enterprise memory' },
  { pillar: 'T', ref: 'Canonical 7-tool sandbox; ToolRunner rejects outside read/edit/grep/list/bash/webfetch/task' },
  { pillar: 'G', ref: '5-tier HITL gates, policy engine, circuit breakers, HITL expiry sweeps' },
  { pillar: 'V', ref: 'SHA-256 immutable audit chains, drift telemetry, KPI collectors' },
];

export const HaomtgvPage: React.FC<HAOMTGVPageProps> = ({ theme, onRequestBriefing }) => {
  const isLight = theme === 'light';
  const [selected, setSelected] = useState<string>('H');
  const active = PILLARS.find((p) => p.letter === selected)!;

  return (
    <div className={`min-h-screen ${isLight ? 'bg-ls-grey-light text-ls-navy' : 'bg-ls-navy-dark text-ls-white'}`}>
      <Reveal variant="fade"><section className={`relative px-6 lg:px-12 py-24 lg:py-32 overflow-hidden bg-gradient-to-b ${isLight ? 'from-ls-navy to-ls-navy-dark text-white' : 'from-ls-navy-dark to-[#050B1A] text-white'}`}>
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
            <button key={p.letter} type="button" onClick={() => setSelected(p.letter)} className={`text-left p-4 border transition-all ${selected === p.letter ? 'border-ls-red bg-ls-red/10' : isLight ? 'border-ls-navy/10 hover:border-ls-cyan/40' : 'border-white/10 hover:border-ls-cyan/40'}`}>
              <span className={`block text-3xl font-bold ${selected === p.letter ? 'text-ls-red' : 'text-ls-cyan'}`}>{p.letter}</span>
              <span className={`block mt-2 text-xs font-bold uppercase tracking-wider ${isLight ? 'text-ls-navy' : 'text-white'}`}>{p.name}</span>
            </button>
          ))}
        </div>
        <div className={`mt-8 p-6 sm:p-8 border ${isLight ? 'border-ls-navy/10 bg-white' : 'border-white/10 bg-[#0A0E52]'}`}>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl font-bold text-ls-red">{active.letter}</span>
            <span className={`text-xl font-bold ${isLight ? 'text-ls-navy' : 'text-white'}`}>{active.name}</span>
          </div>
          <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}>Design question</p>
          <p className={`text-base mb-4 ${isLight ? 'text-ls-navy' : 'text-white'}`}>{active.design}</p>
          <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}>Meaning</p>
          <p className={`text-sm mb-4 ${isLight ? 'text-ls-grey-ink' : 'text-slate-300'}`}>{active.meaning}</p>
          <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}>Governance proof</p>
          <p className={`text-sm mb-4 ${isLight ? 'text-ls-grey-ink' : 'text-slate-300'}`}>{active.proof}</p>
          <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}>Failure mode</p>
          <p className={`text-sm mb-4 ${isLight ? 'text-ls-grey-ink' : 'text-slate-300'}`}>{active.failure}</p>
          <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}>Regulator perspective</p>
          <p className={`text-sm ${isLight ? 'text-ls-grey-dark' : 'text-slate-400'}`}>{active.regulator}</p>
        </div>
      </section>

      <section id="governance-matrix" className={`px-6 lg:px-12 py-20 lg:py-28 ${isLight ? 'bg-ls-grey-light' : 'bg-[#0A0E52]'}`}>
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-ls-red mb-3">CONTINUOUS GOVERNANCE</p>
          <h2 className={`text-4xl md:text-6xl font-bold tracking-[-0.03em] leading-[0.95] font-display mb-4 ${isLight ? 'text-ls-navy' : 'text-white'}`}>
            The Five-Tier Human Approval Matrix
          </h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {GOVERNANCE_CORE.map((g) => (
              <div key={g.title} className={`p-4 border ${isLight ? 'border-ls-navy/10 bg-white' : 'border-white/10 bg-[#070A40]'}`}>
                <h3 className={`text-sm font-bold ${isLight ? 'text-ls-navy' : 'text-white'}`}>{g.title}</h3>
                <p className={`mt-2 text-xs ${isLight ? 'text-ls-grey-dark' : 'text-slate-400'}`}>{g.body}</p>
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
