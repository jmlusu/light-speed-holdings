import type { DimensionLetter } from './marks';

export interface Dimension {
  letter: DimensionLetter;
  name: string;
  /** Canonical definition — do not edit without updating the framework. */
  definition: string;
  /** How the dimension is realised in the operating architecture. */
  mechanism: string;
  /** How this dimension connects to the other six — never in isolation. */
  relation: string;
}

/**
 * The seven HAOMTGV dimensions, in canonical order.
 *
 * Order and definitions are fixed by the framework. The `mechanism` line names
 * the concrete control already used in the platform (approval tiers, tool
 * boundary, audit chain, and so on); it adds no new claim.
 * boundary, audit chain, and so on); `relation` states how the dimension
 * connects to the other six. Neither adds a new claim.
 */
export const DIMENSIONS: readonly Dimension[] = [
  {
    letter: 'H',
    name: 'Human',
    definition:
      'People establish intent, own outcomes, and retain final decision authority. Agents propose; humans decide what ships.',
    mechanism:
      'Named human accountability, revocable delegation, and cryptographic sign-off on anything irreversible.',
    relation:
      'Sets the intent and boundaries every other dimension executes inside; value measurement returns evidence to it.',
  },
  {
    letter: 'A',
    name: 'Agents',
    definition:
      'Specialised AI roles operate with explicit responsibilities, defined scopes, tools, and approval thresholds.',
    mechanism:
      'Each role is chartered in the company registry with a domain scope, a permission boundary, and least-privilege access.',
    relation:
      'Receives delegated work from human purpose, coordinates through orchestration, and recalls memory before acting through tools.',
  },
  {
    letter: 'O',
    name: 'Orchestration',
    definition:
      'Deterministic coordination of tasks, information, and decisions across operational workflows.',
    mechanism:
      'Task graphs, a message bus, and deterministic routing keep work checkpointed rather than improvised.',
    relation:
      'Sequences agent activity, pulls memory into each step, and routes results to tools and governance checkpoints.',
  },
  {
    letter: 'M',
    name: 'Memory',
    definition:
      'Persistent contextual state enables agents to recall relevant information across long-running work.',
    mechanism:
      'Enterprise memory persists context across cycles, so relevant history is retrieved before an agent acts.',
    relation:
      'Supplies shared context to agents and orchestration, and stores the evidence that value later measures.',
  },
  {
    letter: 'T',
    name: 'Tools',
    definition:
      'Controlled execution environments provide agents with authorised access to APIs, data, and external actions.',
    mechanism:
      'The canonical seven-tool boundary rejects anything outside the approved set, inside isolated execution limits.',
    relation:
      'Carries orchestrated actions into systems, inside the permissions governance defines and the audit trail it records.',
  },
  {
    letter: 'G',
    name: 'Governance',
    definition:
      'A continuous control layer incorporates approval policies, audit evidence, risk classification, and human accountability.',
    mechanism:
      'Five-tier approval gates, policy-as-code, and circuit breakers apply at every transition, not only at the end.',
    relation:
      'Cross-cuts the other six: policy and approval apply to delegation, execution, and measurement at every transition.',
  },
  {
    letter: 'V',
    name: 'Value',
    definition:
      'Business performance is measured through cost, latency, quality, adoption, and operational outcomes.',
    mechanism:
      'KPI collectors, drift telemetry, and immutable audit chains report outcomes as evidence rather than opinion.',
    relation:
      'Measures what execution produced and feeds the evidence back into human purpose for the next cycle.',
  },
] as const;
