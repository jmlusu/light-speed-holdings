import React from 'react';

/**
 * Schematic diagrams for the HAOMTGV page.
 *
 * These are real vector diagrams, not decorative artwork: each node, arrow and
 * gate corresponds to a relationship the page states in text. The SVG versions
 * are shown from the tablet breakpoint up; below that, the same relationships
 * are rendered as ordered HTML lists so the labels stay legible on phones.
 *
 * Shared visual notation across every diagram:
 *   solid cyan  — execution and delegation flow
 *   dotted cyan — shared organisational context
 *   dashed cyan — measurement feedback / audit evidence
 *   red diamond — human decision or approval boundary
 *   red rail    — governance control applied across transitions
 *   red stroke  — a stage where a human decides
 */

const SVG_CLASS = 'hgv-svg';

export const SYSTEM_ROLES = [
  {
    letter: 'H',
/* ---------- Shared data ---------- */

export const SYSTEM_ROLES = [
  {
    letter: 'H',
    category: 'Strategic direction',
    name: 'Human authority',
    relationship: 'Defines intent, sets boundaries, and holds final decision authority.',
  },
  {
    letter: 'A',
    category: 'Delegated execution',
    name: 'Agent execution',
    relationship: 'Receives delegated responsibilities inside an explicit scope.',
  },
  {
    letter: 'O',
    category: 'Coordination',
    name: 'Orchestration',
    relationship: 'Routes tasks, information, and checkpoints across the workflow.',
  },
  {
    letter: 'M',
    category: 'Knowledge and context',
    name: 'Memory',
    relationship: 'Supplies relevant context before an agent acts.',
  },
  {
    letter: 'T',
    category: 'Operational execution',
    name: 'Tools',
    relationship: 'Carries approved actions into data and external systems.',
  },
  {
    letter: 'G',
    category: 'Control and accountability',
    name: 'Governance',
    relationship: 'Applies policy, approvals, and audit evidence at every transition.',
  },
  {
    letter: 'V',
    category: 'Measurement and improvement',
    name: 'Value',
    relationship: 'Measures outcomes and feeds them back into the next decision.',
  },
] as const;

export const EXECUTION_STEPS = [
  {
    title: 'Human intent and authorisation',
    detail: 'A named person defines the objective, the boundary, and the authority to proceed.',
  },
  {
    title: 'Agent assignment',
    detail: 'Specialised agents are delegated scoped responsibilities inside their charters.',
  },
  {
    title: 'Orchestration',
    detail: 'The workflow is decomposed into ordered tasks with explicit checkpoints.',
  },
  {
    title: 'Memory retrieval',
    detail: 'Relevant context and prior decisions are recalled before work proceeds.',
  },
  {
    title: 'Controlled execution',
    detail: 'Agents act only through authorised tools and permitted data boundaries.',
  },
  {
    title: 'Governance checks',
    detail: 'Policy, risk classification, and human approval are applied at the decision point.',
  },
  {
    title: 'Outcome measurement',
    detail: 'Cost, latency, quality, adoption, and operational results are recorded as evidence.',
  },
] as const;

/** Section 07 — the continuous operating lifecycle, in cycle order. */
export const LIFECYCLE_STEPS = [
  {
    title: 'Strategic intent',
    detail: 'Human purpose sets the objective, the boundary, and the authority to proceed.',
  },
  {
    title: 'Architecture',
    detail: 'Roles, controls, workflows, and decision rights are designed into the system.',
  },
  {
    title: 'Delegation',
    detail: 'Scoped responsibility is charter-bound to specific, role-bounded agent personas.',
  },
  {
    title: 'Execution',
    detail: 'Work runs through approved tools, with governance applied at every transition.',
  },
  {
    title: 'Measurement',
    detail: 'Cost, latency, quality, and adoption are recorded as evidence, not opinion.',
  },
  {
    title: 'Learning',
    detail: 'Evidence is interpreted into findings about what worked and what did not.',
  },
  {
    title: 'Refinement',
    detail: 'Findings adjust intent, policy, and scope — and the next cycle begins.',
  },
] as const;

/* ---------- SVG primitives ---------- */

const ArrowDefs: React.FC = () => (
  <defs>
    <marker id="hgv-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0L10 5L0 10z" className="hgv-arrow-head" />
    </marker>
    <marker id="hgv-arrow-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0L10 5L0 10z" className="hgv-arrow-head hgv-arrow-head--accent" />
    </marker>
    <marker id="hgv-arrow-flow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0L10 5L0 10z" className="hgv-arrow-head hgv-arrow-head--flow" />
    </marker>
  </defs>
);

const Gate: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-7" y="-7" width="14" height="14" transform="rotate(45)" className="hgv-sys-gate" />
    <text x="0" y="3.5" textAnchor="middle" className="hgv-sys-gate-label">
      G
    </text>
  </g>
);

/** Larger, unlabelled approval diamond used where the label sits outside. */
const ApprovalDiamond: React.FC<{ x: number; y: number; size?: number }> = ({ x, y, size = 30 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect
      x={-size / 2}
      y={-size / 2}
      width={size}
      height={size}
      transform="rotate(45)"
      className="hgv-sys-gate"
    />
  </g>
);

interface SysNodeProps {
  x: number;
  y: number;
  w?: number;
  h?: number;
  cat: string;
  letter: string;
  name: string;
  role: string;
  variant?: 'authority' | 'execution' | 'value';
  /** Stagger delay (ms) for the sequential activation animation. */
  delay?: number;
}

/** Standard system-diagram node: category, letter, name, role. */
const SysNode: React.FC<SysNodeProps> = ({ x, y, w = 240, h = 110, cat, letter, name, role, variant, delay }) => (
  <g
    className={variant ? `hgv-sys-node hgv-sys-node--${variant}` : 'hgv-sys-node'}
    transform={`translate(${x} ${y})`}
    {...(delay !== undefined ? { style: { animationDelay: `${delay}ms` } } : {})}
  >
    <rect x="0" y="0" width={w} height={h} />
    <text x="20" y="26" className="hgv-sys-cat">
      {cat}
    </text>
    <text x="20" y="60" className="hgv-sys-node-letter">
      {letter}
    </text>
    <text x="48" y="60" className="hgv-sys-node-name">
      {name}
    </text>
    <text x="20" y="88" className="hgv-sys-node-role">
      {role}
    </text>
  </g>
);

/**
 * Three-principle relationship diagram: authority commands, governed execution
 * performs, measurement reports back. The red diamond marks the approval point
 * where execution returns to human authority.
 */
export const ThesisDiagram: React.FC = () => (
  <svg
    className={SVG_CLASS}
    viewBox="0 0 660 232"
    role="img"
    aria-label="Human authority defines intent, governed execution performs the work through an approval point, and measurable value reports evidence back to human authority."
  >
    <ArrowDefs />

    <g className="hgv-sys-node hgv-sys-node--authority">
      <rect x="16" y="52" width="186" height="104" />
    {/* Rect widths are sized to the longest line in each node at its declared
        font size (12px/0.1em names, 10px/0.06em roles) with ~10px headroom;
        all three share an 18px text inset and a 34px inter-node gap. */}
    <g className="hgv-sys-node hgv-sys-node--authority">
      <rect x="16" y="52" width="182" height="104" />
      <text x="34" y="86" className="hgv-sys-node-letter hgv-sys-node-letter--accent">
        01
      </text>
      <text x="34" y="110" className="hgv-sys-node-name">
        HUMAN AUTHORITY
      </text>
      <text x="34" y="132" className="hgv-sys-node-role">
        Direction · boundaries · accountability
        Direction · boundaries
      </text>
      <text x="34" y="146" className="hgv-sys-node-role">
        accountability
      </text>
    </g>

    <g className="hgv-sys-node hgv-sys-node--execution">
      <rect x="248" y="52" width="186" height="104" />
      <text x="266" y="86" className="hgv-sys-node-letter">
        02
      </text>
      <text x="266" y="110" className="hgv-sys-node-name">
        GOVERNED EXECUTION
      </text>
      <text x="266" y="132" className="hgv-sys-node-role">
      <rect x="232" y="52" width="192" height="104" />
      <text x="250" y="86" className="hgv-sys-node-letter">
        02
      </text>
      <text x="250" y="110" className="hgv-sys-node-name">
        GOVERNED EXECUTION
      </text>
      <text x="250" y="132" className="hgv-sys-node-role">
        Workflows · tools · approvals
      </text>
    </g>

    <g className="hgv-sys-node hgv-sys-node--value">
      <rect x="480" y="52" width="164" height="104" />
      <text x="498" y="86" className="hgv-sys-node-letter">
        03
      </text>
      <text x="498" y="110" className="hgv-sys-node-name">
        MEASURABLE VALUE
      </text>
      <text x="498" y="132" className="hgv-sys-node-role">
        Evidence · outcomes · improvement
      </text>
    </g>

    <path d="M202 104H248" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />
    <path d="M434 104H480" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />

    {/* Evidence returns to the authority that set the intent. */}
    <path
      d="M562 156V196H109V156"
      <rect x="458" y="52" width="186" height="104" />
      <text x="476" y="86" className="hgv-sys-node-letter">
        03
      </text>
      <text x="476" y="110" className="hgv-sys-node-name">
        MEASURABLE VALUE
      </text>
      <text x="476" y="132" className="hgv-sys-node-role">
        Evidence · outcomes
      </text>
      <text x="476" y="146" className="hgv-sys-node-role">
        improvement
      </text>
    </g>

    <path d="M198 104H232" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />
    <path d="M424 104H458" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />

    {/* Evidence returns to the authority that set the intent. */}
    <path
      d="M551 156V196H107V156"
      className="hgv-sys-path hgv-sys-path--flow"
      markerEnd="url(#hgv-arrow-flow)"
    />
    <text x="330" y="214" textAnchor="middle" className="hgv-sys-path-label">
      evidence informs the next decision
    </text>

    <Gate x={225} y={104} />
  </svg>
);

/**
 * Integrated system diagram: governance is drawn as the enclosing control
 * layer with approval gates on every transition, and value feeds a visible
 * loop back into human authority.
    <Gate x={215} y={104} />
  </svg>
);

/* ---------- Section 04 — integrated system ---------- */

/**
 * Integrated system diagram.
 *
 * Three horizontal bands inside an enclosing governance boundary:
 *   lane 1   — direction and delegation (H → A → O) with approval gates
 *   band     — memory as shared context feeding every stage
 *   bar      — governance crossing the whole execution column, wired to gates
 *   lane 3   — operational execution (T) and measurement (V)
 *   feedback — measured value returns to human purpose
 *
 * Nothing here is a straight pipeline: context and governance cut across the
 * flow, and measurement closes the loop.
 */
export const SystemDiagram: React.FC = () => (
  <div className="hgv-diagram hgv-diagram--desktop">
    <svg
      className={SVG_CLASS}
      viewBox="0 0 1200 720"
      role="img"
      aria-label="Integrated HAOMTGV system: human authority defines intent for orchestration, which delegates to agents, retrieves memory, executes through controlled tools, and measures value inside an enclosing governance control layer. Value feeds back into human authority."
    >
      <ArrowDefs />

      <rect x="40" y="48" width="1120" height="600" className="hgv-sys-boundary" />
      <path d="M64 48V38h0" className="hgv-sys-tick" />
      <text x="64" y="28" className="hgv-sys-eyebrow">
        GOVERNANCE CONTROL LAYER · POLICY · APPROVAL · AUDIT
      </text>

      {/* Nodes */}
      <g className="hgv-sys-node hgv-sys-node--authority">
        <rect x="90" y="110" width="250" height="110" />
        <text x="112" y="146" className="hgv-sys-node-letter hgv-sys-node-letter--accent">
          H
        </text>
        <text x="112" y="170" className="hgv-sys-node-name">
          HUMAN AUTHORITY
        </text>
        <text x="112" y="194" className="hgv-sys-node-role">
          Intent · accountability · final decision
        </text>
      </g>

      <g className="hgv-sys-node hgv-sys-node--execution">
        <rect x="430" y="250" width="240" height="120" />
        <text x="452" y="286" className="hgv-sys-node-letter">
          O
        </text>
        <text x="452" y="310" className="hgv-sys-node-name">
          ORCHESTRATION
        </text>
        <text x="452" y="334" className="hgv-sys-node-role">
          Task routing · checkpoints
        </text>
      </g>

      <g className="hgv-sys-node">
        <rect x="760" y="100" width="230" height="100" />
        <text x="782" y="136" className="hgv-sys-node-letter">
          A
        </text>
        <text x="782" y="160" className="hgv-sys-node-name">
          AGENTS
        </text>
        <text x="782" y="184" className="hgv-sys-node-role">
          Scoped execution roles
        </text>
      </g>

      <g className="hgv-sys-node">
        <rect x="760" y="240" width="230" height="90" />
        <text x="782" y="274" className="hgv-sys-node-letter">
          M
        </text>
        <text x="782" y="298" className="hgv-sys-node-name">
          MEMORY
        </text>
        <text x="782" y="320" className="hgv-sys-node-role">
          Persistent context
        </text>
      </g>

      <g className="hgv-sys-node">
        <rect x="760" y="380" width="230" height="90" />
        <text x="782" y="414" className="hgv-sys-node-letter">
          T
        </text>
        <text x="782" y="438" className="hgv-sys-node-name">
          TOOLS
        </text>
        <text x="782" y="460" className="hgv-sys-node-role">
          Authorised actions
        </text>
      </g>

      <g className="hgv-sys-node hgv-sys-node--value">
        <rect x="430" y="510" width="240" height="90" />
        <text x="452" y="544" className="hgv-sys-node-letter">
          V
        </text>
        <text x="452" y="568" className="hgv-sys-node-name">
          VALUE
        </text>
        <text x="452" y="590" className="hgv-sys-node-role">
          Cost · latency · quality · adoption
        </text>
      </g>

      {/* Human intent into orchestration */}
      <path d="M340 165H385V290H430" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />
      <text x="340" y="150" className="hgv-sys-path-label">
        intent
      </text>

      {/* Orchestration delegates to agents */}
      <path d="M670 280L760 152" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />
      <text x="672" y="228" className="hgv-sys-path-label">
        delegation
      </text>

      {/* Agents return results */}
      <path d="M760 180L672 320" className="hgv-sys-path hgv-sys-path--muted" markerEnd="url(#hgv-arrow)" />

      {/* Orchestration and memory: context / recall */}
      <path d="M670 300H760" className="hgv-sys-path hgv-sys-path--flow" markerEnd="url(#hgv-arrow-flow)" />
      <text x="676" y="292" className="hgv-sys-path-label">
        context
      </text>
      <path d="M760 316H670" className="hgv-sys-path hgv-sys-path--flow" markerEnd="url(#hgv-arrow-flow)" />

      {/* Controlled execution */}
      <path d="M670 350L760 420" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />
      <text x="672" y="404" className="hgv-sys-path-label">
        actions
      </text>

      {/* Outcomes into value */}
      <path d="M550 370V510" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />
      <text x="560" y="440" className="hgv-sys-path-label">
        outcomes
      </text>

      {/* Value feedback into human authority */}
      <path d="M430 555H66V165H90" className="hgv-sys-path hgv-sys-path--flow" markerEnd="url(#hgv-arrow-flow)" />
      <text x="56" y="470" transform="rotate(-90 56 470)" className="hgv-sys-path-label">
        feedback
      </text>

      {/* Approval gates on every transition */}
      <Gate x={385} y={290} />
      <Gate x={715} y={250} />
      <Gate x={712} y={402} />
      <Gate x={550} y={470} />
      <Gate x={66} y={480} />
      viewBox="0 0 1200 740"
      role="img"
      aria-label="Integrated HAOMTGV system. Human purpose sets strategic direction and delegates to role-bounded agents; orchestration coordinates the work; memory supplies shared context to every stage; execution happens only through approved tools; a governance bar applies control at every transition through approval gates; value measures outcomes and feeds them back into human purpose."
    >
      <ArrowDefs />

      <rect x="40" y="56" width="1120" height="624" className="hgv-sys-boundary" />
      <path d="M64 48V56" className="hgv-sys-tick" />
      <text x="64" y="42" className="hgv-sys-eyebrow">
        G · GOVERNANCE CONTROL LAYER — POLICY · APPROVAL · AUDIT AT EVERY TRANSITION
      </text>

      {/* Lane 1 — strategic direction into delegated execution into coordination */}
      <SysNode
        x={64}
        y={104}
        cat="01 · STRATEGIC DIRECTION"
        letter="H"
        name="HUMAN PURPOSE"
        role="Intent · authority · accountability"
        variant="authority"
      />
      <path d="M304 159H384" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />
      <text x="344" y="142" textAnchor="middle" className="hgv-sys-path-label">
        delegate
      </text>
      <Gate x={344} y={159} />

      <SysNode
        x={384}
        y={104}
        cat="02 · DELEGATED EXECUTION"
        letter="A"
        name="AGENTS"
        role="Role-bounded personas · scoped work"
        variant="execution"
        delay={120}
      />
      <path d="M624 159H704" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />
      <text x="664" y="142" textAnchor="middle" className="hgv-sys-path-label">
        coordinate
      </text>

      <SysNode
        x={704}
        y={104}
        cat="03 · COORDINATION"
        letter="O"
        name="ORCHESTRATION"
        role="Routing · sequencing · checkpoints"
        delay={240}
      />

      {/* Shared organisational context feeding the stages above */}
      <g
        className="hgv-sys-band"
        transform="translate(64 262)"
        style={{ animationDelay: '360ms' }}
      >
        <rect x="0" y="0" width="596" height="80" />
        <text x="20" y="26" className="hgv-sys-cat">
          04 · KNOWLEDGE &amp; CONTEXT
        </text>
        <text x="20" y="58" className="hgv-sys-node-letter">
          M
        </text>
        <text x="48" y="58" className="hgv-sys-node-name">
          MEMORY
        </text>
        <text x="120" y="58" className="hgv-sys-node-role">
          shared context · prior decisions · continuity
        </text>
      </g>
      <path d="M184 262V214" className="hgv-sys-path hgv-sys-path--context" markerEnd="url(#hgv-arrow-flow)" />
      <path d="M504 262V214" className="hgv-sys-path hgv-sys-path--context" markerEnd="url(#hgv-arrow-flow)" />
      <path d="M660 302H760V214" className="hgv-sys-path hgv-sys-path--context" markerEnd="url(#hgv-arrow-flow)" />
      <text x="516" y="244" className="hgv-sys-path-label">
        shared context
      </text>
      <text x="772" y="244" className="hgv-sys-path-label">
        context
      </text>

      {/* Governance bar — control that crosses the execution column */}
      <g
        className="hgv-sys-node hgv-sys-node--governance"
        transform="translate(64 362)"
        style={{ animationDelay: '480ms' }}
      >
        <rect x="0" y="0" width="596" height="56" />
        <text x="20" y="24" className="hgv-sys-cat">
          06 · CONTROL &amp; ACCOUNTABILITY
        </text>
        <text x="20" y="46" className="hgv-sys-node-letter hgv-sys-node-letter--accent">
          G
        </text>
        <text x="48" y="46" className="hgv-sys-node-name">
          GOVERNANCE
        </text>
        <text x="150" y="46" className="hgv-sys-node-role">
          permissions · policies · decision boundaries · audit · escalation
        </text>
      </g>
      <path
        d="M660 390H790V320H814"
        className="hgv-sys-path hgv-sys-path--accent"
        markerEnd="url(#hgv-arrow-accent)"
      />
      <path d="M524 418V474" className="hgv-sys-path hgv-sys-path--accent" markerEnd="url(#hgv-arrow-accent)" />

      {/* Operational execution and measurement */}
      <path d="M824 214V430" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />
      <text x="836" y="316" className="hgv-sys-path-label">
        authorised actions
      </text>
      <Gate x={824} y={320} />

      <SysNode
        x={704}
        y={430}
        cat="05 · OPERATIONAL EXECUTION"
        letter="T"
        name="TOOLS"
        role="Approved integrations · isolated limits"
        delay={600}
      />
      <path d="M704 485H306" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />
      <text x="400" y="470" textAnchor="middle" className="hgv-sys-path-label">
        measured outcomes
      </text>
      <Gate x={524} y={485} />

      <SysNode
        x={64}
        y={430}
        cat="07 · MEASUREMENT &amp; IMPROVEMENT"
        letter="V"
        name="VALUE"
        role="Cost · latency · quality · adoption"
        variant="value"
        delay={720}
      />

      {/* Feedback: measured value returns to human purpose */}
      <path
        d="M184 540V620H52V72H140V104"
        className="hgv-sys-path hgv-sys-path--flow"
        markerEnd="url(#hgv-arrow-flow)"
      />
      <text x="156" y="88" className="hgv-sys-path-label">
        measured value informs the next intent
      </text>
    </svg>

    <div className="hgv-diagram-legend" aria-hidden="true">
      <span>
        <i className="hgv-key hgv-key--execution" /> Execution flow
      </span>
      <span>
        <i className="hgv-key hgv-key--context" /> Shared context
      </span>
      <span>
        <i className="hgv-key hgv-key--gate" /> Human approval gate
      </span>
      <span>
        <i className="hgv-key hgv-key--authority" /> Governance control
      </span>
      <span>
        <i className="hgv-key hgv-key--feedback" /> Measurement feedback
      </span>
    </div>
  </div>
);

/** Section 04 — the same seven relationships as an ordered list on phones. */
export const SystemRolesMobile: React.FC = () => (
  <ol className="hgv-diagram hgv-diagram--mobile hgv-roles">
    {SYSTEM_ROLES.map((role) => (
      <li key={role.letter}>
        <span className="hgv-roles-letter">{role.letter}</span>
        <div>
          <span className="hgv-roles-cat">{role.category}</span>
          <span className="hgv-roles-name">{role.name}</span>
          <p>{role.relationship}</p>
        </div>
      </li>
    ))}
  </ol>
);

/* ---------- Section 05 — human authority and delegated execution ---------- */

interface AuthNodeProps {
  x: number;
  y: number;
  w?: number;
  h?: number;
  cat: string;
  name: string;
  role: string;
  /** Stagger delay (ms) for the sequential activation animation. */
  delay?: number;
}

const AuthNode: React.FC<AuthNodeProps> = ({ x, y, w = 280, h = 110, cat, name, role, delay }) => (
  <g
    className="hgv-auth-node"
    transform={`translate(${x} ${y})`}
    {...(delay !== undefined ? { style: { animationDelay: `${delay}ms` } } : {})}
  >
    <rect x="0" y="0" width={w} height={h} />
    <text x="20" y="26" className="hgv-sys-cat">
      {cat}
    </text>
    <text x="20" y="58" className="hgv-auth-name">
      {name}
    </text>
    <text x="20" y={h - 24} className="hgv-sys-node-role">
      {role}
    </text>
  </g>
);

interface AuthCardProps {
  x: number;
  cat: string;
  name: string;
  lines: [string, string];
  /** Stagger delay (ms) for the sequential activation animation. */
  delay?: number;
}

const AuthCard: React.FC<AuthCardProps> = ({ x, cat, name, lines, delay }) => (
  <g
    className="hgv-auth-card"
    transform={`translate(${x} 110)`}
    {...(delay !== undefined ? { style: { animationDelay: `${delay}ms` } } : {})}
  >
    <rect x="0" y="0" width="176" height="140" />
    <text x="16" y="30" className="hgv-sys-cat">
      {cat}
    </text>
    <text x="16" y="62" className="hgv-auth-name">
      {name}
    </text>
    <text x="16" y="94" className="hgv-sys-node-role">
      {lines[0]}
    </text>
    <text x="16" y="114" className="hgv-sys-node-role">
      {lines[1]}
    </text>
  </g>
);

/**
 * Authority diagram: human leadership issues a revocable charter into a
 * delegated mandate containing role-bounded personas. Requests that exceed the
 * mandate stop at an approval gate, escalation returns to a human checkpoint,
 * and anything outside the approved tool boundary is rejected before execution.
 */
export const AuthorityDiagram: React.FC = () => (
  <div className="hgv-diagram hgv-diagram--desktop">
    <svg
      className={SVG_CLASS}
      viewBox="0 0 1200 660"
      role="img"
      aria-label="Human leadership holds strategic authority and defined decision rights, and issues a revocable charter into a delegated mandate. Inside the mandate, three role-bounded agent personas — analyst, operator and advisor — work on shared orchestration and memory context. Requests exceeding the mandate stop at an approval gate, escalation returns to a named human checkpoint, and anything outside the approved tool boundary is rejected before execution."
    >
      <ArrowDefs />

      {/* Human column — authority, decision rights, checkpoint */}
      <AuthNode
        x={48}
        y={64}
        cat="STRATEGIC AUTHORITY"
        name="HUMAN LEADERSHIP"
        role="Sets intent · decides · owns outcomes"
        delay={0}
      />
      <AuthNode
        x={48}
        y={232}
        h={96}
        cat="DEFINED DECISION RIGHTS"
        name="SCOPED MANDATES"
        role="What agents may decide alone"
        delay={120}
      />
      <AuthNode
        x={48}
        y={456}
        cat="ESCALATION &amp; APPROVAL"
        name="HUMAN CHECKPOINT"
        role="High-impact actions wait for a person"
        delay={240}
      />
      <text x="48" y="608" className="hgv-auth-note">
        EVERY OUTCOME HAS A NAMED OWNER
      </text>

      {/* The delegated mandate */}
      <rect x="400" y="40" width="680" height="560" className="hgv-auth-boundary" />
      <text x="420" y="68" className="hgv-auth-boundary-label">
        DELEGATED MANDATE — ROLE-BOUNDED · REVOCABLE · AUDITED
      </text>

      {/* Charter: leadership into the mandate */}
      <path d="M328 119H376V96H432" className="hgv-auth-path" />
      <circle cx="432" cy="96" r="3.5" className="hgv-auth-junction" />
      <text x="332" y="134" className="hgv-sys-path-label">
        charter
      </text>
      <path d="M432 96H1000" className="hgv-auth-path" />
      <path d="M520 96V110" className="hgv-auth-path" markerEnd="url(#hgv-arrow)" />
      <path d="M716 96V110" className="hgv-auth-path" markerEnd="url(#hgv-arrow)" />
      <path d="M912 96V110" className="hgv-auth-path" markerEnd="url(#hgv-arrow)" />

      {/* Role-bounded personas */}
      <AuthCard
        x={432}
        cat="PERSONA · READ"
        name="ANALYST"
        lines={['Retrieves context', 'proposes findings']}
        delay={360}
      />
      <AuthCard
        x={628}
        cat="PERSONA · ACT"
        name="OPERATOR"
        lines={['Acts only through', 'approved tools']}
        delay={460}
      />
      <AuthCard
        x={824}
        cat="PERSONA · ADVISE"
        name="ADVISOR"
        lines={['Recommends;', 'never decides']}
        delay={560}
      />

      {/* Shared context under the personas */}
      <rect x="432" y="300" width="568" height="64" className="hgv-auth-strip" />
      <text x="452" y="328" className="hgv-sys-node-name">
        ORCHESTRATION &amp; MEMORY
      </text>
      <text x="452" y="350" className="hgv-sys-node-role">
        Shared context before any action · every step recorded
      </text>
      <path d="M520 250V300" className="hgv-auth-path hgv-sys-path--context" markerEnd="url(#hgv-arrow-flow)" />
      <path d="M716 250V300" className="hgv-auth-path hgv-sys-path--context" markerEnd="url(#hgv-arrow-flow)" />
      <path d="M912 250V300" className="hgv-auth-path hgv-sys-path--context" markerEnd="url(#hgv-arrow-flow)" />

      {/* Approval gate at the edge of the mandate */}
      <path d="M716 364V410" className="hgv-auth-path" markerEnd="url(#hgv-arrow)" />
      <ApprovalDiamond x={716} y={430} />
      <text x="716" y="470" textAnchor="middle" className="hgv-auth-gate-label">
        REQUESTS EXCEEDING THE MANDATE STOP HERE
      </text>

      {/* Escalation back to a named human */}
      <path
        d="M700 430H380V510H332"
        className="hgv-auth-path hgv-auth-path--escalate"
        markerEnd="url(#hgv-arrow-accent)"
      />
      <text x="430" y="416" className="hgv-sys-path-label hgv-sys-path-label--accent">
        escalation · human decision
      </text>

      {/* Rejection before execution */}
      <path
        d="M432 332H348V624H416"
        className="hgv-auth-path hgv-auth-path--reject"
        markerEnd="url(#hgv-arrow-accent)"
      />
      <text x="432" y="632" className="hgv-sys-path-label hgv-sys-path-label--accent">
        REJECTED — OUTSIDE THE APPROVED TOOL BOUNDARY
      </text>
    </svg>

    <div className="hgv-diagram-legend" aria-hidden="true">
      <span>
        <i className="hgv-key hgv-key--execution" /> Delegated authority
      </span>
      <span>
        <i className="hgv-key hgv-key--context" /> Shared context
      </span>
      <span>
        <i className="hgv-key hgv-key--gate" /> Approval gate
      </span>
      <span>
        <i className="hgv-key hgv-key--authority" /> Escalation &amp; rejection
      </span>
    </div>
  </div>
);

export const AUTHORITY_POINTS = [
  {
    title: 'Human strategic authority',
    detail: 'People set direction and own the outcome; the mandate exists because a person granted it.',
  },
  {
    title: 'Defined decision rights',
    detail: 'Every decision is classified: agents decide inside their scope, everything else escalates.',
  },
  {
    title: 'Role-bounded AI personas',
    detail: 'Each persona carries a charter — domain, permissions, and approval thresholds — before it runs.',
  },
  {
    title: 'Delegated responsibilities',
    detail: 'Delegation is explicit and revocable; scope widens or narrows by human decision, not drift.',
  },
  {
    title: 'Escalation pathways',
    detail: 'When a request leaves its scope, the workflow stops and routes to a named person.',
  },
  {
    title: 'Human approval requirements',
    detail: 'Irreversible or high-impact actions wait behind cryptographic human sign-off with expiry sweeps.',
  },
  {
    title: 'Accountability',
    detail: 'Every action, approval, and rejection is recorded against the human who authorised it.',
  },
] as const;

/* ---------- Section 06 — governance and control ---------- */

const GOVERNANCE_STATIONS = [
  { x: 140, label: 'Intent', sub: 'human sets direction', human: true },
  { x: 336, label: 'Delegation', sub: 'scoped responsibility', human: true },
  { x: 532, label: 'Coordination', sub: 'tasks routed', human: false },
  { x: 728, label: 'Execution', sub: 'approved tools only', human: false },
  { x: 924, label: 'Verification', sub: 'policy & evidence', human: false },
  { x: 1120, label: 'Outcomes', sub: 'measured results', human: false },
] as const;

const CONTROL_RAILS = [238, 434, 630, 826, 1022] as const;
/** Evidence taps sit off-centre so they never strike the stage labels. */
const EVIDENCE_DROPS = [204, 400, 596, 792, 988, 1056] as const;

/**
 * Governance diagram: control is a fence across the execution track, not a
 * checkpoint at the end. Every transition carries a policy boundary; every
 * stage writes to an append-only evidence bus; escalation returns to a named
 * human, and evidence feeds the next decision.
 */
export const GovernanceDiagram: React.FC = () => (
  <div className="hgv-diagram hgv-diagram--desktop">
    <svg
      className={SVG_CLASS}
      viewBox="0 0 1200 560"
      role="img"
      aria-label="Governance across execution. An execution track runs through six stages — intent, delegation, coordination, execution, verification and outcomes — and every transition between stages is crossed by a red control boundary carrying an approval gate. Human approval and escalation sit above the track. Every stage taps down into an append-only audit evidence bus, and evidence feeds back into the next decision."
    >
      <ArrowDefs />

      <text x="140" y="44" className="hgv-gov-banner">
        CONTROL APPLIES ACROSS EVERY TRANSITION — NOT ONLY AT THE END
      </text>

      {/* Escalation and human approval above the track */}
      <g className="hgv-auth-node" transform="translate(760 64)">
        <rect x="0" y="0" width="280" height="64" />
        <text x="18" y="28" className="hgv-auth-name">
          HUMAN APPROVAL &amp; ESCALATION
        </text>
        <text x="18" y="50" className="hgv-sys-node-role">
          Named person decides · evidence recorded
        </text>
      </g>
      <path d="M826 152V132" className="hgv-auth-path hgv-auth-path--escalate" markerEnd="url(#hgv-arrow-accent)" />
      <path
        d="M760 96H336V164"
        className="hgv-auth-path hgv-auth-path--escalate"
        markerEnd="url(#hgv-arrow-accent)"
      />
      <text x="500" y="86" textAnchor="middle" className="hgv-sys-path-label hgv-sys-path-label--accent">
        resumes on approval
      </text>

      {/* Control rails — policy applied at every transition */}
      <text x="860" y="140" className="hgv-gov-rail-label">
        POLICY · PERMISSION · RISK · APPROVAL
      </text>

      {/* Execution track */}
      <path d="M140 190H1120" className="hgv-gov-track" />

      {CONTROL_RAILS.map((x) => (
        <g key={x}>
          <path d={`M${x} 152V234`} className="hgv-gov-rail" />
          <Gate x={x} y={190} />
        </g>
      ))}

      {/* Stages */}
      {GOVERNANCE_STATIONS.map((station, index) => (
        <g
          key={station.x}
          className="hgv-gov-station"
          style={{ animationDelay: `${index * 70}ms` }}
        >
          <circle
            cx={station.x}
            cy={190}
            r="26"
            className={station.human ? 'hgv-loop-shape hgv-gov-station--human' : 'hgv-loop-shape'}
          />
          <text x={station.x} y={194} textAnchor="middle" className="hgv-loop-index">
            {String(index + 1).padStart(2, '0')}
          </text>
          <text x={station.x} y={238} textAnchor="middle" className="hgv-loop-stage-label">
            {station.label}
          </text>
          <text x={station.x} y={256} textAnchor="middle" className="hgv-gov-sub">
            {station.sub}
          </text>
        </g>
      ))}

      {/* Every stage writes evidence */}
      {EVIDENCE_DROPS.map((x) => (
        <path key={x} d={`M${x} 190V420`} className="hgv-gov-drop" markerEnd="url(#hgv-arrow-flow)" />
      ))}
      <path d="M140 420H1120" className="hgv-gov-bus" />
      <text x="140" y="448" className="hgv-gov-banner">
        APPEND-ONLY AUDIT EVIDENCE — EVERY TRANSITION IS RECORDED
      </text>

      {/* Evidence feeds the next decision */}
      <path d="M140 420H80V190H114" className="hgv-sys-path hgv-sys-path--flow" markerEnd="url(#hgv-arrow-flow)" />
      <text x="68" y="300" transform="rotate(-90 68 300)" textAnchor="middle" className="hgv-sys-path-label">
        evidence informs the next decision
      </text>
    </svg>

    <div className="hgv-diagram-legend" aria-hidden="true">
      <span>
        <i className="hgv-key hgv-key--authority" /> Human authority
      </span>
      <span>
        <i className="hgv-key hgv-key--execution" /> Governed execution
      </span>
      <span>
        <i className="hgv-key hgv-key--gate" /> Approval gate
      </span>
      <span>
        <i className="hgv-key hgv-key--feedback" /> Measurement feedback
        <i className="hgv-key hgv-key--execution" /> Execution stage
      </span>
      <span>
        <i className="hgv-key hgv-key--authority" /> Control boundary
      </span>
      <span>
        <i className="hgv-key hgv-key--gate" /> Approval point
      </span>
      <span>
        <i className="hgv-key hgv-key--feedback" /> Audit evidence
      </span>
    </div>
  </div>
);

export const SystemRolesMobile: React.FC = () => (
  <ol className="hgv-diagram hgv-diagram--mobile hgv-roles">
    {SYSTEM_ROLES.map((role) => (
      <li key={role.letter}>
        <span className="hgv-roles-letter">{role.letter}</span>
        <div>
          <span className="hgv-roles-name">{role.name}</span>
          <p>{role.relationship}</p>
const GOVERNANCE_CONTROLS = [
  { name: 'Permissions', detail: 'Each stage runs with least-privilege access granted by policy, not by habit.' },
  { name: 'Policies', detail: 'Rules are computable, versioned, and applied identically at every transition.' },
  { name: 'Decision boundaries', detail: 'Scope limits decide what proceeds, what escalates, and what stops.' },
  { name: 'Auditability', detail: 'Every transition writes to an append-only, sealed evidence record.' },
  { name: 'Escalation', detail: 'A blocked transition routes to a named person instead of retrying silently.' },
  { name: 'Human accountability', detail: 'One person owns the outcome of each stage, approval, and rejection.' },
] as const;

/** Section 06 — the control model as an ordered list on phones. */
export const GovernanceMobile: React.FC = () => (
  <ol className="hgv-diagram hgv-diagram--mobile hgv-steps">
    {GOVERNANCE_CONTROLS.map((control, index) => (
      <li key={control.name}>
        <span className="hgv-steps-index" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div>
          <span className="hgv-steps-title">{control.name}</span>
          <p>{control.detail}</p>
        </div>
      </li>
    ))}
  </ol>
);

/**
 * Closed-loop execution diagram: seven operating stations, a governance
 * decision point, a hold/rework branch, and a return path carrying measured
 * outcomes into the next cycle.
 */
export const ExecutionLoopDiagram: React.FC = () => {
  const xs = [110, 270, 430, 590, 750, 910, 1070];
  const y = 210;

  return (
    <div className="hgv-diagram hgv-diagram--desktop">
      <svg
        className={SVG_CLASS}
        viewBox="0 0 1200 560"
        role="img"
        aria-label="Closed-loop execution: human intent, agent assignment, orchestration, memory retrieval, controlled tool execution, governance checks, and outcome measurement, with a hold-and-return branch at governance and a feedback path from measurement back to the next cycle."
      >
        <ArrowDefs />

        {/* Stage track */}
        <path
          d={`M${xs[0]} ${y}H${xs[6]}`}
          className="hgv-loop-track"
        />

        {/* Return path from outcome measurement */}
        <path d={`M${xs[6]} ${y + 70}V400H${xs[0]}V${y + 28}`} className="hgv-loop-return" markerEnd="url(#hgv-arrow-flow)" />
        <text x="600" y="432" textAnchor="middle" className="hgv-loop-label">
          measured outcomes inform the next cycle
        </text>

        {/* Governance hold / rework branch */}
        <path d={`M${xs[5]} ${y - 28}V96H${xs[1]}V${y - 28}`} className="hgv-loop-branch" markerEnd="url(#hgv-arrow-accent)" />
        <text x={xs[5] + 12} y="112" className="hgv-loop-label hgv-loop-label--accent">
          hold · rework
        </text>

        {xs.map((x, index) => {
          const isGovernance = index === 5;
          return (
            <g key={x} className={isGovernance ? 'hgv-loop-station hgv-loop-station--gate' : 'hgv-loop-station'}>
              {isGovernance ? (
                <path d={`M${x} ${y - 24}L${x + 24} ${y}L${x} ${y + 24}L${x - 24} ${y}Z`} className="hgv-loop-shape" />
              ) : (
                <circle cx={x} cy={y} r="24" className="hgv-loop-shape" />
              )}
              <text x={x} y={y + 4} textAnchor="middle" className="hgv-loop-index">
                {String(index + 1).padStart(2, '0')}
              </text>
            </g>
          );
        })}

        {[
          'Human intent',
          'Agent assignment',
          'Orchestration',
          'Memory context',
          'Tool execution',
          'Governance checks',
          'Outcome measurement',
        ].map((label, index) => (
          <text key={label} x={xs[index]} y={y + 58} textAnchor="middle" className="hgv-loop-stage-label">
            {label}
          </text>
        ))}
      </svg>

      <div className="hgv-diagram-legend" aria-hidden="true">
        <span>
          <i className="hgv-key hgv-key--execution" /> Operating station
        </span>
        <span>
          <i className="hgv-key hgv-key--gate" /> Human decision point
        </span>
        <span>
          <i className="hgv-key hgv-key--feedback" /> Feedback path
        </span>
      </div>
    </div>
  );
};
/* ---------- Section 07 — operating lifecycle ---------- */

interface LifeStation {
  i: string;
  x: number;
  y: number;
  name: string;
  detail: string;
  human: boolean;
}

const LIFE_STATIONS: LifeStation[] = [
  { i: '01', x: 225, y: 86, name: 'STRATEGIC INTENT', detail: 'Human purpose · authority', human: true },
  { i: '02', x: 535, y: 86, name: 'ARCHITECTURE', detail: 'Roles · controls · workflows', human: false },
  { i: '03', x: 825, y: 86, name: 'DELEGATION', detail: 'Scoped responsibility', human: true },
  { i: '04', x: 955, y: 271, name: 'EXECUTION', detail: 'Approved tools only', human: false },
  { i: '05', x: 755, y: 456, name: 'MEASUREMENT', detail: 'Cost · latency · quality', human: false },
  { i: '06', x: 455, y: 456, name: 'LEARNING', detail: 'Evidence → insight', human: false },
  { i: '07', x: 155, y: 456, name: 'REFINEMENT', detail: 'Adjust policy · scope · intent', human: true },
];

/**
 * Lifecycle diagram: a closed rectangular circuit. Directional arrows, one
 * human approval gate between delegation and execution, and a labelled return
 * path where refinement sets the next intent.
 */
export const LifecycleDiagram: React.FC = () => (
  <div className="hgv-diagram hgv-diagram--desktop">
    <svg
      className={SVG_CLASS}
      viewBox="0 0 1200 620"
      role="img"
      aria-label="Continuous operating lifecycle as a closed loop: strategic intent leads to architecture, delegation, execution, measurement, learning and refinement, then returns to intent. A human approval gate sits between delegation and execution, and the refinement path carries measured learning back into the next cycle."
    >
      <ArrowDefs />

      {/* Circuit */}
      <path d="M140 130H1060V500H140Z" className="hgv-life-track" />

      {/* Directional arrows on each segment */}
      <path d="M475 130H520" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />
      <path d="M765 130H810" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />
      <path d="M1060 226V262" className="hgv-sys-path hgv-sys-path--accent" markerEnd="url(#hgv-arrow-accent)" />
      <path d="M1030 500H985" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />
      <path d="M710 500H675" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />
      <path d="M410 500H375" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />
      <path d="M180 130H215" className="hgv-sys-path hgv-sys-path--flow" markerEnd="url(#hgv-arrow-flow)" />

      {/* Human approval gate between delegation and execution */}
      <ApprovalDiamond x={1060} y={196} />
      <text x="1030" y="186" textAnchor="end" className="hgv-sys-path-label hgv-sys-path-label--accent">
        human approval
      </text>

      {/* Segment labels */}
      <text x="480" y="112" textAnchor="middle" className="hgv-life-label">
        design
      </text>
      <text x="785" y="112" textAnchor="middle" className="hgv-life-label">
        delegate
      </text>
      <text x="1012" y="486" textAnchor="middle" className="hgv-life-label">
        measure
      </text>
      <text x="710" y="486" textAnchor="middle" className="hgv-life-label">
        learn
      </text>
      <text x="410" y="486" textAnchor="middle" className="hgv-life-label">
        adjust
      </text>
      <text x="126" y="420" transform="rotate(-90 126 420)" textAnchor="middle" className="hgv-life-label">
        refinement informs the next intent
      </text>

      {/* Stations */}
      {LIFE_STATIONS.map((station, index) => (
        <g
          key={station.i}
          className={station.human ? 'hgv-life-node hgv-life-node--human' : 'hgv-life-node'}
          transform={`translate(${station.x} ${station.y})`}
          style={{ animationDelay: `${index * 80}ms` }}
        >
          <rect x="0" y="0" width="210" height="88" />
          <text x="16" y="26" className="hgv-sys-cat">
            {station.i}
          </text>
          <text x="16" y="52" className="hgv-sys-node-name">
            {station.name}
          </text>
          <text x="16" y="74" className="hgv-sys-node-role">
            {station.detail}
          </text>
        </g>
      ))}
    </svg>

    <div className="hgv-diagram-legend" aria-hidden="true">
      <span>
        <i className="hgv-key hgv-key--authority" /> Human decision stage
      </span>
      <span>
        <i className="hgv-key hgv-key--execution" /> Agent-executed stage
      </span>
      <span>
        <i className="hgv-key hgv-key--gate" /> Approval gate
      </span>
      <span>
        <i className="hgv-key hgv-key--feedback" /> Feedback loop
      </span>
    </div>
  </div>
);
