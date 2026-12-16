# AISRA — Hypothetical Malawi Use Case (Deliverable 7)

> ## ⚠️ HYPOTHETICAL NOTICE
> **Every project-specific fact in this document is invented for demonstration purposes.** The client, the service, the users, the metrics, the costs, and the assessment findings are all **hypothetical** and must never be cited as real LightSpeed client evidence, real deployments, or real regulatory conclusions.
>
> **Environment facts** (laws, costs, connectivity, language statistics) are drawn from, or labelled with their source in, Assignment 01 (`AFRICA_READY_AI_DESIGN_PRINCIPLES*.md`). Where A01 itself flags uncertainty, this document repeats A01's own caution ("regulatory status developing" / "consult legal counsel") rather than asserting anything new.
>
> This document demonstrates **how AISRA works**, not what any real assessment concluded.

**Assessment ID (hypothetical):** AISRA-HYP-001
**Lifecycle stage:** 4 — Pre-deployment readiness
**Assessment outcome shown in §9**

---

## 1. Project Profile (Intake Summary — hypothetical)

| Field | Hypothetical entry |
|-------|--------------------|
| Project | "Mbera" — AI agronomy advisory for smallholder farmers |
| Client | *Hypothetical* Malawi-based agribusiness NGO (working name: "Tigwirane Agro") |
| Locations | Lilongwe and Machinga districts, Malawi (specific sites named — no country-wide assumptions) |
| Users | Smallholder farmers (feature phones and low-end smartphones), district agronomists, NGO program staff |
| Problem | Extension officers serve far more farmers than staffing allows; seasonal advice arrives late |
| Proposed solution | USSD/SMS + WhatsApp + lightweight web app; Chichewa/English with code-switching; LLM advisory pipeline (retrieval agent → advisory agent → human agronomist escalation for high-stakes recommendations); mobile-money micropayment per season pack |
| Success measures (hypothetical) | ≥80% core-workflow completion on feature phones; ≤2s median USSD turn-around excluding network; farmer-rated advice quality ≥3.5/5; season-pack revenue covers inference + support costs |
| Accountable human owners (hypothetical) | Business sponsor (NGO programs director); LightSpeed engagement lead; Human CEO for deployment approval |
| Applicable regulation (per A01 §4.1) | Malawi Data Protection Act 2022 (A01: enacted, enforcement framework developing); MACRA licensing context; MRA tax compliance; **no AI-specific Malawi regulation identified in A01 — status "regulatory status developing"; consult legal counsel before go-live** |

Intake gate: **Pass** (all fields completed or status-labeled).

## 2. Question A — Best-in-Class Target (established *before* environmental constraints)

> Per `01-…` §4: written unconstrained. Environmental facts appear only in §3.

**Best-in-class target architecture (hypothetical):**

- Multi-channel delivery: USSD, SMS, WhatsApp, responsive web — one API contract; language layer with automatic detection and Chichewa↔English code-switching.
- Advisory core: retrieval-augmented LLM pipeline over curated agronomy corpora, with citation display; **multi-provider model layer** (primary commercial provider + fallback open-weight model, automatic failover, cost-aware routing).
- Human escalation: any recommendation affecting planting input purchases above a threshold, crop-disease diagnosis with high loss risk, or credit/market-price commitments routes to a district agronomist (HITL) with plain-language confidence indicators.
- Governance: jurisdiction-aware data routing (Malawi-resident storage), granular consent, full provenance logging, tamper-evident audit trail, five-tier approval for agent actions, least-privilege agent tool grants (read/grep/webfetch only for the retrieval agent; no bash).
- Reliability: 99.5% availability target, offline-tolerant USSD flows, idempotent message handling, circuit breakers, tested rollback of model versions, observability (metrics/logs/traces on open standards).
- Evaluation: comparators assessed (3 commercial LLM stacks, 1 open-weight option); **emerging-technology consideration:** on-device small models for SMS summarization where device allows.
- Financials: real-time cost dashboard; guardrail per A01/Malawi focus — **LLM+API ≤10% of revenue**; cost-aware routing; mobile-money integration (Airtel Money, TNM Mpamba, PayChangu per A01 §4.1).

**Target design status:** ☑ **Target approved** (hypothetical panel decision: globally competitive for the problem; comparators documented).

## 3. Question B — Deployment Readiness (per-principle findings)

Statuses: Confirmed (C) · Partially demonstrated (PD) · Missing evidence (ME) · Known deficiency (KD) · Unverified assumption (UA) · External dependency (ED).

| Q | Principle | Rel. | Finding (hypothetical, status) | Gaps | Risks | Action |
|---|-----------|------|-------------------------------|------|-------|--------|
| 1 | Digital Inclusion | High | USSD path designed for feature phones; **ME**: no completed usability test yet on 2 device tiers (A01 verification expects ≥2 tiers) | GAP-1-1 | R7 | Invest / test before go-live |
| 2 | Infrastructure Resilience | High | Backoff/caching/circuit breakers configured per A01 values; **Known deficiency** (95%-recovery criterion; 71% measured in hypothetical lab run; Machinga power profile **UA** (site survey not done)) | GAP-2-1, GAP-2-2 | R3, R7 | Conditions + site survey |
| 3 | Data Sovereignty | High | Malawi-resident storage contract drafted (hypothetical); granular consent implemented; **ED**: data processor registration status with Malawi DPA authority — "regulatory status developing", consult legal counsel (per A01 DPA 2022 note) | GAP-3-1 | R1, R5 | Further assessment (legal) |
| 4 | Data Quality | Medium | Schema validation on ingestion; agronomy corpus curated with citations; **PD**: completeness metrics only on 2 of 5 corpora | GAP-4-1 | R10 | Proceed with conditions |
| 5 | Local Languages | High | Chichewa + English + code-switching in design; **ME**: native-speaker quality rating not yet run (A01 expects ≥3.5/5 per language; deployment currently supports only Chichewa + English (2 languages), below A01's minimum of 3 languages per deployment (including English)); **ME**: language count below A01 minimum | GAP-5-1, GAP-5-2 | R8, R10 | Test before go-live |
| 6 | Cybersecurity | High | OWASP LLM controls implemented (input validation, output filtering, rate limiting, audit log); **ME**: red-team exercise against prompt injection scheduled, not done | GAP-6-1 | R2, R11 | Condition — blocking |
| 7 | Fairness | High | Bias audit plan defined; **ME**: no audit results yet; farmer groups (gender, district) identified for testing | GAP-7-1 | R8 | Further assessment |
| 8 | Human Capacity | High | SOPs drafted in English + Chichewa; **PD**: 12 of 15 hypothetical staff trained; escalation UX untested with non-technical staff | GAP-8-1 | R4 | Conditions |
| 9 | Regulatory | High | Per-market (Malawi only) obligation register drafted using A01 §4.1; **ED** on AI-specific regime: "regulatory status developing — consult legal counsel"; MACRA assessment **ME** | GAP-9-1 | R5 | Further assessment — blocking for go-live |
| 10 | Financial | High | Cost model built; hypothetical unit economics: inference MWK 180K/month at pilot volume vs. guardrail ≤10% of revenue → headroom OK if season-pack revenue ≥MWK 1.8M/month (**UA** on uptake) | GAP-10-1 | R6 | Proceed with conditions; uptake tracked |
| 11 | Workforce | Medium | Extension officers positioned as reviewers/augmentation (hypothetical change playbook drafted); gender impact assessment **ME** | GAP-11-1 | R4, R8 | Conditions |
| 12 | Technology Independence | High | Two providers + open-weight fallback wired; failover test **PD** (worked once, not under load); exit paths documented for 8/9 dependencies (PD) | GAP-12-1 | R9 | Proceed with conditions |
| 13 | Responsible Deployment | High | Observability in place; rollback tested ≤5 min (hypothetical); post-deployment review scheduled; **PD**: alert thresholds not yet tuned per market | GAP-13-1 | R3, R12 | Proceed with conditions |
| 14 | Environmental | Low | Energy per task tracked for cloud inference; honest baseline: local carbon accounting unavailable — using provider reports per A01 guidance; generator use at NGO office noted | GAP-14-1 | R6 | Proceed with notes |

## 4. Verified Constraints vs. Assumptions (headline output)

| Item | Classification | Basis |
|------|----------------|-------|
| Malawi Data Protection Act 2022 enacted; enforcement framework developing | **Verified constraint** (source: A01 §4.1) | A01 |
| LLM/API cost range MWK 250–450K/month; ≤10% of revenue guardrail | **Verified constraint** (source: A01 §4.1 / Malawi Focus Plan) | A01 |
| Power outages 4+ hours common; 3G/2G variable connectivity | **Verified constraint** (source: A01 §4.1) | A01 |
| Chichewa essential; English official but spoken by ~15% | **Verified constraint** (source: A01 §4.1/§2 P5) | A01 |
| No AI-specific regulation identified for Malawi; status developing | **Verified constraint on uncertainty** — consult legal counsel (A01 §4.1) | A01 |
| Machinga district site power/connectivity profile | **Unverified assumption** until site survey | Assessment |
| Season-pack revenue ≥MWK 1.8M/month at pilot scale | **Unverified assumption** (hypothetical uptake model) | Assessment |
| Recovery rate 95% under network interruption | **Known deficiency** (71% measured, hypothetical) | Assessment |
| Data processor registration status with DPA authority | **External dependency** (regulator) | Assessment |

## 5. Gap Records (demonstration of `06-…` format — two full examples)

```
GAP RECORD
Gap ID:              GAP-2-1
Principle (Q1–Q14):  Q2 Infrastructure and Connectivity Resilience
Title:               Network-interruption recovery below target
Ideal target requirement: 95% of test runs recover from simulated 5-minute network
                     interruption without manual intervention (A01 P2 verification criteria)
Current limitation:  71% recovery in hypothetical lab run; USSD session resumption fails
                     on ~29% of interrupted sessions
Evidence:            Hypothetical lab report LR-2026-04 (test harness), date2026-05-10
Limitation type:     Technical
Gap type (A01):      A (Architectural Enhancement)
Priority (A01):      P0 (blocks deployment scope for USSD channel)
Available alternatives: session-token store on SMS gateway side; store-and-forward
                     queue for deferred USSD actions
Proposed workaround: Launch WhatsApp + web channels first (recovery 99% hypothetical);
                     USSD channel soft-launch with deferred-action messaging ("We will
                     text you your answer") until recovery ≥95%
Impact if workaround stays: Capability — USSD users get deferred not immediate answers;
                     Security — unchanged; Performance — perceived latency up to minutes;
                     Reliability — improved; UX — USSD users worse off than target
Residual risk:       R-014 (Medium after workaround)
Cost and dependencies: ~2 engineer-weeks (hypothetical); SMS gateway vendor cooperation (ED)
Responsible owner:   Platform Reliability Engineer (hypothetical)
Target-state conditions: session resumption implemented + recovery ≥95% in two
                     consecutive test runs
Timeline:            Phase 1 (weeks 1–4); interim check weekly
Workaround expiry review: 2026-08-01 — re-justify or escalate
Status:              Workaround active
Approved by:         [Human approver, HITL tier] — hypothetical, pending
```

```
GAP RECORD
Gap ID:              GAP-9-1
Principle:           Q9 Regulatory Compliance and Regional Coordination
Ideal target requirement: Full per-market regulatory clearance documented before
                     deployment (A01 P9 verification: compliance matrix current,
                     pre-deployment engagement where applicable)
Current limitation:  AI-specific regulatory regime in Malawi not established
                     (A01: "no specific AI regulations yet but principles emerging";
                     status developing). MACRA applicability assessment not completed.
Evidence:            A01 §4.1 (source); counsel engagement note = Missing evidence
Limitation type:     Regulatory
Gap type (A01):      B (Documentation) + external
Priority (A01):      P0 (blocking — no go-live sign-off without it)
Available alternatives: engage Malawian tech-regulation counsel for written opinion;
                     scope pilot to activities clearly covered by existing regimes;
                     monitor Electronics and Cybersecurity Bill per A01 §4.1
Proposed workaround: Pilot limited to agronomy information service with no automated
                     decisions on credit/land/health; counsel opinion obtained before
                     any expansion
Impact:              Capability — scope limits on use cases; Security — unchanged;
                     Performance — unchanged; Reliability — unchanged; UX — some
                     advisory categories deferred to human agronomist
Residual risk:       R-031 (High → Medium if counsel opinion + scope limits hold)
Cost and dependencies: counsel fees (hypothetical); depends on regulator timeline (ED)
Responsible owner:   Legal Owner (hypothetical)
Target-state conditions: written counsel opinion + compliance matrix update + any
                     registration completed
Timeline:            before go-live; monthly status checks
Workaround expiry review: 2026-09-30
Status:              Open
Approved by:         Human CEO required (Critical-path regulatory dependency)
```

*(Remaining gap IDs GAP-1-1 … GAP-14-1 are recorded in the hypothetical project's gap register; two are shown in full here. Additionally: GAP-5-2 — Language count below A01 minimum of 3 per deployment; Q5 row above records this as ME and references the gap record.)*

## 6. Adaptations and Workarounds (all explicitly temporary)

| Target element | Current adaptation | Removal condition | Owner | Expiry review |
|----------------|--------------------|-------------------|-------|---------------|
| Immediate USSD answers | Deferred SMS answers (GAP-2-1) | Recovery ≥95% verified twice | Platform Reliability | 2026-08-01 |
| Full use-case coverage | Human-agronomist routing for sensitive categories (GAP-9-1) | Counsel opinion + compliance update | Legal Owner | 2026-09-30 |
| Single-step farmer onboarding with full profiling | Reduced-data onboarding (minimal collection) pending DPA registration confirmation | Registration/counsel confirmation | Data Privacy Officer | 2026-08-15 |
| Real-time model updates | Scheduled update windows (A01 P2 pattern for outages) | Grid/connectivity profile improves | DevOps Lead | Quarterly |

*Note: none of these adaptations lowers the target architecture; each is a recorded, owned, dated compromise (A01 §1 D–F).*

## 7. Remaining Risks and Controls (extract of hypothetical register — format per `04-…`)

| ID | Category | Title | Inherent | Controls (status) | Residual | Owner | Escalation |
|----|----------|-------|----------|-------------------|----------|-------|------------|
| R-014 | R3 | USSD session loss degrades service | High | Deferred-answer queue (PD), monitoring (C) | Medium | Platform Reliability | Standard |
| R-031 | R5 | Operating in unestablished AI regulatory space | Critical | Scope limits + counsel opinion (planned, ME) | **Critical** until counsel opinion | Legal Owner | **Human CEO** |
| R-045 | R2 | Prompt injection extracts advisory corpus or manipulates advice | Critical | Input validation, output filtering, rate limits (C); red-team (ME) | **Critical** until red-team passes | CISO | **Human CEO — blocking condition** |
| R-052 | R11 | Retrieval agent tool over-reach | High | Least-privilege grants (read/grep/webfetch only), no bash, five-tier gating (C) | Medium | CTO | Standard |
| R-060 | R6 | Uptake shortfall breaks unit economics | High | Guardrail headroom, cost-aware routing, budget alerts (C); uptake tracked weekly | Medium | CFO | Standard |
| R-067 | R8 | Chichewa advice quality below native-speaker threshold | High | Native-speaker evaluation before launch (planned, ME) | High until tested | ML Engineer | HITL-Approved |

## 8. Progression Roadmap Toward Target (Question C)

| Phase | Window (hypothetical) | Closes | Investments | Success criteria |
|-------|----------------------|--------|-------------|------------------|
| 0 — Pre-go-live | Weeks 1–6 | R-045 red-team, GAP-5-1 language eval, GAP-9-1 counsel, GAP-1-1 usability, GAP-2-1 USSD fix | 3 engineer-weeks, counsel fee, evaluator stipends | All P0 gaps verified closed; conditions in §9 verified |
| 1 — Pilot (WhatsApp+web, 1 district) | Months 2–4 | Real-world stability, uptake evidence, alert tuning | Marketing/support (hypothetical), monitoring | ≥80% workflow completion; guardrail held; zero Critical incidents |
| 2 — USSD + second district | Months 5–8 | GAP-2-1 closure at scale; training of remaining staff | Gateway work, training | Recovery ≥95% twice; 100% staff trained |
| 3 — Target-state convergence | Months 9–12 | Real-time updates, full use-case coverage, energy dashboards | Per A01 investment-decision patterns | Target architecture fully in place; all workaround expiry reviews closed with evidence |

## 9. The Readiness Decision (rules applied in order — `05-…` §2)

| Rule | Test | Result |
|------|------|--------|
| 1 | Critical residual risk open without Human CEO acceptance? | **Yes** — R-031, R-045 (until red-team passes) → fires |
| 2–7 | Not reached | — |

**Hypothetical outcome at this stage:**

> ### Deployment readiness outcome: **Not Ready to Proceed** (for go-live scope)
> ### Target design status: **Target approved** — *the target stands untouched.*

**Why this is the correct AISRA behavior:** the environment's constraints (regulatory uncertainty, test gaps) block *deployment*, not *design*. The decision record therefore reads: proceed with **Phase 0** investments (Question C), re-enter at lifecycle stage 4 when (a) red-team evidence is Confirmed, (b) counsel opinion obtained, (c) P0 gaps GAP-1-1/2-1/5-1 verified closed, and (d) language evaluation ≥3.5/5 per A01 criteria.

**Hypothetical re-assessment (after Phase 0):** rules 1–2 pass; remaining High-relevance principles Confirmed/Partial with conditions verified → expected **Ready with Conditions** (pilot scope only), routed to HITL-Approved tier per A01's environment-aware table; cross-departmental/business-critical determination → Cleared tier → **Human CEO** final approval. Scope = pilot only; scale-up re-enters at stage 7.

**Approval record (hypothetical, pending):** Recommended by Lead assessor (Chief of Staff) → section reviews signed → **Human CEO: approve / remand** (no agent approval — `04-…` §6).

## 10. What This Demonstration Proved

1. Best-in-class target established before constraints (§2), and preserved through a Not-Ready verdict (§9).
2. Actual deployment readiness assessed with the six evidence statuses (§3).
3. Verified constraints separated from assumptions (§4).
4. Gaps recorded in the standard format with owners, dates, and expiry reviews (§5).
5. Adaptations shown as temporary with removal conditions (§6).
6. Remaining risks with controls, residual severity, and escalation (§7).
7. Pathway to the target architecture with phases and success criteria (§8).
8. A readiness decision derived from ordered rules, dual status reported, human approval required (§9).
