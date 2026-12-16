# Draft v1: Post 9 - How to Measure an AI-Native Organisation

**Series:** AI-Native Organizations (11 posts)
**Post:** 9
**Pillar:** Company Builder
**Framework Layer:** V (Value & Impact)
**Status:** Draft (not yet published; aligned and polished)

---

## LinkedIn Article (v1)

# How to Measure an AI-Native Organisation

*LightSpeed Holdings™ | AI-Native Organisations Series*

Many organisations can describe their AI ambitions. Far fewer can measure whether their AI operating model is actually working.

That is a problem. If an organisation cannot measure its AI system, it cannot govern it. And if it cannot govern it, it should not scale it.

At LightSpeed Holdings™, we treat measurement as part of the operating architecture. This article explains the V layer of the H-A-O-M-T-G-V framework: **Value**.

## Measure the System, Not Just the Hype

A useful measurement model should answer four questions.

**1. Input: What did we put into the system?**
This includes the number of agents, defined roles, tools, approvals, data sources, and operating cost.

**2. Process: Did the system work as designed?**
This includes task completion, queue health, dead-letter rates, approval times, and human review activity.

**3. Output: What did the system produce?**
This includes reports, decisions supported, workflows completed, and time saved.

**4. Outcome: Did the organisation improve?**
This includes better service delivery, lower error rates, faster turnaround, improved compliance, or better decision quality.

The mistake is to jump straight to outcome claims without evidence from the earlier layers.

## A Few Practical Rules

**Every KPI needs an owner.**
A metric with no owner is not a management tool. It is decoration.

**Every KPI needs a source.**
If a number cannot be traced to a system, log, or record, it should not be used in a board paper or public claim.

**Use denominators that are real.**
For example, agent utilisation only makes sense if there is a defined registry of agents. If the population is unclear, the percentage is meaningless.

**Report the uncomfortable numbers.**
At LightSpeed, we would rather show a low utilisation figure and a strong build success figure together than present a flattering story. Honest measurement builds trust.

**Do not invent missing data.**
Where a metric has no source yet, the correct value is `n/a`, not a convenient estimate. A missing number is a signal to improve instrumentation.

## What to Measure in the First 90 Days

For a Malawi or SADC institution starting with a small pilot, the first 90 days do not need a complex dashboard. They need a few reliable measures.

In the first 30 days:
- number of registered agents,
- number of tasks assigned and completed,
- number of failed tasks,
- number of human approvals required,
- basic operating cost.

By 90 days:
- agent utilisation,
- approval time by action type,
- dead-letter or failure rate,
- cost per completed task or workflow,
- one outcome metric tied to the business purpose.

The point is not to measure everything. The point is to measure enough to decide whether the system is useful, safe, and worth scaling.

## Why This Matters for Malawi and SADC

In our region, leaders are right to be cautious. Budgets are constrained. Public trust matters. Regulators, boards, and development partners need evidence.

That is why measurement should be built in from the start. It protects the institution from hype, helps teams learn quickly, and makes good decisions easier to defend.

A small, well-measured pilot is more credible than a large AI announcement with no evidence.

**AI value should be demonstrated, not merely promised.**

Follow this series as we continue examining the architecture, operating principles, performance measures, and practical lessons involved in building governed AI-native organisations for Malawi, SADC, and beyond.

#AgenticAI #AIGovernance #DigitalTransformation #Malawi #SADC #PerformanceManagement

---

## Claims Traceability

| Claim | Traceable To | Status |
|-------|-------------|--------|
| Agent Utilization KPI (KPI-003) exists with target/formula context | `config/company/kpis.yaml`, `graph/engine.py` | Verified |
| 90 agents / registry as denominator | `company-registry.yaml`, ADR-032 | Verified |
| Task queue / dead-letter / audit records | `orchestrator/message_bus.py`, `executor/loop.py`, `executor/dead_letter.py` | Verified |
| Five-tier HITL approval structure | `orchestrator/approval.py`, ADR-017 | Verified |
| Null values should render as n/a when no real source exists | CEO rule (2026-08-08) referenced in prior series docs | Internal governance rule |

## CTA

Follow the series. Download the Malawi Agentic AI Monitor to explore how these patterns apply in the Malawian context.

## Hashtags

#AgenticAI #AIGovernance #DigitalTransformation #Malawi #SADC #PerformanceManagement
