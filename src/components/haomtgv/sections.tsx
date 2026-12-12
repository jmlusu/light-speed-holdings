import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight, ArrowRight } from 'lucide-react';

import { DIMENSIONS } from './dimensions';import { DimensionMark } from './marks';
import { Visual } from './Visual';
import { HAOMTGV_IMAGES } from './media';
import {
  EXECUTION_STEPS,
  ExecutionLoopDiagram,
  SystemDiagram,
  SystemRolesMobile,
  ThesisDiagram,
} from './diagrams';
import { Reveal } from '../../motion';

interface SectionHeadProps {
  /** id for the <h2>, for aria-labelledby. */
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  split?: boolean;
}

const SectionHead: React.FC<SectionHeadProps> = ({ id, eyebrow, title, lead, split = false }) => (
  <Reveal variant="up">
    <header className={`hgv-head${split ? ' hgv-head--split' : ''}`}>
      <div>
        <p className="hgv-eyebrow">{eyebrow}</p>
        <h2 id={id} className="hgv-h2">
          {title}
        </h2>
      </div>
      {lead && <p className="hgv-lead">{lead}</p>}
    </header>
  </Reveal>
);

interface HeroProps {
  onRequestBriefing?: (summary?: string) => void;
}

/**
 * Section 01 — the operating architecture. The plate carries the composition;
 * the headline sits in the negative space the image leaves.
 */
export const HeroSection: React.FC<HeroProps> = ({ onRequestBriefing }) => (
  <section className="hgv-hero" aria-labelledby="haomtgv-title">
    <div className="hgv-wrap">
      <div className="hgv-brandbar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </div>

    <div className="hgv-stage">
      <Visual
        image={HAOMTGV_IMAGES.hero}
        slot="haomtgv-hero-architecture"
        className="hgv-stage-plate"
        annotation="01 / Hero"
        loading="eager"
        fetchPriority="high"
      />
      <div className="hgv-stage-scrim" aria-hidden="true" />

      <div className="hgv-wrap hgv-stage-inner hgv-hero-text">
        <p className="hgv-eyebrow">LIGHTSPEED OPERATING ARCHITECTURE</p>
        <h1 id="haomtgv-title" className="hgv-display">
          The Architecture Behind AI-Native Companies.
        </h1>
        <p className="hgv-hero-sub">Human Authority. Governed Agents. Measured Value.</p>
        <p className="hgv-hero-body">
          HAOMTGV is LightSpeed&apos;s seven-dimensional operating architecture for designing,
          governing, and measuring AI-native organisations. It connects human decision authority
          with specialised AI agents, coordinated execution, persistent memory, controlled tools,
          continuous governance, and measurable business outcomes.
        </p>
        <p className="hgv-tagline">ASPIRE. ACT. ACHIEVE.</p>
        <div className="hgv-cta-row">
          <a href="#dimensions" className="hgv-btn hgv-btn--primary">
            <span>Explore the Architecture</span>
            <ArrowDownRight aria-hidden="true" />
          </a>
          <button
            type="button"
            className="hgv-btn hgv-btn--ghost"
            onClick={() => onRequestBriefing?.('HAOMTGV Operating Architecture Briefing')}
          >
            Request an Architecture Briefing
          </button>
        </div>
      </div>
    </div>

    <div className="hgv-wrap">
      <nav className="hgv-rail" aria-label="HAOMTGV dimensions">
        {DIMENSIONS.map((dimension) => (
          <a
            key={dimension.letter}
            href={`#dim-${dimension.letter.toLowerCase()}`}
            className="hgv-rail-item"
          >
            <span className="hgv-rail-letter">{dimension.letter}</span>
            <span className="hgv-rail-name">{dimension.name}</span>
          </a>
        ))}
      </nav>
    </div>
  </section>
);

/**
 * Section 02 — the architectural thesis: AI executes, humans decide.
 */
export const ThesisSection: React.FC = () => (
  <section id="thesis" className="hgv-band hgv-band--paper hgv-band--ruled" aria-labelledby="hgv-thesis-title">
    <div className="hgv-wrap">
      <SectionHead
        id="hgv-thesis-title"
        eyebrow="THE DESIGN PRINCIPLE"
        title="AI Executes. Humans Decide."
        lead="AI systems should execute delegated work, coordinate processes, analyse information, and produce recommendations. Humans retain authority over intent, accountability, policy, and consequential decisions."
        split
      />

      <div className="hgv-thesis">
        <div className="hgv-thesis-figure">
          <Visual
            image={HAOMTGV_IMAGES.humanAuthority}
            slot="haomtgv-human-authority"
            annotation="02 / Authority"
            caption="Decision authority stays with a named person; delegation is a choice that can be revoked."
          />
        </div>

        <div className="hgv-thesis-body">
          <div className="hgv-principles">
            <article className="hgv-principle">
              <span className="hgv-principle-num" aria-hidden="true">
                01
              </span>
              <div className="hgv-principle-body">
                <h3 className="hgv-h3">HUMAN AUTHORITY</h3>
                <p className="hgv-body">
                  People establish direction, define boundaries, and retain accountability.
                </p>
              </div>
            </article>

            <article className="hgv-principle">
              <span className="hgv-principle-num" aria-hidden="true">
                02
              </span>
              <div className="hgv-principle-body">
                <h3 className="hgv-h3">GOVERNED EXECUTION</h3>
                <p className="hgv-body">
                  AI agents execute specialised responsibilities through controlled workflows,
                  tools, and approval mechanisms.
                </p>
              </div>
            </article>

            <article className="hgv-principle">
              <span className="hgv-principle-num" aria-hidden="true">
                03
              </span>
              <div className="hgv-principle-body">
                <h3 className="hgv-h3">MEASURABLE VALUE</h3>
                <p className="hgv-body">
                  Performance is assessed through operational evidence, business outcomes, and
                  continuous improvement.
                </p>
              </div>
            </article>
          </div>

          <div className="hgv-thesis-diagram">
            <ThesisDiagram />
          </div>
        </div>
      </div>
    </div>
  </section>
);

/**
 * Section 03 — the seven dimensions, in canonical order.
 */
export const DimensionsSection: React.FC = () => (
  <section id="dimensions" className="hgv-band hgv-band--canvas hgv-band--ruled" aria-labelledby="hgv-dimensions-title">
    <div className="hgv-wrap">
      <SectionHead
        id="hgv-dimensions-title"
        eyebrow="THE HAOMTGV FRAMEWORK"
        title="Seven Dimensions. One Operating Architecture."
        lead="HAOMTGV brings seven interdependent dimensions together into one coherent operating model."
        split
      />

      <div className="hgv-dims-overview">
        <Visual
          image={HAOMTGV_IMAGES.sevenDimensions}
          slot="haomtgv-seven-dimensions"
          annotation="03 / Seven Dimensions"
          caption="Seven structural layers, one foundation, cross-cutting governance, and a value loop that feeds the next decision."
        />
      </div>

      <div className="hgv-dims">
        {DIMENSIONS.map((dimension) => (
          <article
            key={dimension.letter}
            id={`dim-${dimension.letter.toLowerCase()}`}
            className="hgv-dim"
            aria-labelledby={`hgv-dim-${dimension.letter}-title`}
          >
            <div className="hgv-dim-figure">
              <span className="hgv-dim-letter" aria-hidden="true">
                {dimension.letter}
              </span>
              <span className="hgv-dim-mark">
                <DimensionMark dimension={dimension.letter} />
              </span>
            </div>

            <div className="hgv-dim-body">
              <div className="hgv-dim-head">
                <h3 id={`hgv-dim-${dimension.letter}-title`} className="hgv-dim-name">
                  {dimension.name}
                </h3>
                <span className="hgv-dim-role">{dimension.letter}</span>
              </div>
              <p className="hgv-dim-def">{dimension.definition}</p>
              <p className="hgv-dim-note">{dimension.mechanism}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/**
 * Section 04 — how the dimensions work together.
 */
export const SystemSection: React.FC = () => (
  <section id="system" className="hgv-band hgv-band--raise hgv-band--ruled" aria-labelledby="hgv-system-title">
    <div className="hgv-wrap">
      <SectionHead
        id="hgv-system-title"
        eyebrow="SYSTEM ARCHITECTURE"
        title="An Integrated System. Not Seven Isolated Components."
        lead="The dimensions are not a sequence. Human intent enters the system once; orchestration, memory, tools, and governance carry it through execution; value measurement returns evidence to the people who set the intent."
        split
      />

      <SystemDiagram />
      <SystemRolesMobile />
    </div>
  </section>
);

/**
 * Section 05 — governance as the control layer. The live five-tier
 * walkthrough is composed in from the page so the retained component stays
 * mounted exactly where it shipped. The band follows the site theme so the
 * walkthrough's own contrast treatment stays correct.
 */
interface GovernanceSectionProps {
  children?: React.ReactNode;
}

export const GovernanceSection: React.FC<GovernanceSectionProps> = ({ children }) => (
  <section id="governance" className="hgv-band hgv-band--canvas hgv-band--ruled" aria-labelledby="hgv-governance-title">
    <div className="hgv-wrap">
      <SectionHead
        id="hgv-governance-title"
        eyebrow="HUMAN ACCOUNTABILITY"
        title="Autonomy Without Losing Control."
        lead="Governance is not an approval step attached to the end of a workflow. It is embedded throughout the operating architecture: every transition carries policy, risk classification, evidence, and a named human accountable for the outcome."
        split
      />

      <div className="hgv-gov">
        <div className="hgv-gov-figure">
          <Visual
            image={HAOMTGV_IMAGES.governanceControl}
            slot="haomtgv-governance-control"
            annotation="05 / Control"
            caption="Approval boundaries, decision checkpoints, and audit evidence are part of the structure, not an afterthought."
          />
        </div>

        <ol className="hgv-gov-list" aria-label="Governance principles">
          <li className="hgv-gov-item">
            <span className="hgv-gov-item-index" aria-hidden="true">
              01
            </span>
            <div>
              <h3>Five-tier approval state machine</h3>
              <p>
                Low-risk work proceeds; high-impact actions wait behind cryptographic human
                sign-off, with expiry sweeps so nothing approves itself by inaction.
              </p>
            </div>
          </li>
          <li className="hgv-gov-item">
            <span className="hgv-gov-item-index" aria-hidden="true">
              02
            </span>
            <div>
              <h3>Canonical seven-tool boundary</h3>
              <p>
                Agents execute only through the approved tool set. Anything outside the boundary is
                rejected before it can touch a system.
              </p>
            </div>
          </li>
          <li className="hgv-gov-item">
            <span className="hgv-gov-item-index" aria-hidden="true">
              03
            </span>
            <div>
              <h3>Policy-as-code</h3>
              <p>
                Governance rules are expressed as computable policy, so they are testable,
                reviewable, and applied consistently rather than described in prose.
              </p>
            </div>
          </li>
          <li className="hgv-gov-item">
            <span className="hgv-gov-item-index" aria-hidden="true">
              04
            </span>
            <div>
              <h3>Sovereign inference</h3>
              <p>
                Models run on-soil with zero telemetry leakage, keeping enterprise data inside the
                boundary the organisation controls.
              </p>
            </div>
          </li>
          <li className="hgv-gov-item">
            <span className="hgv-gov-item-index" aria-hidden="true">
              05
            </span>
            <div>
              <h3>Immutable audit and evidence</h3>
              <p>
                Every agent action produces an append-only, SHA-256 sealed record. Outcomes are
                reported as evidence, not as opinion.
              </p>
            </div>
          </li>
        </ol>
      </div>

      <div className="hgv-gov-walkthrough">{children}</div>
    </div>
  </section>
);

/**
 * Section 06 — closed-loop execution: intent to measured outcome.
 */
export const ExecutionSection: React.FC = () => (
  <section id="execution" className="hgv-band hgv-band--canvas hgv-band--ruled" aria-labelledby="hgv-execution-title">
    <div className="hgv-wrap">
      <SectionHead
        id="hgv-execution-title"
        eyebrow="CLOSED-LOOP EXECUTION"
        title="From Human Intent to Measurable Outcomes."
        lead="Work moves through the architecture as a governed loop: intent is authorised, delegated, coordinated, executed, checked, and measured — then the evidence informs the next decision."
        split
      />

      <ExecutionLoopDiagram />

      <p className="hgv-exec-note">
        This is an operational interaction model, not a rigid sequence. Some tasks skip stages, some
        return for rework, and governance can pause any transition until a named person decides.
      </p>

      <ol className="hgv-stage-notes" aria-label="Representative operational workflow">
        {EXECUTION_STEPS.map((step, index) => (
          <li key={step.title} className="hgv-stage-note">
            <span className="hgv-stage-note-index" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <span className="hgv-stage-note-title">{step.title}</span>
              <p>{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const CAPABILITIES = [
  {
    name: 'AI-native company building',
    detail:
      'Design a company whose roles, processes, and decision paths assume agents from the first day of operation.',
  },
  {
    name: 'AI venture studios',
    detail:
      'Run several ventures on one shared operating architecture instead of rebuilding governance for each.',
  },
  {
    name: 'Governed enterprise AI',
    detail:
      'Put AI into regulated operations with approvals, audit evidence, and a named person accountable.',
  },
  {
    name: 'Multi-agent operating environments',
    detail:
      'Coordinate specialised agents across functions through deterministic routing and explicit scopes.',
  },
  {
    name: 'Intelligent business workflows',
    detail:
      'Rebuild core processes around agentic execution with human checkpoints at the decisions that matter.',
  },
  {
    name: 'Enterprise automation',
    detail:
      'Automate repeatable work inside existing systems without handing over control of the system.',
  },
  {
    name: 'Decision-support systems',
    detail:
      'Retrieve context, evidence, and prior decisions before a recommendation reaches a decision-maker.',
  },
  {
    name: 'Measurable operational transformation',
    detail:
      'Track cost, latency, quality, and adoption so the next change is based on evidence from the last.',
  },
] as const;

const RELATED_LINKS = [
  { label: 'What We Do', to: '/what-we-do' },
  { label: 'AI Company Builder', to: '/what-we-do#ai-company-builder' },
  { label: 'Solutions', to: '/what-we-do#what-we-build' },
  { label: 'Pharos', to: '/pharos' },
] as const;

/**
 * Section 07 — enterprise application: what the architecture makes possible,
 * connected to the existing pages.
 */
export const EnterpriseSection: React.FC = () => (
  <section id="enterprise" className="hgv-band hgv-band--raise hgv-band--ruled" aria-labelledby="hgv-enterprise-title">
    <div className="hgv-wrap">
      <SectionHead
        id="hgv-enterprise-title"
        eyebrow="DESIGNED FOR REAL OPERATIONS"
        title="An Architecture Built for Enterprise Execution."
        lead="HAOMTGV is the foundation for the work LightSpeed does with organisations: building AI-native companies, running governed enterprise AI, and redesigning operations around intelligent execution."
        split
      />

      <div className="hgv-ent">
        <div className="hgv-ent-figure">
          <Visual
            image={HAOMTGV_IMAGES.enterpriseApplication}
            slot="haomtgv-enterprise-application"
            annotation="07 / Enterprise"
            caption="People, operational spaces, infrastructure, and embedded intelligence coordinated as one environment."
          />
        </div>

        <div className="hgv-ent-body">
          <ul className="hgv-cap-list">
            {CAPABILITIES.map((capability) => (
              <li key={capability.name} className="hgv-cap">
                <span className="hgv-cap-name">{capability.name}</span>
                <p className="hgv-cap-detail">{capability.detail}</p>
              </li>
            ))}
          </ul>

          <nav className="hgv-ent-links" aria-label="Related LightSpeed pages">
            {RELATED_LINKS.map((link) => (
              <Link key={link.label} to={link.to} className="hgv-ent-link">
                <span>{link.label}</span>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  </section>
);

/**
 * Section 08 — closing: the next operating model.
 */
export const ClosingSection: React.FC<HeroProps> = ({ onRequestBriefing }) => (
  <section className="hgv-band hgv-band--ink hgv-closing" aria-labelledby="hgv-closing-title">
    <div className="hgv-wrap">
      <div className="hgv-stage">
        <Visual
          image={HAOMTGV_IMAGES.closingVision}
          slot="haomtgv-closing-vision"
          className="hgv-stage-plate"
          annotation="08 / Closing"
        />
        <div className="hgv-stage-scrim" aria-hidden="true" />

        <div className="hgv-stage-inner hgv-closing-content">
          <p className="hgv-eyebrow">THE FUTURE OF ENTERPRISE EXECUTION</p>
          <h2 id="hgv-closing-title" className="hgv-h2">
            Build Intelligence Into the Way Your Organisation Works.
          </h2>
          <p className="hgv-hero-body">
            HAOMTGV provides the architecture for combining human judgement, specialised AI
            execution, operational governance, and measurable value. The objective is not simply to
            introduce AI into existing workflows. It is to build organisations designed to operate
            intelligently, responsibly, and continuously.
          </p>
          <div className="hgv-cta-row">
            <button
              type="button"
              className="hgv-btn hgv-btn--primary"
              onClick={() => onRequestBriefing?.('HAOMTGV Operating Architecture Briefing')}
            >
              Request an Architecture Briefing
            </button>
            <Link to="/what-we-do" className="hgv-btn hgv-btn--ghost">
              <span>Explore What We Do</span>
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <div className="hgv-closing-foot">
        <p>HAOMTGV // Human authority, governed execution, measured value</p>
        <p>LightSpeed Holdings Limited</p>
      </div>
    </div>
  </section>
);
