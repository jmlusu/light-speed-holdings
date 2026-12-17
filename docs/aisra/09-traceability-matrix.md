# AISRA — Principle-to-Assessment Traceability Matrix (Deliverable 9)

**Version 1.0** · Purpose: prove that every A01 principle is assessed, with named evidence expectations, risk categories, decision tiers, and lifecycle coverage — and that Assignment 02 §4's principle list maps 1:1 onto Assignment 01's canonical principles.

---

## 1. Principle List Reconciliation

Assignment 02 §4 lists the 14 principles in abbreviated form; Assignment 01 defines the canonical, full titles. They map 1:1 with **no divergence in substance**:

| # | Assignment 02 §4 title (abbreviated) | Assignment 01 canonical title | AISRA Q-ID |
|---|--------------------------------------|-------------------------------|------------|
| 1 | Digital inclusion and affordability | Digital Inclusion and Affordability | Q1 |
| 2 | Infrastructure and connectivity resilience | Infrastructure and Connectivity Resilience | Q2 |
| 3 | Data sovereignty, privacy, and protection | Data Sovereignty, Privacy, and Protection | Q3 |
| 4 | Data quality and interoperability | Data Quality, **Interoperability, and Accessibility** | Q4 |
| 5 | Local languages and cultural relevance | Local Languages and Cultural Relevance | Q5 |
| 6 | Cybersecurity and AI-specific threat protection | Cybersecurity and AI-Specific Threat Protection | Q6 |
| 7 | Fairness, bias, and non-discrimination | Fairness, Bias, and Non-Discrimination | Q7 |
| 8 | Human capacity and institutional readiness | Human Capacity and Institutional Readiness | Q8 |
| 9 | Regulatory compliance and regional coordination | Regulatory Compliance and Regional Coordination | Q9 |
| 10 | Financial sustainability and measurable value | Financial Sustainability and Measurable Value | Q10 |
| 11 | Workforce transition and organisational change | Workforce Transition and Organisational Change | Q11 |
| 12 | Technology independence and avoidance of vendor lock-in | Technology Independence and Avoidance of Vendor Lock-In | Q12 |
| 13 | Responsible deployment and learning from failure | Responsible Deployment and Learning from Failure | Q13 |
| 14 | Environmental and resource sustainability | Environmental and Resource Sustainability | Q14 |

*Note on Q4: A01's canonical title includes "Accessibility" — AISRA assesses all three dimensions. No other title differences exist.*

## 2. Master Traceability Matrix

| Q | Principle | AISRA assessment question (abridged — full text in `01-…` §6.4) | Key evidence (per A01 verification criteria) | Primary risk cats (`04-…`) | A01 decision tier (African deployment, env-aware) | Lifecycle stages | A01 source sections |
|---|-----------|------------------------------------------------------------------|-----------------------------------------------|----------------------------|-----------------------------------------------------|------------------|---------------------|
| Q1 | Digital Inclusion and Affordability | Accessible and affordable across economic strata without new exclusion? | Multi-device usability (2+ tiers), 3G/offline profiling, task-cost vs. income ratios, ≥80% core-workflow completion | R7, R8, R6 | HITL-Approved | 1,2,4,5,6 | A01 P1; Decision Framework §6 |
| Q2 | Infrastructure and Connectivity Resilience | Reliable and safe under actual power/connectivity conditions? | 95% recovery from simulated interruption, idempotency tests, offline completion, circuit-breaker tests, 2G–WiFi matrix | R3, R7, R2 | HITL-Approved | 2,3,4,5,6 | A01 P2; §4.1 Malawi infra |
| Q3 | Data Sovereignty, Privacy, and Protection | Lawful, consented, jurisdiction-aware, protected data handling? | Localization compliance, granular consent coverage, transfer register, current DPIAs, deletion verification, encryption coverage | R1, R5, R9 | HITL-Approved | 2,3,4,5,6,7 | A01 P3; §4.1 DPA 2022 |
| Q4 | Data Quality, Interoperability, and Accessibility | Fit-for-purpose, open-standard, accessible data? | Schema validation pass rates, OpenAPI conformance, WCAG 2.2 AA + screen-reader tests, quality metrics (≥95% completeness), export checks | R10, R8 | Reviewed | 2,3,4,5,6 | A01 P4 |
| Q5 | Local Languages and Cultural Relevance | Genuine language/cultural support incl. code-switching? | ≥3 languages per deployment, native-speaker quality ≥3.5/5, code-switching coherence tests, cultural review sign-off, 0 offensive content | R8, R10 | Reviewed | 2,3,4,5,6 | A01 P5; §4.1 Chichewa essential |
| Q6 | Cybersecurity and AI-Specific Threat Protection | Traditional + AI-specific threats defended and tested? | OWASP LLM Top 10 coverage 100%, input/output filtering evidence, rate-limit tests, tamper-evident audit logs, tested IR playbooks, annual tabletop | R2, R11 | HITL-Approved | 2,3,4,5,6 | A01 P6 |
| Q7 | Fairness, Bias, and Non-Discrimination | Disparate impact measured; high-stakes outputs human-reviewed? | Pre-deployment bias audits, fairness metric thresholds, SHAP/LIME reviewability, 100% human review of high-stakes decisions, reporting channel open | R8, R4, R10 | HITL-Approved | 2,3,4,5,6,7 | A01 P7 |
| Q8 | Human Capacity and Institutional Readiness | Actual (not assumed) operators can run and sustain it? | Documented capacity assessment, training completion + ≥80% post-test, HITL usability without technical training, SOP task success, succession checklist | R4, R3 | HITL-Approved | 1,2,4,5,6 | A01 P8 |
| Q9 | Regulatory Compliance and Regional Coordination | Compliant per market, no assumed harmonization? | Per-market compliance matrix (with status labels), ≤90-day regulatory monitoring cadence, jurisdiction flags, pre-deployment notification records where applicable | R5, R1 | HITL-Approved | 2,3,4,5,6,7 | A01 P9; §4 geo guidance; §4.2 legal caution |
| Q10 | Financial Sustainability and Measurable Value | Full costs tracked, within guardrails, value measurable? | Real-time cost dashboard, budget alerts firing, cost-per-task per market, guardrail headroom (≤10% LLM/API of revenue where applicable), attribution method stated | R6 | HITL-Approved | 1,2,3,4,5,6 | A01 P10; §4.1 cost guardrail |
| Q11 | Workforce Transition and Organisational Change | People augmented; transition pathways and feedback channels real? | Documented division of labor, retraining pathways with partners, change playbook executed, gender impact assessment, feedback channel response records | R4, R8 | HITL-Approved | 1,2,4,5,6 | A01 P11 |
| Q12 | Technology Independence and Avoidance of Vendor Lock-In | Re-platform/model-swap possible with acceptable friction? | ≥3 provider support, failover test evidence, model versioning coverage, exit paths documented for ≥90% dependencies, quarterly independence audit | R9, R6 | Reviewed | 2,3,4,6 | A01 P12 |
| Q13 | Responsible Deployment and Learning from Failure | Monitoring, rollback, review, blameless learning in place pre-deployment? | Observability coverage 100%, rollback ≤5 min tested, post-deployment review scheduled, failure log schema, alert thresholds per market | R3, R10, R12 | HITL-Approved | 3,4,5,6,7 | A01 P13 |
| Q14 | Environmental and Resource Sustainability | Energy/carbon tracked and reduced, honest baselines? | CO2e per model recorded (≥90% months) or stated baseline limitation, right-sizing utilization ≥70%, optimization applied, decommissioning plan | R6, R7 | Reviewed | 2,3,4,6 | A01 P14; §4.1 generator carbon note |

## 3. Deliverable Traceability (Assignment 02 §12 → files)

| Assignment 02 deliverable | AISRA file | Verified in |
|---------------------------|-----------|-------------|
| 1. Complete AISRA institutional framework | `01-aisra-framework.md` (+ this README index) | Stage 3 QA |
| 2. Reusable project assessment template | `02-project-assessment-template.md` | Stage 3 QA |
| 3. Project intake and discovery template | `03-intake-discovery-template.md` | Stage 3 QA |
| 4. Risk assessment methodology | `04-risk-assessment-methodology.md` | Stage 3 QA (risk reviewer) |
| 5. Readiness decision framework | `05-readiness-decision-framework.md` | Stage 3 QA |
| 6. Gap, remediation, progression roadmap template | `06-gap-remediation-roadmap-template.md` | Stage 3 QA |
| 7. Hypothetical Malawi use case | `07-hypothetical-malawi-use-case.md` | Stage 3 QA (consistency test) |
| 8. User and assessor guidance | `08-assessor-guidance.md` | Stage 3 QA |
| 9. Principle-to-assessment traceability matrix | `09-traceability-matrix.md` (this file) | Stage 3 QA |
| 10. Ownership, approval, periodic review process | `10-ownership-approval-review.md` | Stage 3 QA |

## 4. Coverage Assertions (to be re-verified at Stage 3)

- 14/14 principles have a canonical question (Q1–Q14), evidence expectations, risk mapping, tier, and lifecycle coverage. ✅ (table §2)
- 12/12 mandatory risk categories present (`04-…` §2). ✅
- 4/4 readiness outcomes defined with ordered decision rules (`05-…` §1–2). ✅
- 7/7 lifecycle stages with specified evidence updates (`01-…` §9). ✅
- Assignment 02 §5 intake sections all present (`03-…` §1–4). ✅
- Assignment 02 §6 ten required per-principle fields all present (`02-…` §3). ✅
- Assignment 02 §7 twelve risk categories present (`04-…` §2). ✅
- Assignment 02 §10 remediation fields all present (`06-…` §1). ✅
- Assignment 02 §11 demonstration elements present (`07-…`): target established · readiness assessed · verified-vs-assumed separated · gaps recorded · adaptations shown · risks/controls listed · target pathway · decision reached. ✅ (Stage 2)
- Assignment 02 §1 ownership/team table present (`01-…` §5). ✅
