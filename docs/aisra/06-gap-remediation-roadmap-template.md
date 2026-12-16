# AISRA — Gap, Remediation, and Progression Roadmap Template (Deliverable 6)

**Version 1.0 (template)** · Framework: `01-aisra-framework.md` §10 · Reuses A01 gap taxonomy (types A–E) and remediation priorities (P0–P3) from `AFRICA_READY_AI_DESIGN_PRINCIPLES_GAPS_ANALYSIS.md`

---

## 1. Gap Record

*File naming for large assessments: `aisra-gaps-<project-id>.md`, one table per assessment; one row per gap using the record below.*

```
GAP RECORD
Gap ID:              GAP-<principle>-<n>   (e.g., GAP-3-1 for Q3)
Principle (Q1–Q14):
Title:
Ideal target requirement:        what best-in-class demands (from A01 verification criteria)
Current limitation:              what actually is
Evidence for the limitation:     source + date, or status (Missing evidence / Unverified assumption)
Limitation type:                 Technical / Financial / Regulatory / Institutional / Operational
Gap type (A01 taxonomy):         A Architectural · B Documentation · C Coordination · D Permission · E Task-queue/orchestration
Priority (A01 scheme):           P0 blocks deployment · P1 within 2 quarters · P2 within 4 quarters · P3 as resources permit
Available alternatives:          what else could close the gap
Proposed workaround:             what we do instead, for now
Impact if workaround stays in place:
  - Capability:                  (reduced / unchanged / restructured — be specific)
  - Security:                    (weakened / unchanged / offset by compensating control)
  - Performance:                 (measured or estimated effect)
  - Reliability:                 (measured or estimated effect)
  - User experience:             (who notices what)
Residual risk:                   risk ID(s) + residual severity after workaround
Cost and dependencies:           money, people, third parties, sequencing
Responsible owner:               named role
Target-state conditions:         what must become true to remove the workaround
Timeline:                        target date for reaching target state; interim check dates
Workaround expiry review:        date by which the workaround is re-justified or escalated
Status:                          Open · Workaround active · In remediation · Verified closed · Escalated
Approved by:                     human approver (tier) + date
```

## 2. Gap Register (table view)

| Gap ID | Q | Title | Type (A–E) | Priority | Owner | Workaround active? | Target date | Status |
|--------|---|-------|-----------|----------|-------|--------------------|-------------|--------|
| | | | | | | | | |

## 3. Progression Roadmap (Question C)

Sequence all open gaps into phases. The roadmap preserves the target architecture: each phase moves **toward** the A01-approved target, never away from it.

| Phase | Window | Gaps closed | Investments required (infra / talent / partnerships / capital) | Dependencies | Success criteria (measurable) | Owner |
|-------|--------|-------------|---------------------------------------------------------------|--------------|------------------------------|-------|
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |

## 4. Rules (binding)

1. **No normalization of temporary compromises.** Every workaround has an owner, a target date, and an expiry-review date. A workaround without those three is a defect in the record, not a decision.
2. **Compromises must be reversible** where technically and commercially feasible (A01 §1 E); if not reversible, the record must say so and why.
3. **A workaround may never silently lower an A01 standard.** If a workaround weakens a verification criterion of the principle, the impact fields (§1) must state it, and the readiness decision must reflect it (typically "Ready with Conditions" at best, until evidence shows compensating controls).
4. **Limitation type discipline:** never record a *financial* limitation as *technical* (this is how "inferior design" sneaks in). Type drives who fixes it.
5. **Escalation:** a workaround persisting past its timeline without justified progression escalates to Chief of Staff (A01 progression-pathway rule: constraints persisting beyond 12 months without progression escalate for strategic review).
6. **Priority inheritance:** a P0 gap maps to a Not Ready to Proceed rule (Critical/deficiency on High-relevance principle) in `05-readiness-decision-framework.md` §2; closing it requires evidence, not assertion — status changes to **Verified closed** only with Confirmed evidence and human sign-off.
7. Gap records link both ways: from the principle record (field 5 in `02-…` §3) and back to the affected risks (field: residual risk).
