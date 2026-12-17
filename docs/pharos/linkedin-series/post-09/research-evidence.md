# Research Evidence: Post 9 - How to Measure an AI-Native Organisation

**Series:** AI-Native Organizations (11 posts)
**Post:** 9
**Pillar:** Company Builder
**Framework Layer:** V (Value & Impact)
**Source of truth:** `post-09/draft-v1.md`, `post-09/feed-v1.md`
**Status:** Draft (not yet published)

## Claim-to-Source Map

| # | Claim (as used in draft) | Source / Trace | Status |
|---|---|---|---|
| 1 | Measurement is treated as part of the operating architecture (V: Value layer of H-A-O-M-T-G-V framework). | `post-09/draft-v1.md` (framework framing); LightSpeed Holdings™ internal framework documentation | Internal governance rule |
| 2 | Agent Utilization KPI (KPI-003) exists with target/formula context. | `config/company/kpis.yaml`, `graph/engine.py` | Verified |
| 3 | 90 agents / registry as the denominator for agent utilisation. | `company-registry.yaml`, ADR-032 | Verified |
| 4 | Task queue, dead-letter, and audit records exist in the system. | `orchestrator/message_bus.py`, `executor/loop.py`, `executor/dead_letter.py` | Verified |
| 5 | Five-tier HITL approval structure exists. | `orchestrator/approval.py`, ADR-017 | Verified |
| 6 | Null values should render as `n/a` when no real source exists (do not invent missing data). | CEO rule (2026-08-08) referenced in prior series docs | Internal governance rule |
| 7 | A useful measurement model should cover Input, Process, Output, and Outcome questions. | `post-09/draft-v1.md` (measurement model framing) | Internal governance rule |
| 8 | First-30-day and 90-day pilot measures listed in the draft (registered agents, tasks assigned/completed, failed tasks, human approvals, basic operating cost; then utilisation, approval time, failure rate, cost per workflow, one outcome metric). | `post-09/draft-v1.md` (pilot measurement guidance) | Internal governance rule |

## Notes

- No client names, deployments, revenue figures, or performance metrics were added. The draft contains no such claims.
- The draft is a draft (not yet published). This evidence map supports alignment and review; it is not a publication record.
- No claims were marked "Needs verification" in this post; all claims are either traceable to internal repo artifacts or stated as internal governance rules/guidance from the draft.
