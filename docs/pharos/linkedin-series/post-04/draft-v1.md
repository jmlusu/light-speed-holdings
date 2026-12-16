# Draft v1: Post 4 - What the H-A-O-M-T-G-V Framework Actually Means

**Series:** AI-Native Organizations (11 posts)
**Post:** 4
**Framework Layer:** Full H-A-O-M-T-G-V Deep Dive
**Status:** Published version recorded (feed-v1 published on LinkedIn; published text provided by user)

---

## LinkedIn Article (v1)

# What the H-A-O-M-T-G-V Framework Actually Means

*LightSpeed Holdings™ | AI-Native Enterprise Series*

Every organisation claims to be doing AI. Yet many remain traditional organisations with a new expense line. LightSpeed Holdings™ operates a live AI-native enterprise comprising 90 agents across 20 departments, supported by five-tier human-in-the-loop (HITL) governance and operating in production since 2025.

This post explains the framework that holds it together. H-A-O-M-T-G-V is not a collection of seven independent ideas. It is one interconnected operating system.

**Human purpose** is the constitutional layer. Strategy, ethics, leadership, relationships and ultimate accountability remain with named humans. Agents are delegates, never principals.

In our architecture, this principle is operationalised through a five-tier approval matrix (ADR-017), which governs agentic decisions across five states: autonomous → HITL-approved → reviewed → snoozed → cleared.

Speed without accountability is not a capability; it is an incident waiting to happen.

**Orchestration** rests on a deliberately straightforward structural foundation: a task queue. Every piece of work enters the queue as a task record with an assigned owner. When a task repeatedly fails, it neither disappears nor retries indefinitely. Instead, it enters a dead-letter pathway, where it can be inspected and, where appropriate, re-enqueued.

The mechanism is deliberately simple, but fundamental. The queue is what makes 90 agents an organisation rather than a collection of concurrent processes.

**Tools** remain sandboxed. The authorised toolset comprises read, edit, grep, list, bash, webfetch and task. No tool, no action. A tool outside the authorised list cannot be introduced through prompting, granted through prompt injection or smuggled into a session through a variable.

We know this failure mode first-hand; the registry is a corrective measure. You cannot govern a population you cannot enumerate, and you cannot enumerate a population that was never declared.

The framework's operating sequence is straightforward:

**Humans authorize. Agents act. Orchestration orders. Memory persists. Tools stay sandboxed. Governance gates. Value is verified.**

Each element reinforces the others. The sequence is a design discipline: establish authorization and scope before introducing throughput. Governance is not a parallel paperwork exercise. It is a state through which the workflow must pass.

Importantly, this structure does not require an organisation to replicate our headcount or cloud expenditure.

Start with one registry before introducing agents. Define 8–12 agents, each with named owners, clearly established scopes and appropriate approval tiers.

Sovereign data defaults (DPA 2017/2024, GDPR-grade handling), offline-capable operation and visible variable costs remain essential considerations. A 90-day pilot can validate the full framework within one department before it is extended across the wider institution.

Follow this series if you are designing, governing or procuring AI systems in Malawi and across the SADC region. We publish the architecture, the metrics and the failure paths, not just the outcomes.

Download the **Malawi Agentic AI Monitor** to explore how these patterns apply in the Malawian context.

#AgenticAI #AINativeEnterprise #AIGovernance #Malawi #SADC

---

## Claims Traceability

| Claim | Traceable To | Status |
|-------|-------------|--------|
| 90 role-bounded agents in one company registry | `company-registry.yaml`, `company/agent-registry.json` | Verified |
| 20 departments, agent utilization tracked per department (KPI-003) | `config/company/kpis.yaml`, `graph/engine.py` | Verified |
| Five-tier HITL (autonomous → HITL-approved → reviewed → snoozed → cleared, ADR-017) | `orchestrator/approval.py`, ADR-017 | Verified |
| MessageBus task queue, crash-safe, idempotent; dead-letter path | `orchestrator/message_bus.py`, `executor/loop.py`, `executor/dead_letter.py` | Verified |
| 9 workflow definitions with step tracking + SLA monitoring | `workflow/engine.py` | Verified |
| Org graph: capacity/activity/trend/risk with short TTL cache | `graph/engine.py` `compute_org_metrics()` | Verified |
| Executive scorecard / department health rollup | `data_service.py` `get_executive_scorecard()` | Verified |
| 8 recurring revenue products | `config/company/kpis.yaml` | Verified |
| Canonical 7-tool sandbox (read, edit, grep, list, bash, webfetch, task) | `templates/agents/agent.md.j2`, tool validators | Verified |
| DPA 2017/2024 + GDPR by default / sovereign data defaults | Architecture defaults, `positioning.md` | Verified |
| 90-day pilot, no lock-in | `positioning.md` | Verified |
| "Proven in production since 2025" | - | **Needs verification** (no production uptime record cited in repo) |

## Framework Layer

**Full H-A-O-M-T-G-V.** Design question per layer: H — who authorizes? A — what work can agents perform? O — how do agents coordinate? M — sovereign data/cost defaults? T — which tools and boundaries? G — who approves which actions? V — how is value verified?

## Malawi/SADC Context

Sovereign data defaults (DPA 2017/2024 + GDPR-grade handling), offline-capable operation, and visible variable cost. Start with 8–12 agents, 90-day pilot, one department before wider rollout.

## CTA

Follow the series. Published CTA: "Follow this series if you are designing, governing or procuring AI systems in Malawi and across the SADC region. We publish the architecture, the metrics and the failure paths, not just the outcomes. Download the Malawi Agentic AI Monitor to explore how these patterns apply in the Malawian context."

## Hashtags

#AgenticAI #AINativeEnterprise #AIGovernance #Malawi #SADC

## Voice Checklist (Per CEO Review)

- [x] No emojis in text
- [x] `™` on first mention of "LightSpeed Holdings"
- [ ] "Proven in production since 2025" appears in published text but is not backed by a cited production-uptime record in this repo — mark as needs verification for future use
- [x] Every other claim traceable to registry/results/Pharos artifact
- [x] Framework layer (H-A-O-M-T-G-V) explicitly named
- [x] Malawi/SADC context present (not generic)
- [x] CTA aligned: follow the series / evidence
- [x] Voice matches "builder-writer-advocate" (professional, authoritative, first-person plural for company work)

## Publication Note

- This file records the published LinkedIn post text as provided by the user (feed-v1 published on LinkedIn).
- The published text is preserved as-is.
