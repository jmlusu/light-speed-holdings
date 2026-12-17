# AISRA — Readiness Decision Framework (Deliverable 5)

**Version 1.0** · Framework: `01-aisra-framework.md` §8 · Foundation: A01 Mandatory Design Decision Framework (design / deployment / investment) and five-tier approval model

---

## 1. Two Statuses, Always Reported Separately

Every AISRA decision reports **two** statuses. Conflating them is prohibited.

### 1.1 Target Design Status (Question A — is the design right?)

| Status | Meaning |
|--------|---------|
| **Target approved** | Best-in-class target architecture established, evaluated against comparators, and judged globally competitive for the problem |
| **Target requires element redesign** | Target is established but specific elements must be redesigned (state which, and why — never because "the environment is weak") |
| **Target not yet established** | Question A unanswered; architecture/design approval stage (lifecycle 3) cannot complete |

A target may be fully approved while deployment is deferred. **A constrained environment never justifies downgrading the target.**

### 1.2 Deployment Readiness Outcome (Question B — can we deploy now?)

| # | Outcome | Definition |
|---|---------|-----------|
| 1 | **Ready to Proceed** | The solution has demonstrated the required readiness for its proposed implementation and deployment scope |
| 2 | **Ready with Conditions** | The solution can proceed subject to clearly defined controls, conditions, ownership, and verification |
| 3 | **Further Assessment Required** | Material evidence is missing or unresolved dependencies require additional investigation |
| 4 | **Not Ready to Proceed** | Critical risks, deficiencies, or unmet requirements prevent the proposed implementation or deployment |

The investment decision (Question C) — what is required to reach the full solution — accompanies every outcome and is never omitted, including for outcome 1 (it records remaining improvements) and outcome 4 (it records the pathway).

## 2. Decision Rules

Apply in order. The first rule that fires determines the outcome.

| Order | Rule | Outcome |
|-------|------|---------|
| 1 | Any **Critical residual risk** open (no Human CEO acceptance recorded) | **Not Ready to Proceed** |
| 2 | Any **Known deficiency** on a High-relevance principle with no control in place | **Not Ready to Proceed** |
| 3 | Any required evidence at **Missing evidence** or **Unverified assumption** on a High-relevance principle | **Further Assessment Required** |
| 4 | Any **External dependency** that is unresolved and required for safe operation | **Further Assessment Required** |
| 5 | Intake completeness gate failed (intake §5) | **Further Assessment Required** |
| 6 | All High-relevance principles Confirmed; controls verified; no open High residual risk without recorded acceptance | **Ready to Proceed** |
| 7 | Remaining High-relevance principles are Confirmed or Partially demonstrated, with **High residual risks human-accepted** and conditions verifiable | **Ready with Conditions** (state every condition: control, owner, verification method, due date) |

**Notes:**
- Medium/Low-relevance principles at Partially demonstrated may still allow Ready to Proceed **if** their gaps are recorded with owners and dates; relevance level and justification must be sound (QA checks this).
- "Ready with Conditions" is not a soft "yes": each condition is a deploy-blocking gate with an owner and a verification date. Unverified conditions at go-live convert the outcome to **Not Ready to Proceed** for the affected scope.
- The outcome applies to a stated **scope** (deployment locations, featureset, user groups). Readiness of a pilot does not imply readiness of scale-up; scope changes re-enter lifecycle stage 7.

## 3. Decision Outcomes That Are Not Readiness Outcomes

The assessment may additionally recommend (these are *recommendations* to the human approver, per principle and overall):

- **Proceed** — as scoped.
- **Proceed with conditions** — as scoped, with gates.
- **Invest in readiness** — defer deployment while executing Question C investments (readiness outcome will be Not Ready or Further Assessment).
- **Redesign specific elements** — Question A returns "Target requires element redesign" with reasons independent of environment constraints.
- **Defer deployment** — timing decision; target design status remains whatever Question A concluded.

## 4. Decision Authority and Tier Routing

| Situation | Authority (per A01 five-tier model) |
|-----------|-------------------------------------|
| Outcome 1 or 2, standard scope, no High+ residual risk | Applicable tier per A01 environment-aware table (for African deployments most principles are Reviewed or HITL-Approved) |
| Outcome 2 with High residual risk accepted | Named human approver at HITL-Approved (or higher) tier |
| Outcome 1/2 for cross-departmental, business-critical, or public-facing AI deployment | **Cleared tier — Human CEO approval required** |
| Outcome 3 | Lead assessor re-tasks evidence collection; section reviewers confirm sufficiency |
| Outcome 4 | Human CEO informed; re-entry to assessment only via lifecycle stage 2/3 with new evidence |

**Agents prepare; humans decide.** The decision record in `02-project-assessment-template.md` §7 must contain a named human approver before any outcome is communicated as a LightSpeed decision.

## 5. Combining Statuses (reporting matrix)

| | Target approved | Target requires redesign | Target not established |
|---|---|---|---|
| **Ready to Proceed** | Deploy as scoped; continue Question C roadmap | Redesign first, then reassess deployment | Not possible (rule: architecture stage incomplete) |
| **Ready with Conditions** | Deploy with gates; target preserved | Redesign elements as conditions | Not possible |
| **Further Assessment Required** | Target stands; evidence gap in readiness only | Both open | Architecture approval incomplete |
| **Not Ready to Proceed** | **Target stands — invest in readiness (Q-C pathway); do not downgrade design** | Redesign + readiness work | Establish target first |

This matrix is the operational expression of Best-in-Class First: **the target survives a low-readiness verdict.**

## 6. Review and Re-entry

- Every decision has a next-review date and triggering stage (lifecycle §9 of framework).
- Evidence not re-verified within one review cycle decays to Unverified assumption → re-triggers rule 3.
- Material change (stage 7) re-runs only the affected principle records plus risk summary, but always re-runs the two-status report.
