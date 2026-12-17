# Research Evidence: Post 8 - AI Governance in Malawi: From Policy Questions to Operating Design

**Series:** AI-Native Organizations (11 posts)
**Post:** 8
**Pillar:** Policy
**Framework Layer:** G (Governance)
**Source of truth:** `post-08/draft-v1.md`, `post-08/feed-v1.md`
**Status:** Draft (not yet published)

## Claim-to-Source Map

| # | Claim (as used in draft) | Source / Trace | Status |
|---|---|---|---|
| 1 | Governance is treated as an operating design problem (G layer of H-A-O-M-T-G-V framework). | `post-08/draft-v1.md` (framework framing); LightSpeed Holdings™ internal framework documentation | Internal governance rule |
| 2 | Five-tier approval structure for agent actions (routine actions may proceed autonomously; higher-risk actions require human review, approval, or clearance). | `orchestrator/approval.py`, ADR-017 | Verified |
| 3 | Bounded seven-tool sandbox for agent tool access. | `templates/agents/agent.md.j2`, tool validators, AGENTS.md | Verified |
| 4 | Audit logs for decisions and task execution exist in the operating model. | `orchestrator/message_bus.py`, `executor/loop.py` | Verified |
| 5 | Named human owners, defined agent roles and boundaries, and escalation when an agent reaches its limit are part of the governed operating model. | `post-08/draft-v1.md`; LightSpeed Holdings™ operating model documentation | Internal governance rule |
| 6 | Malawi's Data Protection Act (2017), as amended in 2024, and GDPR-grade handling are used as the baseline data protection reference. | Malawi Data Protection Act 2017 (amended 2024); draft states "baseline reference" | Needs verification |
| 7 | 90-day pilot, visible variable cost, modular design, and no lock-in as a practical test-before-scale approach. | `positioning.md` | Verified |
| 8 | Offline-capable / low-bandwidth design considerations (intermittent connectivity, lightweight workflows, offline-capable operation where needed). | `positioning.md` | Verified |
| 9 | Four recurring concerns in Malawi and across SADC (low bandwidth, data location/protection, technology debt and lock-in, past AI failures) are presented as concerns heard in context. | `post-08/draft-v1.md` (framing as "concerns we hear most often") | Needs verification |

## Notes

- No client names, deployments, revenue figures, or performance metrics were added. The draft contains no such claims.
- The draft is a draft (not yet published). This evidence map supports alignment and review; it is not a publication record.
- Claims marked "Needs verification" should be confirmed against primary legal or field sources before external publication.
