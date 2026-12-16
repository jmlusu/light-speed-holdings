# Quality Gate and Approval Framework

*Five mandatory quality gates for LightSpeed Africa-Ready AI Engineering*

**Version**: 1.0
**Date**: 2026-12-16
**Foundation**: Africa-Ready AI Design Principles (A01); Engineering Standards (A03)
**Protocol**: Execution Protocol Stages 3–4 (tests, verification, independent review)

---

## Overview

Every significant AI engineering decision must pass through five sequential quality gates. No gate may be skipped. A gate may be failed, requiring remediation and re-entry at the same gate. Automated checks may provide evidence but must not be represented as substitutes for human legal, regulatory, security, or business approvals.

**Gate progression**: Gate 1 → Gate 2 → Gate 3 → Gate 4 → Gate 5.
**Exit condition**: Gate 5 passed → system proceeds to operational review (ongoing monitoring per A01 Ownership doc §3.1–3.2).

---

## Gate 1: Discovery Approval

**Purpose**: Confirm requirements, intended outcomes, risks, data, stakeholders, and target solution before any architecture or implementation work begins.

| Element | Requirement |
|---|---|
| **Entry criteria** | Business problem defined; A01 principles scoped; stakeholder identification; data classification; regulatory requirements captured; target architecture identified; deployment environment assessed; cost/value assumptions documented; human decision rights assigned. |
| **Required evidence** | Discovery approval checklist (template: `docs/aisra/gate-checklist.md`); problem statement (A01 §1 format); principle-scope matrix (which of 14 A01 principles apply); target architecture description (A01 Design Decision Framework §2.2 — best-in-class target with evaluation methodology and key comparators); deployment environment assessment (A01 §2, §1.2 — infrastructure, connectivity, power, with evidence not assumptions); cost and value assumptions document (A01 Principle 10; guardrails); human decision rights assignment (A01 five-tier model; environment-aware tier assignments). |
| **Responsible roles** | Chief Data Officer (ownership); working groups per principle (A01 §1.2); Chief of Staff (consolidation per A01 §1.3). |
| **Approval authority** | Chief of Staff consolidates per A01 Ownership doc §1.3; Human CEO approves deployment-critical changes per §1.4. |
| **Conditions for passing** | All entry criteria met; A01 principle-scope matrix complete (all applicable principles identified without unwarranted omission); target architecture documented with evaluation methodology per A01 §2.2 (key comparators, emerging technology consideration); deployment environment assessed with documented evidence (not assumed per A01 §1C); cost/value assumptions documented with A01 guardrails (e.g., LLM cost ≤10% revenue for Malawi); human decision rights assigned per five-tier model with environment-aware tier. |
| **Conditions for rejection/remediation** | Any A01 principle omitted from scope without documented justification; target architecture evaluated without key comparators or emerging technology consideration; deployment environment assumed without evidence; cost/value assumptions absent or missing A01 guardrails; human decision rights unassigned or exceeding authorized tier. |
| **Required documentation** | Discovery approval checklist completed and signed; principle-scope matrix; target architecture description document; deployment environment assessment document; cost/value assumptions document; human decision rights assignment record. |

**Gate 1 verdict**: ✅ PASSED □ FAILED (remediation required at Gate 1)

---

## Gate 2: Architecture Approval

**Purpose**: Confirm architecture, security, data flows, agent boundaries, infrastructure, cost, and deployment approach before implementation begins.

| Element | Requirement |
|---|---|
| **Entry criteria** | Gate 1 passed; solution architecture documented; AI model/provider selected; agent boundaries defined; data architecture and flows documented; API and integration design; security architecture; identity and access management; resilience and failure recovery design; observability and monitoring design; scalability and performance parameters; vendor portability and exit strategies; target architecture vs. current deployment architecture distinction. |
| **Required evidence** | Architecture approval checklist (template: `docs/aisra/gate-checklist.md`); solution architecture ADR (docs/adr/ or `docs/aisra/gate-checklist.md` companion); AI model/provider selection rationale (A01 Principle 12 — Technology Independence; multi-provider abstraction rationale); agent role and permission definitions (Section C of Engineering Standards; explicit permission sets within five-tier gating); data flow documentation with sovereignty markers (A01 Principle 3; A01 geo adaptation §1.1); security architecture document with threat modeling (A01 Principle 6; A01 five-tier approval integration); resilience design documentation (A01 Principle 2 — circuit breakers, exponential backoff per §2-Practical Implementation); observability and monitoring specification (A01 Principles 6, 13 — audit logging per principle requirements); scalability and performance validation (A01 Principles 1, 10 — parameters validated for deployment conditions); vendor portability and exit strategy document (A01 Principle 12 — alternatives documented). |
| **Responsible roles** | Solution architect; CISO/Security architect; data engineer; lead backend/frontend engineer; DevOps lead; QA lead. |
| **Approval authority** | CISO (security architecture); VP Engineering (infrastructure, performance); Chief of Staff (cross-principle consolidation per A01 §1.3); Human CEO for deployment-critical changes per A01 Ownership doc §1.4. |
| **Conditions for passing** | All entry criteria met; architecture documented with HAOMTGV layer mappings per A01 traceability matrix; AI model/provider selected with technology independence rationale per A01 Principle 12; agent boundaries explicit with permission sets within five-tier gating; data flows documented with sovereignty markers per A01 Principle 3; security architecture includes threat modeling and 5-tier integration per A01; resilience design includes circuit breakers and exponential backoff per A01 §2-Practical Implementation; observability includes audit logging per A01 principle requirements (traceability matrix); scalability/performance parameters validated for deployment conditions (not stable-environment assumptions); vendor portability documented with alternatives per A01 Principle 12; target architecture clearly distinguished from current deployment architecture with progression path per A01 Design Decision Framework §4. |
| **Conditions for rejection/remediation** | Architecture avoids superior technologies due to temporary constraints without documented investment path per A01 §3.E (maintain path to target state); security gaps without A01-aligned mitigation; resilience design insufficient for actual deployment conditions (no circuit breakers, insufficient backoff/ jitter); vendor lock-in without exit strategy per A01 Principle 12; target current architecture conflated with design target without progression documentation per A01 §4 (Progression Pathway Principle); 5-tier approval not integrated. |
| **Required documentation** | Architecture approval checklist completed; solution architecture ADR (or equivalent documentation); AI model/provider selection rationale document; agent role and permission definitions document; data flow documentation with sovereignty markers; security architecture document with threat modeling; resilience design documentation; observability and monitoring specification; scalability and performance validation document; vendor portability and exit strategy document; target-versus-current architecture decision record. |

**Gate 2 verdict**: ✅ PASSED □ FAILED (remediation required at Gate 2)

---

## Gate 3: Development Verification

**Purpose**: Confirm implementation quality, test coverage, permissions, integrations, security controls, and traceability.

| Element | Requirement |
|---|---|
| **Entry criteria** | Gate 2 passed; implementation complete; test coverage configured; permissions verified; integrations complete; security controls active; traceability documented. |
| **Required evidence** | Development verification checklist (template: `docs/aisra/gate-checklist.md`); test coverage report (principle-specific minimums: A01 Principle 1 ≥80% user acceptance on core workflows on 2+ device tiers; A01 Principle 2 idempotency 100% safe retries; A01 Principle 6 audit trail coverage); permission verification log (seven-tool sandbox; five-tier approval gating; no tool exceeds authority); integration test results (API contracts; data flows with sovereignty markers active); security scanning results (bandit clean per `.pre-commit-config.yaml`; mypy/ruff findings; private-key detection negative; confidential-artifact guard pass); traceability matrix update (A01 14 principles → implementation elements; coverage ≥90% per A01 canonical 90 roles = 89 agents + 1 human CEO). |
| **Responsible roles** | QA lead; lead backend/frontend engineer; security architect; integration engineer; prompt engineer (for agent systems). |
| **Approval authority** | QA lead (technical verification per checklist); vp_engineering (release readiness); independent security review (red-team engineer or security-compliance-lead). **No agent may approve its own high-impact work** (A01 five-tier model; this gate's independent review requirement). |
| **Conditions for passing** | Test suite green (lint, type, security, principle-specific tests); permissions verified and within five-tier gating (no out-of-authority tools); integrations functional with sovereignty markers active; security controls passing (bandit clean; no private keys detected; confidential artifacts absent from index); traceability matrix populated ≥90% coverage per A01 canonical 90 roles. |
| **Conditions for rejection/remediation** | Test failures unexplained or unregressed; permissions exceeding five-tier authority or missing required HITL gating; integrations failing sovereignty checks (data flow without sovereignty markers); security vulnerabilities (bandit findings, private-key detection, confidential artifacts in production); traceability matrix below 90% coverage without documented reason (working group note). |
| **Required documentation** | Development verification checklist completed; test coverage report; permission verification log; integration test results; security scanning results; traceability matrix update with coverage percentage. |

**Gate 3 verdict**: ✅ PASSED □ FAILED (remediation required at Gate 3)

---

## Gate 4: Deployment Readiness

**Purpose**: Confirm operational readiness, monitoring, rollback, incident response, human approvals, and outstanding risks before production deployment.

| Element | Requirement |
|---|---|
| **Entry criteria** | Gate 3 passed; operational readiness confirmed; monitoring, rollback, incident response configured; human approvals obtained; outstanding risks documented and mitigated. |
| **Required evidence** | Deployment readiness checklist (template: `docs/aisra/gate-checklist.md`); environment configuration document (A01 feature-flag-per-jurisdiction per geo adaptation §3.4; environment-aware tier assignments); infrastructure provisioning plan (A01 Principles 2, 14 — e.g., Malawi: solar-powered edge compute, battery backup for 8-hour autonomy, 3G/4G failover, mobile-money APIs per A01 geo adaptation §1.5); deployment automation status (HAOMTGV orchestration layer; task queue integration per A01 gaps P-CG1–P-CG5); rollback test results (circuit breakers fail-safe — return last known good state per A01 Principle 2; A01 Design Decision Framework investment roadmap); monitoring and alerting specification (A01 Principles 6, 13, 14 — metrics, logs, traces per principle requirements); incident response drill results (A01 Principle 6 playbooks; A01 Principle 13 blameless post-mortems; incident-response-lead responsibility); human approvals record (A01 five-tier model; environment-aware tier assignments; HITL approvals documented); outstanding risks and mitigation document (A01 Design Decision Framework investment decision §4 — residual risks with mitigation measures). |
| **Responsible roles** | DevOps lead; platform reliability engineer; incident-response-lead; CISO; CIO; QA lead. |
| **Approval authority** | Chief of Staff consolidates per A01 Ownership doc §3; Human CEO for deployment-critical changes per A01 Ownership doc §1.4; **independent of the delivery team** (no self-approval). |
| **Conditions for passing** | All entry criteria met; environment configured with feature flags per A01 geo adaptation §3.4 (feature-flag-per-jurisdiction architecture); infrastructure provisioned per A01 Principles 2 (resilience) and 14 (environmental sustainability — e.g., Malawi: solar/battery per §1.5); deployment automation operational with HAOMTGV integration; rollback procedures tested and validated (circuit breakers fail-safe); monitoring and alerting active per A01 principle requirements (per traceability matrix); incident response playbooks documented and drilled; human approvals obtained per A01 five-tier model with environment-aware assignments; outstanding risks documented with A01-compatible mitigation (per Design Decision Framework investment decision §4). |
| **Conditions for rejection/remediation** | Deployment assumes infrastructure conditions without evidence (violates A01 §1C Best-in-Class First — engineer for current conditions); rollback untested or insufficient (circuit breakers fail-safe not verified); monitoring incomplete per A01 principle requirements (traceability matrix gaps); human approvals not obtained per A01 five-tier model with environment-aware assignments; unresolved risks without A01-documented mitigation (per Design Decision Framework §4); cost monitoring absent (violates A01 Principle 10). |
| **Required documentation** | Deployment readiness checklist completed; environment configuration document; infrastructure provisioning plan; deployment automation status; rollback test results; monitoring and alerting specification; incident response drill results; human approvals record; outstanding risks and mitigation document. |

**Gate 4 verdict**: ✅ PASSED □ FAILED (remediation required at Gate 4)

---

## Gate 5: Operational Review

**Purpose**: Confirm ongoing performance, reliability, security, costs, user outcomes, and reassessment requirements during production operation.

| Element | Requirement |
|---|---|
| **Entry criteria** | Gate 4 passed; system in production; ongoing performance, reliability, security, costs, and user outcomes assessed; reassessment requirements identified. |
| **Required evidence** | Operational review report (template: `docs/aisra/gate-checklist.md`); performance metrics dashboard (A01 Principles 2, 10, 14 benchmarks — e.g., resilience target: 95% recovery from 5-minute network interruption); reliability assessment (A01 Principle 2 — no 100% graceful degradation means no data corruption); security posture summary (A01 Principle 6 — no new critical vulnerabilities since last review); cost monitoring report (A01 Principle 10 — LLM cost ≤10% of revenue guardrail per Malawi Focus Plan; monthly budget burn rate per A01 FAQs MWK 150K–1.8M digital presence, MWK 900K–2.5M business automation); user outcome metrics (A01 Principle 1 — user acceptance ≥80%; Principle 5 — language coverage per market; Principle 13 — post-deployment review lessons); reassessment plan and schedule (A01 Ownership doc §3 — quarterly check triggers, annual reassessment, ad-hoc review per trigger conditions). |
| **Responsible roles** | Operational ownership per A01 Ownership doc §1-4 (CDO oversight; working group participation; CISO security; CIO infrastructure; QA quality; VP Engineering performance); COO operational monitoring. |
| **Approval authority** | Chief of Staff (quarterly review consolidation per A01 Ownership doc §3.2); Human CEO (annual reassessment per §3.2; ad-hoc per §3.3 for systemic changes, e.g., new regulatory enactment, significant AI incident, market shift, major organizational change). |
| **Conditions for passing** | All evidence within defined thresholds; performance metrics meet A01 benchmarks (resilience: 95% 5-min recovery; user acceptance: ≥80% on core workflows); reliability meets resilience targets (graceful degradation: no data corruption); security posture satisfactory (no new critical vulnerabilities identified); costs within guardrails (LLM cost ≤10% revenue, budget within MWK 150K–1.8M digital presence / MWK 900K–2.5M business automation per A01 FAQs; FX risk monitored); user outcomes meeting acceptance criteria per A01 Principles 1, 5, 13; reassessment schedule identified and resources allocated per A01 Ownership doc §3.1–3.3. |
| **Conditions for rejection/remediation** | Performance below A01 benchmarks (resilience or user acceptance); reliability below resilience targets (no 95% 5-minute recovery; data corruption); security posture degraded (new critical vulnerabilities); costs exceed guardrails without documented justification (LLM cost >10% revenue, budget overruns without FX hedging documented); user outcomes below acceptance criteria; no reassessment schedule or resources allocated (violates A01 Ownership doc §3.1–3.3); A01 principle drift observed without working group review per A01 §3.1. |
| **Required documentation** | Operational review report completed; performance metrics dashboard; reliability assessment; security posture summary; cost monitoring report; user outcome metrics; reassessment plan and schedule; quarterly review summary per A01 Ownership doc §3.1. |

**Gate 5 verdict**: ✅ PASSED □ FAILED (remediation required; triggers A01 Ownership doc §3 ad-hoc review or 12-month escalation per §7 Progression Pathway Principle)

---

## Gate Progression Flow

```
Gate 1 (Discovery) → Gate 2 (Architecture) → Gate 3 (Development Verification)
      → Gate 4 (Deployment Readiness) → Gate 5 (Operational Review)
           ↓
      Operational monitoring (A01 Ownership doc §3.1)
           ↓
      Annual reassessment (A01 §3.2) or Ad-hoc review (A01 §3.3)
           ↓
      Cycle repeats with updated traceability matrix (deliverable 11)
```

**No gate may be skipped.** A failed gate requires remediation and re-entry at the same gate number. The traceability matrix (deliverable 11) is updated at each gate transition to reflect which A01 principles are implemented, the A02 readiness requirements satisfied, and the A03 engineering standards verified.

**Automated check limitation**: Per A01 philosophy and this framework, no automated test proves regulatory compliance, eliminates bias, or guarantees security. Automated checks provide evidence but must not be represented as substitutes for human legal, regulatory, security, or business approvals at any gate.

---

## Summary of Gate Requirements

| Gate | Key A01 References | Minimum Evidence | Independent Review |
|------|-------------------|------------------|-------------------|
| 1 | §1 (Philosophy), §2 (Design Decision Framework), §1.2 (Geo adaptation) | Problem statement; principle-scope matrix; target architecture with comparators; env assessment with evidence | Chief of Staff + CEO for deployment-critical |
| 2 | §2 (Design Decision Framework), §4 (Env-Aware Tiers), traceability matrix | Architecture ADR; model/provider rationale (P12); agent permissions (5-tier); data flows with sovereignty (P3); threat modeling (P6); resilience design (P2) | CISO + VP Engineering + Chief of Staff |
| 3 | §3 (Lifecycle), traceability matrix | Test green (lint/type/security); permissions within 5-tier; integrities with sovereignty; security controls passing | Independent security review (red-team or compliance-lead) |
| 4 | §3G (Deployment), §10 (Financial Sustainability), geo adaptation | Env config (feature flags per §3.4); infra per P2/P14; rollback tested; monitoring per principles; approvals per 5-tier; risks mitigated per §4 | Chief of Staff (independent of delivery team) |
| 5 | §3.1–3.3 (Review cadence), §10 (Cost guardrails), §13 (Responsible Deployment) | Performance metrics (P2/P10/P14); reliability (P2); security (P6); costs (P10 guardrail); user outcomes (P1/5/13); reassessment schedule | CEO for annual; Chief of Staff for quarterly/ad-hoc |
