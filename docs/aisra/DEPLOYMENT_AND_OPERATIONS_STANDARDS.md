# Deployment and Operations Standards

*Operational requirements for LightSpeed Africa-Ready AI Engineering, from environment configuration through ongoing operational review*

**Version**: 1.0
**Date**: 2026-12-16
**Foundation**: Africa-Ready AI Design Principles (A01 — all 14 principles); Engineering Standards (A03 — Sections 3G, 4, 5); HAOMTGV Framework (A01 executive summary §5); Five-Tier Approval Model (A01 Ownership doc §5; environment-aware tier assignments §6); Seven-Tool Sandbox (A01 executive summary §6); Agent Registry (A01 traceability matrix); `.pre-commit-config.yaml` (mechanical enforcement); `operating-standards.md` (organization-wide standards)

---

## 1. Environment Configuration

### 1.1 Feature-Flag-Per-Jurisdiction Architecture

Per A01 geo adaptation §3.4, all deployments must use a feature-flag-per-jurisdiction architecture. No hard-coded per-market configurations.

**Implementation requirements**:
- Each feature flag is identified by jurisdiction code (e.g., `MW` for Malawi, `ZA` for South Africa, `BDI` for Burundi).
- Flag states are configured per-deployment market via the environment configuration layer.
- Flag defaults are documented per A01 Principle applicability (e.g., Principle 1 WCAG 2.2 AA baseline is default for all markets; Principle 2 circuit breakers are default; Principle 6 TLS 1.3 is default).
- Flag state changes require A01 Design Decision Framework investment decision documentation (required investments, dependencies, roadmap, success criteria per §3.2).

**A01 references**: Principle 12 (Technology Independence — multi-provider abstraction); Principle 9 (Regulatory Compliance — per-market feature flags); Principle 1 (Digital Inclusion — feature flags enable accessibility per market).

**Example flag configuration structure**:
```
flags:
  mw:
    principle_1_wcag_aa: true  # default; overridden per market assessment
    principle_2_circuit_breakers: true  # default; may be HITL-Approved tier per P2
    principle_5_chichewa: true  # essential for Malawi (A01 geo adaptation §1.3)
    principle_10_llm_cost_guardrail: true  # LLM cost ≤10% revenue (Malawi Focus Plan)
    principle_14_energy_tracking: true  # enabled per deployment capability
  za:
    principle_1_wcag_aa: true
    principle_2_circuit_breakers: true  # HITL-Approved per P2 env-aware tier
    principle_5_isizulu: true  # essential for South Africa per geo adaptation §2.5
    principle_10_llm_cost_guardrail: false  # different guardrail per A01 §10
    principle_14_energy_tracking: true
```

### 1.2 Environment-Aware Tier Assignments

Per A01 executive summary §6 and the traceability matrix, each principle has an environment-aware tier assignment (stable env vs. African deployment). The environment configuration must reflect the deployment market's assigned tier.

**Configuration requirements**:
- Environment configuration document includes the market code (e.g., `MW`, `ZA`, `MW`+`ZM`+`MZ` for multi-SADC).
- Each principle's tier assignment matches the environment-aware table in A01 executive summary §6 / traceability matrix (deliverable 11).
- Tier assignments are validated at quality Gate 4 (Deployment Readiness).
- Changes to tier assignments require re-review per A01 Ownership doc §3.2 (ad-hoc review if principle scope changes).

**Example**: For a Malawi deployment (`MW`):
- Principle 1: HITL-Approved (pricing/model changes require human review per economic diversity).
- Principle 2: HITL-Approved (circuit breaker config thresholds require human approval per variable infrastructure).
- Principle 3: HITL-Approved (cross-border data transfers require human approval per Data Protection Act 2022).
- Principle 10: HITL-Approved (LLM cost guardrail per Malawi Focus Plan; human approval of market-specific budgets).

### 1.3 Infrastructure Provisioning

Per A01 Principles 2 (Infrastructure Resilience) and 14 (Environmental Sustainability), infrastructure provisioning must account for African operating conditions.

**Malawi-specific requirements** (A01 geo adaptation §1.2, §1.5):
- **Power outage design**: 4+ hours common; design for graceful degradation (no data corruption); battery backup consideration for edge compute; solar-powered edge deployments acknowledged with carbon impact mitigation via Principle 14.
- **Connectivity**: 3G/2G variable; exponential backoff with jitter (1s, 2s, 4s, 8s, 16s + jitter); cached responses; offline mode with sync capabilities.
- **LLM cost guardrail**: ≤10% of revenue (Malawi Focus Plan); cost-aware model routing per Principle 10; open-weight model fallback.
- **Foreign exchange budgeting**: Budget in USD with monthly MKW conversion; do not assume USD stability; hedge where possible.
- **Localization**: Chichewa (essential, ~15% of population); code-switching Chichewa/English prevalent.

**SADC-specific requirements** (A01 geo adaptation §2):
- Per-country regulatory assessment mandatory (do not assume regional harmonization).
- South Africa as more developed reference deployment (POPIA, AI4SA framework, carbon tax); varying infrastructure per country.
- Mobile-money integration per-country (research each country's payment systems — vary significantly).
- Language localization per-country (IsiZulu for Zulu-dominant areas, Sesotho for Lesotho/South Africa west, etc.).
- Infrastructure profiling per-deployment (do not assume regional homogeneity — verify actual conditions per country).

**Wider Africa requirements** (A01 geo adaptation §3):
- Per-market assessment mandatory (no "one Africa" assumptions; verify per deployment).
- Modular design with feature-flag-per-jurisdiction architecture (supports Principle 9's approach).
- Regional monitoring (AU AI Strategy, SADC working group, AfCFTA digital trade provisions) without assuming harmonization.
- Local partnerships for regulatory compliance, language/cultural validation, and market-specific testing.
- Escalation path: unresolved regulatory/technical questions → Chief of Staff → Human CEO with legal counsel input.

**General infrastructure requirements** (apply to all deployments):
- Multi-provider LLM client abstraction (A01 Principle 12 — Technology Independence).
- Circuit breakers with exponential backoff + jitter (A01 Principle 2 — robust against unstable networks).
- TLS 1.3 (RFC 8446) for secure communications (A01 Principle 6).
- JSON Schema data validation (A01 Principle 4 — interoperability, open-standard formats).
- WCAG 2.2 AA baseline (A01 Principle 1 — digital inclusion across economic strata).

---

## 2. Infrastructure Provisioning

### 2.1 Cloud and Hosting Per A01 Principle 12

No cloud provider is prescribed; decisions follow A01 Principle 12 (Technology Independence and Avoidance of Vendor Lock-In).

**Requirements**:
- Multi-provider LLM client abstraction: support for commercial APIs (OpenAI, Anthropic, etc.), open-weight self-hosted models, and edge compute providers.
- Provider routing managed by `llm_platform_owner` per A01 traceability matrix role assignments.
- Technology independence audit quarterly (A01 gaps P12-G1, P12-G2): document all dependencies; assess exit paths; prioritize remediation.
- Provider onboarding/offboarding follows five-tier approval model (HITL-Approved for provider changes per environment-aware tier assignments).

**Infrastructure-as-code (IaC)** must be provider-agnostic where possible; provider-specific configurations must be feature-flagged per A01 geo adaptation §3.4.

### 2.2 Power and Environmental Considerations

Per A01 Principle 14 (Environmental and Resource Sustainability) and geo adaptation §1.5, §4.3:

**Power reliability assumptions by market** (A01 §4.4):
| Market | Power Grid Reliability | Renewable Access | Cooling Considerations | Carbon Accounting Capacity |
|--------|----------------------|------------------|-----------------------|---------------------------|
| Malawi | Unreliable; backup generators common | Limited | Tropical; higher PUE | None (use global cloud provider reports as baseline) |
| South Africa | Relatively urban reliable; developing rural | Growing (solar/wind) | Tropical for most of country | Developing (carbon tax, some reporting) |
| Wider Africa | Highly variable; LDCs particularly unreliable | Growing (solar/wind potential high) | Tropical for most; coastal areas moderated | Limited (few organizations have capability) |

**Green coding practices** (A01 §3.3, §14.3):
- Add energy efficiency checks to code review checklists (A01 gap P14-G3).
- Confirm no memory leaks or resource leaks.
- Model decommissioning plan: formal process; secure data deletion; infrastructure reclamation; document carbon savings from decommissioning (A01 gap P14-G4).

**Carbon tracking** (A01 gaps P14-G1, P14-G2):
- Energy tracking for all model months (not just 90%).
- Model carbon footprint in current audit schema (new fields on model cards).
- Integration with environmental reporting; Scope 2 (purchased energy) emissions tracking.

---

## 3. Deployment Automation

### 3.1 HAOMTGV Orchestration Layer

Per A01 executive summary §5, all 14 principles map to HAOMTGV layers. Deployment automation must integrate with the orchestration layer.

**Layer mappings** (abbreviated):
- **Human**: Operator training, HITL design, cultural adaptation.
- **Agents**: Multilingual support, bias audits, retraining pathways.
- **Orchestration**: Circuit breakers, retry logic, observability, task lifecycle, compliance matrices.
- **Memory**: Sovereignty-compliant storage, failure learning, carbon accounting.
- **Tools**: Multi-provider LLM client, seven-tool sandbox, green coding standards.
- **Governance**: Five-tier approval, regulatory compliance, post-deployment reviews, change log.
- **Value**: Cost tracking, revenue attribution, energy tracking, carbon reporting.

**Automation requirements**:
- All deployment steps must be orchestratable via the HAOMTGV layer.
- Task queue (inbox.json) integration per A01 gaps P-CG1–P-CG5.
- Circuit breaker and exponential backoff configuration per A01 Principle 2 §2-Practical Implementation.
- Feature-flag-per-jurisdiction state propagation per geo adaptation §3.4.

### 3.2 Deployment Automation Workflow

1. **Environment configuration** (A01 §1.1): Feature-flag states; tier assignments; infrastructure parameters loaded for deployment market.
2. **Infrastructure provisioning** (A01 §2, §14): Cloud resources, container orchestration, database deployment, power backup (solar/battery per Malawi §1.5) provisioned via IaC.
3. **Model/agent deployment** (A01 §12): Multi-provider LLM client abstraction active; model versioning; provider routing operational.
4. **Feature-flag activation** (A01 §3.4): Jurisdiction-specific flags activated; defaults verified against A01 principle baseline.
5. **Monitoring stack activation** (A01 §4, §5): Metrics, logs, traces initialized per principle requirements (traceability matrix).
6. **HITL gate activation** (A01 five-tier): Approval gates operational per environment-aware tier assignments; human reviewer can intervene.
7. **Rollback readiness confirmation** (A01 Design Decision Framework §3.2): Rollback procedures tested; circuit breakers fail-safe confirmed.

**Automation failure** at any step → Gate 4 (Deployment Readiness) fails; remediation required before production deployment.

---

## 4. Release and Rollback Procedures

### 4.1 Release Procedure

1. **Gate 1–3 passed**: Discovery, architecture, and development verification complete.
2. **Gate 4 entry criteria met**: Operational readiness confirmed (see Gate 4 checklist).
3. **Feature-flag activation**: Jurisdiction-specific flags activated in staging; verified against A01 principle baselines.
4. **Monitoring stack validation**: Metrics, logs, traces confirmed emitting per principle requirements.
5. **HITL gate confirmation**: Human approvals recorded per five-tier model; environment-aware tier assignments verified.
6. **Rollback test**: Confirmed circuit breakers fail-safe (return last known good state); rollback procedure documented and signed off.
7. **Production deployment**: Controlled rollout; monitoring dashboards active; incident response playbooks on standby.

### 4.2 Rollback Procedure

1. **Trigger**: Any post-deployment metric outside acceptable thresholds; circuit breaker open; security incident; HITL gate failure.
2. **Circuit breaker action**: Automatically open; return last known good state (no error cascade); per A01 Principle 2 §2-Practical Implementation.
3. **Rollback execution**: IaC-driven rollback to previous feature-flag configuration; model version reverted; infrastructure reverted to prior state.
4. **Post-rollback verification**: Monitoring confirms restoration; audit log entry recorded (A01 Principle 13; A01 Ownership doc §3.4 change log).
5. **Root cause analysis**: Per A01 Design Decision Framework investment decision §4 — what must change to achieve full solution; timeline per roadmap; ownership per A01 Ownership doc §1.

**Rollback must be tested** at Gate 4 (deployment readiness rollback test). Unexercised rollback → Gate 4 fails.

---

## 5. Monitoring and Alerting

### 5.1 Principle-Specific Monitoring Requirements

Per A01 traceability matrix and the five-quality-gate framework:

| Principle | Monitoring Metrics | Alert Thresholds | Responsible Role |
|---|---|---|---|
| 1 (Digital Inclusion) | User acceptance rate; device-tier distribution; bandwidth profile proportions. | Acceptance <80% on core workflows; >20% users on <1MB/s connections. | QA Lead |
| 2 (Infrastructure Resilience) | Circuit breaker open/close events; network interruption recovery time; idempotent retry count; power outage event count. | Recovery <95% from 5-min interruption; circuit breaker not cycling >3x/hr. | Platform Reliability Engineer |
| 3 (Data Sovereignty) | Jurisdictional compliance event count; provenance log completeness; cross-border transfer flag count. | Jurisdictional events missing for >10% of flows; provenance gaps >5% of data transformations. | Data Engineer |
| 6 (Cybersecurity) | Audit trail integrity flag; bias monitoring metric count; prompt injection alert count. | Audit trail gaps >5%; bias metrics spike; prompt injection alerts >3/day. | CISO / AI Security Specialist |
| 10 (Financial Sustainability) | LLM cost ratio (revenue); daily spend; budget burn rate per A01 FAQs. | LLM cost ratio >10% revenue (Malawi Focus Plan); daily spend >budget forecast. | CFO / VP Engineering |
| 14 (Environmental Sustainability) | Energy per model month; carbon footprint; green coding violation count. | Energy spike >20% month-over-month; carbon footprint tracking gap >20% of model months. | VP Engineering |

### 5.2 Alert Escalation

- **Level 1**: Automated alert to on-call (per principle-specific responsible role).
- **Level 2**: If unacknowledged within 15 min → escalation to department lead.
- **Level 3**: If unresolved within 1 hr → escalation to Chief of Staff per A01 Ownership doc §3.1 (quarterly review trigger) or §3.3 (ad-hoc review for systemic issues).
- **Level 4**: Systemic or cross-principle issues → Human CEO approval per A01 Ownership doc §1.4 (deployment-critical changes).

### 5.3 Monitoring Data Categories

- **Metrics**: Time-series numerical values (latency, error rates, counts, ratios).
- **Logs**: Structured event records (timestamp; agent ID; task ID; tool used; permission status; HITL reviewer).
- **Traces**: End-to-end request/operation paths (model version; input; output; user; timestamp; failure mode — per A01 Principle 13 audit trail).

All three data categories must be emitted per principle requirements (traceability matrix) and verified at quality Gates 3–5.

---

## 6. Incident Response

### 6.1 Incident Response Playbooks

Per A01 Principles 6 (Cybersecurity) and 13 (Responsible Deployment), incident response playbooks must be documented and drilled.

**Required playbooks**:
- **Model compromise**: Detection, containment, recovery, post-mortem per A01 Principle 13.
- **Prompt injection containment**: Prompt pattern detection, agent halt, forensic logging per A01 Principle 6, 7.
- **Data poisoning detection**: Contaminated input identification, provenance logging review, model retraining per A01 Principle 6.
- **Data breach**: Jurisdictional notification per A01 Principle 3, 9; regulatory timelines per Data Protection Act 2022 (Malawi) and per-country assessments.
- **Power outage / infrastructure failure**: Graceful degradation verification, circuit breaker management, failover to backup per A01 Principle 2, geo adaptation §1.2.

**Drill requirement**: Each playbook must be drilled at least quarterly per A01 Ownership doc §3.1; results included in quarterly review summary.

### 6.2 Incident Reporting

Each incident must produce a report containing:
- Incident identification (type, timestamp, affected market/jurisdiction).
- Scope (which users/systems affected; data categories involved).
- Root cause (per A01 Design Decision Framework investment decision §4 — what must change).
- Response actions taken (per playbook; HITL gate actions per five-tier model).
- Impact assessment (user count; data volume; compliance implications per A01 Principles 3, 9, 13).
- Remediation plan (per A01 Design Decision Framework §3.2 — required investments, dependencies, roadmap, success criteria).
- Learning(s) (per A01 Principle 13 — blameless post-mortem; added to knowledge base; quarterly review summary per A01 Ownership doc §3.1).

---

## 7. Backup and Recovery

### 7.1 Backup Requirements

Per A01 Principle 2 (Infrastructure Resilience — graceful degradation, no data corruption) and Principle 14 (Environmental Sustainability — e-waste recycling considerations):

**Backup scope**:
- Model cards and configuration (including A01 principle compliance status; traceability matrix references).
- Audit logs (A01 Principle 13 — immutable timestamps; jurisdiction categories; biased outcome logs).
- Inbox.json task queue state (per A01 gaps P-CG1, P-CG3 — jurisdiction-aware routing enhancement in progress).
- Provenance logs (A01 Principle 3 — origin, transformations, transfers).
- Energy tracking data (A01 Principle 14 — per model month carbon footprint).

**Backup frequency**:
- Model cards/config: Daily (incremental); weekly (full).
- Audit logs: Real-time stream to immutable storage; daily checkpoint.
- Inbox.json: Per-task commit; daily state snapshot.
- Provenance logs: Continuous append; daily integrity check.
- Energy tracking: Daily aggregation.

**Backup storage**:
- Geographic redundancy per A01 Principle 14 (considering Malawi's unreliable power grid; recommend off-site/cloud backup).
- Encryption at rest and in transit (TLS 1.3 per A01 Principle 6).
- Retention per regulatory requirements (A01 Principle 3, 9 — Data Protection Act 2022 Malawi retention rules; per-country assessments).

### 7.2 Recovery Requirements

**Recovery time objectives** (A01 Principle 2):
- Circuit breaker fail-safe: instantaneous (returns last known good state).
- Model rollback: <4 hours (per A01 Design Decision Framework investment roadmap).
- Full infrastructure recovery: <24 hours (per A01 geo adaptation §1.2; accounts for Malawi power grid constraints).
- Data restoration: <12 hours (per A01 Principle 3 sovereignty requirements; per-country legal retention rules).

**Recovery point objectives**:
- Model cards/config: ≤1 hour of changes lost (daily incremental backup).
- Audit logs: ≤5 minutes of log entries lost (real-time stream with daily checkpoint).
- Inbox.json: ≤1 task state lost per day (per-task commit; daily snapshot).
- Provenance logs: ≤10% of transformations lost (continuous append; integrity-checked daily).
- Energy tracking: ≤1 model month of data lost (daily aggregation).

**Recovery testing**: Per A01 Ownership doc §3.1 (quarterly) and §3.2 (annual); recovery procedures documented per A01 §3.4 (change log).

---

## 8. Cost Monitoring

### 8.1 Cost Monitoring Requirements

Per A01 Principle 10 (Financial Sustainability and Measurable Value) and A01 FAQs:

**Cost categories**:
- **LLM token costs**: per-market pricing; USD/MWK conversion per A01 FAQs (MWK 150K–1.8M digital presence, MWK 900K–2.5M business automation).
- **Infrastructure costs**: cloud resource spend; power backup (solar/battery per Malawi §1.5); cooling costs per A01 §4.3 grid reliability assumptions.
- **Developer/operator labor**: per-hour cost; per A01 Principle 8 (Human Capacity — training, retention).
- **Compliance costs**: per-market regulatory compliance; per A01 Principle 9 (Regulatory Compliance and Regional Coordination).

**Guardrails** (A01 Principle 10; A01 FAQs):
- **Malawi LLM cost guardrail**: ≤10% of revenue (Malawi Focus Plan).
- **Budget monitoring**: Monthly burn rate per market; FX risk hedging documented.
- **Revenue attribution**: Statistically significant correlation verified per A01 gaps P10-G1 (not yet verified against actual deployments; remediation required).

**Monitoring frequency**: Daily spend review; monthly budget review; quarterly revenue attribution study (per A01 Ownership doc §3.1 cadence).

### 8.2 Cost Monitoring Dashboard

- Daily LLM cost ratio (revenue); guardrail compliance flag (green/yellow/red per ≤10% revenue threshold).
- Per-market budget burn rate (MWK/day; USD equivalent with FX rate).
- Revenue attribution progress (percentage of P10-G1 remediation complete).
- FX risk exposure (documented hedge status per market).
- Infrastructure cost per market (cloud spend; power backup amortized cost).

**Alert thresholds**:
- LLM cost ratio >10% revenue → yellow alert; >15% → red alert; immediate CFO notification.
- Daily spend >budget forecast → yellow alert; >120% → red alert; VP Engineering notification.
- FX risk unhedged for >30 days → yellow alert; >60 days → red alert; CFO notification.

---

## 9. Model and Agent Performance Evaluation

### 9.1 Performance Evaluation Requirements

Per A01 Principles 1, 2, 10, 13:

**Model performance metrics**:
- **Accuracy/F1**: per A01 Principle 1 user acceptance benchmark (≥80% on core workflows).
- **Latency**: per A01 Principle 2 bandwidth profiling (3G, 4G, offline modes).
- **Throughput**: per A01 Principle 10 cost per task per market.
- **Reliability**: per A01 Principle 2 resilience targets (95% 5-min recovery; 100% no data corruption).

**Agent performance metrics**:
- **Task success rate**: per A01 Principle 13 post-deployment review.
- **HITL gate passage rate**: per five-tier model; percentage of tasks requiring HITL that receive timely human review.
- **Tool usage compliance**: per A01 seven-tool sandbox; percentage of tool uses within five-tier authority.
- **Bias monitoring metrics** (if integrated per A01 P-CG2): fairness metric computation per protected group.

**Evaluation frequency**:
- **Post-deployment**: Within first week of deployment (A01 Principle 13).
- **Quarterly**: Per A01 Ownership doc §3.1; included in quarterly review summary.
- **Annual**: Per A01 Ownership doc §3.2; included in annual reassessment.

**Evaluation reporting**:
- Performance metrics dashboard (A01 benchmarks).
- Bias monitoring dashboard (if integrated; A01 P-CG2).
- Carbon footprint per model month (A01 P14-G1, G2).
- Post-deployment review lessons (A01 Principle 13; added to knowledge base).

### 9.2 Agent Evaluation

- **Task success rate**: per A01 Principle 13; tracked per A01 gaps P13-G1 (lesson sharing across deployments).
- **HITL gate passage rate**: per five-tier model; tracked per A01 Principle 13 (HITL-Approved tier passage rate).
- **Tool usage compliance**: per A01 seven-tool sandbox + five-tier gating; tracked per A01 gaps P6-G1 (bias monitoring integration), P7-G2 (biased outcome logging).
- **Carbon footprint**: per model month; tracked per A01 gaps P14-G1, G2.

---

## 10. Change Management

### 10.1 Change Implementation Process (A01 Ownership doc §3.3)

All changes to the Africa-Ready AI Engineering Standards or to deployed AI systems must follow this process:

**1. Proposal Submission**:
- Principle affected.
- Change description.
- Rationale (with evidence where possible).
- Impact assessment (which other principles, deployments, or structures are affected).
- Recommended implementation approach.
- Version impact (patch/minor/major per A01 Ownership doc §3.4 semantic versioning).

**2. CDO Review**:
- Chief Data Officer reviews within 2 weeks.
- Outcomes: Approve; Request modification; Reject; Escalate to Chief of Staff if cross-principle/cross-departmental.

**3. Implementation**:
- Approved changes implemented by responsible working group with Chief of Staff oversight.
- Must include: code/config changes; documentation updates; traceability matrix updates (deliverable 11); gap analysis updates (if gap remediation); version tracking.

**4. Version Tracking**:
- Semantic versioning: 1.0 (patch), 1.1 (minor), 2.0 (major).
- Change log: every change logged with date, version change, author, principle(s) affected, rationale, implementation status.
- Backwards compatibility: previous principle versions valid for existing deployments unless explicitly updated.

**5. Transparency and Audit**:
- All changes documented and auditable.
- Quarterly review summaries published internally within 30 days of quarter close.
- Change log accessible via internal knowledge base.
- Previous principle versions remain valid for existing deployments (backwards compatibility).

### 10.2 Change Example: Principle Update

If a new regulatory enactment affects Principle 9 (Regulatory Compliance) in Malawi:
1. Working group (CISO, Legal Owner, Market Analyst) submits proposal to CDO.
2. CDO reviews within 2 weeks; approves modification per A01 Principle 9 update.
3. Working group updates: security architecture (Gate 2); audit log schema (Gate 3); compliance monitoring (Gate 4); cost tracking (Gate 5, P10).
4. Traceability matrix (deliverable 11) updated: Principle 9 row refreshed; tier assignment per environment-aware assignments.
5. Version: 1.0 → 1.1 (minor; new market guidance, not fundamental philosophy change).
6. Change log entry: date; "1.1"; CDO; "Principle 9 Malawi Data Protection Act update; updated tier assignments; updated audit schema; updated compliance monitoring."
7. Backwards compatibility: existing Malawi deployments continue on 1.0 rules; new deployments use 1.1 rules.

---

## 11. Periodic Reassessment

### 11.1 Quarterly Check (A01 Ownership doc §3.1)

**Scope** (every 3 months, within 30 days of quarter close):
- All 14 principles reviewed against: current deployments in all markets; recent regulatory changes; market shifts (new technologies, economic changes, customer/partner requests); identified gap remediation status.

**Output**:
- Review summary document per principle (completed/uncompleted/needs revision status).
- Updated gap remediation status.
- Recommendations for annual reassessment or ad-hoc reviews.
- Chief of Staff consolidated summary for Human CEO.

**Duration**: 2–3 weeks total (working groups → Chief of Staff → CEO review).

### 11.2 Annual Reassessment (A01 Ownership doc §3.2)

**Scope** (every 12 months):
- Comprehensive review of all 14 principles incorporating: all new African market deployments since last reassessment; all regulatory changes enacted in deployment markets; significant AI incidents or learning cycles (from Principle 13); technology shifts (new models, infrastructure, standards); organizational changes (structural, role, team changes).

**Output**:
- Complete revised master document (semantic version update if major changes).
- Updated traceability matrix.
- Updated gaps analysis.
- Updated ownership and maintenance documentation.
- Publication of quarterly review summaries.

**Duration**: 4–6 weeks total (working groups → CDO review → Chief of Staff → CEO approval → publication).

### 11.3 Ad-Hoc Review (A01 Ownership doc §3.3)

**Trigger conditions**:
- New regulatory enactment in any deployment market.
- Significant AI incident with cross-market implications.
- Market shift (new technology emergence, economic change, major customer/partner request).
- Major organizational change (role restructuring, team realignment, leadership change).

**Scope**: Principles affected by trigger condition; may be all 14 if systemic.

**Output**: Targeted review of affected principles; recommendations for immediate action or incorporation into next annual reassessment; Chief of Staff summary for Human CEO where deployment decisions affected.

**Duration**: 1–3 weeks depending on scope.

### 11.4 Reassessment Non-Compliance

If fewer than 5 of 7 success criteria are met within 2 consecutive quarters (A01 Ownership doc §6):
- Chief of Staff conducts a governance review.
- Proposes improvements to review cadence, working group composition, or documentation practices.
- Corrective action plan documented and tracked per A01 Ownership doc §3.4 change log.

---

*Deployment and Operations Standards version 1.0. Integrated with `../operating-standards.md` (organization-wide operating principles); `../aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` (quality gates, lifecycle standards, deviation management); HAOMTGV framework (A01 executive summary); five-tier approval model (A01 Ownership doc); seven-tool sandbox (A01 executive summary §6); READ-DENY-POLICY.md (filesystem deny).*
