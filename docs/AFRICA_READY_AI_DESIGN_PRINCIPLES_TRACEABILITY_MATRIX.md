# Africa-Ready AI Design Principles: Principle-to-Engineering Traceability Matrix

*Mapping of all 14 principles to LightSpeed's existing architectural components*

**Document Version**: 1.0
**Date**: 2026-12-16

---

## Overview

This matrix traces each of the 14 Africa-Ready AI Design Principles to LightSpeed's existing architectural components: HAOMTGV orchestration layers, five-tier approval model tiers, agent registry roles, seven-tool sandbox permissions, task queue orchestration requirements, and audit log requirements. Gaps—where existing infrastructure does not yet support the principle's requirements—are explicitly identified.

---

## Principle-by-Principle Traceability

### Principle 1: Digital Inclusion and Affordability

| Component | Mapping | Gap Status |
|-----------|---------|------------|
| **HAOMTGV Layers** | Value (accessible outcomes), Human (inclusive design authority) | ✅ Mapped |
| **Five-Tier Approval** | Autonomous for UI/configuration changes; HITL-Approved for pricing model changes | ✅ Mapped |
| **Agent Registry Roles** | Product Designer, QA Lead (accessibility testing) | ✅ Mapped |
| **Seven-Tool Sandbox** | read, edit (for UI config); task (operator workflows) — no bash for non-technical operators | ✅ Mapped |
| **Task Queue Orchestration** | Idempotent task execution for operator workflows; inbox.json supports this | ✅ Mapped |
| **Audit Log Requirements** | Log user interactions for accessibility issue tracking; not yet implemented | ⚠️ Gap: accessibility issue logging not in scope |

---

### Principle 2: Infrastructure and Connectivity Resilience

| Component | Mapping | Gap Status |
|-----------|---------|------------|
| **HAOMTGV Layers** | Orchestration (circuit breakers, retry logic), Tools (network-dependent tools) | ✅ Mapped |
| **Five-Tier Approval** | HITL-Approved for circuit breaker configuration changes | ✅ Mapped |
| **Agent Registry Roles** | DevOps Lead, Platform Reliability Engineer | ✅ Mapped |
| **Seven-Tool Sandbox** | bash (infrastructure debugging), grep (log analysis), circuit breaker config via edit | ✅ Mapped |
| **Task Queue Orchestration** | Durable task queue with retry; dead-letter handling (GAP-001, GAP-008) | ✅ Mapped |
| **Audit Log Requirements** | Connectivity event logging with timestamps; partially supported | ⚠️ Gap: connectivity event logging not systematically implemented |

---

### Principle 3: Data Sovereignty, Privacy, and Protection

| Component | Mapping | Gap Status |
|-----------|---------|------------|
| **HAOMTGV Layers** | Governance (jurisdiction-aware data routing, provenance), Memory (sovereignty-compliant storage) | ✅ Mapped (extended) |
| **Five-Tier Approval** | HITL-Approved for cross-border data transfers; Autonomous for within-region data processing | ✅ Mapped |
| **Agent Registry Roles** | CISO, Data Privacy Officer, Legal Owner | ✅ Mapped |
| **Seven-Tool Sandbox** | grep (policy documentation inspection), edit (consent framework changes), webfetch (regulatory research) — webfetch requires elevated permission | ✅ Mapped (with permission gating) |
| **Task Queue Orchestration** | Jurisdiction-aware task routing **NOT YET IMPLEMENTED** | ❌ Gap: task jurisdiction awareness not in inbox.json; requires orchestration layer enhancement |
| **Audit Log Requirements** | Complete data provenance logs (origin, transformations, transfers); partially supported | ⚠️ Gap: provenance logging exists for some data flows but not comprehensively; requires standardization |

---

### Principle 4: Data Quality, Interoperability, and Accessibility

| Component | Mapping | Gap Status |
|-----------|---------|------------|
| **HAOMTGV Layers** | Agents (data validation), Orchestration (ETL pipelines) | ✅ Mapped |
| **Five-Tier Approval** | Reviewed for schema changes; Autonomous for minor format adjustments | ✅ Mapped |
| **Agent Registry Roles** | Chief Data Officer, Data Engineer, QA Lead | ✅ Mapped |
| **Seven-Tool Sandbox** | grep (schema documentation), list (data element inventory), read (validation results) | ✅ Mapped |
| **Task Queue Orchestration** | Task-based data validation pipelines; idempotent data transformation supported | ✅ Mapped |
| **Audit Log Requirements** | Data quality metric tracking; not yet implemented | ⚠️ Gap: data quality dashboards and metric tracking not integrated with audit system |

---

### Principle 5: Local Languages and Cultural Relevance

| Component | Mapping | Gap Status |
|-----------|---------|------------|
| **HAOMTGV Layers** | Human (language requirements definition), Agents (multilingual support) | ✅ Mapped |
| **Five-Tier Approval** | Reviewed for language selection; HITL-Approved for code-switching model decisions | ✅ Mapped |
| **Agent Registry Roles** | Community Ecosystem Builder, ML Engineer | ✅ Mapped |
| **Seven-Tool Sandbox** | read (language data), edit (language config), task (model evaluation) | ✅ Mapped |
| **Task Queue Orchestration** | Task-based language processing pipelines; durable context across steps | ✅ Mapped |
| **Audit Log Requirements** | Language usage analytics; not yet implemented | ⚠️ Gap: language usage tracking not in scope; requires new logging categories |

---

### Principle 6: Cybersecurity and AI-Specific Threat Protection

| Component | Mapping | Gap Status |
|-----------|---------|------------|
| **HAOMTGV Layers** | Governance (security policies), Tools (security-focused tools) | ✅ Mapped |
| **Five-Tier Approval** | HITL-Approved for security threshold settings; Autonomous for routine monitoring | ✅ Mapped |
| **Agent Registry Roles** | CISO, AI Security Specialist, Security Architect | ✅ Mapped |
| **Seven-Tool Sandbox** | bash (threat analysis), grep (log inspection), webfetch (threat intelligence)—webfetch permission gated by HITL | ✅ Mapped (with permission gating) |
| **Task Queue Orchestration** | Security task lifecycle with audit logging (GAP-003 integrates 5-tier rules into ToolRunner) | ✅ Mapped |
| **Audit Log Requirements** | Complete audit trails of all model interactions (immutable timestamps); supported via GAP-003 | ✅ Mapped |

---

### Principle 7: Fairness, Bias, and Non-Discrimination

| Component | Mapping | Gap Status |
|-----------|---------|------------|
| **HAOMTGV Layers** | Governance (bias audits), Human (human review at HITL gates) | ✅ Mapped |
| **Five-Tier Approval** | HITL-Approved for bias audit outcomes; Autonomous for routine model monitoring | ✅ Mapped |
| **Agent Registry Roles** | AI Safety Lead, AI Ethics Board Chair, Chief Data Officer | ✅ Mapped |
| **Seven-Tool Sandbox** | grep (bias metric data), list (protected group catalog), read (audit results) | ✅ Mapped |
| **Task Queue Orchestration** | Bias monitoring tasks with durable tracking **PARTIALLY SUPPORTED** | ⚠️ Gap: bias monitoring dashboards exist but not integrated with task queue; requires orchestration enhancement |
| **Audit Log Requirements** | Failure/biased outcome logging with user context; not yet implemented | ❌ Gap: biased outcome logging not in current audit schema; requires new logging categories and post-mortem workflow |

---

### Principle 8: Human Capacity and Institutional Readiness

| Component | Mapping | Gap Status |
|-----------|---------|------------|
| **HAOMTGV Layers** | Human (operator training, HITL design), Agents (human-AI collaboration) | ✅ Mapped |
| **Five-Tier Approval** | Reviewed for training material approval; Autonomous for routine operator tasks | ✅ Mapped |
| **Agent Registry Roles** | COO, HR Owner, QA Lead | ✅ Mapped |
| **Seven-Tool Sandbox** | edit (SOP/Ops doc changes), task (operator workflows), read (training completion) | ✅ Mapped |
| **Task Queue Orchestration** | Task assignment based on operator capability; durable handover records | ✅ Mapped |
| **Audit Log Requirements** | Operator training completion records; partially supported | ⚠️ Gap: training completion logging not systematized across all deployments |

---

### Principle 9: Regulatory Compliance and Regional Coordination

| Component | Mapping | Gap Status |
|-----------|---------|------------|
| **HAOMTGV Layers** | Governance (compliance matrices, regulatory engagement) | ✅ Mapped (extended) |
| **Five-Tier Approval** | HITL-Approved for compliance sign-offs; Snoozed for deferred regulatory updates | ✅ Mapped |
| **Agent Registry Roles** | Legal Owner, CISO, Market Analyst | ✅ Mapped |
| **Seven-Tool Sandbox** | grep (regulatory documentation), webfetch (regulatory research—HITL gated), edit (compliance matrix updates) | ✅ Mapped (with permission gating) |
| **Task Queue Orchestration** | Compliance task audit trails for regulatory reporting **PARTIALLY SUPPORTED** | ⚠️ Gap: compliance logging not integrated with inbox.json; requires orchestration layer enhancement |
| **Audit Log Requirements** | Compliance audit trails per jurisdiction; not yet implemented | ❌ Gap: jurisdictional compliance logging not in current schema; requires new categories and per-market configuration |

---

### Principle 10: Financial Sustainability and Measurable Value

| Component | Mapping | Gap Status |
|-----------|---------|------------|
| **HAOMTGV Layers** | Value (cost tracking, revenue attribution) | ✅ Mapped |
| **Five-Tier Approval** | Autonomous for budget adjustments within thresholds; HITL-Approved for threshold changes | ✅ Mapped |
| **Agent Registry Roles** | CFO, VP Engineering, Market Analyst | ✅ Mapped |
| **Seven-Tool Sandbox** | read (cost data), edit (budget config), task (financial reporting) | ✅ Mapped |
| **Task Queue Orchestration** | Cost-tracking tasks; durable billing and revenue attribution records | ✅ Mapped |
| **Audit Log Requirements** | AI cost tracking and financial reporting; supported via CFO integration | ✅ Mapped |

---

### Principle 11: Workforce Transition and Organisational Change

| Component | Mapping | Gap Status |
|-----------|---------|------------|
| **HAOMTGV Layers** | Human (retraining pathways, change management), Agents (human-AI collaboration) | ✅ Mapped |
| **Five-Tier Approval** | Reviewed for change management plan approval; HITL-Approved for significant workforce impact assessments | ✅ Mapped |
| **Agent Registry Roles** | COO, HR Owner, Legal Owner | ✅ Mapped |
| **Seven-Tool Sandbox** | edit (change playbook SOPs), task (feedback channel operations), read (employee surveys) | ✅ Mapped |
| **Task Queue Orchestration** | Task-based transition tracking; durable handover records between operators | ✅ Mapped |
| **Audit Log Requirements** | Workforce impact measurement data; not yet implemented | ⚠️ Gap: pre/post AI deployment workforce metrics not systematically logged; requires new survey/logging infrastructure |

---

### Principle 12: Technology Independence and Avoidance of Vendor Lock-In

| Component | Mapping | Gap Status |
|-----------|---------|------------|
| **HAOMTGV Layers** | Tools (multi-provider LLM client), Orchestration (provider routing) | ✅ Mapped |
| **Five-Tier Approval** | Autonomous for model selection within cost/quality thresholds; HITL-Approved for provider onboarding/offboarding | ✅ Mapped |
| **Agent Registry Roles** | LLM Platform Owner, VP Engineering, Registry Owner | ✅ Mapped |
| **Seven-Tool Sandbox** | bash (provider configuration), grep (dependency documentation), webfetch (new provider evaluation—HITL gated) | ✅ Mapped |
| **Task Queue Orchestration** | Provider-agnostic task descriptions; provider routing managed by llm_platform_owner | ✅ Mapped |
| **Audit Log Requirements** | Model version and provider change logging; supported | ✅ Mapped |

---

### Principle 13: Responsible Deployment and Learning from Failure

| Component | Mapping | Gap Status |
|-----------|---------|------------|
| **HAOMTGV Layers** | Orchestration (observability, circuit breakers), Memory (failure learning) | ✅ Mapped |
| **Five-Tier Approval** | HITL-Approved for significant failure investigations; Autonomous for routine monitoring and self-healing | ✅ Mapped |
| **Agent Registry Roles** | Orchestration Owner, QA Lead, AI Safety Lead | ✅ Mapped |
| **Seven-Tool Sandbox** | bash (failure analysis), grep (log inspection), list (post-mortem action items) | ✅ Mapped |
| **Task Queue Orchestration** | Failure logging, post-mortem records, continuous improvement pipeline **SUPPORTED** | ✅ Mapped |
| **Audit Log Requirements** | Failure logs with complete context (model version, input, output, user, timestamp, failure mode); supported | ✅ Mapped |

---

### Principle 14: Environmental and Resource Sustainability

| Component | Mapping | Gap Status |
|-----------|---------|------------|
| **HAOMTGV Layers** | Value (energy tracking, carbon reporting), Tools (optimization) | ✅ Mapped (extended) |
| **Five-Tier Approval** | Reviewed for carbon threshold changes; Autonomous for routine optimization | ✅ Mapped |
| **Agent Registry Roles** | VP Engineering, CFO, ML Engineer | ✅ Mapped |
| **Seven-Tool Sandbox** | read (energy metrics), edit (green coding standards), task (optimization workflows) | ✅ Mapped |
| **Task Queue Orchestration** | Energy tracking tasks; carbon accounting records **PARTIALLY SUPPORTED** | ⚠️ Gap: energy tracking not integrated with inbox.json; requires orchestration layer enhancement |
| **Audit Log Requirements** | Carbon footprint tracking per model; not yet implemented | ❌ Gap: model carbon tracking not in current audit schema; requires new logging categories and integration with environmental reporting |

---

## Summary of Gaps

| Gap Category | Principles Affected | Nature of Gap | Recommended Remediation |
|--------------|--------------------|---------------|----------------------|
| **Task queue jurisdiction awareness** | Principle 3 | inbox.json lacks jurisdiction-aware routing | Enhance orchestration layer with per-task jurisdiction metadata |
| **Bias monitoring integration** | Principle 7 | Bias dashboards exist but not task-queue-integrated | Integrate bias monitoring metrics into orchestration layer |
| **Compliance logging** | Principles 3, 9 | Jurisdictional compliance event logging not in audit schema | Add jurisdictional categories to audit log model; per-market configuration |
| **Bias outcome logging** | Principle 7 | Biased outcome logging not in current schema | Add biased outcome categories; integrate with post-mortem workflow |
| **Training completion logging** | Principle 8 | Training completion not systematized | Implement systematic training record model; link to operator records |
| **Compliance task audit trails** | Principle 9 | Not integrated with inbox.json | Enhance task model with compliance metadata fields |
| **Energy tracking** | Principle 14 | Not integrated with inbox.json | Add energy/metadata fields to task model; connect to carbon reporting |
| **Model carbon tracking** | Principle 14 | Not in current audit schema | Add carbon footprint fields to model cards; integrate with environmental reporting |
| **Accessibility issue logging** | Principle 1 | Not in scope | Add accessibility issue logging categories; link to QA workflows |
| **Pre/post workforce metrics** | Principle 11 | Not systematically logged | Implement survey/logging infrastructure; integrate with HR systems |

---

## Matrix Key

- ✅ **Mapped**: Existing infrastructure supports the principle's requirements
- ⚠️ **Partial**: Existing infrastructure supports some but not all requirements; enhancement needed
- ❌ **Gap**: Existing infrastructure does not support the requirement; orchestration or model enhancement needed

*All gap assessments are based on the current codebase state as of 2026-12-16. Gaps represent enhancements, not fundamental incompatibilities.*
