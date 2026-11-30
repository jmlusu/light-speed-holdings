import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  Brain,
  Bot,
  GitBranch,
  HardDrive,
  Wrench,
  ShieldCheck,
  TrendingUp,
  Shield,
  Lock,
  FileCheck,
  Cpu,
  Database,
} from 'lucide-react';
import {
  ARCHITECTURE_DIMENSIONS,
  HaomtgvUnifiedArchitecture,
} from '../haomtgv/HaomtgvUnifiedArchitecture';
import { HaomtgvPipelineDiagram } from '../haomtgv/HaomtgvPipelineDiagram';

interface HAOMTGVArchitectureSectionProps {
  theme: 'light' | 'dark';
}

// Verbatim workflow copy from the canonical HAOMTGV framework page.
const JOURNEY_STEPS = [
  {
    step: '01',
    layer: 'Human Authority',
    letter: 'H',
    title: 'Strategic Intent & Boundary Definition',
    desc: 'Human directors define commercial objectives, risk limits, and budgets.',
  },
  {
    step: '02',
    layer: 'Orchestration',
    letter: 'O',
    title: 'Deterministic DAG Decomposition',
    desc: 'The orchestrator turns intent into a directed task graph with explicit checkpoints.',
  },
  {
    step: '03',
    layer: 'Persistent Memory',
    letter: 'M',
    title: 'Contextual Knowledge Retrieval',
    desc: 'The system queries isolated memory for context vectors, compliance rules, and historical precedents.',
  },
  {
    step: '04',
    layer: 'Configurable Agents',
    letter: 'A',
    title: 'Role-Bounded Task Execution',
    desc: 'Specialized agents perform scoped tasks and generate structured artifacts and diffs.',
  },
  {
    step: '05',
    layer: 'Sandboxed Tools',
    letter: 'T',
    title: 'Controlled External Invocation',
    desc: 'Sandboxed APIs and containerized kernels execute external transactions within credential limits.',
  },
  {
    step: '06',
    layer: 'Transverse Governance',
    letter: 'G',
    title: 'Human Gatekeeper Authorization',
    desc: 'Policy checks inspect outputs. Tiers 2-5 require human sign-off.',
  },
  {
    step: '07',
    layer: 'Measured Value',
    letter: 'V',
    title: 'Outcome Feedback & Strategy Refinement',
    desc: 'The system returns verified ROI, latency reduction, and quality metrics to human leadership.',
  },
];

// Design register question + proof register evidence per pillar (canonical source).
const REGISTERS: { letter: string; pillar: string; designQuestion: string; proof: string }[] = [
  { letter: 'H', pillar: 'Humans authorize', designQuestion: 'What do humans remain accountable for?', proof: 'Five-tier cryptographic approval gates; executive committee and board keep absolute authority' },
  { letter: 'A', pillar: 'Agents act', designQuestion: 'What work can agents perform?', proof: '90 role-bounded personas defined in company-registry.yaml' },
  { letter: 'O', pillar: 'Orchestration orders', designQuestion: 'How do agents coordinate and how is the org structured?', proof: 'Message bus at .opencode/inbox.json, task graphs, computable policy schemas' },
  { letter: 'M', pillar: 'Memory persists', designQuestion: 'How does the organization run models and learn?', proof: 'Sovereign on-soil runtimes (Big Pickle → Gemini → DeepSeek), six-type enterprise memory' },
  { letter: 'T', pillar: 'Tools stay sandboxed', designQuestion: 'How do agents interact with the world?', proof: 'Seven canonical tools (read, edit, grep, list, bash, webfetch, task) + ToolRunner validation' },
  { letter: 'G', pillar: 'Governance gates', designQuestion: 'How do we control agents?', proof: 'Approval gates, policy engine, circuit breakers, HITL expiry sweeps (PENDING → APPROVED/REJECTED/EXPIRED)' },
  { letter: 'V', pillar: 'Value verified', designQuestion: 'What outcomes and proof are produced?', proof: 'SHA-256 immutable audit chains, drift telemetry, KPI collectors' },
];

const GOVERNANCE_CORE = [
  { title: 'Five-tier approval state machine', desc: 'Deterministic states: PENDING → APPROVED / REJECTED / EXPIRED. Expiry actively swept.', icon: Shield },
  { title: 'Canonical seven-tool boundary', desc: 'Closed tool vocabulary. ToolRunner rejects unknown tools and legacy aliases.', icon: Lock },
  { title: 'Policy-as-code', desc: 'Department boundaries, budgets and data-classification matrices are schemas, not prose.', icon: FileCheck },
  { title: 'Sovereign inference', desc: 'Models run on-soil with fallback routing and circuit breakers. Sovereignty is a deployment property.', icon: Cpu },
  { title: 'Immutable audit and evidence', desc: 'SHA-256 hash chains, drift telemetry and KPI evidence make verification a byproduct of running.', icon: Database },
];

export const HAOMTGVArchitectureSection: React.FC<HAOMTGVArchitectureSectionProps> = ({
  theme,
}) => {
  const isLight = theme === 'light';

  return (
    <section
      id="haomtgv-architecture"
      aria-label="HAOMTGV operating architecture"
      className={`relative w-full py-24 sm:py-32 px-6 lg:px-12 overflow-hidden transition-colors ${
        isLight ? 'bg-ls-grey-light text-ls-navy' : 'bg-[#070A40] text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* ── Cinematic opening ── */}
        <div className="max-w-4xl">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-ls-red" />
            <span className="text-[11px] font-body font-bold tracking-[0.24em] uppercase text-ls-red">
              HAOMTGV Framework
            </span>
          </div>

          <h2 className={`mt-6 text-4xl sm:text-5xl lg:text-7xl font-black font-display tracking-tight leading-[0.95] ${isLight ? 'text-ls-navy' : 'text-white'}`}>
            The H-A-O-M-T-G-V Agentic Governance Framework
          </h2>

          <p className={`mt-6 text-lg sm:text-2xl font-bold font-display leading-snug ${isLight ? 'text-ls-navy' : 'text-white'}`}>
            Humans authorize. Agents act. Orchestration orders. Memory persists. Tools stay sandboxed. Governance gates. Value verified.
          </p>

          <p className={`mt-6 text-sm sm:text-base leading-relaxed max-w-2xl ${isLight ? 'text-ls-grey-ink' : 'text-slate-300'}`}>
            HAOMTGV is the operating architecture behind the LightSpeed AI-Native Company Builder. It connects human authority, agent execution, orchestration, memory, sandboxed tools, governance, and measurable outcomes into a single auditable, scalable enterprise system. HAOMTGV is the operating architecture behind the LightSpeed AI-Native Company Builder.
          </p>

          <Link
            to="/haomtgv"
            className={`group mt-8 inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase ${isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}
          >
            HAOMTGV Framework
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        {/* ── Seven-pillar framework visualization ── */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <div className={`border-t ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}>
              {ARCHITECTURE_DIMENSIONS.map((dimension) => (
                <div
                  key={dimension.id}
                  className={`grid grid-cols-12 gap-4 items-baseline py-4 border-b ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}
                >
                  <span className={`col-span-2 text-sm font-bold tracking-widest ${dimension.accent === 'red' ? 'text-ls-red' : 'text-ls-cyan'}`}>
                    {dimension.letter}
                  </span>
                  <span className={`col-span-10 text-sm sm:text-base font-semibold font-display ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                    {dimension.title}
                    <span className={`block mt-1 text-xs font-normal font-body ${isLight ? 'text-ls-grey-dark' : 'text-slate-400'}`}>
                      {dimension.tagline}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <HaomtgvUnifiedArchitecture theme={theme} />
          </div>
        </div>

        {/* ── Design & proof registers ── */}
        <div className={`mt-24 border-t pt-12 ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}>
          <div className="max-w-3xl">
            <h3 className={`text-2xl sm:text-3xl font-black font-display tracking-tight ${isLight ? 'text-ls-navy' : 'text-white'}`}>
              Two registers, one framework
            </h3>
            <p className={`mt-4 text-sm sm:text-base leading-relaxed ${isLight ? 'text-ls-grey-dark' : 'text-slate-400'}`}>
              Every pillar answers a design question and ships a governance proof. Design without proof is a PowerPoint; proof without design is a tool you cannot teach.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {REGISTERS.map((r) => (
              <div
                key={r.letter}
                className={`border p-6 ${isLight ? 'border-ls-navy/10 bg-white' : 'border-white/10 bg-[#050B1A]/60'}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-10 h-10 flex items-center justify-center font-display font-black text-xl ${r.letter === 'G' ? 'border border-ls-red text-ls-red' : 'border border-ls-cyan text-ls-cyan'}`}>
                    {r.letter}
                  </span>
                  <span className={`text-sm font-bold font-display ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                    {r.pillar}
                  </span>
                </div>
                <div className="mt-4 space-y-3">
                  <div>
                    <span className="text-[10px] font-body font-bold tracking-[0.2em] uppercase text-ls-cyan block">
                      Design question
                    </span>
                    <p className={`mt-1 text-sm leading-relaxed ${isLight ? 'text-ls-grey-dark' : 'text-slate-300'}`}>
                      {r.designQuestion}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] font-body font-bold tracking-[0.2em] uppercase text-ls-red block">
                      Governance proof
                    </span>
                    <p className={`mt-1 text-sm leading-relaxed ${isLight ? 'text-ls-grey-dark' : 'text-slate-300'}`}>
                      {r.proof}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Operating journey ── */}
        <div className={`mt-24 border-t pt-12 ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}>
          <div className="flex flex-wrap gap-x-3 gap-y-8">
            {JOURNEY_STEPS.map((item, index) => (
              <React.Fragment key={item.step}>
                <div className="w-[calc(50%-1.5rem)] sm:w-[calc(33.333%-1.5rem)] lg:w-[calc(14.285%-1.5rem)] min-w-[150px]">
                  <div className={`text-[11px] font-bold tracking-[0.2em] ${isLight ? 'text-ls-red' : 'text-ls-cyan'}`}>
                    {item.step}
                  </div>
                  <div className={`mt-3 text-xs font-bold uppercase tracking-wider ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                    {item.letter} · {item.layer}
                  </div>
                  <div className={`mt-3 text-sm font-semibold leading-snug ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                    {item.title}
                  </div>
                  <p className={`mt-2 text-xs leading-relaxed ${isLight ? 'text-ls-grey-dark' : 'text-slate-400'}`}>
                    {item.desc}
                  </p>
                </div>
                {index < JOURNEY_STEPS.length - 1 && (
                  <span className="hidden lg:block self-center text-ls-cyan/50" aria-hidden="true">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* ── Closed-loop pipeline ── */}
        <div className={`mt-24 border-t pt-12 ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4">
              <p className={`text-lg sm:text-2xl font-bold font-display leading-snug ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                HAOMTGV Closed-Loop AI Pipeline Diagram
              </p>
              <p className={`mt-4 text-sm leading-relaxed max-w-md ${isLight ? 'text-ls-grey-dark' : 'text-slate-400'}`}>
                Seven connected dimensions form an auditable, scalable enterprise system.
              </p>
            </div>
            <div className="lg:col-span-8">
              <HaomtgvPipelineDiagram theme={theme} />
            </div>
          </div>
        </div>

        {/* ── Governance core ── */}
        <div className={`mt-24 border-t pt-12 ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}>
          <div className="max-w-3xl">
            <h3 className={`text-2xl sm:text-3xl font-black font-display tracking-tight ${isLight ? 'text-ls-navy' : 'text-white'}`}>
              Governance core
            </h3>
            <p className={`mt-4 text-sm sm:text-base leading-relaxed ${isLight ? 'text-ls-grey-dark' : 'text-slate-400'}`}>
              Five cross-cutting mechanics support all seven pillars. Governance is built into the operating model, not added after execution.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {GOVERNANCE_CORE.map((g) => {
              const Icon = g.icon;
              return (
                <div
                  key={g.title}
                  className={`border p-5 ${isLight ? 'border-ls-navy/10 bg-white' : 'border-white/10 bg-[#050B1A]/60'}`}
                >
                  <Icon className="w-5 h-5 text-ls-cyan" aria-hidden="true" />
                  <p className={`mt-3 text-sm font-bold font-display ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                    {g.title}
                  </p>
                  <p className={`mt-2 text-xs leading-relaxed ${isLight ? 'text-ls-grey-dark' : 'text-slate-400'}`}>
                    {g.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Closing statement ── */}
        <div className={`mt-24 border-t pt-12 ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}>
          <p className={`text-xl sm:text-3xl font-black font-display tracking-tight ${isLight ? 'text-ls-navy' : 'text-white'}`}>
            Governed agentic AI — human-led, machine-executed, fully audited.
          </p>
          <p className={`mt-4 text-sm sm:text-base leading-relaxed max-w-2xl ${isLight ? 'text-ls-grey-dark' : 'text-slate-400'}`}>
            Company Builder, Use Cases, and Policy — three pillars of one proof stack. HAOMTGV is Company Builder evidence; the same material serves Use Cases and Policy. Never present the framework apart from the proof stack that earned it.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HAOMTGVArchitectureSection;
 
 
