# Research Evidence: Post 7 - How to Govern AI Agents in Financial Inclusion

**Series:** AI-Native Organizations (11 posts)
**Post:** 7
**Framework Layer:** G (Governance)
**Status:** Draft (not yet published)

## Source of Truth

- `post-07/draft-v1.md`
- `post-07/feed-v1.md`

## Claim-to-Source Map

| Claim | Source in Draft | Status |
|-------|-----------------|--------|
| Financial inclusion is the goal: extending affordable, reliable, and safe financial services to people and businesses outside the formal system. | Draft article, opening section | Internal governance rule |
| The real question is how to design an agentic system that expands access while keeping decisions accountable, auditable, and safe. | Draft article, opening section | Internal governance rule |
| Governance is addressed through the G layer of the H-A-O-M-T-G-V framework. | Draft article, opening section | Internal governance rule |
| Five-tier approval structure: (1) Autonomous, (2) HITL-approved, (3) Reviewed, (4) Snoozed, (5) Cleared. | Draft article, "Governance Starts with Decision Rights"; Claims Traceability | Verified |
| Autonomous: routine actions with no external commitment and no treasury movement. | Draft article, "Governance Starts with Decision Rights" | Internal governance rule |
| HITL-approved: actions that affect data access or customer-facing outcomes. | Draft article, "Governance Starts with Decision Rights" | Internal governance rule |
| Reviewed: policy changes, budget changes, or other material operating decisions. | Draft article, "Governance Starts with Decision Rights" | Internal governance rule |
| Snoozed: high-impact actions deferred for a later human decision. | Draft article, "Governance Starts with Decision Rights" | Internal governance rule |
| Cleared: treasury movements, external commitments, or actions with legal or regulatory consequences. | Draft article, "Governance Starts with Decision Rights" | Internal governance rule |
| Autonomy is earned by risk class, not assumed by default. | Draft article, "Governance Starts with Decision Rights" | Internal governance rule |
| In financial inclusion, most meaningful actions should not be fully autonomous. | Draft article, "What This Means in Financial Inclusion" | Internal governance rule |
| Examples of actions assisted by agents but requiring defined approval tiers, named owners, and audit trail: creditworthiness support, transaction monitoring, compliance checks, product or policy changes, customer communications with financial consequences. | Draft article, "What This Means in Financial Inclusion" | Internal governance rule |
| Every decision should answer: who authorised it, when was it authorised, and what authority did the agent have? | Draft article, "What This Means in Financial Inclusion" | Internal governance rule |
| Human Purpose (H): humans remain accountable for strategy, ethics, and final decisions. | Draft article, "Governance Needs the Other Layers" | Internal governance rule |
| Agentic Workforce (A): agents need defined roles (examples: credit scanner, transaction monitor, compliance checker). Work is assigned through the system. | Draft article, "Governance Needs the Other Layers" | Internal governance rule |
| Orchestration (O): tasks move through a queue with an owner, audit log, and dead-letter path. | Draft article, "Governance Needs the Other Layers"; Claims Traceability | Verified |
| Memory and Models (M): DPA 2017/2024 and GDPR-grade handling as baseline, with visible variable cost and no lock-in. | Draft article, "Governance Needs the Other Layers"; Claims Traceability | Verified |
| Tools (T): bounded seven-tool sandbox: `read`, `edit`, `grep`, `list`, `bash`, `webfetch`, and `task`. | Draft article, "Governance Needs the Other Layers"; Claims Traceability | Verified |
| In financial inclusion, `read` may be limited to de-identified transaction records, `edit` to approved dashboards, and `webfetch` to trusted sources such as Bank of Malawi APIs or approved ministry portals. | Draft article, "Governance Needs the Other Layers" | Needs verification |
| Value (V): the system must be measured; if it cannot show evidence, it should not scale. | Draft article, "Governance Needs the Other Layers" | Internal governance rule |
| Practical starting point: start with 3 to 5 agents (credit scanner, transaction monitor, compliance checker). | Draft article, "A Practical Starting Point for Malawi and SADC" | Internal governance rule |
| Define role, owner, scope, tools, and approval tier before any agent runs. | Draft article, "A Practical Starting Point for Malawi and SADC" | Internal governance rule |
| Use one task queue and keep an audit log from day one. | Draft article, "A Practical Starting Point for Malawi and SADC" | Internal governance rule |
| Limit tools to approved systems and trusted sources. | Draft article, "A Practical Starting Point for Malawi and SADC" | Internal governance rule |
| Run a 90-day pilot in one department before wider rollout. | Draft article, "A Practical Starting Point for Malawi and SADC"; Claims Traceability | Verified |
| 90 agents / 20 departments / registry discipline. | Draft Claims Traceability table | Verified |
| CTA: Follow the series. Download the Malawi Agentic AI Monitor to explore how these patterns apply in the Malawian context. | Draft CTA | Needs verification |

## Notes

- No client names, deployments, revenue figures, or external performance metrics are claimed in the draft.
- "Bank of Malawi APIs" and "approved ministry portals" are presented as trusted-source examples; specific integrations are not claimed.
- This post is a draft and has not been published.
