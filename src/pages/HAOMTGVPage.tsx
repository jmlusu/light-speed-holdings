import React, { useState } from 'react';
import { ArrowDownRight, ArrowRight, Check, Circle, Link as LinkIcon } from 'lucide-react';
import { ApprovalMatrixWalkthrough } from '../components/haomtgv/ApprovalMatrixWalkthrough';
import { HaomtgvBlueprintHero } from '../components/haomtgv/HaomtgvBlueprintHero';
import { HaomtgvGlyphGallery } from '../components/haomtgv/HaomtgvGlyphGallery';
import { HaomtgvInfographic } from '../components/haomtgv/HaomtgvInfographic';
import { HaomtgvPipelineDiagram } from '../components/haomtgv/HaomtgvPipelineDiagram';

interface HAOMTGVPageProps {
  theme: 'light' | 'dark';
  onRequestBriefing?: (summary?: string) => void;
}

type Pillar = {
  letter: 'H' | 'A' | 'O' | 'M' | 'T' | 'G' | 'V';
  name: string;
  shortName: string;
  description: string;
  question: string;
  proof: string;
  failure: string;
  regulator: string;
  tone: 'red' | 'cyan';
};

const PILLARS: Pillar[] = [
  { letter: 'H', name: 'Human Authority', shortName: 'Human', description: 'People establish intent, own outcomes, and retain final decision authority. Agents propose; humans decide what ships.', question: 'What do humans remain accountable for?', proof: 'Named human sign-off for consequential decisions through a five-tier approval matrix.', failure: 'Handing authority to agents without a sign-off path.', regulator: 'Accountability remains with a named, responsible person.', tone: 'red' },
  { letter: 'A', name: 'Agents', shortName: 'Agents', description: 'Specialised AI roles operate with explicit responsibilities, defined scopes, tools, and approval thresholds.', question: 'What work can agents perform?', proof: 'Role-bounded personas with explicit domain scope and permission boundaries.', failure: 'Unbounded agents with implicit, unreviewed permissions.', regulator: 'Documented roles, least-privilege access, and auditable delegation.', tone: 'cyan' },
  { letter: 'O', name: 'Orchestration', shortName: 'Orchestration', description: 'Deterministic coordination routes tasks, information, and decisions across operational workflows.', question: 'How do agents coordinate?', proof: 'Message bus, task graphs, and department topologies encoded as computable policy schemas.', failure: 'Agents acting without coordination, duplicating or conflicting work.', regulator: 'Auditable routing and reproducible workflow state.', tone: 'cyan' },
  { letter: 'M', name: 'Memory', shortName: 'Memory', description: 'Persistent contextual state enables agents to recall relevant information across long-running work.', question: 'How does the organisation retain context?', proof: 'Six-type enterprise memory and sovereign, on-soil runtime controls.', failure: 'Model and data leakage to third-party providers.', regulator: 'Data residency, retention, and retrieval controls are inspectable.', tone: 'cyan' },
  { letter: 'T', name: 'Tools', shortName: 'Tools', description: 'Controlled execution environments provide authorised access to APIs, data, and external actions.', question: 'How do agents interact with the world?', proof: 'Canonical seven-tool boundary with isolated execution and scoped access.', failure: 'Agents invoking arbitrary tools or exfiltrating data.', regulator: 'External actions are bounded, logged, and permissioned.', tone: 'cyan' },
  { letter: 'G', name: 'Governance', shortName: 'Governance', description: 'A continuous control layer incorporates approval policies, audit evidence, risk classification, and human accountability.', question: 'How do we control agents?', proof: 'Five-tier gates, policy-as-code, circuit breakers, and immutable audit evidence.', failure: 'No control plane; agents run unchecked.', regulator: 'Policy, approval state, and audit history remain reviewable.', tone: 'red' },
  { letter: 'V', name: 'Value', shortName: 'Value', description: 'Business performance is measured through cost, latency, quality, adoption, and operational outcomes.', question: 'What outcomes and proof are produced?', proof: 'KPI collectors, drift telemetry, and SHA-256 audit chains.', failure: 'Claims without evidence or an auditable feedback loop.', regulator: 'Outcomes are reproducible, measurable, and evidence-led.', tone: 'cyan' },
];

const GOVERNANCE_PRINCIPLES = [
  ['01', 'Five-tier approval state machine', 'Low-risk work proceeds; high-impact actions sit behind cryptographic human sign-off.'],
  ['02', 'Canonical seven-tool boundary', 'ToolRunner rejects anything outside the approved tool vocabulary.'],
  ['03', 'Policy-as-code', 'Governance is encoded as computable policy schemas, not prose alone.'],
  ['04', 'Sovereign inference', 'On-soil model runtimes protect organisational context and telemetry.'],
  ['05', 'Immutable audit and evidence', 'Audit chains and KPI collectors report outcomes as evidence.'],
] as const;

const IMAGE_PATH = '/src/assets/images/';

function EditorialImage({ filename, alt, aspect = 'aspect-[16/9]', tone = 'dark' }: { filename: string; alt: string; aspect?: string; tone?: 'dark' | 'light' }) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className={`relative ${aspect} overflow-hidden border ${tone === 'dark' ? 'border-white/10 bg-[#050B1A]' : 'border-ls-navy/10 bg-white'} group`}>
      {!failed && <img src={`${IMAGE_PATH}${filename}`} alt={alt} onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />}
      <div className={`absolute inset-0 ${failed ? 'opacity-100' : 'opacity-0'} transition-opacity`} aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(0,191,255,.22),transparent_28%),linear-gradient(135deg,#070A40,#050B1A)]" />
        <div className="absolute inset-[12%] border border-ls-cyan/30 [clip-path:polygon(12%_0,100%_0,88%_100%,0_100%)]" />
        <div className="absolute left-[18%] top-[28%] h-px w-[64%] bg-ls-cyan/70 rotate-[-12deg]" />
        <div className="absolute left-[28%] top-[62%] h-px w-[54%] bg-ls-red/80 rotate-[18deg]" />
        <span className="absolute bottom-5 left-5 text-[10px] font-bold uppercase tracking-[0.24em] text-white/60">Image placeholder · {filename}</span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#050B1A]/70 via-transparent to-transparent" aria-hidden="true" />
    </figure>
  );
}

function SectionLabel({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={`text-[11px] font-bold uppercase tracking-[0.28em] ${dark ? 'text-ls-cyan' : 'text-ls-red'}`}>{children}</p>;
}

function PrincipleDiagram({ dark }: { dark: boolean }) {
  return (
    <div className={`relative min-h-[300px] overflow-hidden border p-6 sm:p-10 ${dark ? 'border-white/10 bg-[#050B1A]' : 'border-ls-navy/10 bg-white'}`} aria-label="Relationship between human authority, governed execution, and measurable value">
      <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ls-red/70 bg-ls-red/10 p-4 text-center shadow-[0_0_50px_rgba(230,57,70,.18)]">
        <span className="text-[10px] font-bold uppercase tracking-widest text-ls-red">Human</span>
        <strong className="mt-2 block text-sm">Authority</strong>
      </div>
      {[
        ['top-7 left-7', 'Governed\nexecution', 'text-ls-cyan'],
        ['bottom-7 right-7', 'Measured\nvalue', 'text-ls-cyan'],
        ['bottom-7 left-7', 'Delegated\nintelligence', 'text-ls-cyan'],
      ].map(([position, label, color]) => (
        <div key={label} className={`absolute ${position} flex h-24 w-32 items-center justify-center border border-ls-cyan/40 bg-ls-cyan/5 p-3 text-center text-xs font-bold uppercase tracking-wider ${color}`}>
          {label.split('\n').map((line) => <span key={line} className="block">{line}</span>)}
        </div>
      ))}
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true">
        <path d="M150 85 L285 140 M450 215 L315 165 M150 215 L285 165" fill="none" stroke="currentColor" strokeOpacity=".35" strokeDasharray="5 7" />
        <path d="M315 155 C390 110 420 90 485 70" fill="none" stroke="#00BFFF" strokeOpacity=".45" />
      </svg>
      <span className={`absolute bottom-5 right-5 text-[10px] uppercase tracking-[0.22em] ${dark ? 'text-white/40' : 'text-ls-grey-dark'}`}>Authority · execution · evidence</span>
    </div>
  );
}

export const HaomtgvPage: React.FC<HAOMTGVPageProps> = ({ theme, onRequestBriefing }) => {
  const isLight = theme === 'light';
  const [selectedLetter, setSelectedLetter] = useState<Pillar['letter']>('H');
  const active = PILLARS.find((pillar) => pillar.letter === selectedLetter) ?? PILLARS[0];
  const surface = isLight ? 'bg-ls-grey-light text-ls-navy' : 'bg-[#050B1A] text-white';
  const muted = isLight ? 'text-ls-grey-dark' : 'text-slate-300';

  return (
    <main className={surface}>
      <section className="relative overflow-hidden bg-[#050B1A] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_35%,rgba(0,191,255,.18),transparent_28%),linear-gradient(115deg,#070A40_0%,#050B1A_58%,#101b42_100%)]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 pb-16 pt-24 lg:grid-cols-[.88fr_1.12fr] lg:items-center lg:px-12 lg:pb-24 lg:pt-32">
          <div className="relative z-10">
            <div className="mb-8 flex gap-1" aria-hidden="true"><span className="h-1 flex-1 bg-[#070A40]" /><span className="h-1 flex-1 bg-[#E63946]" /><span className="h-1 flex-1 bg-[#00BFFF]" /></div>
            <SectionLabel dark>Operating Architecture</SectionLabel>
            <h1 id="haomtgv-title" className="mt-5 max-w-3xl text-5xl font-black leading-[.92] tracking-[-.045em] sm:text-7xl lg:text-8xl">The Architecture Behind AI-Native Companies.</h1>
            <p className="mt-7 max-w-2xl text-xl font-bold text-ls-cyan sm:text-2xl">Human Authority. Governed Agents. Measured Value.</p>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">HAOMTGV is LightSpeed's seven-dimensional operating architecture for designing, governing, and measuring AI-native organisations. It connects human decision authority with specialised AI agents, coordinated execution, persistent memory, controlled tools, continuous governance, and measurable business outcomes.</p>
            <p className="mt-7 text-xs font-bold uppercase tracking-[.35em] text-white/70">ASPIRE. ACT. ACHIEVE.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#dimensions-explorer" className="inline-flex items-center gap-2 bg-ls-red px-5 py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#c92f3b]">Explore the Architecture <ArrowRight className="h-4 w-4" /></a>
              <button type="button" onClick={() => onRequestBriefing?.('HAOMTGV Operating Architecture Briefing')} className="border border-white/30 px-5 py-3 text-xs font-bold uppercase tracking-widest text-white hover:border-ls-cyan hover:text-ls-cyan">Request an Architecture Briefing</button>
            </div>
          </div>
          <EditorialImage filename="haomtgv-hero-architecture.webp" alt="Abstract architectural composition representing the seven dimensions of the HAOMTGV operating architecture" aspect="aspect-[4/3] lg:aspect-[16/11]" />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[.8fr_1.2fr] lg:px-12 lg:py-28">
        <div><SectionLabel>The Design Principle</SectionLabel><h2 className="mt-4 max-w-xl text-4xl font-black leading-[.95] tracking-[-.04em] sm:text-6xl">AI Executes. Humans Decide.</h2><p className={`mt-6 max-w-md text-base leading-7 ${muted}`}>HAOMTGV is built around a simple operating principle: machines execute delegated work, while people retain authority over intent, accountability, policy, and consequential decisions.</p></div>
        <div className="space-y-8"><PrincipleDiagram dark={!isLight} /><div className="grid gap-6 border-t border-ls-navy/15 pt-7 sm:grid-cols-3">
          {[['01', 'Human authority', 'People establish direction, define boundaries, and retain accountability.'], ['02', 'Governed execution', 'Specialised agents work through controlled workflows, tools, and approvals.'], ['03', 'Measurable value', 'Operational evidence and business outcomes inform continuous improvement.']].map(([num, title, body]) => <div key={num}><span className="text-xs font-bold text-ls-red">{num}</span><h3 className="mt-2 text-lg font-bold">{title}</h3><p className={`mt-2 text-sm leading-6 ${muted}`}>{body}</p></div>)}
        </div></div>
      </section>

      <section id="dimensions-explorer" className={`border-y ${isLight ? 'border-ls-navy/10 bg-white' : 'border-white/10 bg-[#0A1330]'}`}>
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28"><SectionLabel>The HAOMTGV Framework</SectionLabel><h2 className="mt-4 max-w-4xl text-4xl font-black leading-[.95] tracking-[-.04em] sm:text-6xl">Seven Dimensions. One Operating Architecture.</h2><p className={`mt-6 max-w-2xl text-base leading-7 ${muted}`}>Seven interdependent dimensions make the operating model legible, governable, and measurable. Select a dimension to inspect its role, evidence, and accountability boundary.</p>
          <div className="mt-12 grid grid-cols-2 border-l border-t border-ls-navy/15 sm:grid-cols-4 lg:grid-cols-7">{PILLARS.map((pillar) => <button key={pillar.letter} type="button" aria-label={`Select ${pillar.name}`} aria-pressed={active.letter === pillar.letter} onClick={() => setSelectedLetter(pillar.letter)} className={`min-h-32 border-b border-r border-ls-navy/15 p-4 text-left transition-colors ${active.letter === pillar.letter ? 'bg-ls-red text-white' : isLight ? 'bg-white hover:bg-ls-cyan/5' : 'bg-[#0A1330] hover:bg-white/5'}`}><span className={`block text-5xl font-black ${active.letter === pillar.letter ? 'text-white' : pillar.tone === 'red' ? 'text-ls-red' : 'text-ls-cyan'}`}>{pillar.letter}</span><span className="mt-3 block text-[10px] font-bold uppercase tracking-wider">{pillar.shortName}</span></button>)}</div>
          <div className={`mt-8 grid gap-10 border p-6 sm:p-10 lg:grid-cols-[.7fr_1.3fr] ${isLight ? 'border-ls-navy/10 bg-ls-grey-light' : 'border-white/10 bg-[#050B1A]'}`}>
            <div><span className={`text-8xl font-black leading-none ${active.tone === 'red' ? 'text-ls-red' : 'text-ls-cyan'}`}>{active.letter}</span><h3 className="mt-5 text-3xl font-black tracking-tight">{active.name}</h3><p className={`mt-4 text-lg font-semibold leading-7 ${active.tone === 'red' ? 'text-ls-red' : 'text-ls-cyan'}`}>{active.description}</p></div>
            <div className="grid gap-7 sm:grid-cols-2"><div><SectionLabel>Design question</SectionLabel><p className="mt-2 font-bold">{active.question}</p></div><div><SectionLabel>Governance proof</SectionLabel><p className={`mt-2 text-sm leading-6 ${muted}`}>{active.proof}</p></div><div><SectionLabel>Failure mode</SectionLabel><p className={`mt-2 text-sm leading-6 ${muted}`}>{active.failure}</p></div><div><SectionLabel>Regulator perspective</SectionLabel><p className={`mt-2 text-sm leading-6 ${muted}`}>{active.regulator}</p></div></div>
          </div>
        </div>
      </section>

      <section className="bg-[#070A40] py-20 text-white lg:py-28"><div className="mx-auto max-w-7xl px-6 lg:px-12"><SectionLabel dark>System Architecture</SectionLabel><div className="mt-4 grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:items-end"><h2 className="max-w-2xl text-4xl font-black leading-[.95] tracking-[-.04em] sm:text-6xl">An Integrated System. Not Seven Isolated Components.</h2><p className="max-w-xl text-base leading-7 text-slate-300">Human authority defines intent. Agents receive delegated responsibility. Orchestration coordinates work. Memory provides continuity. Tools enable controlled execution. Governance applies across the architecture, while value measurement feeds improvement back into decisions.</p></div><div className="mt-14"><HaomtgvBlueprintHero /></div><div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[['H', 'Intent and authority'], ['A/O', 'Delegation and coordination'], ['M/T', 'Context and execution'], ['G/V', 'Control and evidence']].map(([key, label]) => <div key={key} className="border border-white/15 p-5"><span className="text-2xl font-black text-ls-cyan">{key}</span><p className="mt-3 text-sm font-bold uppercase tracking-wider text-white/80">{label}</p></div>)}</div></div></section>

      <section id="governance-matrix" className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28"><div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]"><div><SectionLabel>Human Accountability</SectionLabel><h2 className="mt-4 text-4xl font-black leading-[.95] tracking-[-.04em] sm:text-6xl">Autonomy Without Losing Control.</h2><p className={`mt-6 text-base leading-7 ${muted}`}>Governance is not an approval step added at the end. It is the control layer embedded throughout the operating architecture, making autonomy bounded, observable, and interruptible.</p><EditorialImage filename="haomtgv-governance-control.webp" alt="Architectural visualization of governance checkpoints and controlled enterprise execution" aspect="aspect-[16/10]" tone={isLight ? 'light' : 'dark'} /></div><div><div className="grid gap-3 border-t border-ls-navy/15">{GOVERNANCE_PRINCIPLES.map(([num, title, body]) => <div key={num} className="grid gap-4 border-b border-ls-navy/15 py-5 sm:grid-cols-[56px_1fr]"><span className="text-xs font-bold text-ls-red">{num}</span><div><h3 className="font-bold">{title}</h3><p className={`mt-2 text-sm leading-6 ${muted}`}>{body}</p></div></div>)}</div><div className="mt-10"><ApprovalMatrixWalkthrough theme={theme} /></div></div></div></section>

      <section className={`border-y ${isLight ? 'border-ls-navy/10 bg-white' : 'border-white/10 bg-[#0A1330]'}`}><div className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28"><SectionLabel>Closed-Loop Execution</SectionLabel><h2 className="mt-4 max-w-3xl text-4xl font-black leading-[.95] tracking-[-.04em] sm:text-6xl">From Human Intent to Measurable Outcomes.</h2><p className={`mt-6 max-w-2xl text-base leading-7 ${muted}`}>This is an interaction model, not a rigid sequence. Work can return to memory, pause at a governance checkpoint, or feed new evidence back into human strategy.</p><div className="mt-12"><HaomtgvPipelineDiagram theme={theme} /></div><div className="mt-10 grid gap-3 md:grid-cols-4">{['Intent and authorisation', 'Delegation and coordination', 'Context and controlled execution', 'Governance, measurement, feedback'].map((label, index) => <div key={label} className="border-l-2 border-ls-cyan pl-4"><span className="text-xs font-bold text-ls-red">0{index + 1}</span><p className="mt-2 text-sm font-bold">{label}</p></div>)}</div></div></section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28"><div className="grid gap-12 lg:grid-cols-[1fr_.9fr] lg:items-center"><div><SectionLabel>Designed for Real Operations</SectionLabel><h2 className="mt-4 max-w-2xl text-4xl font-black leading-[.95] tracking-[-.04em] sm:text-6xl">An Architecture Built for Enterprise Execution.</h2><p className={`mt-6 max-w-xl text-base leading-7 ${muted}`}>HAOMTGV provides a foundation for organisations that need intelligent execution without surrendering accountability: company building, venture studios, governed enterprise AI, multi-agent environments, workflows, automation, decision support, and measurable transformation.</p><div className="mt-8 flex flex-wrap gap-3">{[['What We Do', '/what-we-do'], ['AI Assessment', '/ai-assessment'], ['Pharos', '/pharos']].map(([label, href]) => <a key={href} href={href} className="inline-flex items-center gap-2 border border-ls-navy/20 px-4 py-3 text-xs font-bold uppercase tracking-widest hover:border-ls-red hover:text-ls-red">{label}<ArrowRight className="h-4 w-4" /></a>)}</div></div><EditorialImage filename="haomtgv-enterprise-application.webp" alt="Modern enterprise environment representing intelligent operational systems" aspect="aspect-[4/5]" tone={isLight ? 'light' : 'dark'} /></div><div className="mt-20"><HaomtgvInfographic theme={theme} /></div><div className="mt-12"><HaomtgvGlyphGallery theme={theme} /></div></section>

      <section className="relative overflow-hidden bg-[#050B1A] text-white"><div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_45%,rgba(0,191,255,.18),transparent_30%),linear-gradient(90deg,#050B1A_20%,transparent)]" aria-hidden="true" /><div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-12 lg:py-36"><div className="max-w-3xl"><SectionLabel dark>The Future of Enterprise Execution</SectionLabel><h2 className="mt-5 text-5xl font-black leading-[.92] tracking-[-.045em] sm:text-7xl">Build Intelligence Into the Way Your Organisation Works.</h2><p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">HAOMTGV provides the architecture for combining human judgement, specialised AI execution, operational governance, and measurable value. The objective is not simply to introduce AI into existing workflows. It is to build organisations designed to operate intelligently, responsibly, and continuously.</p><div className="mt-9 flex flex-wrap gap-3"><button type="button" onClick={() => onRequestBriefing?.('HAOMTGV Operating Architecture Briefing')} className="bg-ls-red px-5 py-3 text-xs font-bold uppercase tracking-widest hover:bg-[#c92f3b]">Request an Architecture Briefing</button><a href="/what-we-do" className="border border-white/30 px-5 py-3 text-xs font-bold uppercase tracking-widest hover:border-ls-cyan hover:text-ls-cyan">Explore What We Do</a></div></div><div className="mt-12 lg:absolute lg:bottom-0 lg:right-12 lg:mt-0 lg:w-[42%]"><EditorialImage filename="haomtgv-closing-vision.webp" alt="Expansive architectural horizon representing the next operating model" aspect="aspect-[21/9]" /></div></div></section>
    </main>
  );
};

export default HaomtgvPage;
