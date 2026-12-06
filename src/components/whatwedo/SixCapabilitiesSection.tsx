import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../site/SectionHeading';
import { StatusBadge } from '../../site/StatusBadge';
import type { SolutionStatus } from '../../site/StatusBadge';
import { Building2, Zap, GitFork, Network, HardDrive, ShieldCheck, CheckCircle2, Lock, ArrowUpRight } from 'lucide-react';
import { Icon3D, Icon3DName } from '../common';

interface CapabilityDetail {
  id: string;
  num: string;
  title: string;
  status: SolutionStatus;
  icon: any;
  icon3d: Icon3DName;
  image: string;
  whatItIs: string;
  problem: string;
  whatWeBuild: string[];
  architectureConnection: string;
  diagramTitle: string;
  diagramSteps: string[];
  relatedResearch?: { title: string; slug: string }[];
}

const SIX_CAPABILITIES: CapabilityDetail[] = [
  {
    id: 'cap-1',
    num: '01',
    title: 'AI-Native Company Building',
    status: 'IN-HOUSE',
    icon: Building2,
    icon3d: 'home',
    image: '/assets/images/cap1_company_building_1793817051020.avif',
    whatItIs: 'A strategy and build capability for launching and operating companies where AI agents perform core execution, with human authority retained at the decision layer.',
    problem: 'New ventures face management overhead, hiring delays, and slow operational setup before they can deliver.',
    whatWeBuild: [
      'Agent role hierarchies modelled on our own 90-role operating model (see research).',
      'CEO control panels with budget and approval limits.',
      'Self-hosted or cloud deployment environments.',
    ],
    architectureConnection: 'Connects Human Authority (H) to Orchestration (O) and Value (V) measurement.',
    diagramTitle: 'Venture Creation Pipeline',
    diagramSteps: ['Opportunity Definition', 'Operating Model Synthesis', 'Agent Workforce Deployment', 'Sovereign Launch'],
    relatedResearch: [{ title: 'Inside a 90-Agent Company', slug: 'inside-a-90-agent-company' }]
  },
  {
    id: 'cap-2',
    num: '02',
    title: 'Intelligent Workflow Automation',
    status: 'PILOT',
    icon: Zap,
    icon3d: 'lightning',
    image: '/assets/images/cap2_workflow_automation_1793817065625.avif',
    whatItIs: 'Automation that turns multi-step manual tasks into defined execution paths.',
    problem: 'Work waits for staff, manual copying between applications, and email approvals.',
    whatWeBuild: [
      'Document and report pipelines that start from raw data.',
      'WhatsApp customer and order assistants.',
      'Airtel Money, TNM Mpamba, and PayChangu transaction integrations.',
    ],
    architectureConnection: 'Pairs Specialized Agents (A) with System Tools (T).',
    diagramTitle: 'Workflow Compression Flow',
    diagramSteps: ['Multi-Source Ingestion', 'Agent Decomposition', 'Tool Invocations', 'Verified Output'],
  },
  {
    id: 'cap-3',
    num: '03',
    title: 'Agentic Systems & Orchestration',
    status: 'IN-HOUSE',
    icon: GitFork,
    icon3d: 'orchestration',
    image: '/assets/images/cap3_agentic_orchestration_1793817079580.avif',
    whatItIs: 'Multi-agent task graphs that break complex work into coordinated subtasks.',
    problem: 'General-purpose chatbots struggle with multi-step work that needs specialized roles and controlled state.',
    whatWeBuild: [
      'Deterministic state machines for routing work.',
      'Parallel agent graphs with retries and regression checks.',
      'Agent-to-agent protocols with payload schema validation.',
    ],
    architectureConnection: 'Forms the Orchestration (O) engine that coordinates Agents (A) and Memory (M).',
    diagramTitle: 'Agent Network Routing',
    diagramSteps: ['Goal Parsing', 'Task Decomposition', 'Parallel Agent Execution', 'Result Synthesis'],
    relatedResearch: [{ title: 'Inside a 90-Agent Company', slug: 'inside-a-90-agent-company' }]
  },
  {
    id: 'cap-4',
    num: '04',
    title: 'Enterprise AI Integration',
    status: 'IN DEVELOPMENT',
    icon: Network,
    icon3d: 'network',
    image: '/assets/images/cap4_integration_pure_1793817124475.avif',
    whatItIs: 'Integration architecture that connects AI models to ERP, CRM, database, and internal software systems.',
    problem: 'Isolated AI prototypes cannot securely access legacy databases or perform transactional writes.',
    whatWeBuild: [
      'API gateway sandboxes with tokenized authentication.',
      'Connectors for SQL and unstructured data stores.',
      'Chichewa and English interfaces and API endpoints.',
    ],
    architectureConnection: 'Provides System Tools (T) and API boundaries for external execution.',
    diagramTitle: 'Integration Gateway',
    diagramSteps: ['API Authentication', 'Tool Sandbox Boundary', 'Enterprise Database Ingress', 'Safe Execution'],
  },
  {
    id: 'cap-5',
    num: '05',
    title: 'Organizational Memory & Knowledge Systems',
    status: 'PILOT',
    icon: HardDrive,
    icon3d: 'memory',
    image: '/assets/images/cap5_organizational_memory_1793817139478.avif',
    whatItIs: 'Persistent context storage for policies, historical lessons, and domain knowledge.',
    problem: 'Knowledge leaves when employees depart or rotate, so teams repeat solved problems.',
    whatWeBuild: [
      'Vector stores with semantic indexing.',
      'Policy and standard operating procedure knowledge bases.',
      'Context retention across sessions and long-running projects.',
    ],
    architectureConnection: 'Implements Organizational Memory (M), supplying context to Agents (A) before decisions.',
    diagramTitle: 'Context Retrieval Architecture',
    diagramSteps: ['Query Embedding', 'Vector Similarity Search', 'Domain Context Injection', 'Grounded Output'],
  },
  {
    id: 'cap-6',
    num: '06',
    title: 'AI Governance & Decision Infrastructure',
    status: 'IN-HOUSE',
    icon: ShieldCheck,
    icon3d: 'governance',
    image: '/assets/images/cap6_governance_infrastructure_1793817153646.avif',
    whatItIs: 'A risk-classified governance framework with human approval gates, compliance checks, and cryptographic audit records.',
    problem: 'Uncontrolled AI deployment can cause reputational damage, regulatory breaches, and incorrect automated actions.',
    whatWeBuild: [
      'A five-tier approval matrix (AUTO_APPROVE through CEO_ONLY).',
      'Four execution gates (Contract, DPA, Compliance, Security).',
      'Append-only SHA-256 audit logs.',
    ],
    architectureConnection: 'Forms the Governance (G) control layer across operations.',
    diagramTitle: 'Governance Gate Model',
    diagramSteps: ['Action Request', 'Risk Classification', 'Approval Gate Check', 'SHA-256 Ledger Entry'],
    relatedResearch: [{ title: 'Governing Autonomous Intelligence', slug: 'governing-autonomous-intelligence' }]
  },
];

interface SixCapabilitiesSectionProps {
  theme?: 'light' | 'dark';
}

export const SixCapabilitiesSection: React.FC<SixCapabilitiesSectionProps> = ({ theme = 'dark' }) => {
  const [selectedCap, setSelectedCap] = useState<CapabilityDetail>(SIX_CAPABILITIES[0]);
  const isLight = theme === 'light';

  return (
    <section id="six-capabilities" className={`py-24 px-6 lg:px-12 relative transition-colors duration-300 ${
      isLight ? 'bg-ls-grey-light text-ls-navy' : 'bg-[#0A0D14] text-white'
    }`}>
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          theme={theme}
          eyebrow="SIX CAPABILITY AREAS"
          title="What LightSpeed Builds"
          lead="Six capabilities, each mapped to the HAOMTGV operating model. Select one to see the problem it addresses, what we build, and how it connects to the pillars."
        />

        {/* Capability Navigation Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-12 mt-14 mb-16">
          <div className="lg:col-span-5">
            <h3 className={`text-base font-bold font-display uppercase tracking-wider pb-4 border-b ${isLight ? 'border-slate-200 text-ls-navy' : 'border-white/10 text-white'}`}>
              Build & Automate
            </h3>
            <div>
              {SIX_CAPABILITIES.slice(0, 3).map((cap) => {
                const isSelected = cap.id === selectedCap.id;
                return (
                  <button
                    key={cap.id}
                    onClick={() => setSelectedCap(cap)}
                    aria-pressed={isSelected}
                    className={`group w-full py-5 border-b text-left flex items-center gap-5 transition-colors cursor-pointer ${
                      isLight ? 'border-slate-200' : 'border-white/10'
                    }`}
                  >
                    <span className={`text-3xl sm:text-4xl font-black font-display leading-none w-12 shrink-0 transition-colors ${
                      isSelected
                        ? isLight ? 'text-ls-red-ink' : 'text-ls-red-bright'
                        : isLight ? 'text-ls-navy/20' : 'text-white/20'
                    }`}>
                      {cap.num}
                    </span>
                    <h4 className={`flex-1 text-lg font-bold font-display leading-tight transition-colors ${
                      isSelected
                        ? isLight ? 'text-ls-navy' : 'text-white'
                        : isLight ? 'text-slate-500 group-hover:text-ls-navy' : 'text-slate-400 group-hover:text-white'
                    }`}>
                      {cap.title}
                    </h4>
                    <Icon3D name={cap.icon3d} size="xs" className={isSelected ? '' : 'opacity-60'} />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className={`text-base font-bold font-display uppercase tracking-wider pb-4 border-b ${isLight ? 'border-slate-200 text-ls-navy' : 'border-white/10 text-white'}`}>
              Integrate & Govern
            </h3>
            <div>
              {SIX_CAPABILITIES.slice(3, 6).map((cap) => {
                const isSelected = cap.id === selectedCap.id;
                return (
                  <button
                    key={cap.id}
                    onClick={() => setSelectedCap(cap)}
                    aria-pressed={isSelected}
                    className={`group w-full py-5 border-b text-left flex items-center gap-5 transition-colors cursor-pointer ${
                      isLight ? 'border-slate-200' : 'border-white/10'
                    }`}
                  >
                    <span className={`text-3xl sm:text-4xl font-black font-display leading-none w-12 shrink-0 transition-colors ${
                      isSelected
                        ? isLight ? 'text-ls-red-ink' : 'text-ls-red-bright'
                        : isLight ? 'text-ls-navy/20' : 'text-white/20'
                    }`}>
                      {cap.num}
                    </span>
                    <h4 className={`flex-1 text-lg font-bold font-display leading-tight transition-colors ${
                      isSelected
                        ? isLight ? 'text-ls-navy' : 'text-white'
                        : isLight ? 'text-slate-500 group-hover:text-ls-navy' : 'text-slate-400 group-hover:text-white'
                    }`}>
                      {cap.title}
                    </h4>
                    <Icon3D name={cap.icon3d} size="xs" className={isSelected ? '' : 'opacity-60'} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Capability Inspector Detail */}
        <div aria-live="polite" className="text-left">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-6 border-b border-slate-200/20">
            <div className="flex items-start gap-4 sm:gap-6">
              <Icon3D name={selectedCap.icon3d} size="md" />
              <div>
                <span className="text-[11px] font-mono font-bold text-ls-cyan px-2 py-0.5 rounded bg-ls-cyan/10 inline-block mb-2">
                  CAPABILITY {selectedCap.num}
                </span>
                <h3 className={`text-3xl sm:text-5xl font-black font-display tracking-tight ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                  {selectedCap.title}
                </h3>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1">
              <StatusBadge status={selectedCap.status} theme={theme} />
              <span className={`text-[10px] font-body ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                {selectedCap.status === 'IN-HOUSE'
                  ? 'Built and operated in our own company first.'
                  : selectedCap.status === 'IN DEVELOPMENT'
                  ? 'In development — available for scoped early engagement.'
                  : selectedCap.status === 'PILOT'
                  ? 'In pilot — available for scoped early engagement.'
                  : ''}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-12 mt-10">
            {/* Left Column: Descriptions */}
            <div className="lg:col-span-7 space-y-9">
              <div>
                <h4 className={`text-xs font-mono font-bold uppercase tracking-widest mb-3 ${isLight ? 'text-ls-red-ink' : 'text-ls-red-bright'}`}>
                  Overview & Definition
                </h4>
                <p className={`text-lg sm:text-xl leading-relaxed font-medium ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>
                  {selectedCap.whatItIs}
                </p>
              </div>

              <blockquote className={`pl-5 border-l-2 ${isLight ? 'border-ls-red' : 'border-ls-red-bright'}`}>
                <h4 className={`text-xs font-mono font-bold uppercase tracking-widest mb-2 ${isLight ? 'text-ls-red-ink' : 'text-ls-red-bright'}`}>
                  Problem Addressed
                </h4>
                <p className={`text-base leading-relaxed ${isLight ? 'text-slate-700' : 'text-slate-200'}`}>
                  {selectedCap.problem}
                </p>
              </blockquote>

              <div>
                <h4 className={`text-xs font-mono font-bold uppercase tracking-widest mb-2 ${isLight ? 'text-ls-red-ink' : 'text-ls-red-bright'}`}>
                  What this capability includes
                </h4>
                <ul>
                  {selectedCap.whatWeBuild.map((item, idx) => (
                    <li key={idx} className={`flex items-start gap-3 py-3 border-b text-sm leading-relaxed ${
                      isLight ? 'border-slate-200' : 'border-white/10'
                    }`}>
                      <CheckCircle2 className="w-4 h-4 text-ls-cyan shrink-0 mt-0.5" />
                      <span className={isLight ? 'text-slate-700' : 'text-slate-300'}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`pt-5 border-t text-xs ${isLight ? 'border-slate-200 text-slate-600' : 'border-white/10 text-slate-300'}`}>
                <strong className={isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}>Architecture Link:</strong> {selectedCap.architectureConnection}
                {selectedCap.relatedResearch && (
                  <div className="mt-3 pt-3 border-t border-slate-200/20">
                    <strong className={isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}>Related Research:</strong>
                    {selectedCap.relatedResearch.map(link => (
                      <Link key={link.slug} to={`/insights/${link.slug}`} className="block mt-1 hover:text-white transition-colors underline">
                        {link.title} →
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Architectural Visual & Flow Diagram */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                {/* Architectural Visualization Preview */}
                <div className="relative w-full aspect-video overflow-hidden mb-8 group">
                  <img
                    key={selectedCap.id}
                    src={selectedCap.image}
                    alt={`${selectedCap.title} — capability illustration`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-4">
                    <span className="text-[10px] font-mono font-bold text-white tracking-widest uppercase bg-black/60 px-2.5 py-1 rounded backdrop-blur-sm border border-white/20">
                      Capability {selectedCap.num} Architecture
                    </span>
                  </div>
                </div>

                <span className="text-[10px] font-mono font-bold text-ls-cyan uppercase tracking-widest block mb-1">
                  Execution Flow Diagram
                </span>
                <h4 className={`text-xl font-bold font-display mb-5 ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                  {selectedCap.diagramTitle}
                </h4>

                <div className="relative">
                  {selectedCap.diagramSteps.map((step, idx) => (
                    <div key={idx} className={`py-3 border-b flex items-center justify-between text-xs font-mono transition-all hover:translate-x-1 ${
                      isLight ? 'border-slate-200 text-ls-navy' : 'border-white/10 text-white'
                    }`}>
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded bg-ls-cyan/20 text-ls-cyan text-[10px] font-bold flex items-center justify-center">
                          0{idx + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-40 text-ls-cyan" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 pt-4 border-t border-slate-200/20 text-[10px] font-mono text-slate-400 flex items-center justify-between">
                <span>HAOMTGV-aligned</span>
                <span className="text-ls-cyan font-bold">Reference architecture</span>
              </div>
            </div>
          </div>
        </div>

        {/* Inline CTA row */}
        <div className="mt-10 flex flex-wrap items-center gap-3.5">
          <Link
            to="/contact"
            className="ripple-on group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-bold text-xs tracking-widest bg-ls-red-cta hover:bg-ls-red-ink text-ls-white shadow-lg shadow-ls-red/30 hover:shadow-ls-red/50 transition-all cursor-pointer active:scale-[0.98]"
          >
            <span>Start a Conversation</span>
          </Link>
          <a
            href="#how-we-deliver"
            className={`px-6 py-3.5 rounded-full font-bold text-xs tracking-widest transition-all shadow-xs flex items-center gap-2 cursor-pointer active:scale-[0.98] ${
              isLight
                ? 'bg-ls-navy hover:bg-[#0c125e] text-ls-white shadow-md'
                : 'bg-ls-navy/90 hover:bg-ls-navy text-ls-white border border-white/10'
            }`}
          >
            <span className="text-[#00BFFF]">See How We Deliver</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default SixCapabilitiesSection;
