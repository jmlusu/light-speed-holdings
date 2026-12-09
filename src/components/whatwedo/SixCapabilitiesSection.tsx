import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  GitFork,
  HardDrive,
  Network,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from 'lucide-react';

import type { SolutionStatus } from '../../site/StatusBadge';

interface CapabilityDetail {
  id: string;
  num: string;
  title: string;
  status: SolutionStatus;
  icon: LucideIcon;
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

const CAPABILITY_GROUPS = [
  { label: 'Build & Automate', capabilities: SIX_CAPABILITIES.slice(0, 3) },
  { label: 'Integrate & Govern', capabilities: SIX_CAPABILITIES.slice(3, 6) },
];

const STATUS_NOTES: Partial<Record<SolutionStatus, string>> = {
  'IN-HOUSE': 'Built and operated in our own company first.',
  'IN DEVELOPMENT': 'In development — available for scoped early engagement.',
  PILOT: 'In pilot — available for scoped early engagement.',
};

interface SixCapabilitiesSectionProps {
  theme?: 'light' | 'dark';
}

/**
 * Section 5 — six capability areas. A fixed light editorial band in both
 * themes: a sticky selector on the left, a detail inspector on the right.
 */
export const SixCapabilitiesSection: React.FC<SixCapabilitiesSectionProps> = () => {
  const [selectedCap, setSelectedCap] = useState<CapabilityDetail>(SIX_CAPABILITIES[0]);
  const navRef = useRef<HTMLDivElement | null>(null);

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, cap: CapabilityDetail) => {
    const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(event.key)) return;

    const tabs = navRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    if (!tabs || tabs.length === 0) return;

    event.preventDefault();
    const current = SIX_CAPABILITIES.indexOf(cap);
    let next = current;

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (current + 1) % SIX_CAPABILITIES.length;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (current - 1 + SIX_CAPABILITIES.length) % SIX_CAPABILITIES.length;
    else if (event.key === 'Home') next = 0;
    else next = SIX_CAPABILITIES.length - 1;

    const nextTab = tabs[next];
    nextTab.focus();
    setSelectedCap(SIX_CAPABILITIES[next]);
  };

  return (
    <section
      id="six-capabilities"
      className="wwd-band wwd-band--paper wwd-practice"
      aria-labelledby="wwd-practice-title"
    >
      <div className="wwd-wrap">
        <header className="wwd-section-head wwd-section-head--split">
          <div>
            <span className="wwd-kicker">Six capability areas</span>
            <h2 id="wwd-practice-title" className="wwd-h2">
              What LightSpeed Builds
            </h2>
          </div>
          <p className="wwd-lead">
            Six capabilities, each mapped to the HAOMTGV operating model. Select one to see the
            problem it addresses, what we build, and how it connects to the pillars.
          </p>
        </header>

        <div className="wwd-practice-layout">
          <div className="wwd-practice-nav" ref={navRef}>
            {CAPABILITY_GROUPS.map((group) => (
              <div className="wwd-practice-group" key={group.label}>
                <h3 className="wwd-practice-group-title">{group.label}</h3>
                <div className="wwd-practice-tabs" role="tablist" aria-label={group.label}>
                  {group.capabilities.map((cap) => {
                    const isSelected = cap.id === selectedCap.id;
                    const Icon = cap.icon;

                    return (
                      <button
                        key={cap.id}
                        id={`wwd-cap-tab-${cap.id}`}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-controls="wwd-capability-panel"
                        tabIndex={isSelected ? 0 : -1}
                        className="wwd-practice-tab"
                        onClick={() => setSelectedCap(cap)}
                        onKeyDown={(event) => handleTabKeyDown(event, cap)}
                      >
                        <span className="wwd-practice-tab-index" aria-hidden="true">
                          {cap.num}
                        </span>
                        <Icon className="wwd-practice-tab-icon" strokeWidth={1.6} aria-hidden="true" />
                        <span className="wwd-practice-tab-body">
                          <span className="wwd-practice-tab-title">{cap.title}</span>
                          <span className="wwd-practice-tab-status">{cap.status}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div
            id="wwd-capability-panel"
            className="wwd-practice-detail"
            role="tabpanel"
            aria-live="polite"
            aria-labelledby={`wwd-cap-tab-${selectedCap.id}`}
          >
            <div className="wwd-practice-head">
              <a
                className="wwd-practice-thumb"
                href={selectedCap.image}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open a larger view of the ${selectedCap.title} capability illustration`}
              >
                <img
                  key={selectedCap.id}
                  src={selectedCap.image}
                  alt={`${selectedCap.title} — capability illustration`}
                  loading="lazy"
                />
              </a>

              <div className="wwd-practice-head-main">
                <span className="wwd-label">Capability {selectedCap.num}</span>
                <h3 className="wwd-h3">{selectedCap.title}</h3>
                <div className="wwd-practice-status">
                  <span className="wwd-practice-badge">{selectedCap.status}</span>
                  {STATUS_NOTES[selectedCap.status] && (
                    <span className="wwd-practice-status-note">
                      {STATUS_NOTES[selectedCap.status]}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="wwd-practice-body">
              <div className="wwd-practice-copy">
                <div>
                  <span className="wwd-label">Overview &amp; definition</span>
                  <p className="wwd-lead">{selectedCap.whatItIs}</p>
                </div>

                <blockquote className="wwd-practice-problem">
                  <span className="wwd-label">Problem addressed</span>
                  <p className="wwd-body">{selectedCap.problem}</p>
                </blockquote>

                <div>
                  <span className="wwd-label">What this capability includes</span>
                  <ul className="wwd-practice-list">
                    {selectedCap.whatWeBuild.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="wwd-practice-arch">
                  <p>
                    <strong>Architecture link:</strong> {selectedCap.architectureConnection}
                  </p>
                  {selectedCap.relatedResearch && selectedCap.relatedResearch.length > 0 && (
                    <div className="wwd-practice-research">
                      <span className="wwd-label">Related research</span>
                      {selectedCap.relatedResearch.map((link) => (
                        <Link
                          key={link.slug}
                          to={`/insights/${link.slug}`}
                          className="wwd-practice-research-link"
                        >
                          <span>{link.title}</span>
                          <ArrowRight aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <aside className="wwd-practice-flow" aria-label={`${selectedCap.diagramTitle} execution flow`}>
                <span className="wwd-label">Execution flow diagram</span>
                <h4 className="wwd-h4">{selectedCap.diagramTitle}</h4>

                <ol className="wwd-practice-flow-list">
                  {selectedCap.diagramSteps.map((step, index) => (
                    <li key={step}>
                      <span className="wwd-practice-flow-index" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>

                <div className="wwd-practice-flow-foot">
                  <span>HAOMTGV-aligned</span>
                  <span>Reference architecture</span>
                </div>
              </aside>
            </div>

            <div className="wwd-practice-cta">
              <Link to="/contact" className="wwd-btn wwd-btn--primary">
                <span>Start a Conversation</span>
                <ArrowRight aria-hidden="true" />
              </Link>
              <a href="#how-we-deliver" className="wwd-link">
                <span>See How We Deliver</span>
                <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SixCapabilitiesSection;
