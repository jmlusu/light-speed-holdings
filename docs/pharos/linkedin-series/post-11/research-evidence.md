# Research Evidence - Post 11: Lessons from Building an AI-Native Organisation

**Post:** 11
**Pillar:** Company Builder
**Framework Layer:** H (Human Purpose) / Full framework close
**Status:** Draft (not yet published)

## Source of Truth

- `post-11/draft-v1.md`
- `post-11/feed-v1.md`

## Claim-to-Source Map

| Claim | Source in Draft | Status |
|-------|-----------------|--------|
| LightSpeed Holdings™ lessons from building an AI-native organisation are more about operating model design than tools alone. | Draft intro and Lesson 1 | Internal governance rule |
| Decision rights, approval tiers, audit logs, data boundaries, and escalation paths need to be part of the design from the beginning. | Draft Lesson 2 | Internal governance rule |
| Bounded systems scale better than clever ones; useful controls include a registry of agents, a task queue, a bounded tool sandbox, and a five-tier approval model. | Draft Lesson 3 | Internal governance rule |
| Registry of agents / bounded roles. | Draft claims traceability; `company-registry.yaml`, ADR-032 | Verified |
| Task queue / audit logs / dead-letter path. | Draft claims traceability; `orchestrator/message_bus.py`, `executor/loop.py`, `executor/dead_letter.py` | Verified |
| Bounded seven-tool sandbox. | Draft claims traceability; `templates/agents/agent.md.j2`, tool validators, AGENTS.md | Verified |
| Five-tier approval model. | Draft claims traceability; `orchestrator/approval.py`, ADR-017 | Verified |
| AI-native organisations should be able to show their work: measure what matters, report uncomfortable numbers, and use `n/a` when data does not exist; be clear about what is designed, implemented, and measured. | Draft Lesson 4 | Internal governance rule |
| For Malawi and the wider SADC region, local context (bandwidth, data protection, institutional trust, cost discipline, and service realities) is a design input. | Draft Lesson 5 | Internal governance rule |
| DPA 2017/2024 / sovereign defaults / 90-day pilot / visible variable cost are part of the design context referenced by the series. | Draft claims traceability; `positioning.md`, architecture defaults | Needs verification |
| Humans must remain accountable for direction and judgment; agents execute within clear boundaries. | Draft Lesson 6 and closing | Internal governance rule |
| Framework principle stated in draft: "Humans authorize. Agents act. Orchestration orders. Memory persists. Tools stay sandboxed. Governance gates. Value is verified." | Draft Lesson 6 | Internal governance rule |

## Notes

- No client names, deployments, revenue figures, or performance metrics are claimed in the draft.
- The draft references DPA 2017/2024, sovereign defaults, a 90-day pilot, and visible variable cost as design-context claims; these are marked Needs verification here because the support package does not independently verify the external/legal or commercial details beyond the cited internal positioning/architecture references.
- Any claim not listed above should be treated as Needs verification before publication.
