# AISRA — Project Intake and Discovery Template (Deliverable 3)

*Complete before assessment begins. File naming: `aisra-intake-<project-id>-<YYYY-MM-DD>.md`. Intake quality gates the assessment: an assessment with materially incomplete intake cannot reach "Ready to Proceed" (`01-aisra-framework.md` §6.1). Unknown facts are recorded as **Missing evidence** or **Unverified assumption** — never omitted.*

**Version**: 1.0 (template)

---

## Section 1 — Project and Business Context

| # | Field | Entry | Evidence status |
|---|-------|-------|-----------------|
| 1.1 | Client or internal business unit | | Confirmed (by name of requester) |
| 1.2 | Country and deployment locations (specific — no regional generalization) | | |
| 1.3 | Industry and operating sector | | |
| 1.4 | Intended users and affected stakeholders (include groups beyond direct users) | | |
| 1.5 | Business problem and desired outcomes | | |
| 1.6 | Proposed use case and AI capabilities (incl. whether agentic/multi-agent) | | |
| 1.7 | Success measures and expected value (quantified where possible) | | |
| 1.8 | Requester / business sponsor and decision-maker | | |
| 1.9 | Why now — consequences of not proceeding | | |

**Discovery checks (per A01 §4 geographic guidance):** deployment locations are stated per site/country; no assumption that one market's conditions apply to another.

## Section 2 — Technical and Architectural Context

| # | Field | Entry | Evidence status |
|---|-------|-------|-----------------|
| 2.1 | Proposed architecture (diagram or description; on-device / edge / cloud split) | | |
| 2.2 | AI models and providers (per component; open-weight vs. commercial; versions) | | |
| 2.3 | Agent roles and permissions (which tools, which autonomy tier, execution boundaries) | | |
| 2.4 | Data sources and classifications (personal, sensitive, proprietary, public; volumes; jurisdictions) | | |
| 2.5 | Systems and integrations (APIs, payment rails, USSD/SMS, government systems, client systems) | | |
| 2.6 | Infrastructure and hosting arrangements (region, provider, redundancy, power assumptions) | | |
| 2.7 | Connectivity and availability requirements (target uptime, offline behavior, degraded modes) | | |
| 2.8 | Security and monitoring arrangements (logging, alerting, incident response, model monitoring) | | |
| 2.9 | Language and localization requirements (target languages, code-switching, UI/script needs) | | |
| 2.10 | Interfaces to human decision-makers (HITL points, approval gates) | | |
| 2.11 | Existing components being reused (registry, message bus, policy engine, provider router, etc.) | | |
| 2.12 | Exit/switchability notes: known vendor dependencies and lock-in exposure | | |

## Section 3 — Governance and Operational Context

| # | Field | Entry | Evidence status |
|---|-------|-------|-----------------|
| 3.1 | Human decision-makers and accountable owners (named roles, not "the team") | | |
| 3.2 | Approval and escalation requirements (which decisions need which tier) | | |
| 3.3 | Applicable regulatory obligations **per market** (laws, status; "regulatory status developing" / "consult legal counsel" where uncertain) | | |
| 3.4 | Data governance and sovereignty requirements (localization, cross-border transfers, consent, retention, deletion) | | |
| 3.5 | Operational support and maintenance (who runs it, hours, SLAs, support language, on-call) | | |
| 3.6 | Staff skills and institutional readiness (assessed actual skills — not assumed; A01 Principle 8) | | |
| 3.7 | Training and change-management expectations (materials, languages, operators) | | |
| 3.8 | Human accountability for high-impact outputs (who reviews, what "high-impact" means here) | | |
| 3.9 | Incident, complaint, and feedback channels (including biased-output reports) | | |
| 3.10 | Workforce impact notes (roles affected, augmentation vs. replacement intent — A01 Principle 11) | | |

## Section 4 — Financial Context

| # | Field | Entry | Evidence status |
|---|-------|-------|-----------------|
| 4.1 | Initial development and implementation costs (estimate + basis) | | |
| 4.2 | Infrastructure and hosting costs (incl. power/backup/connector costs) | | |
| 4.3 | Model and inference costs (per provider; expected monthly volume) | | |
| 4.4 | Integration and licensing costs | | |
| 4.5 | Ongoing support and maintenance (annualized) | | |
| 4.6 | Expected value and sustainability (revenue, savings, impact; measurement method) | | |
| 4.7 | Currency and FX assumptions (budgeting currency, conversion policy) | | |
| 4.8 | Guardrails applicable (e.g., A01/Malawi focus: LLM+API usage ≤10% of revenue) | | |
| 4.9 | Funding source and approval status for required investment | | |
| 4.10 | Cost of compliance and of required controls (security, privacy, training) | | |

## Section 5 — Intake Completeness Gate

| Check | Result |
|-------|--------|
| Sections 1–4 complete or every gap in a field carries an evidence status | ☐ Pass ☐ Fail |
| All deployment markets named individually (no regional shorthand) | ☐ Pass ☐ Fail |
| All AI components and agents named, including third-party models | ☐ Pass ☐ Fail |
| Accountable human owners named (not roles generic) | ☐ Pass ☐ Fail |
| Regulatory uncertainty explicitly labeled, not glossed | ☐ Pass ☐ Fail |
| **Gate outcome** | ☐ Intake accepted for assessment · ☐ Return for completion (reasons: ) |

**Prepared by**: · **Date**: · **Accepted by (Lead assessor)**:
