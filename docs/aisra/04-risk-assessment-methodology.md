# AISRA — Risk Assessment Methodology (Deliverable 4)

**Version 1.0 (template + methodology)** · Framework: `01-aisra-framework.md` §7 · Foundation: A01 Principles 6, 7, 9, 13

---

## 1. Purpose and Rules

This methodology structures how AISRA identifies, classifies, owns, mitigates, and escalates risk for a proposed AI solution. It exists to make risk findings explicit and reviewable — not to produce comforting averages.

**Binding rules:**

1. Every risk record uses the format in §4. No free-text risk lists without classification and ownership.
2. AI agents may gather evidence, analyze findings, and prepare recommendations. **AI agents must not independently approve high-impact risk assessments, accept Critical residual risk, or grant deployment authority.** Approval follows A01's five-tier model, environment-aware tier table, and the Human CEO's authority for cross-departmental, business-critical, or public-facing deployments ("Cleared").
3. A risk that is "known but unquantified" is not mitigated — it is an **Unverified assumption** with a severity placeholder of at least High until evidence resolves it.
4. Residual risk after mitigation must be stated separately from inherent risk. "We have a plan" is not a finding; the plan's status is.

## 2. Mandatory Risk Categories (12)

Every assessment must consider all twelve. Each maps to A01 principles:

| # | Category | A01 anchor | Typical evidence |
|---|----------|-----------|------------------|
| R1 | Data protection and privacy | P3 | DPIA, consent design, localization map, transfer register |
| R2 | Cybersecurity and AI-specific threats | P6 | Threat model (MITRE ATLAS/OWASP LLM Top 10 coverage), pen-test/red-team results, IR playbooks |
| R3 | Operational and business continuity | P2, P13 | Failure modes, degraded modes, recovery targets, DR test |
| R4 | Human accountability and decision authority | P7, P8, P11 | Named decision owners, HITL design, override paths |
| R5 | Regulatory and legal | P3, P9 | Per-market obligation register with status labels, counsel references |
| R6 | Financial sustainability | P10 | Cost model, guardrail headroom (e.g., ≤10% of revenue), FX assumptions |
| R7 | Infrastructure and availability | P1, P2 | Site profiling (power, connectivity), capacity headroom, monitoring |
| R8 | Bias, fairness, and exclusion | P1, P5, P7 | Bias audit results, per-group performance, user-report channel |
| R9 | Third-party and vendor dependencies | P12 | Dependency list with exit paths, SLAs, concentration analysis |
| R10 | Model reliability and limitations | P4, P5, P7, P13 | Eval results, hallucination/failure rates, drift monitoring, model card |
| R11 | Agent permissions and execution boundaries | P6, P13 | Tool grants, autonomy tier, sandbox config, kill switches, blast radius |
| R12 | Failure recovery and escalation | P13, P8 | Rollback tested, escalation tree, time-to-restore evidence |

## 3. Classification

### 3.1 Severity (impact if the risk materializes, before mitigation)

| Severity | Definition |
|----------|-----------|
| **Critical** | Irreversible or widespread harm: unlawful processing, serious rights impact, material financial loss, safety incident, regulatory enforcement, permanent data loss |
| **High** | Significant harm to users, clients, or LightSpeed; recovery possible but costly/slow |
| **Medium** | Noticeable degradation of capability, trust, or cost; recoverable |
| **Low** | Minor, contained, easily recovered |

### 3.2 Likelihood (evidence-informed; never "low" by assertion)

| Level | Definition |
|-------|-----------|
| Probable | Expected under normal operation given current evidence |
| Possible | Credible given known conditions |
| Unlikely | Credible but conditions currently absent |
| Unknown | No evidence — record as Unverified assumption; do not use to downgrade severity |

### 3.3 Residual severity (after stated controls are verified working)

Controls reduce residual severity only when their existence and effectiveness are **Confirmed** by evidence. An unverified control leaves residual severity equal to inherent severity.

## 4. Risk Record Format

```
RISK RECORD
Risk ID:            R-<nnn>
Category:           R1–R12
Title:              one line
Description:        what can happen, to whom, under what conditions
Affected principle(s): Q1–Q14
Inherent severity:  Critical / High / Medium / Low   Likelihood: Probable/Possible/Unlikely/Unknown
Evidence:           sources + dates, or "Missing evidence"/"Unverified assumption"
Controls:           planned or existing controls; status (Confirmed / Partially demonstrated / Missing)
Residual severity:  (as above, after controls)
Owner:              named role (accountable, not advisory)
Mitigation:         actions, owner, due date
Escalation:         trigger → route (per §5)
Approval status:    Prepared by (agent/analyst) → Reviewed by → Approved/accepted by (human, tier)
```

## 5. Escalation Requirements

| Residual severity | Escalation |
|-------------------|-----------|
| Critical | Automatic hold on readiness decision. Escalate to CISO/board-risk review → Chief of Staff → **Human CEO decision required** (Cleared tier). Cannot be accepted by an assessor. |
| High | Must be accepted or mitigated by a named human approver at the applicable A01 tier (typically HITL-Approved for African deployments per A01 environment-aware table) before "Ready to Proceed" or "Ready with Conditions". |
| Medium | Owner-managed; tracked in the assessment record; verified at next lifecycle stage. |
| Low | Owner-managed; noted. |

**Escalation triggers beyond severity:** any Critical finding; any finding where a section reviewer (risk/CISO) flags objection; any acceptance of residual risk on a High-relevance principle; any external dependency that blocks a required control; any evidence status of "Unverified assumption" relied upon for a deployment decision at Stage 4.

## 6. Human Review of High-Impact Decisions

- High-impact decisions include: deployment approval; acceptance of Critical or High residual risk; autonomy-tier assignment for agents; cross-border data transfer approval; regulatory sign-off; pricing/model changes affecting inclusion.
- The assessment record names the human approver, the tier, and the date. Missing approver = the decision is not made.
- Agents' risk recommendations are inputs. **No agent approves its own finding; no agent grants itself deployment authority.** Section review by the CISO/board-risk specialist is also a recommendation to the human approver, not the approval itself.

## 7. Quality Checks (QA Lead verifies before submission)

1. All 12 categories addressed (explicitly "not applicable" with reason is acceptable; silence is not).
2. Every risk has severity, likelihood, evidence status, owner, mitigation, escalation.
3. No control counted as reducing severity without Confirmed evidence.
4. No Critical residual risk without a recorded Human CEO decision line.
5. Risks trace to principle records in `02-…` §3 (field 6) and gaps to `06-…`.
6. No invented regulatory or client evidence; hypothetical content labelled hypothetical.
