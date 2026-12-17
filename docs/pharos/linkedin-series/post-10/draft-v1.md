# Draft v1: Post 10 - What Should an AI Agent Decide?

**Series:** AI-Native Organizations (11 posts)
**Post:** 10
**Pillar:** Policy
**Framework Layer:** G (Governance / Decision Rights)
**Status:** Draft (not yet published; aligned and polished)

---

## LinkedIn Article (v1)

# What Should an AI Agent Decide?

*LightSpeed Holdings™ | AI-Native Organisations Series*

As organisations adopt AI agents, one question becomes unavoidable: what should an agent be allowed to decide on its own?

This is not a technical question alone. It is a question of management, risk, and accountability.

If the boundary is unclear, one of two things happens. Either the organisation gives agents too much freedom and creates risk, or it gives them too little and loses the value.

At LightSpeed Holdings™, we handle this through decision rights. This is the G layer of the H-A-O-M-T-G-V framework: **Governance**.

## Not Every Action Carries the Same Risk

A useful way to think about agent decisions is by risk class.

Some actions are routine and low risk. Others affect customers, money, policy, legal exposure, or public trust. These actions should not be treated the same.

That is why we use a five-tier approval model:

1. **Autonomous**: routine actions with no external commitment and no treasury movement.
2. **HITL-approved**: actions affecting data access or customer-facing outcomes.
3. **Reviewed**: policy, budget, or material operating changes.
4. **Snoozed**: high-impact actions deferred for a later human decision.
5. **Cleared**: treasury movements, external commitments, or actions with legal or regulatory consequences.

The same agent may act autonomously in one situation and require human approval in another. The decision right belongs to the action, not to the agent's title.

## A Simple Decision-Rights Rule

Before allowing an agent to act, leaders should ask five questions.

1. **What is the action?**
2. **What is the risk if it goes wrong?**
3. **Who is accountable for the outcome?**
4. **What evidence or log will exist after the action?**
5. **Can the action be reversed?**

If the action is hard to reverse, affects people materially, involves money, or creates legal exposure, a human should review or approve it.

## Where Humans Must Remain Accountable

Agents can prepare, classify, draft, monitor, and recommend. But humans must remain accountable for decisions that carry material organisational responsibility.

Examples include:

- approving policy changes,
- authorising external commitments,
- accepting legal or regulatory exposure,
- making high-impact financial decisions,
- and setting the rules that govern the agents themselves.

An agent can support the decision. It should not quietly become the decision-maker.

## A Practical Starting Point for Malawi and SADC

For institutions in Malawi and across SADC, decision rights should be defined before deployment.

Start with a simple matrix:

- list the actions the agent may perform,
- assign each action a risk tier,
- name the human owner,
- define the approval path,
- and record the decision in an audit log.

This gives leaders a clear answer when asked, "Who allowed this?"

The goal is not maximum autonomy. The goal is appropriate autonomy.

**AI executes. Humans decide. Clear decision rights protect both.**

Follow this series as we continue examining the architecture, operating principles, performance measures, and practical lessons involved in building governed AI-native organisations for Malawi, SADC, and beyond.

#AIGovernance #AgenticAI #DecisionRights #Malawi #SADC #ResponsibleAI

---

## Claims Traceability

| Claim | Traceable To | Status |
|-------|-------------|--------|
| Five-tier HITL (autonomous, HITL-approved, reviewed, snoozed, cleared) | `orchestrator/approval.py`, ADR-017 | Verified |
| Approval decisions logged / audit trail | `orchestrator/message_bus.py`, approval records | Verified |
| Agent roles bounded by registry and permissions | `company-registry.yaml`, `templates/agents/agent.md.j2` | Verified |

## CTA

Follow the series. Download the Malawi Agentic AI Monitor to explore how these patterns apply in the Malawian context.

## Hashtags

#AIGovernance #AgenticAI #DecisionRights #Malawi #SADC #ResponsibleAI
