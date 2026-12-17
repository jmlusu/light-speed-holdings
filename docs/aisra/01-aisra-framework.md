# AISRA — Institutional Framework (Deliverable 1)

**LightSpeed AI Solution Readiness Assessment**
Version 1.0 (Draft) · Foundation: Assignment 01 — Africa-Ready AI Design Principles (A01)

---

## 1. Purpose

AISRA is the institutional assessment framework LightSpeed applies to every material AI initiative **before** significant implementation or deployment. It determines whether a proposed solution is:

1. appropriately designed,
2. adequately governed,
3. technically ready,
4. operationally sustainable, and
5. suitable for its intended deployment environment.

It supports **evidence-based decisions** rather than subjective confidence or arbitrary scoring.

**Material AI initiative** means any initiative in scope of §2 whose failure, delay, or mis-design would materially affect clients, users, revenue, safety, regulatory standing, or LightSpeed's institutional reputation.

## 2. Scope

AISRA applies to: client AI solutions; internal AI products; AI Venture Studio initiatives; agentic AI and multi-agent implementations; AI-native business transformation; and material expansions or changes to existing AI systems.

AISRA does **not** apply to small, reversible, single-owner changes within an approved design (these follow the Company Decision Framework, `docs/DECISION-FRAMEWORK.md`, §"When to Use This Framework").

## 3. Authority and Relationship to Assignment 01

- **A01 is authoritative.** AISRA evaluates solutions *against* the 14 Africa-Ready AI Design Principles. AISRA never redefines a principle, never introduces a competing principle set, and never lowers a principle's standard because an environment is difficult.
- A01's verification criteria, accountable roles, and risk/mitigation content are the default evidence expectations for each principle; an assessment may add project-specific evidence requirements but may not remove A01's.
- A01's **Mandatory Design Decision Framework** (design / deployment / investment decisions) is the decision record AISRA feeds: AISRA Question A → design decision; Question B → deployment decision; Question C → investment decision.
- A01's **five-tier approval model** (Autonomous / HITL-Approved / Reviewed / Snoozed / Cleared), with its environment-aware tier assignments, governs who decides.
- A01's **gap taxonomy (A–E)** and **remediation priorities (P0–P3)** are reused for gap records.
- Conflict rule: if AISRA and A01 appear to conflict, A01 prevails and AISRA is amended through the change process in `10-ownership-approval-review.md` §4.

## 4. Foundational Requirement: Best-in-Class First

> *Design to the highest appropriate standard. Engineer for the environment. Never confuse a temporary constraint with a permanent design requirement.* (A01 §1)

Every assessment must keep **three separate questions** separate, and must answer all three:

### Question A — What is the best solution?
- Establish the strongest technically and commercially appropriate solution for the problem.
- Evaluate globally competitive architecture, models, infrastructure, integrations, security, functionality, and user experience.
- Do **not** constrain the assessment to technologies immediately available in the target environment.
- Output: **best-in-class target architecture** (unconstrained by current conditions), evaluation methodology, key comparators, emerging-technology considerations.

### Question B — What is currently feasible?
- Determine what can actually be implemented and operated under current conditions.
- Assess infrastructure, connectivity, data, regulatory, financial, institutional, and human-capacity requirements.
- Support every finding with evidence (or explicitly record its absence).
- Output: **current readiness state**, deployable featureset, limitations, workarounds, safety guardrails.

### Question C — What is required to achieve the full solution?
- Identify constraints, dependencies, investment requirements, workarounds, and implementation phases.
- **Preserve the target architecture.** Record compromises explicitly and establish a named, time-bound pathway to remove them.
- Output: **investment decision** — required investments, dependencies, roadmap to target state, success criteria.

**Governing rules:**

- A low-readiness environment must **never** automatically result in a lower-quality target design.
- The appropriate decision may be: proceed, proceed with conditions, invest in readiness, redesign specific elements, or defer deployment — decided per `05-readiness-decision-framework.md`.
- Design status (from Question A) and deployment status (from Question B) are reported **separately** at all times.

## 5. Assessment Team, Responsibilities, and Review Authority

| Role (AISRA) | Agent / Owner | Responsibilities | Review authority |
|---|---|---|---|
| **Lead assessor / coordinator** | Chief of Staff | Orchestrates the assessment; consolidates findings; owns the single consolidated deliverable | Prepares and consolidates; **cannot approve** |
| AI solution architecture | Solution Architect + CAIO | Question A target architecture; model/provider/integration evaluation | Section review: architecture |
| Agentic AI & systems engineering | CTO + VP Engineering (inputs: Orchestration Owner, Decision Engine Owner) | Agent roles, permissions, execution boundaries, multi-agent readiness, orchestration evidence | Section review: agentics |
| Data governance & privacy | CDO + Data Privacy Officer | Principles 3–4; data classification, sovereignty, consent, provenance | Section review: data |
| Cybersecurity & risk | CISO + Board Risk + AI Security Specialist | Principle 6; threat model; risk classification and severity | Section review: risk; **may flag critical risk that blocks approval** |
| Infrastructure & cloud | CIO + DevOps Lead | Principle 2; hosting, connectivity, availability feasibility for Question B | Section review: infrastructure |
| Financial & operational | CFO + COO (+ Financial Analyst) | Principle 10; cost model, sustainability, operational supportability | Section review: financial |
| Regulatory research | Legal Owner (CLO) + policy analyst | Principle 9; obligations, regional coordination; regulatory caveats | Section review: regulatory |
| Quality assurance & documentation | QA Lead + Technical Documentation Lead | Consistency, evidence/traceability completeness, Stage 3 independent review | QA gate (can return assessment as incomplete) |
| **Final approval** | **Human CEO** | Approves the framework and all **high-impact (Cleared-tier) readiness decisions** and acceptance of **Critical residual risk**; other outcomes approved at tier per `05` §4. | Prepares and consolidates; **cannot approve** readiness decisions at non-Cleared tiers. |

**Human review rule (mandatory):** AI agents may gather evidence, analyze findings, and prepare recommendations. They **must not** independently approve high-impact risk assessments, readiness decisions, or grant themselves deployment authority. High-impact decisions receive human review at the tier assigned by A01's environment-aware tier table.

## 6. Assessment Methodology

### 6.1 Intake

Every assessment begins with the structured intake in `03-intake-discovery-template.md` (project/business, technical/architectural, governance/operational, and financial context). Intake completeness is itself assessed: an assessment with materially incomplete intake cannot reach "Ready to Proceed".

### 6.2 Per-principle assessment (14 × 10)

For **each of the 14 principles**, the assessment record (`02-project-assessment-template.md`) requires exactly these ten fields:

| # | Field | Content requirement |
|---|-------|--------------------|
| 1 | Assessment question | The canonical question for this principle (Q1–Q14, defined in §6.4), specialized to the project |
| 2 | Relevance to the proposed solution | Why this principle applies here, and its relevance level (High / Medium / Low) with justification |
| 3 | Evidence required | What evidence would satisfy the question, per A01's verification criteria |
| 4 | Current readiness findings | What the evidence shows now, with evidence source and date |
| 5 | Identified gaps and constraints | Gaps recorded in `06-gap-remediation-roadmap-template.md` (gap IDs) |
| 6 | Potential risks and consequences | Risk IDs from `04-risk-assessment-methodology.md` |
| 7 | Required controls or remediation | Controls that must exist for any positive finding |
| 8 | Accountable owner | Named role from A01's accountable-roles field for that principle |
| 9 | Recommended action | Proceed / proceed with conditions / invest in readiness / redesign elements / defer — for this principle |
| 10 | Approval or verification status | Who verified, who must approve (tier per A01), date, status |

### 6.3 Evidence statuses (the only permitted finding statuses)

Every finding and every evidence item carries exactly one status:

| Status | Meaning |
|--------|---------|
| **Confirmed** | Evidence exists, was produced by a named source, and verifies the claim |
| **Partially demonstrated** | Some evidence exists; it does not yet cover the claim's full scope |
| **Missing evidence** | No evidence available; the claim is untested |
| **Known deficiency** | Evidence shows the requirement is not met |
| **Unverified assumption** | A claim is being relied on without evidence; must be labeled as such and carried forward |
| **External dependency** | Outcome depends on a third party (regulator, vendor, partner, client) outside LightSpeed's control |

An assessment may not convert "Missing evidence" or "Unverified assumption" into a positive finding. Optimism is not evidence.

### 6.4 Canonical assessment questions (Q1–Q14)

One question per A01 principle (specialized per project; wording may be adapted, substance may not):

| ID | Principle (A01 canonical title) | Assessment question |
|----|--------------------------------|--------------------|
| Q1 | Digital Inclusion and Affordability | Can the intended users actually access and afford this solution across the target economic strata — device tiers, data costs, literacy — without new exclusion? |
| Q2 | Infrastructure and Connectivity Resilience | Will the solution operate reliably and safely under actual power, connectivity, and bandwidth conditions at the deployment locations? |
| Q3 | Data Sovereignty, Privacy, and Protection | Is all data collection, processing, storage, and transfer lawful, consented, jurisdiction-aware, and protected to at least GDPR-equivalent standards? |
| Q4 | Data Quality, Interoperability, and Accessibility | Is the data fit for purpose, open-standard, accessible, and of demonstrable quality for the decisions the AI makes? |
| Q5 | Local Languages and Cultural Relevance | Does the solution genuinely support the languages and cultural contexts of its users (including code-switching), not merely label them? |
| Q6 | Cybersecurity and AI-Specific Threat Protection | Are traditional and AI-specific threats (prompt injection, model exfiltration, data poisoning, adversarial inputs) defended against, with tested response playbooks? |
| Q7 | Fairness, Bias, and Non-Discrimination | Has disparate impact been measured across relevant groups, and are high-stakes outputs human-reviewed? |
| Q8 | Human Capacity and Institutional Readiness | Can the actual (not assumed) operators and institution run, understand, and sustain this solution with available skills? |
| Q9 | Regulatory Compliance and Regional Coordination | Is the solution compliant with every applicable market's law and regulation, with per-market verification and no assumed harmonization? |
| Q10 | Financial Sustainability and Measurable Value | Are full costs tracked and predictable, within guardrails, with measurable value and a credible sustainability path? |
| Q11 | Workforce Transition and Organisational Change | Are affected people augmented rather than displaced, with transition pathways, change management, and feedback channels? |
| Q12 | Technology Independence and Avoidance of Vendor Lock-In | Can the solution be re-platformed, model-swapped, or migrated with acceptable friction, with documented exit paths? |
| Q13 | Responsible Deployment and Learning from Failure | Are monitoring, rollback, post-deployment review, and blameless learning mechanisms in place before deployment? |
| Q14 | Environmental and Resource Sustainability | Are energy/carbon impacts tracked and reduced where feasible, with honest baselines where accounting is unavailable? |

Full traceability (question → evidence → risk → decision tier → A01 sections) is in `09-traceability-matrix.md`.

### 6.5 Scoring policy

- **Default: no numeric scoring.** Findings are expressed as evidence statuses, gap records, and risk records.
- A qualitative relevance level (High/Medium/Low) per principle is permitted and must be justified in the record.
- If a scoring model is used for communication, it must: (a) document its methodology and its limitations in the assessment record; (b) be derived only from recorded evidence statuses and risk severities; (c) **never** override or average away a Critical risk or a Known deficiency on a High-relevance principle; (d) never be presented as having scientific validity.
- A composite score may not be used as the readiness decision. The decision comes from `05-readiness-decision-framework.md`.

## 7. Risk Assessment

Risk assessment follows `04-risk-assessment-methodology.md`, which covers the twelve mandatory categories: data protection/privacy; cybersecurity and AI-specific threats; operational and business continuity; human accountability and decision authority; regulatory and legal; financial sustainability; infrastructure and availability; bias, fairness and exclusion; third-party and vendor dependencies; model reliability and limitations; agent permissions and execution boundaries; failure recovery and escalation.

Every risk record carries: classification, severity, ownership, mitigation, residual risk, and escalation requirement.

## 8. Readiness Outcomes

Four primary outcomes (full definitions and decision rules in `05-readiness-decision-framework.md`):

1. **Ready to Proceed** — demonstrated readiness for the proposed implementation and deployment scope.
2. **Ready with Conditions** — proceed subject to defined controls, conditions, ownership, and verification.
3. **Further Assessment Required** — material evidence missing or unresolved dependencies.
4. **Not Ready to Proceed** — critical risks, deficiencies, or unmet requirements prevent the proposed implementation or deployment.

**Dual status reporting is mandatory:** every assessment reports (i) the status of the **target design** (from Question A) and (ii) the status of the **current deployment environment** (from Question B). A solution may hold an approved best-in-class target architecture while its full deployment remains conditional on infrastructure, investment, or institutional readiness.

## 9. Lifecycle Application

AISRA is used repeatedly at seven stages. Each stage updates specified evidence:

| # | Stage | Purpose | Evidence that must be updated at this stage |
|---|-------|---------|---------------------------------------------|
| 1 | Initial concept screening | Fast screen: in scope? obvious blockers? | Intake (§03) sections 1–2 at screening depth; relevance levels; any Confirmed blockers; screening outcome |
| 2 | Business and technical discovery | Establish facts, users, data, constraints | Full intake (§03); evidence items for Q1–Q14 marked Confirmed / Partially demonstrated / Missing; risk register opened |
| 3 | Architecture and design approval | Approve Question A target + Question C pathway | Target architecture record; comparators; gap records (06); design-status decision; decision-tier assignment |
| 4 | Pre-deployment readiness | Decide deployability now | All 14 principle records complete; risk records with severity and controls; conditions with owners; readiness decision + dual status |
| 5 | Post-deployment review | Verify reality vs. assessment | Actual-vs-predicted findings; new risks; incident/failure evidence (Q13); revised evidence statuses |
| 6 | Periodic reassessment | Keep assessment current | Re-verification of evidence older than the review cadence; changed regulatory/infrastructure/cost facts; refreshed statuses |
| 7 | Material changes or expansions | Re-assess what changed | Change-impact analysis: which Q-records invalidated; delta assessment; new decision or confirmation of prior decision |

Evidence that is not re-verified at Stages 5–6 decays to **Unverified assumption** after one review cycle.

## 10. Workarounds and Remediation Planning

Every material gap gets a record in `06-gap-remediation-roadmap-template.md` covering: ideal target requirement; current limitation and evidence; limitation type (technical / financial / regulatory / institutional / operational); available alternatives; proposed workaround; impact on capability, security, performance, reliability, and user experience; residual risk; cost and dependencies; responsible owner; conditions and timeline for reaching the target state.

**Anti-normalization rule:** a temporary compromise must be recorded as temporary, with an owner and a date. If a compromise persists past its stated timeline without justified progression, it escalates per A01's progression-pathway rule (escalate to Chief of Staff for strategic review if a constraint persists beyond 12 months without progression).

## 11. Practical Demonstration

`07-hypothetical-malawi-use-case.md` is the worked, clearly-labelled hypothetical demonstration covering all requirements of Assignment 02 §11. It is the test of this framework's consistency.

## 12. Restrictions (binding on every assessment)

1. Do not redefine Assignment 01 or introduce a conflicting framework.
2. Do not introduce arbitrary scoring or unsupported claims.
3. Do not allow AI agents to independently approve high-impact assessments or grant deployment authority.
4. Do not confuse deployment readiness with design quality — dual status always.
5. Do not modify production systems as part of an assessment (read-only evidence gathering unless separately authorized).
6. Do not commit, push, merge, or deploy without authorization.
7. Do not present invented client evidence, invented data, or unverified regulatory conclusions as facts; hypothetical content must be labelled hypothetical.
8. Do not proceed to a later assignment until AISRA has been reviewed and approved.

## 13. Success Criterion

LightSpeed has a repeatable, evidence-based method for determining whether an AI solution is well designed, ready to implement, safe to deploy, and sustainable — while preserving its best-in-class target architecture.
