import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight, ArrowRight } from 'lucide-react';

import { DIMENSIONS } from './dimensions';import { DimensionMark } from './marks';
import { Visual } from './Visual';
import { HAOMTGV_IMAGES } from './media';
import {
  EXECUTION_STEPS,
  ExecutionLoopDiagram,
import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react';

import { DIMENSIONS } from './dimensions';
import { DimensionMark } from './marks';
import { Visual } from './Visual';
import { HAOMTGV_IMAGES } from './media';
import {
  AUTHORITY_POINTS,
  AuthorityDiagram,
  GovernanceDiagram,
  GovernanceMobile,
  LIFECYCLE_STEPS,
  LifecycleDiagram,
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
 * Section 01 — the operating architecture. The seven-layer plate carries the
 * stage; the headline sits in the negative space the scrim leaves clear.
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
        slot="haomtgv-hero"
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
          HAOMTGV connects human authority, intelligent agents and governed execution into one
          integrated operating architecture.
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
 * Section 02 — the operating philosophy: AI executes the delegated work,
 * humans decide what ships.
 */
export const PhilosophySection: React.FC = () => (
  <section
    id="philosophy"
    className="hgv-band hgv-band--paper hgv-band--ruled"
    aria-labelledby="hgv-philosophy-title"
  >
    <div className="hgv-wrap">
      <SectionHead
        id="hgv-philosophy-title"
        eyebrow="OPERATING PHILOSOPHY"
        title="AI Executes. Humans Decide."
        lead="AI systems should execute delegated work, coordinate processes, analyse information, and produce recommendations. Humans retain authority over intent, strategy, accountability, and consequential decisions — and remain the person who decides what ships."
        split
      />

      <div className="hgv-thesis">
        <div className="hgv-thesis-figure">
          <Visual
            image={HAOMTGV_IMAGES.humanAuthority}
            slot="haomtgv-human-authority"
            annotation="02 / Authority"
            caption="Decision authority stays with a named person; delegation is a choice that can be revoked."
            image={HAOMTGV_IMAGES.towerPhilosophy}
            slot="haomtgv-tower-philosophy"
            annotation="02 / Philosophy"
            caption="Human strategic leadership directs autonomous workers through coordinated action — every layer described, none of them autonomous on its own."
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
                  People establish direction, define boundaries, and retain accountability for every
                  consequential decision.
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
            <Reveal variant="up">
              <ThesisDiagram />
            </Reveal>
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
 * Section 03 — the seven dimensions, in canonical order. Definitions stay
 * verbatim; each row adds the mechanism and the relationship to the other six.
 */
export const DimensionsSection: React.FC = () => (
  <section
    id="dimensions"
    className="hgv-band hgv-band--canvas hgv-band--ruled"
    aria-labelledby="hgv-dimensions-title"
  >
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
        lead="HAOMTGV brings seven interdependent dimensions together into one operating model. None of them works alone: every dimension carries a definition, the mechanism that realises it, and its relationship to the six around it."
        split
      />

      <Reveal variant="up">
        <div className="hgv-dims-overview">
          <Visual
            image={HAOMTGV_IMAGES.towerBranded}
            slot="haomtgv-tower-branded"
            annotation="03 / Seven Dimensions"
            caption="Seven layers. One system. Human purpose at the top, measurable value at the base, governance crossing everything between them."
          />
        </div>
      </Reveal>

      <div className="hgv-dims">
        {DIMENSIONS.map((dimension, index) => (
          <Reveal key={dimension.letter} variant="up" delay={index * 60}>
            <article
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
                <p className="hgv-dim-rel">
                  <span className="hgv-dim-rel-label">In the system</span>
                  {dimension.relation}
                </p>
              </div>
            </article>
          </Reveal>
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
 * Section 04 — how the dimensions work together: one integrated system with
 * shared context, governance across every transition, and a measurement
 * feedback loop. The SVG is the desktop view; the ordered list carries the
 * same seven relationships on phones.
 */
export const SystemSection: React.FC = () => (
  <section
    id="system"
    className="hgv-band hgv-band--raise hgv-band--ruled"
    aria-labelledby="hgv-system-title"
  >
    <div className="hgv-wrap">
      <SectionHead
        id="hgv-system-title"
        eyebrow="HOW THE ARCHITECTURE WORKS"
        title="An Integrated System. Not Seven Isolated Components."
        lead="The dimensions are not a sequence of isolated modules. Human intent enters once, orchestration and memory carry it through execution, governance crosses every transition, and measured value returns as evidence for the next decision."
        split
      />

      <Reveal variant="up">
        <SystemDiagram />
      </Reveal>
      <Reveal variant="up" delay={80}>
        <SystemRolesMobile />
      </Reveal>
    </div>
  </section>
);

/**
 * Section 05 — governance as the control layer. The live five-tier
 * walkthrough is composed in from the page so the retained component stays
 * mounted exactly where it shipped. The band follows the site theme so the
 * walkthrough's own contrast treatment stays correct.
 */
 * Section 05 — human authority and delegated execution: where a person
 * decides, where an agent may act, and what happens at the boundary. Agents
 * never hold authority of their own — only a charter a person can revoke.
 */
export const AuthoritySection: React.FC = () => (
  <section
    id="authority"
    className="hgv-band hgv-band--paper hgv-band--ruled"
    aria-labelledby="hgv-authority-title"
  >
    <div className="hgv-wrap">
      <SectionHead
        id="hgv-authority-title"
        eyebrow="HUMAN AUTHORITY & DELEGATED EXECUTION"
        title="Human Authority. Bounded Delegation."
        lead="Delegation does not transfer authority — it exercises it. Humans hold strategic authority and defined decision rights; agents operate inside a charter that is explicit, bounded, and revocable at any moment."
        split
      />

      <div className="hgv-mandate">
        <div className="hgv-mandate-figure">
          <Visual
            image={HAOMTGV_IMAGES.humanAuthority}
            slot="haomtgv-human-authority"
            annotation="05 / Authority"
            caption="Decision authority stays with a named person; delegation is a choice that can be narrowed, suspended, or revoked."
          />
        </div>

        <ol className="hgv-mandate-list" aria-label="How human authority operates">
          {AUTHORITY_POINTS.map((point, index) => (
            <li key={point.title} className="hgv-mandate-item">
              <span className="hgv-mandate-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3>{point.title}</h3>
                <p>{point.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <Reveal variant="up">
        <AuthorityDiagram />
      </Reveal>
    </div>
  </section>
);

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
/**
 * Section 06 — governance and control architecture. Control is embedded
 * across execution, not attached at the end: permissions, policies, decision
 * boundaries, audit evidence, escalation, and named accountability. The live
 * five-tier walkthrough is composed in from the page so the retained
 * component stays mounted exactly where it shipped; the band follows the site
 * theme so the walkthrough's own contrast treatment stays correct.
 */
export const GovernanceSection: React.FC<GovernanceSectionProps> = ({ children }) => (
  <section
    id="governance"
    className="hgv-band hgv-band--canvas hgv-band--ruled"
    aria-labelledby="hgv-governance-title"
  >
    <div className="hgv-wrap">
      <SectionHead
        id="hgv-governance-title"
        eyebrow="GOVERNANCE & CONTROL ARCHITECTURE"
        title="Autonomy Without Losing Control."
        lead="Permissions, policies, decision boundaries, audit trails, and escalation paths are wired into every transition. Governance runs through execution rather than standing at the end of it as a final checkpoint."
        split
      />

      <div className="hgv-gov">
        <div className="hgv-gov-figure">
          <Visual
            image={HAOMTGV_IMAGES.governanceControl}
            slot="haomtgv-governance-control"
            annotation="05 / Control"
            annotation="06 / Control"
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

      <Reveal variant="up">
        <GovernanceDiagram />
      </Reveal>
      <Reveal variant="up" delay={80}>
        <GovernanceMobile />
      </Reveal>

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
 * Section 07 — the continuous operating lifecycle: intent to architecture to
 * delegation to execution to measurement to learning to refinement, and back
 * to intent.
 */
export const LifecycleSection: React.FC = () => (
  <section
    id="lifecycle"
    className="hgv-band hgv-band--raise hgv-band--ruled"
    aria-labelledby="hgv-lifecycle-title"
  >
    <div className="hgv-wrap">
      <SectionHead
        id="hgv-lifecycle-title"
        eyebrow="OPERATING LIFECYCLE"
        title="One Continuous Operating Lifecycle."
        lead="One loop, seven stages: strategic intent becomes architecture, architecture becomes delegation, delegation becomes executed work, and measurement becomes learning that refines the next intent."
        split
      />

      <Reveal variant="up">
        <LifecycleDiagram />
      </Reveal>

      <p className="hgv-exec-note">
        The loop is continuous, not ceremonial. Measured outcomes and organisational learning
        change what the next cycle authorises — and governance can pause any transition until a
        named person decides.
      </p>

      <ol className="hgv-stage-notes" aria-label="Operating lifecycle stages">
        {LIFECYCLE_STEPS.map((step, index) => (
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
/** Section 08 — six outcome themes. No statistics, testimonials, or cases. */
const OUTCOMES = [
  {
    name: 'Decisions grounded in context',
    detail:
      'Work starts from retrieved memory, prior decisions, and recorded evidence instead of recollection.',
  },
  {
    name: 'Coordinated execution',
    detail:
      'Specialised agents move through one orchestrated flow with explicit checkpoints instead of parallel silos.',
  },
  {
    name: 'Governed autonomy',
    detail:
      'Agents act inside approved boundaries without micromanagement, and stop the moment their scope is exceeded.',
  },
  {
    name: 'Accountability that survives automation',
    detail:
      'Every action, approval, and rejection stays attached to a named person, however autonomous the work becomes.',
  },
  {
    name: 'Knowledge that compounds',
    detail:
      'Memory persists across tasks, teams, and handovers, so organisational context does not walk out of the door.',
  },
  {
    name: 'Measurable operational value',
    detail:
      'Cost, latency, quality, and adoption are tracked as evidence that informs the next decision.',
  },
] as const;

const RELATED_LINKS = [
  { label: 'What We Do', to: '/what-we-do' },
  { label: 'AI Company Builder', to: '/what-we-do#ai-company-builder' },
  { label: 'AI Venture Studios', to: '/what-we-do#use-cases' },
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
 * Section 08 — business outcomes: what changes when the seven dimensions run
 * as one system, connected to the existing pages. Themes only — no invented
 * statistics, testimonials, or case studies.
 */
export const OutcomesSection: React.FC = () => (
  <section
    id="outcomes"
    className="hgv-band hgv-band--paper hgv-band--ruled"
    aria-labelledby="hgv-outcomes-title"
  >
    <div className="hgv-wrap">
      <SectionHead
        id="hgv-outcomes-title"
        eyebrow="BUSINESS OUTCOMES"
        title="Outcomes Worth Engineering For."
        lead="Running the seven dimensions as one system changes how the organisation performs — six outcomes, each grounded in a control the architecture already enforces."
        split
      />

      <div className="hgv-outcomes">
        <div className="hgv-outcomes-figure">
          <Visual
            image={HAOMTGV_IMAGES.enterpriseApplication}
            slot="haomtgv-enterprise-application"
            annotation="08 / Outcomes"
            caption="People, operational spaces, infrastructure, and embedded intelligence coordinated as one environment."
          />
        </div>

        <div className="hgv-ent-body">
          <ul className="hgv-cap-list">
            {CAPABILITIES.map((capability) => (
              <li key={capability.name} className="hgv-cap">
                <span className="hgv-cap-name">{capability.name}</span>
                <p className="hgv-cap-detail">{capability.detail}</p>
        <div className="hgv-outcomes-body">
          <ul className="hgv-outcome-list">
            {OUTCOMES.map((outcome) => (
              <li key={outcome.name} className="hgv-outcome">
                <span className="hgv-outcome-name">{outcome.name}</span>
                <p className="hgv-outcome-detail">{outcome.detail}</p>
              </li>
            ))}
          </ul>

          <nav className="hgv-ent-links" aria-label="Related LightSpeed pages">
            {RELATED_LINKS.map((link) => (
              <Link key={link.label} to={link.to} className="hgv-ent-link">
          <nav className="hgv-outcome-links" aria-label="Related LightSpeed pages">
            {RELATED_LINKS.map((link) => (
              <Link key={link.label} to={link.to} className="hgv-outcome-link">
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
 * Section 09 — closing: the next operating model, with the two actions the
 * architecture page is for.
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
          annotation="09 / Closing"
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
