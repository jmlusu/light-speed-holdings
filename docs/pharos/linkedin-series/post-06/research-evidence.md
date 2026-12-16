# Research Evidence: Post 6 - How to Keep AI Agents Safe in Health Administration: The Tools and Actions Layer

**Series:** AI-Native Organizations (11 posts)
**Post:** 6
**Framework Layer:** T (Tools & Actions)
**Status:** Published on LinkedIn (feed-v1), as confirmed by user

## Source of Truth

- `post-06/draft-v1.md`
- `post-06/feed-v1.md`

## Claim-to-Source Map

| Claim | Source in Draft | Status |
|-------|-----------------|--------|
| AI in health administration is the application of AI-native architecture to a sensitive and consequential area of institutional operations (not simply another application of technology). | Draft article, opening paragraph | Internal governance rule |
| The design question is how to support health administration while maintaining sovereign data defaults, visible and measurable operating costs, and clear human accountability. | Draft article, opening paragraph | Internal governance rule |
| At LightSpeed Holdings™, the answer begins with the Tools and Actions layer. | Draft article, paragraph 3 | Internal governance rule |
| Agents operate within a canonical seven-tool sandbox: `read`, `edit`, `grep`, `list`, `bash`, `webfetch`, and `task`. Each tool defines a specific boundary. No tool, no action. | Draft article, paragraph 4; Claims Traceability | Verified |
| In health administration environments, `read` is restricted to de-identified records and approved datasets. | Draft article, tool restrictions list | Internal governance rule |
| In health administration environments, `edit` is limited to administrative reporting outputs and KPI dashboards, not raw patient records. | Draft article, tool restrictions list | Internal governance rule |
| In health administration environments, `webfetch` is restricted to trusted sources, including WHO APIs and ministry portals. | Draft article, tool restrictions list | Needs verification |
| In health administration environments, `task` is confined to clearly defined administrative workflow steps, each with a named owner. | Draft article, tool restrictions list | Internal governance rule |
| These restrictions are fundamental to making an agent workforce governable. | Draft article, paragraph after tool list | Internal governance rule |
| A bounded agent workforce operates through declared registry entries specifying each agent's role, owner, permitted tools, approval tier, and data scope. | Draft article, bounded workforce paragraph | Internal governance rule |
| Complementary controls include human sign-off through a five-tier approval model, task-queue orchestration supported by audit logs and dead-letter handling, sovereign data defaults, and visible operating costs from week one. | Draft article, controls paragraph | Internal governance rule |
| Five-tier HITL model (autonomous, HITL-approved, reviewed, snoozed, cleared). | Draft Claims Traceability | Verified |
| MessageBus task queue, audit logs, dead-letter path, leases. | Draft Claims Traceability | Verified |
| 90 agents / 20 departments / registry discipline. | Draft Claims Traceability | Verified |
| KPI-003 Agent Utilization defined. | Draft Claims Traceability | Verified |
| DPA 2017/2024 + GDPR-grade handling / sovereign defaults. | Draft Claims Traceability | Verified |
| 90-day pilot, no lock-in, visible variable cost. | Draft Claims Traceability | Verified |
| Practical starting point: start with three to five agents, define each agent's administrative role, ownership, and operational boundaries before deployment, establish a single task queue, and run a 90-day pilot within one department. | Draft article, practical starting point section | Internal governance rule |
| The objective is to establish a controlled administrative operating model that can be evaluated, governed, and expanded with confidence. | Draft article, closing section | Internal governance rule |
| CTA: Follow this series for further perspectives on the architecture, metrics, and failure paths behind governed AI-native organisations in Malawi, SADC, and beyond. | Draft CTA | Verified |

## Notes

- No client names, deployments, revenue figures, or external performance metrics are claimed in the draft.
- "WHO APIs and ministry portals" are named as trusted-source examples in the draft; specific live integrations are not evidenced.
- The post is published on LinkedIn (feed-v1), as confirmed by user.
