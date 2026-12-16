# Feed v1: Post 4 - What the H-A-O-M-T-G-V Framework Actually Means

Derived 2026-10-02 from `draft-v1.md`; updated to match the published LinkedIn text (provided by user).
**Status:** Published on LinkedIn (feed-v1), as confirmed by user.

---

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
