# AISRA — User and Assessor Guidance (Deliverable 8)

**Version 1.0** · Audience: anyone running or contributing to an AISRA assessment (lead assessors, section reviewers, requesters, Human CEO as approver)

---

## 1. Running an Assessment — the Short Version

1. **Confirm scope and stage.** Which of the 7 lifecycle stages is this (`01-…` §9)? An assessment answers only the questions its stage requires — but never fewer than its stage requires.
2. **Complete intake** (`03-…`). Run the intake completeness gate. Fail → return, don't proceed.
3. **Establish Question A first** (target design). Write the best-in-class target *before* looking at environmental constraints. This ordering is deliberate: it prevents constraints from quietly defining ambition.
4. **Then Question B** (current feasibility) with evidence per principle Q1–Q14.
5. **Then Question C** (pathway): every gap gets a record (`06-…`) with owner and date.
6. **Run the risk register** (`04-…`) across all 12 categories.
7. **Apply the decision rules in order** (`05-…` §2). Record dual status.
8. **Route for approval** per tier (`05-…` §4). Agents recommend; humans approve.
9. **Register evidence and set next review date.**

## 2. Evidence Rules

- Every finding carries one of the six statuses: Confirmed · Partially demonstrated · Missing evidence · Known deficiency · Unverified assumption · External dependency. No other statuses.
- **Confirmed** requires a named source and date. "The team believes…" is an Unverified assumption.
- Prefer primary evidence (test results, logs, contracts, measured metrics, the actual registry/config) over descriptions of evidence.
- Evidence decays: not re-verified within one review cycle → Unverified assumption again.
- Distinguish clearly in writing: **verified constraint** (evidence shows it) vs. **assumption** (no evidence). This distinction is a headline output of every assessment.
- Never invent client data, test results, or regulatory conclusions. Where regulatory status is uncertain, write "regulatory status developing" or "consult legal counsel" (A01 §4.2 legal caution).

## 3. The Central Discipline: Do Not Mistake Readiness for Design Ambition

Symptoms you are losing the plot:

| Symptom | Correction |
|---------|-----------|
| Question A described mostly in terms of what's available locally | Rewrite A unconstrained; move availability facts to B |
| "Given the constraints, we'll build a simpler system" stated as the target | That is a *workaround* (`06-…`), not a target. Restore the target; record the compromise |
| One number ("readiness score: 72") used as the decision | Scores are communication aids only (`01-…` §6.5); apply the decision rules |
| Evidence status "Confirmed" with no source | Downgrade to Missing evidence or Unverified assumption |
| A Critical residual risk averaged away by strong scores elsewhere | Rules fire in order: Critical open → Not Ready (`05-…` §2) |
| "Africa" or "Malawi" used where a specific site/market fact is required | Name the site/country; per-market verification is mandatory (A01 §4) |
| An agent's recommendation presented as an approval | Add the human approver, tier, and date — or withdraw the claim |
| A workaround with no owner or no expiry date | Complete the record or treat the gap as unmanaged |
| Deployment verdict used to judge design quality (or vice versa) | Dual status: report both, judge each on its own (`05-…` §1) |

## 4. Per-Role Guidance

**Lead assessor (Chief of Staff):** keep the three questions separable; challenge relevance-level inflation/deflation; ensure all 14 blocks exist; own consolidation; do not approve your own recommendation.

**Section reviewers:** you verify evidence *in your section* and state: Confirmed / Partially demonstrated / cannot confirm, with reasons. Your review is a recommendation to the human approver. A reviewer objection on risk severity triggers escalation (`04-…` §5).

**Requesters / business sponsors:** provide evidence, not assurance. If you don't know, say Missing evidence — it is a legitimate, respected answer.

**Human CEO (approver):** the decision record must show you: what the target is, what is provably ready, what is assumed, what is Critical, who owns each condition, and what happens if conditions fail. Approve, approve with conditions, or remand.

**QA Lead:** run the checklist in `04-…` §7 plus the coverage assertions in `09-…` §4 before any submission.

## 5. Scoring — When and How

Default is no numeric score. If a score is requested by a stakeholder:

1. Derive it only from recorded evidence statuses and risk severities — state the mapping.
2. Publish its limitations next to it (what it cannot capture, sample-size caveats).
3. Show it alongside, never instead of, the two-status report and open Critical/High risks.
4. Never claim scientific validity, benchmarking, or cross-project comparability without a documented methodology.

## 6. Lifecycle Reminders

- **Stage 1 screening:** fast, honest, cheap to say "Not Ready / Further Assessment" early.
- **Stage 4 pre-deployment:** the only stage that produces a deployability verdict; conditions must be verifiable before go-live.
- **Stage 5 post-deployment:** compare predictions to reality; feed findings into Q13 learning loop; revise statuses.
- **Stage 6 periodic:** re-verify decaying evidence; regulatory, cost, and infrastructure facts change.
- **Stage 7 material change:** delta assessment + fresh two-status report.

## 7. File Conventions

| Artifact | Naming |
|----------|--------|
| Intake | `aisra-intake-<project-id>-<YYYY-MM-DD>.md` |
| Assessment | `aisra-assessment-<project-id>-<YYYY-MM-DD>.md` |
| Gap register | `aisra-gaps-<project-id>.md` |
| Risk register | embedded in assessment §4, or `aisra-risks-<project-id>.md` if large |
| Location | project governance folder; register the assessment ID in the project record |

Templates live with this suite in `docs/aisra/`; assessments live with the project.
