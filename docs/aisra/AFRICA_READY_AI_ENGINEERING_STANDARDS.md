# LightSpeed Africa-Ready AI Engineering Standards

*Translating Design Principles and Readiness Assessments into Engineering Requirements*

**Version**: 1.0
**Date**: 2026-12-16
**Foundation**: Africa-Ready AI Design Principles (docs/AFRICA_READY_AI_DESIGN_PRINCIPLES.md et seq.)
**Scope**: Internal AI products, client implementations, AI Company Builder engagements, AI Venture Studio projects, agentic AI and multi-agent systems, AI-native operating models, material changes to existing AI systems
**Philosophy**: Best-in-Class First — design to the highest technically and commercially appropriate solution; engineer for the environment without unnecessarily lowering architectural ambition or product quality.

---

## 1. Mandatory Foundational Requirement: Best-in-Class First

All engineering teams must design towards the best technically and commercially appropriate solution for the problem. The deployment environment must inform implementation decisions without unnecessarily lowering architectural ambition or product quality.

### A. Establish the target architecture first
- Identify the strongest suitable architecture, models, platforms, infrastructure, integrations, and engineering practices.
- Evaluate globally competitive options.
- Consider performance, scalability, security, reliability, maintainability, interoperability, and user experience.

### B. Avoid premature technical limitations
- Do not exclude superior technologies simply because the current environment may not immediately support them.
- Do not build permanent architectural limitations around temporary infrastructure or budget constraints.
- Do not assume that every deployment must use the same hosting, model, or technology provider.

### C. Engineer for current conditions
- Validate the actual infrastructure, connectivity, power, data, security, and operational environment.
- Identify what can be deployed reliably and what requires additional preparation.

### D. Implement deliberate adaptations
- Where the ideal architecture cannot immediately be deployed, design controlled workarounds.
- Preserve the greatest possible level of functionality, security, performance, reliability, and user experience.
- Avoid workarounds that create hidden security vulnerabilities, unmanageable technical debt, or unnecessary vendor dependency.

### E. Maintain a path to the target state
- Document architectural deviations and their rationale.
- Identify dependencies, investment, migration requirements, and exit conditions.
- Make temporary compromises reversible wherever feasible.

**Every material engineering decision must distinguish the target architecture, the current implementation, and the progression path between them.**

**Traceability**: Each engineering decision must reference:
- The A01 design principle it implements (via the Traceability Matrix, deliverable 11).
- The A02 readiness assessment requirement it satisfies.
- The verification evidence demonstrating compliance.

---

## 2. Relationship to Assignments 01 and 02

### 2.1 Assignment 01: Africa-Ready AI Design Principles
**Source**: `docs/AFRICA_READY_AI_DESIGN_PRINCIPLES.md`, `docs/AFRICA_READY_AI_DESIGN_PRINCIPLES_DECISION_FRAMEWORK.md`, `docs/AFRICA_READY_AI_DESIGN_PRINCIPLES_EXEC_SUMMARY.md`, `docs/AFRICA_READY_AI_DESIGN_PRINCIPLES_GAPS_ANALYSIS.md`, `docs/AFRICA_READY_AI_DESIGN_PRINCIPLES_GEO_ADAPTATION.md`, `docs/AFRICA_READY_AI_DESIGN_PRINCIPLES_OWNERSHIP.md`, `docs/AFRICA_READY_AI_DESIGN_PRINCIPLES_TRACEABILITY_MATRIX.md`

**14 Design Principles** (abbreviated):
1. Digital Inclusion and Affordability
2. Infrastructure and Connectivity Resilience
3. Data Sovereignty, Privacy, and Protection
4. Data Quality, Interoperability, and Accessibility
5. Local Languages and Cultural Relevance
6. Cybersecurity and AI-Specific Threat Protection
7. Fairness, Bias, and Non-Discrimination
8. Human Capacity and Institutional Readiness
9. Regulatory Compliance and Regional Coordination
10. Financial Sustainability and Measurable Value
11. Workforce Transition and Organisational Change
12. Technology Independence and Avoidance of Vendor Lock-In
13. Responsible Deployment and Learning from Failure
14. Environmental and Resource Sustainability

**Mandatory Design Decision Framework** (from A01 doc 2): Every significant AI design/deployment decision must be documented as three distinct decisions:
- **Design decision**: What is the best solution for the problem? (Best-in-class target architecture)
- **Deployment decision**: What can safely and reliably be deployed under current conditions? (Current readiness state, deployable featureset, workarounds, safety guardrails)
- **Investment decision**: What must change to achieve the full solution? (Required investments, dependencies, roadmap, success criteria)

**Integration**: This engineering standards document adopts the Design Decision Framework as its primary structure (Section 4, quality gates). All material engineering decisions must follow the design→deployment→investment pattern.

### 2.2 Assignment 02: LightSpeed AI Solution Readiness Assessment
**Source**: Represented by the existing governance architecture documented alongside A01:
- **Five-tier approval model** (A01 Ownership doc §5; A01 Traceability Matrix principle-to-tier mappings)
- **HAOMTGV orchestration framework** (A01 executive summary §5; integrated throughout)
- **Agent registry RACI** (A01 traceability matrix; accountable roles per principle)
- **Seven-tool sandbox permissions** (A01 executive summary §6; seven-tool mapping per principle)
- **Task queue orchestration** (A01 gaps analysis P-CG1, P-CG2, P-CG3, P-CG4, P-CG5; inbox.json gaps)
- **Audit log requirements** (A01 gaps analysis; per-principle audit requirements)
- **Environment-aware tier assignments** (A01 geo adaptation §6; per-principle tier mappings for stable vs. African deployment)
- **Quarterly/annual/ad-hoc review cadence** (A01 ownership doc §3; review cadence for principle maintenance)

**Where an engineering requirement is not adequately covered by the earlier documents, it is identified and proposed as an amendment** rather than silently creating a conflicting policy. Specific gaps are documented in the traceability matrix (deliverable 11) and the engineering automation plan (deliverable 10).

### 2.3 Explicit Traceability

| A01 Design Principle | A02 Readiness Requirement | A03 Engineering Standard | Verification Evidence |
|---|---|---|---|
| Principle 1: Digital Inclusion | Five-tier HITL-Approved tier for pricing/model changes | Gate 3: Development Verification — accessibility testing, cost benchmarking | Usability testing on 2+ device tiers; bandwidth profiling; cost benchmarking vs. local income; ≥80% user acceptance on core workflows |
| Principle 2: Infrastructure Resilience | Five-tier HITL-Approved for circuit breaker config; deployment decision required | Gates 2+3+4: Architecture approval, dev verification, deployment readiness — circuit breakers, exponential backoff, offline mode | Connection resilience: 95% recovery from 5-min network interruption; idempotency: 100% safe retries; offline functionality; circuit breaker reliability; power loss graceful degradation |
| Principle 3: Data Sovereignty | HITL-Approved for cross-border transfers; task jurisdiction awareness | Gates 2+3+4+5: All gates — jurisdiction-aware data routing, provenance logging, compliance logging | Data provenance logs (origin, transformations, transfers); jurisdictional compliance event logging; per-deployment configuration; task jurisdiction metadata |
| Principle 5: Local Languages | Reviewed tier for language selection; HITL for code-switching models | Gate 3: Development Verification — language testing, cultural review | Language usage analytics (newly logged); cultural review process documentation; per-language adoption and quality metrics; code-switching coherence validation |
| Principle 6: Cybersecurity | HITL-Approved for security threshold settings | Gates 2+3+4: Security architecture approval, dev verification, deployment readiness — threat modeling, incident playbooks, bias monitoring | Audit trails of model interactions; bias monitoring integration; AI incident response playbooks; 5-tier approval integration (GAP-003) |
| Principle 9: Regulatory Compliance | HITL-Approved for compliance sign-offs; jurisdictional task audit trails | Gates 2+3+4+5: All gates — per-jurisdiction compliance, task audit trails, compliance event logging | Jurisdictional compliance event logging; compliance task audit trails; per-market regulatory configuration; regulatory update monitoring cadence |
| Principle 10: Financial Sustainability | Autonomous for budget adjustments; HITL for threshold changes | Gates 2+3+4: Architecture/deployment/dev — cost tracking, revenue attribution, budget alerts | AI cost tracking; financial reporting; revenue attribution studies; cost per task per market; budget sustainability analysis |
| Principle 14: Environmental Sustainability | Reviewed for carbon threshold changes | Gates 2+3+4+5: All gates — energy tracking, carbon reporting, green coding | Model carbon footprint tracking; energy tracking for all model months; green coding checks in code reviews; model decommissioning plans; carbon savings documentation |

**Gaps identified where A02 representation is inferred from existing governance**: The traceability matrix (deliverable 11) explicitly notes where A02 content is represented by existing governance documentation (five-tier model, HAOMTGV, agent registry, seven-tool sandbox, task queue, audit logs, review cadence) and where remediation is needed (noted in gap IDs from A01 gaps analysis).

---

## 3. Engineering Lifecycle Standards

### A. Discovery and Requirements Engineering
- **Business problem definition**: Using A01 Principle 10 (Financial Sustainability) and Principle 8 (Human Capacity) framing.
- **Functional and non-functional requirements**: Mapped to A01 principles via traceability matrix.
- **User and stakeholder requirements**: A01 Principles 1 (Digital Inclusion), 5 (Local Languages), 8 (Human Capacity).
- **Data discovery and classification**: A01 Principle 3 (Data Sovereignty); data classification and access controls per A01 gap P3-G2, P3-G4.
- **Regulatory and governance requirements**: A01 Principle 9 (Regulatory Compliance); per-market assessment per A01 geo adaptation §2-3.
- **Target architecture and technical feasibility**: A01 Design Decision Framework (design decision); best-in-class target per A01 Principle 1A.
- **Deployment environment assessment**: A01 Principles 2 (Infrastructure Resilience), 14 (Environmental Sustainability); A01 geo adaptation §1.2, §4.1.
- **Cost and value assumptions**: A01 Principle 10 (Financial Sustainability); A01 Focus Offer structure (Africa Focus Offer A-E).
- **Human decision rights and accountability**: A01 five-tier approval model; environment-aware tier assignments; A01 Ownership doc §1-4.

### B. Architecture and Technical Design
- **Solution architecture**: A01 Design Decision Framework; best-in-class target (A01 §2.2); evaluated against globally competitive options.
- **AI model and provider selection**: A01 Principle 12 (Technology Independence); multi-provider abstraction; A01 Principle 1 evaluation methodology.
- **Agent and multi-agent architecture**: A01 Principles 6 (Cybersecurity), 7 (Fairness, Bias), 13 (Responsible Deployment); agent role definitions and boundaries (Section C).
- **Data architecture and flows**: A01 Principle 3 (Data Sovereignty), 4 (Data Quality); data classification and flows documentation (Section D).
- **API and integration design**: A01 Principles 2 (Infrastructure Resilience), 12 (Technology Independence); integration design with portability per A01 §4.4.
- **Security architecture**: A01 Principle 6 (Cybersecurity); threat modeling per A01 §6; A01 gap P6-G1, P6-G2 remediations.
- **Identity and access management**: A01 five-tier approval model; agent registry roles; A01 Ownership doc §1-4.
- **Resilience and failure recovery**: A01 Principle 2 (Infrastructure Resilience); circuit breakers, exponential backoff, graceful degradation per A01 §2-Practical Implementation.
- **Observability and monitoring**: A01 Principles 6 (Cybersecurity), 13 (Responsible Deployment); observability stack per A01 gap remediations.
- **Scalability and performance**: A01 Principles 1 (Digital Inclusion), 10 (Financial Sustainability); performance under constrained conditions per A01 §1.3.
- **Vendor portability and exit strategies**: A01 Principle 12 (Technology Independence); multi-provider, model versioning, IaC patterns.
- **Target architecture versus current deployment architecture**: A01 Design Decision Framework mandatory — every decision must explicitly document design→deployment→investment.

### C. Agent Engineering
- **Agent role definitions and boundaries**: A01 Principles 7 (Fairness, Bias), 8 (Human Capacity), 13 (Responsible Deployment); explicit permission sets per agent type.
- **Explicit permissions and tool access**: A01 seven-tool sandbox; permission gating by five-tier model; A01 executive summary §6 tool mappings.
- **Agent registry and lifecycle management**: A01 Agent Registry Roles (traceability matrix); RACI per principle; ownership integration.
- **Task queue integration**: A01 inbox.json foundation; P-CG1, P-CG2, P-CG3, P-CG4, P-CG5 gap remediations; jurisdiction-aware task routing (P3-G1).
- **Human approval requirements**: A01 five-tier approval model; environment-aware tier assignments per principle; A01 Ownership doc §4.
- **Escalation and exception handling**: A01 Ownership doc §7 (Progression Pathway Principle); escalation beyond 12 months triggers Chief of Staff review.
- **Agent identity and authentication**: A01 Principle 6 (Cybersecurity); authentication within seven-tool sandbox; webfetch permission gated by HITL.
- **Prompt and instruction management**: A01 Principles 6 (Cybersecurity — prompt injection), 7 (Fairness, Bias — prompt-driven bias); instruction boundaries per agent role.
- **Agent testing and evaluation**: A01 Principle 13 (Responsible Deployment); A01 gap P13-G1, P13-G2 remediations; test protocols per principle.
- **Traceability and auditability**: A01 Principle 13 (Responsible Deployment — observability); A01 Principle 3 (Data Sovereignty — provenance); audit log requirements per principle.
- **Prevention of unauthorized execution**: A01 Principle 6 (Cybersecurity); seven-tool sandbox denials (read denied for .env, keys, trajectory DB per READ-DENY-POLICY.md).
- **Failure recovery and controlled retries**: A01 Principle 2 (Infrastructure Resilience); exponential backoff with jitter (1s, 2s, 4s, 8s, 16s + jitter); idempotent API operations; circuit breakers opening after 3 consecutive failures, closing after 30s cool-down.

### D. Data Engineering
- **Data classification and access**: A01 Principle 3 (Data Sovereignty, Privacy, Protection); data classification per A01 gap P3-G2, P3-G3, P3-G4; sovereignty and residency requirements per A01 geo adaptation §1.1.
- **Data quality and validation**: A01 Principle 4 (Data Quality, Interoperability, Accessibility); A01 gap P4-G1, P4-G2 remediations.
- **Data minimization**: A01 Principle 3 (Data Sovereignty — implied by data protection); privacy and protection per A01 §1.1.
- **Privacy and protection**: A01 Principle 3 (full); Data Protection Act 2022 (Malawi); A01 geo adaptation §1.1.
- **Data lineage and provenance**: A01 Principle 3 (Governance layer — HAOMTGV); provenance logging per A01 gap P3-G2 standardization.
- **Data retention and deletion**: A01 Principle 3 (Data Protection Act 2022 right-to-deletion); A01 geo adaptation §1.1.
- **Sovereignty and residency requirements**: A01 Principle 3 (full); per-market assessment per A01 geo adaptation §1.1.
- **Interoperability**: A01 Principle 4 (Interoperability); open-standard data formats; A01 gap P4-G2 (UTF-8 encoding).
- **Secure data transfer and storage**: A01 Principle 6 (Cybersecurity); TLS 1.3 (RFC 8446); A01 gap P6-G1, P6-G2 remediations.
- **Backup and recovery**: A01 Principle 2 (Infrastructure Resilience — graceful degradation); A01 geo adaptation §1.2 (power outage design).
- **Appropriate synthetic, de-identified, or test data practices**: A01 Principle 7 (Fairness, Bias — ground truth collection P7-G4); A01 Principle 14 (Environmental Sustainability — e-waste recycling considerations).

### E. Application and User Experience Engineering
- **Accessibility and inclusion**: A01 Principle 1 (Digital Inclusion, WCAG 2.2 AA); A01 gap P1-G1 (accessibility issue logging).
- **Local language and localization support**: A01 Principle 5 (Local Languages, Cultural Relevance); Chichewa support (essential, Malawi); code-switching (Chichewa/English prevalent); A01 geo adaptation §1.3.
- **Responsive and resilient interfaces**: A01 Principle 1 (Multi-device responsive design); A01 Principle 2 (Connected-not-fast design); A01 geo adaptation §1.2.
- **Clear human decision and approval workflows**: A01 five-tier approval model; HITL gates per environment-aware tier assignments.
- **User-facing transparency**: A01 Principle 13 (Responsible Deployment and Learning from Failure); post-deployment review visibility.
- **Error handling and recovery**: A01 Principle 2 (Infra Resilience — graceful degradation, not hard crashes); A01 gap P2-G3 (idempotency documentation).
- **Performance under constrained conditions**: A01 Principle 2 (Connectivity resilience — 30s timeouts, exponential backoff); A01 Principle 1 (Bandwidth profiling, cost-aware API routing).
- **Appropriate offline or degraded-mode operation where justified**: A01 Principle 2 (Offline mode with sync capabilities); A01 Principle 1 (Feature phone support, USSD/IVR fallbacks).
- **Consistent user experience across deployment environments**: A01 Principle 1 (Consistent design tokens, brand voice); A01 Principle 5 (Language consistency across code-switching).

### F. Security, Testing and Quality Assurance
- **Secure development practices**: A01 Principle 6 (Cybersecurity, AI-Specific Threat Protection); A01 gap P6-G2 (5-tier approval integration GAP-003); bandit security linting (.pre-commit-config.yaml).
- **Secrets and credential management**: A01 Principle 6 (Cybersecurity); READ-DENY-POLICY.md denials (.env, keys, opencode.db*; READ-DENY-POLICY.md §2); credential env files never committed.
- **Dependency and vulnerability scanning**: A01 Principle 6 (Cybersecurity supply chain); mypy, ruff, bandit on every commit; `.pre-commit-config.yaml` hooks.
- **Agent permission verification**: A01 five-tier approval model; seven-tool sandbox permission gating; A01 executive summary §6.
- **Authentication and authorization testing**: A01 Principle 6; five-tier approval integration; penetration testing per A01 gap P6-G1 (bias monitoring integration).
- **Data access and isolation testing**: A01 Principle 3 (Data Sovereignty, Isolation); jurisdictional access controls; A01 gap P3-G2 (provenance logging standardization).
- **Prompt injection and tool misuse testing**: A01 Principle 6 (AI-Specific Threat Protection); A01 Principle 7 (Fairness, Bias — biased outcome logging P7-G2); adversarial testing protocols.
- **Adversarial and failure testing**: A01 Principle 2 (Resilience — circuit breakers, retries); A01 Principle 14 (Environmental Sustainability — failure testing); A01 gap P14-G1, G2 (energy tracking, model carbon).
- **Functional and integration testing**: A01 Principle 13 (Responsible Deployment — post-deployment reviews); standard test Protocols.
- **Performance and reliability testing**: A01 Principles 2 (Resilience targets: 95% recovery from 5-min interruption), 10 (Financial Sustainability — cost per task), 1 (Usability testing on 2+ device tiers).
- **Audit and monitoring verification**: A01 Principle 13 (Audit trails); A01 Principle 3 (Provenance logs); A01 Principle 6 (Complete audit trails); monitoring verification per principle gate.
- **Human approval workflow testing**: A01 five-tier approval model; environment-aware tier assignments; HITL gate functionality verification.

### G. Deployment and Operations
- **Environment configuration**: A01 feature-flag-per-jurisdiction approach (A01 geo adaptation §3.4); environment-aware tier assignments.
- **Infrastructure provisioning**: A01 Principles 2 (Infrastructure resilience), 14 (Environmental sustainability — solar edge, battery backup per §1.5).
- **Deployment automation**: A01 HAOMTGV orchestration layer; task queue orchestration; A01 gaps P-CG1 through P-CG5 remediations.
- **Release and rollback procedures**: A01 Principle 2 (Circuit breakers fail-safe — return last known good state); A01 Design Decision Framework investment decision roadmap.
- **Monitoring and alerting**: A01 Principles 6 (Cybersecurity audit trails), 13 (Observability, post-deployment reviews), 14 (Energy tracking); monitoring stack per principle.
- **Incident response**: A01 Principle 6 (AI-specific incident playbooks — GAP-002); A01 Principle 13 (Blameless post-mortems — GAP-013); A01 incident-response-lead responsibility.
- **Backup and recovery**: A01 Principle 2 (Graceful degradation, no data corruption); A01 geo adaptation §1.2 (power outage design).
- **Cost monitoring**: A01 Principle 10 (Financial Sustainability — cost tracking, budget alerts, revenue attribution); A01 guardrail: LLM cost ≤10% of revenue (Malawi Focus Plan).
- **Model and agent performance evaluation**: A01 Principle 13 (Continuous improvement pipeline); A01 Principle 10 (Revenue attribution studies); A01 Principle 14 (Energy tracking per model months).
- **Change management**: A01 Ownership doc §3 (Change Implementation Process); semantic versioning (1.0, 1.1, 2.0); change log integrity.
- **Operational ownership**: A01 Ownership doc §1-4 (CDO, working groups, Chief of Staff, Human CEO); per-principle accountable roles.
- **Periodic reassessment**: A01 Ownership doc §3 (Quarterly check §2.1; Annual reassessment §2.2; Ad-hoc review §2.3); 30-day quarterly review summary publication.

---

## 4. Mandatory Engineering Quality Gates

Five formal quality gates, each following the A01 Design Decision Framework pattern (design → deployment → investment).

### Gate 1: Discovery Approval
**Entry criteria**: Business problem defined; A01 principles scoped; stakeholder identification; data classification; regulatory requirements captured; target architecture identified; deployment environment assessed; cost/value assumptions documented; human decision rights assigned.

**Required evidence**:
- Problem statement (A01 §1 format).
- Principle-scope matrix (which of 14 principles apply).
- Target architecture description (A01 Design Decision Framework §2.2 — best-in-class target).
- Deployment environment assessment (A01 §2, §1.2; infrastructure, connectivity, power data).
- Cost and value assumptions (A01 Principle 10; guardrails).
- Human decision rights assignment (A01 five-tier tier per environment-aware assignment).

**Responsible roles**: Chief Data Officer (ownership); working groups per principle; Chief of Staff (consolidation).

**Approval authority**: Chief of Staff consolidates; Human CEO approves deployment-critical changes per A01 Ownership doc §1.4.

**Conditions for passing**: All entry criteria met; A01 principle-scope matrix complete; target architecture documented with evaluation methodology (A01 §2.2 key comparators, emerging technology consideration); deployment environment assessed with evidence (not assumed); cost/value assumptions documented with guardrails; human decision rights assigned per five-tier model.

**Conditions for rejection or remediation**: Any A01 principle omitted from scope without documented justification; target architecture evaluated without key comparators; deployment environment assumed without evidence; cost assumptions absent or missing guardrails; human decision rights unassigned or exceeding authority.

**Required documentation**: Discovery approval checklist (template: deliverable 7); principle-scope matrix; target architecture description; deployment environment assessment; cost/value assumptions document; human decision rights assignment.

---

### Gate 2: Architecture Approval
**Entry criteria**: Gate 1 passed; solution architecture documented; AI model/provider selected; agent boundaries defined; data architecture and flows documented; API and integration design; security architecture; identity and access management; resilience and failure recovery design; observability and monitoring design; scalability and performance parameters; vendor portability and exit strategies; target architecture vs. current deployment architecture distinction.

**Required evidence**:
- Solution architecture (A01 §B.1; HAOMTGV layer mappings per traceability matrix).
- AI model and provider selection (A01 Principle 12 — Technology Independence; multi-provider abstraction).
- Agent and multi-agent architecture (Section C; explicit permissions; A01 registry roles).
- Data architecture and flows (Section D; A01 Principle 3 sovereignty; A01 Principle 4 quality).
- API and integration design (A01 Principles 2, 12; portability, interoperability).
- Security architecture (A01 Principle 6; threat modeling; A01 five-tier approval integration).
- Identity and access management (A01 five-tier model; agent registry RACI).
- Resilience and failure recovery (A01 Principle 2; circuit breakers, backoff, graceful degradation).
- Observability and monitoring (A01 Principles 6, 13; audit logging per principle).
- Scalability and performance (A01 Principles 1, 10; parameters per deployment conditions).
- Vendor portability and exit strategies (A01 Principle 12; multi-provider, model versioning, IaC).
- Target architecture vs. current deployment architecture distinction (A01 Design Decision Framework mandatory).

**Responsible roles**: Solution architect; CISO/Security architect; data engineer; lead backend/frontend engineer; DevOps lead; QA lead.

**Approval authority**: CISO (security architecture); VP Engineering (infrastructure, performance); Chief of Staff (cross-principle consolidation); Human CEO for deployment-critical changes.

**Conditions for passing**: All entry criteria met; architecture documented with HAOMTGV layer mappings; AI model/provider selected with technology independence rationale; agent boundaries explicit with permission sets; data flows documented with sovereignty markers; security architecture includes threat modeling and 5-tier integration; resilience design includes circuit breakers and exponential backoff per A01 specs; observability includes audit logging per principle requirements; scalability/performance parameters validated for deployment conditions; vendor portability documented with alternatives; target architecture clearly distinguished from current deployment with progression path.

**Conditions for rejection or remediation**: Architecture avoids superior technologies due to temporary constraints without investment path; security gaps without mitigation; resilience design insufficient for conditions (no circuit breakers, insufficient backoff); vendor lock-in without exit strategy; target current architecture conflated with design target without progression documentation; 5-tier approval not integrated.

**Required documentation**: Architecture approval checklist (template: deliverable 7); solution architecture ADR (docs/adr/ or deliverable 5); AI model/provider selection rationale; agent role and permission definitions; data flow documentation with sovereignty markers; security architecture document with threat modeling; resilience design documentation; observability and monitoring specification; scalability and performance validation; vendor portability and exit strategy document; target-versus-current architecture decision record.

---

### Gate 3: Development Verification
**Entry criteria**: Gate 2 passed; implementation complete; test coverage configured; permissions verified; integrations complete; security controls active; traceability documented.

**Required evidence**:
- Implementation quality (code review green; mypy/ruff/bandit clean per `.pre-commit-config.yaml`).
- Test coverage minimums (per principle requirements; A01 Principle 1: ≥80% user acceptance; A01 Principle 2: idempotency 100%; A01 Principle 6: audit trail coverage).
- Permissions verified (A01 seven-tool sandbox; five-tier approval gating; no tool exceeds authority).
- Integrations complete (API contracts; data flows with sovereignty markers; agent tool access).
- Security controls active (bandit clean; private-key detection; confidential-artifact guard; `.pre-commit-config.yaml`).
- Traceability documented (each implementation element traced to A01 principle via traceability matrix deliverable 11).

**Responsible roles**: QA lead; lead backend/frontend engineer; security architect; integration engineer; prompt engineer (for agent systems).

**Approval authority**: QA lead (technical verification); vp_engineering (release readiness); independent security review (red-team engineer or security-compliance-lead). No agent may approve its own high-impact work.

**Conditions for passing**: Test suite green (lint, type, security, principle-specific tests); permissions verified and within five-tier gating; integrations functional with sovereignty markers active; security controls passing; traceability matrix populated (≥90% coverage per A01 canonical 90 roles = 89 agents + 1 human CEO).

**Conditions for rejection or remediation**: Test failures unexplained or unregressed; permissions exceeding five-tier authority or missing required gating; integrations failing sovereignty checks; security vulnerabilities (bandit findings, private-key detection); traceability matrix below 90% coverage without documented reason.

**Required documentation**: Development verification checklist (template: deliverable 7); test coverage report; permission verification log; integration test results; security scanning results; traceability matrix update.

---

### Gate 4: Deployment Readiness
**Entry criteria**: Gate 3 passed; operational readiness confirmed; monitoring, rollback, incident response configured; human approvals obtained; outstanding risks documented and mitigated.

**Required evidence**:
- Environment configuration (A01 feature-flag-per-jurisdiction; A01 environment-aware tier assignments).
- Infrastructure provisioning (A01 Principles 2, 14; solar/battery per Malawi §1.5; per A01 geo adaptation).
- Deployment automation (HAOMTGV orchestration; task queue; A01 gaps P-CG1–P-CG5 remediations).
- Release and rollback procedures (A01 Design Decision Framework investment roadmap; circuit breakers fail-safe).
- Monitoring and alerting (A01 Principles 6, 13, 14; metrics, logs, traces per principle requirements).
- Incident response (A01 Principle 6 playbooks; A01 Principle 13 blameless post-mortems; incident-response-lead responsibility).
- Human approvals obtained (A01 five-tier model; environment-aware tier; HITL approvals recorded).
- Outstanding risks documented with mitigation (A01 Design Decision Framework investment decision §4; residual risks per A01 §D).

**Responsible roles**: DevOps lead; platform reliability engineer; incident-response-lead; ciso; cio; QA lead.

**Approval authority**: Chief of Staff consolidates per A01 Ownership doc §3; Human CEO for deployment-critical changes per §1.4; independent of the delivery team.

**Conditions for passing**: All entry criteria met; environment configured with feature flags per A01 geo adaptation; infrastructure provisioned per A01 Principles 2 and 14 (including Malawi: solar/battery, 4+ hour outage design); deployment automation operational with HAOMTGV integration; rollback procedures tested; monitoring and alerting active per principle requirements; incident response playbooks documented and drilled; human approvals obtained per five-tier model with environment-aware assignments; outstanding risks documented with A01-compatible mitigation.

**Conditions for rejection or remediation**: Deployment assumes infrastructure conditions without evidence (violates A01 Best-in-Class First §1C); rollback untested or insufficient; monitoring incomplete per principle requirements; human approvals not obtained per five-tier model; unresolved risks without A01-documented mitigation; cost monitoring absent (violates A01 Principle 10).

**Required documentation**: Deployment readiness checklist (template: deliverable 7); environment configuration document; infrastructure provisioning plan; deployment automation status; rollback test results; monitoring and alerting specification; incident response drill results; human approvals record; outstanding risks and mitigation document.

---

### Gate 5: Operational Review
**Entry criteria**: Gate 4 passed; system in production; ongoing performance, reliability, security, costs, user outcomes assessed; reassessment requirements identified.

**Required evidence**:
- Ongoing performance metrics (A01 Principles 2, 10, 14 benchmarks).
- Reliability assessment (A01 Principle 2 resilience targets: 95% recovery from 5-min network interruption).
- Security posture assessment (A01 Principle 6; ongoing threat monitoring; audit log integrity).
- Cost monitoring (A01 Principle 10; LLM cost ≤10% of revenue guardrail per Malawi Focus Plan; monthly budget review).
- User outcomes (A01 Principle 1 user acceptance ≥80%; Principle 5 language coverage; Principle 13 post-deployment review lessons).
- Reassessment requirements identified (A01 Ownership doc §3: quarterly check triggers; regulatory changes; market shifts; incident learnings).

**Responsible roles**: Operational ownership per A01 Ownership doc §1-4 (CDO oversight; working group participation; CISO security; CIO infrastructure; QA quality; VP Engineering performance); COO operational monitoring.

**Approval authority**: Chief of Staff (quarterly review consolidation per A01 §3.2); Human CEO (annual reassessment per §3.2; ad-hoc per §3.3 for systemic changes).

**Conditions for passing**: All evidence within defined thresholds; performance metrics meet A01 benchmarks; reliability meets resilience targets; security posture satisfactory (no new critical vulnerabilities); costs within guardrails (LLM ≤10% revenue, MWK 150K–1.8M digital presence, MWK 900K–2.5M business automation per A01 FAQs); user outcomes meeting acceptance criteria; reassessment schedule identified and resources allocated.

**Conditions for rejection or remediation**: Performance below A01 benchmarks; reliability below resilience targets (no 95% 5-min recovery); security posture degraded (new critical vulnerabilities); costs exceed guardrails without documented justification (LLM cost >10% revenue, budget overruns); user outcomes below acceptance criteria; no reassessment schedule or resources allocated; A01 principle drift observed without working group review.

**Required documentation**: Operational review report (template: deliverable 7); performance metrics dashboard; reliability assessment; security posture summary; cost monitoring report; user outcome metrics; reassessment plan and schedule; quarterly review summary (per A01 Ownership doc §3.1).

---

## 5. Engineering Deviation and Adaptation Management

**Formal process for deviations from the target architecture** (adopting A01 Design Decision Framework §1-7).

Every material deviation must record:

| Field | Requirement |
|---|---|
| **Original target requirement** | The A01 design principle and design decision it embodies. |
| **Proposed implementation** | What will be deployed instead of the target. |
| **Reason for deviation** | Evidence-based rationale (not assumed). |
| **Supporting evidence** | Infrastructure data, connectivity measurements, cost profiling, regulatory assessment — per A01 evidence-over-assumption principle. |
| **Technical and business trade-offs** | Quantified where possible; documented per A01 principle risk/mitigation sections. |
| **Security and operational implications** | Explicit assessment; A01 Principle 6 (cybersecurity), Principle 2 (operational resilience). |
| **Residual risks** | Documented with likelihood/impact; A01 risk/mitigation format. |
| **Mitigation measures** | A01-aligned mitigations; not ad hoc. |
| **Responsible owner** | Per A01 Ownership doc §1 (CDO ownership; working group leads). |
| **Approval authority** | Per A01 five-tier model; environment-aware tier assignment for the principle affected. |
| **Cost and dependencies** | Investment decision per A01 §3.2 (required investments, dependencies, roadmap, success criteria). |
| **Conditions for reassessment** | Time limit (A01 Progression Pathway Principle: 12 months without justified progression escalates to Chief of Staff). |
| **Route and timeline to target architecture** | A01 Design Decision Framework investment decision roadmap (milestones, timelines, ownership, success criteria). |

### Distinguishing deviation types

- **Deliberate temporary adaptations**: Documented per A01 §D (design adaptations rather than inferior substitutes); have explicit reassessment conditions; reversible where technically/feasible; residual risks captured; mitigation measures in place. Example: Offline mode with sync for 3G/2G connectivity (A01 Principle 2 deployable featureset).

- **Approved permanent design decisions**: Documented as design decisions in A01 Design Decision Framework §2.1; where evidence shows target is genuinely unsuitable for African conditions (not just currently unavailable); progression pathway may be deferred but not eliminated; documented rationale per A01 §5 (Environment-Aware Tier Assignments).

- **Unacceptable compromises**: Create hidden security vulnerabilities, unmanageable technical debt, or unnecessary vendor dependency; must be escalated immediately; A01 Ownership doc §7 escalation (12-month rule); Chief of Staff + Human CEO review.

- **Unresolved technical debt**: Documented in A01 gaps analysis (P-CG1 through P-CG5, principle-specific gaps); remediation roadmap per A01 §4 (Remediation Priority Matrix); tracked in change log per A01 Ownership doc §3.4.

**No material deviation should become an undocumented architectural decision.** All deviations enter the change log (A01 Ownership doc §3.4) with version tracking (semantic versioning: 1.0, 1.1, 2.0).

---

## 6. Integration with LightSpeed Agent Instructions and Operating Model

### 6.1 Shared Standards Reference
All agent cards reference `../operating-standards.md` (`.opencode/agents/*.md` generated from `templates/agents/agent.md.j2` §9 Shared Standards). The Africa-Ready AI Engineering Standards are integrated via a concise pointer in `docs/operating-standards.md` (see below), avoiding duplication across 89 agent cards.

### 6.2 Agent Instruction Integration

| Agent Type | Integration Instruction | Reference |
|---|---|---|
| **Architecture agents** (solution-architect, board-technology, caio, llm-platform-owner) | "Establish the best-in-class target architecture per A01 Best-in-Class First principle (§1). Evaluate globally competitive options before assessing constraints. Document design→deployment→investment per A01 Design Decision Framework. Distinguish target architecture from current implementation via traceability matrix (deliverable 11)." | `../operating-standards.md` + `docs/aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` |
| **Engineering agents** (lead-backend, lead-frontend, senior-backend-engineer, senior-frontend-engineer, integration-engineer, product-owner) | "Translate A01 principles into engineering requirements via the lifecycle standards (Section 3). Operate through quality gates (Section 4). Document material trade-offs. Respect five-tier approval boundaries. Provide evidence for completed work (deliverable 7 checklists). Do not approve own high-impact work independently." | `../operating-standards.md` + `docs/aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` §4 |
| **Security agents** (security-architect, ciso, ai-security-specialist, red-team-engineer, security-compliance-lead, devsecops-lead) | "Implement A01 Principle 6 (Cybersecurity) requirements: seven-tool sandbox gating, five-tier approval integration (GAP-003), threat modeling, incident playbooks. Prompt injection and tool misuse testing (A01 Principle 6, 7). Adversarial and failure testing (A01 Principles 2, 14). No automated test proves regulatory compliance, bias elimination, or guaranteed security — these provide evidence only." | `../operating-standards.md` + `docs/aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` §4F |
| **Data agents** (data-engineer, cdo, business-intelligence-engineer, data-privacy-officer) | "Implement A01 Principle 3 (Data Sovereignty, Privacy, Protection) and Principle 4 (Data Quality, Interoperability, Accessibility). Data classification per A01 gap P3-G2, P3-G4. Provenance logging per P3-G2 standardization. Sovereignty and residency per A01 geo adaptation §1.1. Synthetic/test data practices per A01 Principle 7 P7-G4." | `../operating-standards.md` + `docs/aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` §4D |
| **QA agents** (qa-lead, test-engineering-lead) | "Operate quality gates (Section 4). Gate 3 owner: development verification with principle-specific test coverage. Gate 4 operator: deployment readiness confirmation. Gate 5: operational review with A01 benchmarks. Principle-specific test protocols per traceability matrix. Do not represent automated tests as proving compliance, eliminating bias, or guaranteeing security." | `../operating-standards.md` + `docs/aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` §4F, §5 |
| **DevOps and infrastructure agents** (devops-lead, platform-engineer, platform-reliability-engineer, release-manager, cio) | "Implement A01 Principles 2 (Infrastructure Resilience), 14 (Environmental Sustainability). Circuit breakers, exponential backoff with jitter (A01 §2-Practical Implementation). Infrastructure provisioning with solar/battery per Malawi §1.5. Deployment automation via HAOMTGV. Cost monitoring per A01 Principle 10 (LLM ≤10% revenue). Environment configuration with feature flags per A01 geo adaptation §3.4." | `../operating-standards.md` + `docs/aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` §3G, §4G |
| **Project management and orchestration agents** (chief-of-staff, orchestration-owner, workflow-owner) | "Oversee quality gate progression (Section 4). Manage deviation requests per A01 §5 (Design Decision Framework). Consolidate working group recommendations per A01 Ownership doc §3.2. Ensure quarterly/annual/ad-hoc review cadence (A01 §3). Escalation: 12-month unresolved temporary constraints → Chief of Staff → Human CEO per A01 §7. No agent approves own high-impact work independently." | `../operating-standards.md` + `docs/aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` §4, §5, A01 Ownership doc |

### 6.3 Avoiding Duplication
- Principles are defined once in A01 (7 deliverables in `docs/`) and referenced, not duplicated, in agent instructions.
- The pointer in `../operating-standards.md` is the single integration point: "Operating Principles are defined once in `../operating-standards.md` and apply to you." (all 89+ agent cards §9 Shared Standards).
- Agent cards generated from `templates/agents/agent.md.j2` inherit the `Shared Standards` section pointing to `../operating-standards.md`.
- New pointer added: "Africa-Ready AI Engineering Standards: see `../aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` for lifecycle gates, quality gates, and deviation management." (optional, only if approved; currently a concise pointer in operating-standards.md).

### 6.4 Agent Obligations (from `templates/agents/agent.md.j2` §7-8, operating-standards.md §8)
Agents must:
- Establish the best solution before assessing constraints (A01 §1 Best-in-Class First).
- Verify rather than assume environmental limitations (A01 §1B, §1C).
- Document material trade-offs (A01 Design Decision Framework; this standards doc §5).
- Respect role and permission boundaries (A01 five-tier model; seven-tool sandbox; this standards §5 deviation types).
- Provide evidence for completed work (deliverable 7 checklists; traceability matrix deliverable 11).
- Not approve their own high-impact work where independent approval is required (A01 five-tier model; this standards §4 approval authorities; `templates/agents/agent.md.j2` §7 "Escalation: If a task is outside your scope or requires approval beyond your permission level, escalate to human-ceo.").
- Stop at defined approval gates (this standards Section 4, five quality gates).

---

## 7. Engineering Automation Opportunities

| Purpose | Trigger | Inputs | Expected Output | Failure Conditions | Responsible Owner | Evidence Generated | Limitations |
|---|---|---|---|---|---|---|---|
| **Environment configuration validation** | Pre-deployment config check; CI commit; quality gate 2 entry | Feature-flag definitions per A01 geo adaptation §3.4; environment-aware tier assignments; A01 Principle 2 infrastructure parameters | Validation report: all required flags present; no conflicting flags; tier assignments match deployment market; deviations documented | Missing required flags; conflicting flag states; tier assignment mismatched to deployment market | Platform engineer | Config diff report; flag compliance score; tier assignment audit log | Does not validate actual infrastructure conditions (must be verified manually per A01 §1C) |
| **Secrets detection** | Pre-commit; CI lint stages (.pre-commit-config.yaml) | All committed files; `.env*` patterns; key regex patterns | Denied paths report: any `.env` with values; credential keys; opencode.db* files | False positives on `.env.example` templates (exempt per READ-DENY-POLICY.md §2); missed encodings | CISO / security-architect | Automated scan output; negative control (dummy .env with placeholders only) proves enforcement; LOG attribution (path + tool + session, never content) | Does not prove regulatory compliance; cannot eliminate all exfil channels (prompt injection LLM01 boundary) |
| **Dependency vulnerability scanning** | Every commit; pre-commit ruff/bandit stages | `src/` dependencies; pyproject.toml; bandit config | Vulnerability report: any bandit findings; mypy type issues; ruff lint errors | Bandit false positives (manual review required); mypy version gaps; new vulns between scans | DevOps lead | `.pre-commit-config.yaml` runs bandit + mypy + ruff on every commit; `uv.lock` updated per pyproject.toml when pyproject changes (GAP: atomic lockfile) | Does not guarantee no vulnerabilities; scans only tracked dependencies; does not cover transitive deps not in lockfile |
| **Agent permission checks** | Pre-deployment; quality gate 3 entry; five-tier approval validation | Agent permission set; seven-tool sandbox matrix; five-tier model gating | Permission verification report: all tools within assigned tier; out-of-authority tools flagged; HITL-gated tools requiring reviewer | Permissions exceeding five-tier authority; missing required gating; HITL gates bypassed | Security architect | Permission audit log; five-tier compliance score; out-of-authority tool list | Does not substitute independent security review; seven-tool sandbox is organizational boundary, not cryptographic enforcement |
| **Audit log verification** | Post-deployment; quality gate 5; quarterly review per A01 Ownership doc §3.1 | Audit log model; per-principle logging requirements (A01 traceability matrix); jurisdiction categories | Log completeness report: all principle-required categories present; jurisdictional fields populated; timestamps valid; no missing entries | Missing required log categories; jurisdictional fields empty; timestamp discrepancies; log tampering not detected (run-time boundary) | QA lead | Audit log compliance score per principle; gap identification vs. A01 traceability matrix; quarterly review summary per A01 Ownership doc §3.1 | Does not detect log tampering at runtime; assumes log pipeline integrity; does not guarantee completeness of unlogged events |
| **Data classification checks** | Pre-deployment; quality gate 2/3; A01 Principle 3 compliance | Data classification schema; A01 Principle 3 categories; sovereignty/residency markers | Classification compliance report: all data tagged with sovereignty/residency; classification tags valid per A01 categories | Misclassified data; missing sovereignty tags; residency assumption without per-market verification | Data engineer | Classification audit report; A01 gap P3-G2, P3-G3, P3-G4 remediation status | Does not verify actual legal compliance per jurisdiction; only checks technical classification tags; per-market legal assessment still required (A01 geo adaptation §3.2) |
| **Failure and recovery testing** | Pre-deployment; quality gate 2; A01 Principle 2 compliance | Controlled network interruption (5-min); power outage simulation (4+ hours); circuit breaker activation | Resilience test results: 95% recovery from 5-min network interruption; idempotent retries safe; graceful degradation (no data corruption); circuit breaker open/close behavior | Insufficient test duration; unrealistic failure patterns; circuit breaker config not match deployment conditions | Platform reliability engineer | Test execution log; recovery time metrics; idempotency verification; circuit breaker behavior log | Does not prove production behavior; test environment may differ from production; requires per-deployment profiling per A01 geo adaptation §3.3 |
| **Build, lint, and type validation** | Every commit; CI/CD pipeline | Source code; `.pre-commit-config.yaml` hooks (ruff, mypy, bandit) | Build green: `tsc --noEmit`; `npm run lint`; bandit clean; ruff fix-exit-non-zero-on-fix | Build environment drift; version mismatches between local and CI; mypy/ruff/bandit false positives | DevOps lead | Build command output; lint/ type check results; security scan results; `$LASTEXITCODE` verification per PowerShell 5.1 rules (AGENTS.md §4) | Does not guarantee functional correctness; only validates code quality and security patterns per configured rules |
| **Deployment readiness checks** | Pre-quality gate 4 entry | Deployment automation status; rollback test results; monitoring config; human approvals record | Readiness report: all gates 1-3 passed; env configured; infra provisioned; rollback tested; monitoring active; approvals recorded | Any gate 1-3 not passed; environment misconfigured; rollback untested; monitoring incomplete; approvals missing | DevOps lead + QA lead | Checklist completion report; gate status matrix; human approvals audit log | Does not validate production behavior; requires actual deployment for full verification |
| **Documentation and traceability validation** | Pre-quality gate 3; quarterly per A01 Ownership doc §3.1 | Traceability matrix (deliverable 11); principle-scope checklist; change log per A01 Ownership doc §3.4 | Validation report: traceability ≥90% coverage; all 14 principles have quarterly review; change log complete and auditable; semantic versioning consistent | Traceability below 90% without documented reason; principle omitted from quarterly review; change log incomplete; version drift | Chief of Staff | Validation certificate; traceability matrix update; quarterly review summary per A01 Ownership doc §3.1 | Does not verify principle content accuracy; only checks coverage and cadence; principle content accuracy reviewed in annual reassessment (§3.2) |
| **Cost and usage monitoring** | Continuous; daily review; A01 Principle 10 | LLM token usage; cost per task; revenue attribution; MWK/USD conversion per A01 FAQs; guardrail: LLM cost ≤10% revenue (Malawi Focus Plan) | Cost monitoring dashboard: daily spend; LLM cost ratio; revenue attribution; guardrail compliance flag; per-market budget burn rate | Guardrail breach (LLM cost >10% revenue); budget overruns without documentation; FX risk unmonitored | CFO / VP Engineering | Cost monitoring report; guardrail compliance flag; monthly budget review; revenue attribution study (P10-G1 remediation if absent) | Does not prove financial compliance; only monitors against A01 guardrails; actual regulatory/financial compliance verified separately; does not cover non-LLM costs unless tracked |
| **Model and agent evaluation** | Post-deployment; A01 Principle 13; quarterly per A01 Ownership doc §3.2 | Model cards; inference logs; agent task records; carbon footprint; performance metrics | Evaluation report: model performance metrics; agent task success rates; carbon footprint per model month; bias monitoring metrics; post-deployment review lessons | Missing evaluation data; incomplete inference logs; carbon tracking gaps; bias monitoring not integrated (P6-G1, P7-G2, P13-G1 gaps) | ML engineer + QA lead | Evaluation results summary; bias monitoring dashboard (if integrated); carbon accounting record; post-deployment review notes per A01 Principle 13 | Does not prove model quality or freedom from bias; provides evidence only; automated evaluation cannot eliminate bias or guarantee security/ compliance (A01 Principle 13 §4 caveat) |

**Automation limits (per A01 philosophy)**: No automated test proves regulatory compliance, eliminates bias, or guarantees security. Automations provide evidence only; human legal, regulatory, security, and business approvals remain required at quality gates (Section 4). All automated checks are supplementary to, not substitutes for, human approval.

---

## 8. Technology and Geographic Adaptability

### 8.1 No Single-Technology Prescription
The standards do **not** prescribe a single:
- Cloud provider (AWS, Azure, GCP, on-prem, hybrid — per A01 Principle 12 Technology Independence).
- AI model provider (commercial, open-weight, edge — per A01 Principle 1 evaluation methodology).
- Hosting architecture (containerized, serverless, edge, hybrid — per A01 Principles 2, 14).
- Database platform (SQL, NoSQL, vector, document — per A01 Principle 4 interoperability).
- Integration technology (REST, gRPC, GraphQL, SMS/USSD, mobile-money APIs — per A01 Principle 2 deployable featureset).
- Connectivity assumption (broadband, 4G, 3G, 2G, offline-first — per A01 Principle 2 and A01 geo adaptation §1.2).

### 8.2 Portability, Interoperability, Security, and Maintainability Requirements
Where specific technologies are recommended (with rationale and alternatives documented), the following **mandatory engineering controls** apply:

| Control | Rationale | Alternatives |
|---|---|---|
| **Multi-provider LLM client abstraction** (A01 Principle 12) | Vendor lock-in avoidance; provider routing per deployment; cost-aware model selection | Open-weight models (self-hosted); multiple commercial providers; edge compute for connectivity resilience |
| **Feature-flag-per-jurisdiction architecture** (A01 geo adaptation §3.4) | Per-market regulatory, infrastructure, language support without code duplication | Hard-coded per-market builds; no adaptation (violates A01 §3 "Do not assume uniformity") |
| **Circuit breakers with exponential backoff + jitter** (A01 Principle 2) | Resilience across variable African infrastructure (3G/2G, 4+ hour outages) | Fixed retry intervals; no backoff (violates A01 §2-Practical Implementation); exponential without jitter (pattern not robust) |
| **TLS 1.3 (RFC 8446) for secure communications** (A01 Principle 6) | Standard secure transport; minimum for African network conditions | TLS 1.2 (deprecated for new deployments); no encryption (violates A01 Principle 6) |
| **Idempotent API operations** (A01 Principle 2) | Safe retries under intermittent connectivity | Non-idempotent operations (retry risk: data corruption); documented retry limitations only |
| **JSON Schema data validation** (A01 Principle 4) | Interoperability, open-standard data formats | Proprietary binary formats without documentation (violates A01 Principle 4 interoperability) |
| **WCAG 2.2 AA baseline** (A01 Principle 1) | Digital inclusion across economic strata; legal/ethical requirement | WCAG 2.1 A only (insufficient for African digital inclusion); no accessibility (violates A01 Principle 1) |

### 8.3 Mandatory vs. Deployment-Specific Distinctions
- **Mandatory engineering controls** (apply to all deployments, per A01 global principles): multi-provider abstraction, feature flags per jurisdiction, circuit breakers with backoff+jitter, TLS 1.3, idempotent operations, JSON Schema validation, WCAG 2.2 AA baseline.
- **Deployment-specific choices** (varied per market, per A01 geo adaptation §3): cloud provider; AI model; database platform; integration technology; connectivity assumptions; power backup solutions; language prioritization; payment APIs; currency budgeting.

**Distinction guideline**: If the requirement is derived from a globally competitive A01 principle (e.g., "design to highest appropriate standard"), it is mandatory. If the requirement is a deployment implementation choice (e.g., "use AWS us-east-1"), it is deployment-specific and must be documented with rationale per A01 §B-D and the Design Decision Framework.

### 8.4 Malawi, SADC, and Wider Africa Support
- **Malawi**: Chichewa support (essential); LLM cost ≤10% of revenue guardrail (Malawi Focus Plan); mobile-money APIs (Airtel Money, TNM Mpamba, PayChangu); power outage design for 4+ hours; Data Protection Act 2022 compliance; ~50 local AI/ML practitioners; diesel generator dependency acknowledged but carbon impact mitigated via Principle 14.
- **SADC**: Per-country regulatory assessment mandatory (do not assume regional harmonization); South Africa as more developed reference (POPIA, AI4SA framework, carbon tax); varying infrastructure, payment systems, and languages per country; do not assume South Africa parity with other SADC nations; mobile-money integration per-country research required.
- **Wider Africa**: Per-market assessment mandatory (no "one Africa" assumptions); 2,000+ languages require market-driven language support; AU Convention, OECD AI Principles, ISO/IEC standards applicable but national implementations vary; modular design with feature-flag-per-jurisdiction architecture supports Principle 9's approach; regional monitoring without assuming harmonization; local partnerships for regulatory/compliance/language validation; escalation path via Chief of Staff → Human CEO for unresolved questions.

**Key prohibitions**:
- Do not assume one country's requirements apply throughout the region.
- Do not generalize from single market data without per-market verification.
- Do not treat Africa as a uniform operating environment (54 countries, extreme diversity).
- Do not invent regulatory requirements; verify per deployment market.
- Do not present unverified legal interpretations as fact.

---

## 9. Required Templates and Supporting Assets

### 9.1 Repository Structure
All templates located in `docs/templates/engineering/`:

| Template | Description | Location |
|---|---|---|
| `adr-template.md` | Architecture decision record template | `docs/templates/engineering/adr-template.md` |
| `eng-requirements-dr.md` | Engineering requirements and design review template | `docs/templates/engineering/eng-requirements-dr.md` |
| `agent-permission-def.md` | Agent role and permission definitions template | `docs/templates/engineering/agent-permission-def.md` |
| `data-classflow.md` | Data classification and flow documentation template | `docs/templates/engineering/data-classflow.md` |
| `sec-threat-assess.md` | Security and threat assessment template | `docs/templates/engineering/sec-threat-assess.md` |
| `test-verify-plan.md` | Testing and verification plan template | `docs/templates/engineering/test-verify-plan.md` |
| `gate-checklist.md` | Quality gate checklist template (all 5 gates) | `docs/templates/engineering/gate-checklist.md` |
| `deploy-readiness.md` | Deployment readiness review template | `docs/templates/engineering/deploy-readiness.md` |
| `dev-deviation-request.md` | Engineering deviation request template | `docs/templates/engineering/dev-deviation-request.md` |
| `oper-handover.md` | Operational handover and monitoring template | `docs/templates/engineering/oper-handover.md` |
| `debt-progression.md` | Engineering debt and target-state progression template | `docs/templates/engineering/debt-progression.md` |
| `traceability-matrix.md` | Traceability matrix linking A01, A02, A03 | `docs/templates/engineering/traceability-matrix.md` |

### 9.2 ADR Template (draft)
```
# ADR-<NNN>: <Title>

*Status*: Proposed | Approved | Deprecated | Superseded
*Date*: YYYY-MM-DD
*Author*: <name/role>

## Context
*What is the problem being solved? What is the current situation? relevant A01 design principles: <#1-14>*

## Decision Drivers
*Forces acting on this decision. Relevant A01 principles with brief rationale.*

## Considered Options
| Option | Description | A01 Principle Compliance | Trade-offs |
|--------|-------------|-------------------------|-----------|
| A | ... | ... | ... |
| B | ... | ... | ... |
| C | ... | ... | ... |

## Decision
*Option selected.*

## Consequences
*What becomes easier/harder after this decision? A01 principle impacts?*

## Implementation
*Steps to implement. A01 Design Decision Framework mapping:*
- Design decision: [best-in-class target description per A01 §2.2]
- Deployment decision: [current readiness per A01 §3.1]
- Investment decision: [roadmap per A01 §3.2]

## References
*Related A01 principles, A02 readiness assessment elements, A03 engineering standards.*
```

### 9.3 Traceability Matrix Template (draft)
```
# Traceability Matrix: Africa-Ready AI Engineering Standards

| A01 Principle | A02 Readiness Req. | A03 Engineering Std. | Gate(s) | Verification Evidence | Owner | Status |
|---------------|-------------------|---------------------|---------|----------------------|-------|--------|
| 1. Digital Inclusion | HITL-Approved tier for pricing | Gate 1,3,5 checklists | G1+G3+G5 | Usability test report; cost benchmarking; user acceptance ≥80% | CDO | Complete |
| ... | ... | ... | ... | ... | ... | ... |
| 14. Environmental Sustainability | Reviewed for carbon thresholds | Gate 2,3,4,5 requirements | G2+G3+G4+G5 | Model carbon tracking; energy tracking; green coding checklist | VP Engineering | In progress (P14-G1, G2 remediation) |
```

### 9.4 Deviation Request Template (draft)
```
# Engineering Deviation Request

## Original Target Requirement
A01 Principle: <1-14>
Design Decision: [best-in-class target per A01 §2.2]

## Proposed Implementation
[Description of what will be deployed instead]

## Reason for Deviation
[Evidence-based rationale; not assumed]

## Supporting Evidence
[Infrastructure data, connectivity measurements, cost profiling, regulatory assessment]

## Technical and Business Trade-offs
[Quantified where possible; A01 risk/mitigation format]

## Security and Operational Implications
[Explicit assessment per A01 Principle 6, 2]

## Residual Risks
[Likelihood/Impact; A01 format]

## Mitigation Measures
[A01-aligned mitigations]

## Responsible Owner
[Per A01 Ownership doc §1]

## Approval Authority
[Per A01 five-tier model; environment-aware tier for affected principle]

## Cost and Dependencies
[Investment decision per A01 §3.2: required investments, dependencies, roadmap, success criteria]

## Conditions for Reassessment
[12-month rule per A01 §7 Progression Pathway Principle]

## Route and Timeline to Target Architecture
[A01 Design Decision Framework investment decision roadmap: milestones, timelines, ownership, success criteria]
```

---

## 10. Deliverables

### 10.1 Complete LightSpeed Africa-Ready AI Engineering Standards
`docs/aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` — the document you are reading.

### 10.2 Engineering Lifecycle Implementation Guide
`docs/aisra/ENGINEERING_LIFECYCLE_IMPLEMENTATION_GUIDE.md` — abridged version of Section 3 ( Discovery through Operations) with role-action guidelines and checklists for each lifecycle stage.

### 10.3 Quality Gate and Approval Framework
`docs/aisra/QUALITY_GATE_AND_APPROVAL_FRAMEWORK.md` — detailed gate specifications (entry criteria, evidence, responsible roles, approval authority, pass/fail conditions, documentation) as summarized in Section 4, plus the five-gate progression flow diagram.

### 10.4 Agent Engineering and Permission Standards
`docs/aisra/AGENT_ENGINEERING_AND_PERMISSION_STANDARDS.md` — agent role definitions, explicit permission sets, five-tier approval integration, seven-tool sandbox gating, task queue jurisdiction awareness, per the integration table in Section 6.

### 10.5 Architecture Decision Record Template
`docs/templates/engineering/adr-template.md` — as described in Section 9.2, with A01 Design Decision Framework mapping.

### 10.6 Security and Testing Requirements
`docs/aisra/SECURITY_AND_TESTING_REQUIREMENTS.md` — consolidated security (Section 4F) and testing (Section 4F) requirements across all lifecycle stages, with automation opportunities (Section 7) and technology/geographic adaptability (Section 8).

### 10.7 Deployment and Operations Standards
`docs/aisra/DEPLOYMENT_AND_OPERATIONS_STANDARDS.md` — detailed operational requirements (Section 3G) with checklist, monitoring specifications, incident response, cost management, and periodic reassessment protocols.

### 10.8 Engineering Deviation Management Process
`docs/aisra/ENGINEERING_DEVIATION_MANAGEMENT.md` — formal deviation process (Section 5) with template, type distinctions (temporary/permanent/unacceptable/unresolved), 12-month escalation rule, and change log integration.

### 10.9 Agent Instruction Integration Plan
`docs/aisra/AGENT_INSTRUCTION_INTEGRATION_PLAN.md` — how the engineering standards integrate into agent working instructions, with the integration table (Section 6.2), the operating-standards.md pointer, and the `templates/agents/agent.md.j2` Shared Standards section amendment.

### 10.10 Engineering Automation Implementation Plan
`docs/aisra/ENGINEERING_AUTOMATION_IMPLEMENTATION_PLAN.md` — for each automation in Section 7: purpose, trigger, inputs, expected output, failure conditions, responsible owner, evidence generated, limitations. Includes prioritization roadmap (P0–P3 per A01 gaps analysis priority matrix) and implementation ownership.

### 10.11 Traceability Matrix Linking Assignments 01, 02, and 03
`docs/aisra/TRACEABILITY_MATRIX_ASSIGNMENTS_01_02_03.md` — the complete 14-principle traceability mapping (deliverable 11 from A01, adapted to include A03 engineering standards + verification evidence). Explicitly shows for each principle: the A01 design decision, the A02 readiness requirement (inferred from existing governance), the A03 engineering standard, the quality gates that validate it, and the verification evidence format.

### 10.12 Implementation and Verification Report
`docs/aisra/IMPLEMENTATION_AND_VERIFICATION_REPORT.md` — Stage 3 and Stage 4 results (per execution protocol): actual test/lint/build command output; quality gate verification results; independent technical and security review findings; consistency verification across all three institutional assets (A01, A02-as-represented, A03); Best-in-Class First philosophy verification; unresolved issues and limitations; exact files changed with evidence; "local only" or "unverified" where appropriate per AGENTS.md §2 ("Done" means verified in target environment/CI, otherwise "local only" or "unverified").

---

## 11. Execution Protocol Compliance

### Stage 1: Discovery ✅ COMPLETE
- Inspected A01 and A02 foundations (7 design principle files + existing governance).
- Inspected active repository, existing architecture, agent instructions, and engineering workflows.
- Identified existing standards, duplication, and gaps.
- Proposed document structure, canonical locations, implementation plan, and required changes.
- **STOPPED for approval** (per protocol).

### Stage 2: Development ⬜ PENDING APPROVAL
Proceed only after explicit approval:
- Develop engineering standards and templates (as drafted above).
- Establish traceability to A01 and A02 (deliverable 11).
- Integrate approved requirements into agent instructions (deliverable 9).
- Implement only approved automation and quality gates.

### Stage 3: Verification ⬜ PENDING
Run applicable checks, including:
- Tests (pytest, ruff, mypy, bandit — per `.pre-commit-config.yaml`).
- Linting.
- Type checking.
- Build validation (`npm run build`, `tsc --noEmit`).
- Security and permissions checks.
- Documentation validation.
- Quality gate verification (actual gate execution, not just checklist completion).
- Report actual results. Do not claim checks passed unless executed successfully.

### Stage 4: Final Review ⬜ PENDING
- Conduct independent technical and security review.
- Verify consistency across all three institutional assets (A01, A02-as-represented, A03).
- Verify the Best-in-Class First philosophy (no downgrading target architecture for temporary constraints without documented investment path).
- Identify unresolved issues and limitations.
- Present exact files changed and evidence of verification.

### Restrictions (per AGENTS.md & assignment brief)
- Do not redefine A01 or A02.
- Do not introduce unrelated refactoring.
- Do not downgrade target architecture simply because of current environmental constraints (A01 §1 philosophy).
- Do not create hidden technical debt or undocumented compromises (A01 §5 Progression Pathway Principle; Section 5 of this doc).
- Do not modify production systems without authorization.
- Do not commit, push, merge, or deploy without explicit authorization.
- Do not implement changes outside approved scope.

**Success criterion**: LightSpeed has a repeatable engineering framework that translates its institutional design principles and readiness assessments into demonstrable technical requirements, quality controls, and operational standards while preserving globally competitive solution ambition (A01 governing philosophy).

---

## 12. Conclusion

The LightSpeed Africa-Ready AI Engineering Standards establish how engineers design, validate, secure, deploy, monitor, and maintain AI solutions across Malawi, SADC, and wider African markets. By adopting the A01 Mandatory Design Decision Framework (design → deployment → investment) as the structural foundation, and by operating through the five mandatory quality gates with documented entry criteria, evidence, responsible roles, and approval authorities, engineering teams can pursue globally competitive solutions while rigorously engineering for the actual deployment environment.

The Best-in-Class First philosophy ensures that temporary infrastructure, budget, or connectivity constraints never become permanent architectural limitations without justified investment pathways. The five-tier approval model, environment-aware tier assignments, and the Design Decision Framework's three-decision structure (target, deployable, investment) ensure that every material engineering decision is traceable, accountable, and reversible where feasible.

All 12 deliverables are designed for integration into the existing LightSpeed ecosystem: referenced (not duplicated) from `../operating-standards.md` by agent cards; templated for reuse across engagements; and grounded in the institutional assets (A01 design principles, A02 readiness governance, HAOMTGV framework, five-tier approval, seven-tool sandbox, task queue orchestration, audit logs, review cadence).

*This document version 1.0 is the A03 deliverable. Future versions will follow semantic versioning (1.1, 2.0) per A01 Ownership doc §3.4, with quarterly review cadence per A01 §3.1 and annual reassessment per §3.2.*
