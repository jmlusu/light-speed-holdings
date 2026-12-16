# Africa-Ready AI Design Principles: Identified Gaps Analysis

*Comprehensive gap analysis of existing LightSpeed architecture and documentation relative to the 14 design principles*

**Document Version**: 1.0
**Date**: 2026-12-16

---

## 1. Introduction

This document catalogs all identified gaps between the 14 Africa-Ready AI Design Principles and existing LightSpeed architecture and documentation. Gaps are categorized by principle and by type: architectural enhancements (orchestration/model changes), documentation gaps, and coordination gaps. No fundamental incompatibilities exist; all gaps represent enhancements or additions to existing infrastructure.

---

## 2. Gap Taxonomy

| Code | Category | Description |
|------|----------|-------------|
| **A** | Architectural Enhancement | Requires changes to orchestration layer, models, or core infrastructure |
| **B** | Documentation Gap | Existing documentation incomplete or inconsistent; needs update or addition |
| **C** | Coordination Gap | Cross-departmental RACI not explicitly defined in registry; requires coordination protocol |
| **D** | Permission Gap | Seven-tool sandbox permissions need adjustment or gating for principle requirements |
| **E** | Task Queue Gap | inbox.json or orchestration layer lacks required metadata or workflow support |

---

## 3. Principle-Specific Gap Catalog

### Principle 1: Digital Inclusion and Affordability

| Gap ID | Type | Description | Impact | Remediation |
|--------|------|-------------|--------|-------------|
| P1-G1 | B | Accessibility issue logging not in scope; no systematic tracking of accessibility defects | Low | Add accessibility issue logging categories; link to QA workflows |
| P1-G2 | D | No bash access for non-technical operators (intentional security measure) | None (by design) | Maintain by design; UI configuration via edit/task only |

---

### Principle 2: Infrastructure and Connectivity Resilience

| Gap ID | Type | Description | Impact | Remediation |
|--------|------|-------------|--------|-------------|
| P2-G1 | A | Connectivity event logging not systematically implemented | Medium | Implement connectivity event logging with timestamps as part of observability stack |
| P2-G2 | A | Exponential backoff/jitter parameters not configurable per deployment | Medium | Add feature flags for backoff parameters per deployment market |
| P2-G3 | B | Idempotency guarantees not documented per API operation | Low | Document idempotency guarantees in API specifications |

---

### Principle 3: Data Sovereignty, Privacy, and Protection

| Gap ID | Type | Description | Impact | Remediation |
|--------|------|-------------|--------|-------------|
| P3-G1 | A | Task jurisdiction awareness **NOT YET IMPLEMENTED** in inbox.json | High | Enhance orchestration layer with per-task jurisdiction metadata; enable jurisdiction-aware task routing |
| P3-G2 | A | Data provenance logging not comprehensive; exists for some flows but not standardized | High | Standardize provenance logging schema; implement across all data transformation points |
| P3-G3 | C | Cross-departmental RACI for data sovereignty not explicitly defined | Medium | Define CISO, Data Privacy Officer, Legal Owner coordination protocol; add to registry coordination section |
| P3-G4 | B | Consent framework documentation partial; not all data collection events have documented granular consent | Medium | Complete consent framework documentation; ensure 100% coverage of data collection events |

---

### Principle 4: Data Quality, Interoperability, and Accessibility

| Gap ID | Type | Description | Impact | Remediation |
|--------|------|-------------|--------|-------------|
| P4-G1 | B | Data quality dashboards and metric tracking not integrated with audit system | Low | Integrate data quality metrics into audit log model; enable metric tracking over time |
| P4-G2 | B | UTF-8 encoding issue tracking not systematized | Low | Add encoding issue logging to audit system; track resolution |

---

### Principle 5: Local Languages and Cultural Relevance

| Gap ID | Type | Description | Impact | Remediation |
|--------|------|-------------|--------|-------------|
| P5-G1 | B | Language usage analytics not in scope | Low | Add language usage analytics categories; track per-language adoption and quality metrics |
| P5-G2 | C | No formal cultural review process documented for market adaptations | Medium | Document cultural review process; establish advisor engagement protocol; compensate contributors fairly |

---

### Principle 6: Cybersecurity and AI-Specific Threat Protection

| Gap ID | Type | Description | Impact | Remediation |
|--------|------|-------------|--------|-------------|
| P6-G1 | A | Bias monitoring dashboards exist but not integrated with task queue | Medium | Integrate bias monitoring metrics into orchestration layer; enable task-based bias alert workflows |
| P6-G2 | C | 5-tier approval rules not fully integrated into ToolRunner (GAP-003 partially implemented) | Medium | Complete GAP-003: integrate 5-tier approval rules into ToolRunner for all security-sensitive tool operations |
| P6-G2 | C | AI-specific incident response playbooks not formally documented | Medium | Document AI-specific incident response playbooks: model compromise, prompt injection containment, data poisoning detection |

---

### Principle 7: Fairness, Bias, and Non-Discrimination

| Gap ID | Type | Description | Impact | Remediation |
|--------|------|-------------|--------|-------------|
| P7-G1 | A | Bias monitoring dashboards exist but not task-queue-integrated | Medium | Integrate bias monitoring metrics into orchestration layer; enable task-based bias alert workflows |
| P7-G2 | A | Biased outcome logging not in current audit schema | High | Add biased outcome logging categories; integrate with post-mortem workflow; track investigation and resolution |
| P7-G3 | C | Cross-departmental RACI for bias assessment not defined | Medium | Define AI Safety Lead, AI Ethics Board Chair, Chief Data Officer coordination protocol; add to registry |
| P7-G4 | B | Ground truth collection for bias assessment not systematized | Low | Establish ground truth collection protocol; partner with local organizations for validation |

---

### Principle 8: Human Capacity and Institutional Readiness

| Gap ID | Type | Description | Impact | Remediation |
|--------|------|-------------|--------|-------------|
| P8-G1 | B | Training completion logging not systematized across all deployments | Low | Implement systematic training record model; link to operator records; track completion rates |
| P8-G2 | C | HITL checkpoint evaluation time not benchmarked across deployments | Low | Benchmark time-to-approval; document per-deployment metrics; optimize checkpoint criteria |
| P8-G3 | SOP/operator documentation not available in local languages for all deployments | Medium | Develop training materials in Chichewa (Malawi) and other market languages; prioritize based on deployment |

---

### Principle 9: Regulatory Compliance and Regional Coordination

| Gap ID | Type | Description | Impact | Remediation |
|--------|------|-------------|--------|-------------|
| P9-G1 | A | Jurisdictional compliance event logging not in audit schema | High | Add jurisdictional categories to audit log model; enable per-market compliance logging; configure per-deployment |
| P9-G2 | A | Compliance task audit trails not integrated with inbox.json | Medium | Enhance task model with compliance metadata fields; enable compliance task tracking |
| P9-G3 | C | Cross-departmental RACI for compliance not defined | Medium | Define Legal Owner, CISO, Market Analyst coordination protocol; add to registry coordination section |
| P9-G4 | B | Regulatory update monitoring cadence not defined | Low | Subscribe to regulatory update services; establish quarterly legal review cadence; budget for compliance adaptation |

---

### Principle 10: Financial Sustainability and Measurable Value

| Gap ID | Type | Description | Impact | Remediation |
|--------|------|-------------|--------|-------------|
| P10-G1 | B | Revenue attribution: statistically significant correlation not yet verified against actual deployments | Medium | Implement controlled before-after studies; statistical significance testing; publish results transparently |
| P10-G2 | C | Cost per task per market not documented | Low | Document cost per task per market; enable pricing and sustainability analysis; integrate with financial reporting |

---

### Principle 11: Workforce Transition and Organisational Change

| Gap ID | Type | Description | Impact | Remediation |
|--------|------|-------------|--------|-------------|
| P11-G1 | A | Pre/post AI deployment workforce metrics not systematically logged | High | Implement survey/logging infrastructure; track productivity, job satisfaction, skill development pre/post; publish results |
| P11-G2 | C | Gender impact assessment not mandatory step in deployment | Medium | Mandate gender impact evaluation; mitigate adverse effects; track women's participation in AI design |
| P11-G3 | B | Knowledge preservation: ethnographic documentation not consistent before deployment | Medium | Establish ethnographic documentation protocol before AI deployment; partner with cultural institutions; archive accessibly |

---

### Principle 12: Technology Independence and Vendor Lock-In

| Gap ID | Type | Description | Impact | Remediation |
|--------|------|-------------|--------|-------------|
| P12-G1 | A | Provider routing not yet task-queue-integrated | Medium | Integrate provider routing decisions into task lifecycle; log and alert on routing decisions |
| P12-G2 | B | Technology independence audit not performed quarterly | Low | Implement quarterly audit: document all dependencies; assess exit paths; prioritize remediation |

---

### Principle 13: Responsible Deployment and Learning from Failure

| Gap ID | Type | Description | Impact | Remediation |
|--------|------|-------------|--------|-------------|
| P13-G1 | B | Post-deployment review: completed for 100% of deployments but lessons not shared across deployments | Medium | Establish internal knowledge base; share lessons learned across deployments; Pharos-style thought leadership pattern |
| P13-G2 | C | Blameless post-mortems: conducted for significant failures but personal blame suppression not tracked | Low | Implement blame suppression tracking; document that post-mortems are truly blameless; measure action item completion |

---

### Principle 14: Environmental and Resource Sustainability

| Gap ID | Type | Description | Impact | Remediation |
|--------|------|-------------|--------|-------------|
| P14-G1 | A | Energy tracking: training and inference CO2e recorded for ≤90% of model months | High | Complete energy tracking for all model months; integrate with model cards and inference logging |
| P14-G2 | A | Model carbon footprint not in current audit schema | High | Add carbon footprint fields to model cards; integrate with environmental reporting; track Scope 2 (purchased energy) emissions |
| P14-G3 | B | Green coding practices: not included in code review checklists | Low | Add energy efficiency checks to code review checklists; confirm no memory leaks or resource leaks |
| P14-G4 | B | Model decommissioning plan: formal process not operational | Medium | Implement formal model retirement process; secure data deletion; infrastructure reclamation; document carbon savings from decommissioning |

---

## 4. Cross-Cutting Gaps

| Gap ID | Principles Affected | Description | Impact | Remediation Priority |
|--------|---------------------|-------------|--------|-------------------|
| P-CG1 | 3, 9, 13 | Task queue (inbox.json) lacks required metadata fields for jurisdiction awareness, compliance tracking, and failure logging | High | Enhance task model with metadata fields; orchestration layer updates |
| P-CG2 | 6, 7, 13 | Bias/adverse outcome logging not systematically integrated across principles | High | Unified logging schema for bias/adverse outcomes; shared post-mortem workflow |
| P-CG3 | 8, 11 | Training completion and workforce metric logging not systematized across principles | Medium | Systematic training record model; workforce metric survey infrastructure |
| P-CG4 | 2, 10, 14 | Cost/energy tracking metadata not consistent across principles | Medium | Standardize cost/energy metadata fields across all principle implementations |
| P-CG5 | 3, 9, 12 | Cross-departmental RACI coordination gaps for data sovereignty, compliance, and technology independence | Medium | Define coordination protocols in registry; establish regular coordination meetings; document decision rights |

---

## 5. Remediation Priority Matrix

| Priority | Scope | Principles | Effort | Impact if Unaddressed |
|----------|-------|------------|--------|---------------------|
| **P0** | Critical (blocks deployment) | P3-G1, P7-G2, P14-G2, P11-G1 | High | Deployment risk; compliance violations; unreported bias; unmeasured carbon |
| **P1** | High (significant enhancement) | P2-G1, P3-G2, P6-G2, P9-G1, P10-G1, P12-G1 | Medium-High | Suboptimal operation; missed optimization; security gaps; compliance drift |
| **P2** | Medium (desirable) | P1-G1, P4-G1, P5-G2, P8-G1, P13-G1, P14-G1, P14-G3, P14-G4 | Medium | Accumulating technical debt; reduced quality; inconsistent practices |
| **P3** | Low (nice-to-have) | P2-G2, P3-G3, P4-G2, P5-G1, P6-G1, P8-G2, P9-G2, P9-G3, P11-G2, P11-G3, P12-G2 | Low | Technically functional but suboptimal; accumulating documentation gaps |

*P0 gaps must be addressed before any new African deployment. P1 gaps should be addressed within 2 quarters. P2 gaps within 4 quarters. P3 gaps addressed as resources permit.*

---

## 6. Remediation Roadmap (12-Month View)

| Quarter | Gaps Addressed | Key Deliverables |
|---------|---------------|------------------|
| **Q1** | P3-G1 (task jurisdiction awareness), P7-G2 (biased outcome logging), P14-G2 (model carbon footprint), P11-G1 (workforce metrics logging) | - Enhanced orchestration layer with jurisdiction metadata<br>- Updated audit log schema with biased outcome categories<br>- Model carbon footprint tracking implemented<br>- Workforce metric logging infrastructure |
| **Q2** | P2-G1 (connectivity event logging), P6-G2 (AI incident response playbooks), P9-G1 (jurisdictional compliance logging), P12-G1 (provider routing task integration) | - Connectivity event logging in observability stack<br>- AI incident response playbooks documented<br>- Jurisdictional compliance logging operational<br>- Provider routing in task lifecycle |
| **Q3** | P6-G1 (bias monitoring integration), P9-A (compliance task audit trails), P10-G1 (revenue attribution verification), P14-G1 (energy tracking completion) | - Bias monitoring dashboards task-queue-integrated<br>- Compliance task audit trails operational<br>- Revenue attribution studies published<br>- Energy tracking complete for all model months |
| **Q4** | P1-G1 (accessibility issue logging), P3-G3 (CISO/DP/Legal coordination protocol), P5-G2 (cultural review process), P8-G1 (training completion logging), P13-G1 (lesson sharing across deployments) | - Accessibility issue logging categories<br>- CISO/DP/Legal coordination protocol documented<br>- Cultural review process established<br>- Training completion logging systemic<br>- Internal knowledge base for post-deployment lessons |

---

## 7. Gap Resolution Principles

1. **Evidence over assumption**: Each gap remediation must be based on observed/code-identified need, not assumed need
2. **Minimal necessary change**: Remediate only what is required; avoid over-engineering
3. **Backwards compatibility**: Previous principle versions remain valid for existing deployments unless explicitly updated
4. **No new assumptions**: Remediation must not introduce new unverified assumptions about African operating conditions
5. **Documentation**: All gap resolutions documented with date, author, principle affected, and rationale; added to change log

---

*Gaps analysis version 1.0. Based on codebase assessment as of 2026-12-16. Roadmap assumes active development resource allocation; adjust per available capacity.*
