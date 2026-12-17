# Engineering Deviation Management

*Formal process for deviations from the target architecture, adopted from the A01 Mandatory Design Decision Framework (§1–7) and the A01 Progression Pathway Principle (§7)*

**Version**: 1.0
**Date**: 2026-12-16
**Foundation**: Africa-Ready AI Design Principles (A01 — particularly Design Decision Framework §1–7, Progression Pathway Principle §7, Environment-Aware Tier Assignments §6); Engineering Standards (A03 — Section 5); Five-Tier Approval Model (A01 Ownership doc §5; traceability matrix); HAOMTGV Framework (A01 executive summary §5)

---

## 1. Deviation Types and Distinctions

Every material deviation from the target architecture (as defined by the A01 Design Decision Framework's "Design Decision": best-in-class target architecture) must be classified into one of four categories. Misclassification is a violation of this framework.

### 1.1 Deliberate Temporary Adaptations

**Definition**: A controlled workaround implemented to operate under current deployment conditions while preserving the path to the target architecture. Documented per A01 §D (Design adaptations rather than inferior substitutes) and §5 (Progression Pathway Principle).

**Requirements**:
- Explicit reassessment conditions documented (A01 §5: "Make temporary compromises reversible wherever technically and commercially feasible").
- Residual risks captured with likelihood/impact (A01 risk/mitigation format).
- Mitigation measures in place (A01-aligned; not ad hoc).
- A01 Design Decision Framework investment decision documentation (§3.2): required investments, dependencies, roadmap, success criteria.
- Entered in the change log per A01 Ownership doc §3.4 with semantic version tracking.

**Example** (A01 Principle 2, Malawi deployment): Offline mode with sync for 3G/2G connectivity. The target is real-time model updates; the adaptation preserves core functionality under variable connectivity. Reassessment condition: when connectivity improves beyond 3G persistently for 3 consecutive months, target is reassessed.

**Example** (A01 Principle 1, Malawi): Feature-phone UI with simplified workflows. The target is full-feature smartphone UI; the adaptation preserves accessibility per A01 Principle 1. Reassessment condition: when feature-phone market share drops below 20% persistently for 6 months, target is reassessed.

**Gate implications**: Must pass Gate 2 (Architecture Approval) with explicit deviation documentation per A01 §5; must pass Gate 4 (Deployment Readiness) with documented mitigation and conditions for reassessment.

### 1.2 Approved Permanent Design Decisions

**Definition**: Decisions where evidence shows the target architecture is genuinely unsuitable for African conditions (not just currently unavailable), per A01 §5 Progression Pathway Principle. The target may be deferred but not eliminated.

**Requirements**:
- Documented rationale per A01 §5: why target is unsuitable (not just unavailable).
- Progression pathway may be deferred but not eliminated; documented in A01 Design Decision Framework investment decision §3.2.
- A01 traceability matrix (deliverable 11) updated: principle row reflects permanent decision; target status noted.
- Version tracking per A01 Ownership doc §3.4 (semantic versioning; backwards compatibility maintained for existing deployments).

**Example** (hypothetical): If rigorous testing proves that real-time model updates are technically impossible under 2G constraints without unacceptable data corruption risk, the target of "real-time updates" may be permanently scaled back to "scheduled model update windows during power availability," with the carbon impact mitigated via Principle 14. This is not a "compromise" but a design re-scope based on evidence.

### 1.3 Unacceptable Compromises

**Definition**: Deviations that create hidden security vulnerabilities, unmanageable technical debt, or unnecessary vendor dependency. These must be escalated immediately.

**Escalation path** (A01 Ownership doc §7; this standards §5):
1. Working group identifies the unacceptable compromise.
2. Chief of Staff notified immediately.
3. Human CEO review per A01 Ownership doc §1.4 (deployment-critical changes).
4. Resolution: either (a) revert to target architecture with investment path, or (b) formalize as a temporary adaptation with documented reassessment conditions — never leave as an undocumented compromise.

**Characteristics** (must be escalated, not silently accepted):
- Hidden security vulnerabilities (A01 Principle 6).
- Unmanageable technical debt (A01 Principle 14 — debt tracking per P14-G3, P14-G4).
- Unnecessary vendor dependency (A01 Principle 12 — Technology Independence).
- No progression pathway documented (violates A01 §5).

**Gate implications**: Automatic gate failure; must be remediated before any gate can pass.

### 1.4 Unresolved Technical Debt

**Definition**: Documented gaps in the A01 gaps analysis (P-CG1 through P-CG5, principle-specific gaps P-XX) that represent accumulated technical debt requiring remediation roadmap per A01 §4 (Remediation Priority Matrix) and §7 (Progression Pathway Principle).

**Tracking**:
- Documented in A01 gaps analysis; each gap has an ID (P-CG1, P3-G1, P6-G2, etc.).
- Remediation priority per A01 §4 priority matrix (P0 critical, P1 high, P2 medium, P3 low).
- Remediation roadmap per A01 §4 12-month view (quarters Q1–Q4).
- Tracked in change log per A01 Ownership doc §3.4.
- Version impact per A01 Ownership doc §3.4 (patch/minor/major).

**Example**: A01 gap P3-G1 (task jurisdiction awareness NOT YET IMPLEMENTED in inbox.json, High priority) → P0 critical → must be addressed within Q1 per remediation roadmap. If not addressed in Q1, escalates to Chief of Staff per A01 §4 priority consequences.

**Gate implications**: Gate 3 (Development Verification) may pass with documented technical debt; but Gate 4 (Deployment Readiness) and Gate 5 (Operational Review) require remediation progress per the roadmap. Unresolved P0 gaps block deployment.

---

## 2. Deviation Documentation Requirements

Every material deviation must record the following fields. Incomplete deviation records will be returned for revision.

| Field | Requirement | A01 Reference |
|-------|-------------|---------------|
| **Original target requirement** | The A01 design principle and design decision it embodies (best-in-class target per §2.2). | A01 §1–2 |
| **Proposed implementation** | What will be deployed instead of the target; explicit difference from target. | A01 §B |
| **Reason for deviation** | Evidence-based rationale (not assumed). Infrastructure data, connectivity measurements, cost profiling, regulatory assessment per A01 §1C (engineer for current conditions, not assumed). | A01 §1C |
| **Supporting evidence** | Measured data: infrastructure profiling; cost analysis; regulatory assessment per A01 geo adaptation §1.1–3.4; not assumptions. | A01 §1D |
| **Technical and business trade-offs** | Quantified where possible; A01 risk/mitigation format per principle-specific risk sections. | A01 each principle's "Relevant Risks and Mitigation Strategies" section. |
| **Security and operational implications** | Explicit assessment per A01 Principle 6 (cybersecurity), Principle 2 (operational resilience). | A01 §6, §2 |
| **Residual risks** | Documented with likelihood/impact; A01 format per principle risk sections. | A01 each principle's "Relevant Risks and Mitigation Strategies" section. |
| **Mitigation measures** | A01-aligned mitigations; not ad hoc. Must reduce residual risks to acceptable level per principle's risk/mitigation section. | A01 each principle's "Relevant Risks and Mitigation Strategies" section. |
| **Responsible owner** | Per A01 Ownership doc §1 (CDO ownership; working group leads per principle). | A01 Ownership doc §1 |
| **Approval authority** | Per A01 five-tier model; environment-aware tier assignment for the principle affected. | A01 Ownership doc §5; exec summary §6 |
| **Cost and dependencies** | Investment decision per A01 §3.2 (required investments, dependencies, roadmap, success criteria). | A01 Design Decision Framework §3 |
| **Conditions for reassessment** | Time limit per A01 §7 Progression Pathway Principle: 12 months without justified progression escalates to Chief of Staff for strategic review. | A01 §7 |
| **Route and timeline to target architecture** | A01 Design Decision Framework investment decision roadmap: milestones, timelines, ownership, success criteria. | A01 §3.2 |

**Incomplete deviation records** will be returned for revision at the gate at which they are discovered. Gate 2 (Architecture Approval) and Gate 4 (Deployment Readiness) are the primary gates for deviation review.

---

## 3. Deviation Review Process

### 2.1 Deviation Submission

When a team identifies a need to deviate from the target architecture:

1. **Complete the deviation request template** (deliverable 8: `docs/aisra/dev-deviation-request.md` — attached below).
2. **Submit to the responsible working group** per A01 principle (per A01 Ownership doc §1.2: working groups convened per principle for review cycles).
3. **Working group reviews within 2 weeks** and either:
   - **Approve**: Deviation documented and accepted; scheduled for implementation per A01 §3.3.
   - **Request modification**: Working group revises proposal; resubmit.
   - **Reject**: Proposal not accepted; rationale documented; return to submitting team.
   - **Escalate**: To Chief of Staff if cross-principle or cross-departmental impact (A01 Ownership doc §3.3).

### 2.2 Deviation Approval

Approved deviations must have:
- Complete documentation per Section 1 (all required fields).
- Assigned responsible owner per A01 Ownership doc §1.
- Assigned approval authority per A01 five-tier model, environment-aware tier for the affected principle.
- Documented conditions for reassessment per A01 §7 (12-month rule).
- Documented route and timeline to target architecture per A01 §3.2.
- Entry in the change log per A01 Ownership doc §3.4 (date, version change, author, principle affected, rationale, implementation status).

### 2.3 Deviation Rejection

If a deviation is rejected:
- Rationale documented per A01 Ownership doc §3.3 ("request modification" or "reject" outcome).
- Submitting team must either (a) revise and resubmit, or (b) operate within the target architecture per A01 §1–5.
- Rejection reason entered in change log per A01 Ownership doc §3.4.
- No undocumented compromise may become an architectural decision.

### 2.4 Deviation Escalation

If a deviation remains unresolved after 12 months per A01 §7 Progression Pathway Principle:
- Escalates to Chief of Staff for strategic review.
- Chief of Staff consolidates recommendations from working groups, CDO, and relevant VPs.
- Human CEO may approve exception or direct re-alignment to target architecture per A01 Ownership doc §1.4.
- Resolution documented in change log per A01 Ownership doc §3.4.
- If 12 months expires without escalation documented, the deviation is automatically flagged as an "unacceptable compromise" per this standards §5.1.3 and must be remediated immediately.

---

## 3. Deviation Templates

### 3.1 Deviation Request Template (ddr-template.md)

```
# Engineering Deviation Request

## 1. Original Target Requirement
A01 Principle: <1-14>
Design Decision: [best-in-class target architecture per A01 §2.2 — description]
Deployment Decision: [current readiness state per A01 §3.1 — what can safely be deployed]
Investment Decision: [what must change per A01 §3.2 — roadmap, success criteria]

## 2. Proposed Implementation
[Description of what will be deployed instead of the target. Explicit difference from target.]

## 3. Reason for Deviation
[Evidence-based rationale; not assumed. Infrastructure data, connectivity measurements, cost profiling, regulatory assessment.]

## 4. Supporting Evidence
[Infra profiling data; cost analysis; regulatory assessment; A01 geo adaptation references.]

## 5. Technical and Business Trade-offs
[Quantified where possible. A01 risk/mitigation format per principle section.]

## 6. Security and Operational Implications
[Explicit assessment per A01 Principle 6, 2.]

## 7. Residual Risks
[Likelihood/Impact; A01 risk/mitigation format per principle section.]

## 8. Mitigation Measures
[A01-aligned mitigations; not ad hoc.]

## 9. Responsible Owner
[Per A01 Ownership doc §1 — CDO ownership; working group lead per principle.]

## 10. Approval Authority
[Per A01 five-tier model; environment-aware tier for affected principle.]

## 11. Cost and Dependencies
[Investment decision per A01 §3.2: required investments, dependencies, roadmap, success criteria.]

## 12. Conditions for Reassessment
[12-month rule per A01 §7 Progression Pathway Principle.]

## 13. Route and Timeline to Target Architecture
[A01 Design Decision Framework investment decision roadmap: milestones, timelines, ownership, success criteria.]

---

## 14. Decision

☐ Approved — Deviation documented and accepted.

☐ Request Modification — Working group to revise and resubmit.

☐ Rejected — Rationale documented; team to operate within target architecture.

☐ Escalated — Chief of Staff notified; strategic review initiated.

*Date*: YYYY-MM-DD
*Submitter*: <name/role>
*Approver*: <name/role>
*Version*: 1.0
```

---

## 4. Integration with Quality Gates

### 4.1 Gate 2 (Architecture Approval) — Deviation Review

At Gate 2, all proposed deviations from the target architecture are reviewed against:
- A01 Design Decision Framework (§1–7): is the deviation a temporary adaptation, permanent decision, unacceptable compromise, or technical debt?
- A01 §5 Progression Pathway Principle: are temporary compromises reversible where feasible?
- A01 five-tier approval model: does the deviation respect tier assignments?
- Supporting evidence completeness (all 13 fields in Section 1 filled).

**Gate 2 verdict** on deviation:
- ✅ **Accepted**: Deviation documented; all 13 fields complete; owner and authority assigned; reassessment conditions documented; route/timeline to target recorded. Proceed to Gate 3.
- ❌ **Rejected**: Deviation incomplete; or classified as unacceptable compromise; or lacks evidence-based rationale. Return to team for revision. Do not proceed to Gate 3 until deviation is properly documented or removed.

### 4.2 Gate 3 (Development Verification) — Deviation Verification

At Gate 3, verified that:
- Implementation follows the approved deviation (not the target, not an undocumented workaround).
- All mitigation measures from the deviation request are active and verified.
- Residual risks are documented and within acceptable levels per A01 principle risk/mitigation sections.
- Traceability matrix (deliverable 11) updated: deviation recorded against original principle; new target/current/deployment status reflected.

**Gate 3 verdict** on deviation:
- ✅ **Verified**: Deviation follow-through confirmed; mitigations active; residual risks documented; traceability updated. Proceed to Gate 4.
- ❌ **Not verified**: Deviation not follow-through; mitigations inactive; residual risks exceeding acceptable levels; traceability not updated. Return to team for remediation. Do not proceed to Gate 4.

### 4.2 Gate 4 (Deployment Readiness) — Deviation Operationalization

At Gate 4, verified that:
- Deviation is operationally ready: environment configured per the proposed implementation; mitigations active; residual risks accepted per A01 risk/mitigation format.
- Conditions for reassessment are documented per A01 §7 (12-month rule); timeline to target architecture per A01 §3.2 roadmap is active.
- Human approvals obtained per five-tier model, environment-aware tier assignments.
- Outstanding risks documented with A01-compatible mitigation (per Design Decision Framework investment decision §4).

**Gate 4 verdict** on deviation:
- ✅ **Operational**: Deviation operational; mitigations active; risks accepted; approvals obtained; reassessment conditions documented; timeline to target active. Proceed to Gate 5.
- ❌ **Not operational**: Deviation not operational; mitigations inactive; risks not accepted; approvals missing; reassessment conditions or timeline missing. Return to team for remediation. Do not proceed to Gate 5.

### 4.3 Gate 5 (Operational Review) — Deviation Monitoring

At Gate 5, verified that:
- Deviation monitoring is active per the route and timeline to target architecture.
- Reassessment conditions are tracked (12-month clock per A01 §7).
- No new unacceptable compromises have emerged.
- Technical debt remediation progress per A01 §4 priority matrix (P0–P3) is on track.

**Gate 5 verdict** on deviation:
- ✅ **Monitored**: Deviation actively monitored; reassessment tracked; no new compromises; debt remediation on track. Include in operational review report (deliverable 7); note in quarterly summary per A01 Ownership doc §3.1.
- ❌ **Not monitored**: Deviation monitoring absent; 12-month clock expired without action; new compromises emerged; debt remediation off track. Return to team for remediation; escalate per A01 §7 if 12 months elapsed.

---

## 5. Summary: Deviation Type Decision Matrix

| Characteristic | Temporary Adaptation | Permanent Design Decision | Unacceptable Compromise | Unresolved Technical Debt |
|--------------|-------------------|--------------------------|------------------------|--------------------------|
| **Documentation** | All 13 fields complete | All 13 fields complete; progression pathway noted | Must be escalated (not documented as decision) | Documented in A01 gaps; P-XX ID assigned |
| **Reversibility** | Reversible where technically/feasible | Target deferred but not eliminated | Not reversible (creates debt/vulnerability) | Remediation roadmap per A01 §4 |
| **12-month rule** | 12-month reassessment condition documented | May have deferred pathway; not time-bound | Must be escalated immediately | 12-month tracking per A01 §4 roadmap |
| **A01 gate status** | Pass Gates 2–5 with documentation | Pass Gates 2–5 with documentation | Automatic gate failure; must remediate | May pass Gate 3 with debt doc.; Gates 4–5 require remediation progress |
| **Change log** | Entry per A01 Ownership doc §3.4 | Entry per A01 Ownership doc §3.4 | Entry per A01 Ownership doc §3.4 (as escalation) | Entry per A01 Ownership doc §3.4 (as tracked debt) |
| **Example** | Offline mode + sync for 3G/2G (A01 P2, Malawi) | Permanent scaling back of target based on evidence | Hidden security vuln; unmanaged debt; vendor lock-in | P3-G1 jurisdiction awareness (High priority, P0 critical) |

---

*Engineering Deviation Management version 1.0. Adopted from A01 Mandatory Design Decision Framework §1–7 and A01 Progression Pathway Principle §7. All deviations must be documented per Section 2; no material deviation should become an undocumented architectural decision.*
