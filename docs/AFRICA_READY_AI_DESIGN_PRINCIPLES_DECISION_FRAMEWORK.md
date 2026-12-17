# Africa-Ready AI Design Principles: Mandatory Design Decision Framework

*Consistent approach distinguishing design, deployment, and investment decisions*

**Document Version**: 1.0
**Date**: 2026-12-16

---

## 1. Framework Overview

This framework requires every significant AI design and deployment decision to be documented as three distinct decisions:

1. **Design decision**: What is the best solution for the problem?
2. **Deployment decision**: What can safely and reliably be deployed under current conditions?
3. **Investment decision**: What must change to achieve the full solution?

The framework ensures temporary constraints do not become permanent architectural decisions without justification, and that the progression from current state to target state is explicit and trackable.

---

## 2. Decision Decision: What Is the Best Solution?

### 2.1 Purpose
Identify the strongest technically and commercially appropriate solution for the business problem without constraints from current conditions. This is the "best-in-class target."

### 2.2 Required Documentation

| Element | Description | Example |
|---------|-------------|---------|
| **Best-in-class target architecture** | The ideal solution, unconstrained by current conditions | Full-featured AI system with real-time model updates, continuous monitoring, 99.9% uptime, global CDN delivery, adversarial detection everywhere |
| **Evaluation methodology** | How the target was evaluated | Compared 5 commercial platforms; evaluated on feature set, performance, security, cost per task, localization support |
| **Key comparators** | Top 3 alternatives considered | Platform A: strongest features, highest cost; Platform B: good balance; Platform C: lowest cost, limited localization |
| **Emerging technology consideration** | Technologies evaluated for material advantage | Considered open-weight LLMs for cost reduction; edge compute for connectivity resilience; quantum-inspired optimization for specific task |

### 2.3 Example: Principle 2 (Infrastructure Resilience)

**Design Decision:**
- Best-in-class target: Full-featured AI system with real-time model updates, continuous monitoring, 99.9% uptime, global CDN delivery, adversarial detection everywhere
- Evaluation: Compared against 5 commercial platforms; selected based on feature set, performance, security, cost per task, localization support
- Key comparators: Platform A (strongest features, highest cost), Platform B (good balance, moderate cost), Platform C (lowest cost, limited localization)
- Emerging technology: Considered open-weight LLMs for cost reduction; edge compute for connectivity resilience

---

## 3. Deployment Decision: What Can Safely Be Deployed?

### 3.1 Purpose
Assess current environmental readiness and identify what can be safely deployed under current conditions without compromising safety, legality, or core value.

### 3.2 Required Documentation

| Element | Description | Malawi Example |
|---------|-------------|----------------|
| **Current environmental readiness** | Measured assessment of infrastructure, connectivity, skills, affordability, regulatory, financial, institutional capacity | 3G/2G variable connectivity; power outages 4+ hours common; <50 local AI/ML practitioners; LLM API costs MWK 250-450K/month; Data Protection Act 2022 in effect |
| **Deployable featureset** | Features that can be deployed now without compromise | Circuit breakers with exponential backoff; cached responses; offline mode with sync; rate limiting; graceful degradation; SMS/USSD fallbacks |
| **Limitations and workarounds** | What is compromised and how gaps are addressed | No real-time model updates during outages; limited monitoring during connectivity blackouts; simplified analytics offline; feature-phone UI; diesel generator dependency acknowledged but carbon impact mitigated via Principle 14 |
| **Safety guardrails** | Minimum safety requirements that must be in place for deployment | Circuit breakers; rate limiting; data sovereignty checks; HITL gates for critical decisions; observability stack minimum |

### 3.2 Example: Principle 2 (Infrastructure Resilience)

**Deployment Decision (Malawi context):**
- Current readiness: 3G/2G variable connectivity; power outages 4+ hours common; <50 local AI/ML practitioners; LLM API costs MWK 250-450K/month
- Deployable: System with circuit breakers, exponential backoff, cached responses, offline mode, rate limiting, graceful degradation
- Workarounds: Feature-phone UI; SMS/USSD fallbacks; mobile-money payment; scheduled model update windows during power availability
- Limitations: No real-time model updates during outages; limited monitoring during connectivity blackouts; simplified analytics offline
- Safety guardrails: Circuit breakers; rate limiting; data sovereignty checks (Malawi Data Protection Act 2022); HITL gates for critical decisions; observability stack minimum (metrics, logs, traces)

---

## 4. Investment Decision: What Must Change?

### 4.1 Purpose
Identify the gaps between current readiness and the design target; specify required investments, dependencies, and a progression pathway with milestones and timelines.

### 4.2 Required Documentation

| Element | Description | Malawi Example |
|---------|-------------|----------------|
| **Required investments** | Infrastructure, talent, partnerships, capital needed to close gaps | Solar-powered edge compute; battery backup for 8-hour autonomy; 3G/4G failover; mobile-money APIs; 2-3 additional local AI engineers (training pathway); remote security monitoring partnership |
| **Dependencies** | What must be true before progression | Solar panel procurement; battery vendor contracts; local AI engineer training pipeline; telecom connectivity monitoring API |
| **Roadmap to target state** | Milestones, timelines, ownership, success criteria | Phase 1 (Month 1-3): Basic offline mode + circuit breakers; Phase 2 (Month 4-6): Solar edge compute + battery backup; Phase 3 (Month 7-12): Full resilience architecture with solar + grid failover; Success criteria: 95% recovery from 5-minute network interruption; 100% graceful degradation (no data corruption); operator can maintain system with minimal training |
| **Success criteria** | Meitable markers of progress toward target | 95% recovery from 5-minute network interruption; 100% graceful degradation (no data corruption); operator can maintain system with minimal training; LLM cost ≤10% of revenue |

### 4.2 Example: Principle 2 (Infrastructure Resilience)

**Investment Decision:**
- Required infrastructure: Solar-powered edge compute; battery backup for 8-hour autonomy; 3G/4G failover; mobile-money APIs
- Required talent: 2-3 additional local AI engineers (training pathway); remote security monitoring partnership
- Required partnerships: Mobile-money API providers; solar/energy partner; local telecom for connectivity monitoring
- Roadmap: Phase 1 (Month 1-3): Basic offline mode + circuit breakers; Phase 2 (Month 4-6): Solar edge compute + battery backup; Phase 3 (Month 7-12): Full resilience architecture with solar + grid failover
- Success criteria: 95% recovery from 5-minute network interruption; 100% graceful degradation (no data corruption); operator can maintain system with minimal training; LLM cost ≤10% of revenue

---

## 5. Decision Framework Template

For every significant AI design/deployment decision, teams must use this template:

```
DECISION RECORD

1. DESIGN DECISION
   Best-in-class target architecture: [description]
   Evaluation methodology: [how evaluated]
   Key comparators: [top 3 alternatives]
   Emerging technology consideration: [technologies evaluated]

2. DEPLOYMENT DECISION
   Current environmental readiness: [assessment]
   Deployable featureset: [what can deploy now]
   Limitations and workarounds: [what compromised, how addressed]
   Safety guardrails: [minimum safety requirements]

3. INVESTMENT DECISION
   Required investments: [infrastructure, talent, partnerships, capital]
   Dependencies: [what must be true before progression]
   Roadmap to target state: [milestones, timelines, ownership, success criteria]
   Success criteria: [measurable markers of progress]

4. DECISION TIER (per five-tier approval model)
   Tier: [Autonomous / HITL-approved / Reviewed / Snoozed / Cleared]
   Reason: [why this tier applies]
   Escalation path: [if above authority]

5. VERSION & STATUS
   Version: [1.0, 1.1, etc.]
   Status: [Proposed / Approved / Deprecated]
   Last reviewed: [date]
   Next review due: [date]
```

---

## 6. Environment-Aware Tier Assignments

The five-tier approval model assignment depends on the deployment environment:

| Principle | Tier in Stable Environment (e.g., Europe) | Tier in African Deployment | Reason |
|-----------|------------------------------------------|---------------------------|--------|
| 1. Digital Inclusion | Autonomous | HITL-Approved | African economic diversity requires human review of pricing/models before deployment |
| 2. Infrastructure Resilience | Autonomous | HITL-Approved | Variable African infrastructure requires human approval of circuit breaker/config thresholds |
| 3. Data Sovereignty | Reviewed | HITL-Approved | Cross-border data transfers require human approval under African data protection laws |
| 4. Data Quality | Autonomous | Reviewed | Data quality thresholds may be more conservatively set per market evidence |
| 5. Local Languages | Autonomous | Reviewed | Language support adequacy requires human review per market |
| 6. Cybersecurity | Autonomous | HITL-Approved | African-specific threat landscapes require human security review |
| 7. Fairness, Bias | Reviewed | HITL-Approved | Bias audit results require human interpretation per demographic contexts |
| 8. Human Capacity | Reviewed | HITL-Approved | Operator capacity assessment requires human evaluation per deployment |
| 9. Regulatory Compliance | Reviewed | HITL-Approved | Per-market regulatory compliance requires human sign-off |
| 10. Financial Sustainability | Autonomous | HITL-Approved | Cost thresholds may differ per market; human approval of market-specific budgets |
| 11. Workforce Transition | Reviewed | HITL-Approved | Workforce impact assessment requires human review per labor contexts |
| 12. Technology Independence | Autonomous | Reviewed | Multi-provider setup requires human validation per provider availability per market |
| 13. Responsible Deployment | Reviewed | HITL-Approved | Post-deployment review and learning requires human involvement |
| 14. Environmental Sustainability | Autonomous | Reviewed | Carbon tracking and targets may differ per market's energy context |

**Note**: "Autonomous" means the decision can be made within assigned authority without escalation. "HITL-Approved" means human-in-the-loop approval required before deployment. "Reviewed" means the decision requires review but not human veto. "Snoozed" means the decision can be deferred with safe defaults. "Cleared" means CEO approval required for cross-departmental, business-critical, or public-facing AI deployments.

---

## 7. Progression Pathway Principle

Temporary compromises are reversible wherever technically and commercially feasible. The framework requires:

1. **Documentation**: What must change to reach the intended target is explicitly recorded
2. **Milestones**: Clear progression markers from current state to target state
3. **Success criteria**: Measurable indicators that gaps are closing
4. **Regular review**: Quarterly assessment of progression pathway status
5. **Escalation**: If temporary constraints persist beyond 12 months without justified progression, escalate to Chief of Staff for strategic review

*The progression pathway principle prevents temporary constraints from becoming permanent architectural decisions without justification.*

---

## 7. Relationship to Existing LightSpeed Structures

| Existing Structure | Integration |
|-------------------|-------------|
| **HAOMTGV Framework** | Decision framework maps to HAOMTGV layers: design targets → Value layer; deployment readiness → Orchestration layer; investments → Tools/Governance layer |
| **Five-Tier Approval Model** | Each decision document includes tier assignment; environment-aware tier assignments per Section 6 |
| **Agent Registry Roles** | Decision ownership assigned to registry roles; cross-departmental decisions coordinate through registry's RACI |
| **Seven-Tool Sandbox** | Decision documents reference required tool permissions; elevated permissions (webfetch, bash) gated by five-tier model |
| **Task Queue Orchestration** | Decision documents include roadmap milestones that can be tracked as tasks in inbox.json |
| **Audit Logs** | Decision records themselves become part of the audit trail; each decision version logged with date, author, rationale |

---

*Framework version 1.0. All significant AI design/deployment decisions must follow this structure. Version history and review cadence per ownership mechanism (docs/AFRICA_READY_AI_DESIGN_PRINCIPLES_OWNERSHIP.md).*
