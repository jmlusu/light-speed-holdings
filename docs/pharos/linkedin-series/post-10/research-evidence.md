# Research Evidence - Post 10: What Should an AI Agent Decide?

**Post:** 10
**Pillar:** Policy
**Framework Layer:** G (Governance / Decision Rights)
**Status:** Draft (not yet published)

## Source of Truth

- `post-10/draft-v1.md`
- `post-10/feed-v1.md`

## Claim-to-Source Map

| Claim | Source in Draft | Status |
|-------|-----------------|--------|
| LightSpeed Holdings™ uses decision rights as the G layer of the H-A-O-M-T-G-V framework (Governance). | Draft section "Not Every Action Carries the Same Risk" | Internal governance rule |
| Five-tier approval model: (1) Autonomous for routine actions with no external commitment and no treasury movement; (2) HITL-approved for actions affecting data access or customer-facing outcomes; (3) Reviewed for policy, budget, or material operating changes; (4) Snoozed for high-impact actions deferred for a later human decision; (5) Cleared for treasury movements, external commitments, or actions with legal or regulatory consequences. | Draft section "Not Every Action Carries the Same Risk"; `orchestrator/approval.py`, ADR-017 | Verified |
| The same agent may act autonomously in one situation and require human approval in another; the decision right belongs to the action, not to the agent's title. | Draft section "Not Every Action Carries the Same Risk" | Internal governance rule |
| Leaders should ask five questions before allowing an agent to act: What is the action? What is the risk if it goes wrong? Who is accountable for the outcome? What evidence or log will exist after the action? Can the action be reversed? | Draft section "A Simple Decision-Rights Rule" | Internal governance rule |
| If the action is hard to reverse, affects people materially, involves money, or creates legal exposure, a human should review or approve it. | Draft section "A Simple Decision-Rights Rule" | Internal governance rule |
| Humans must remain accountable for approving policy changes, authorising external commitments, accepting legal or regulatory exposure, making high-impact financial decisions, and setting the rules that govern the agents themselves. | Draft section "Where Humans Must Remain Accountable" | Internal governance rule |
| Approval decisions are logged and create an audit trail. | Draft claims traceability; `orchestrator/message_bus.py`, approval records | Verified |
| Agent roles are bounded by registry and permissions. | Draft claims traceability; `company-registry.yaml`, `templates/agents/agent.md.j2` | Verified |
| For Malawi and SADC, decision rights should be defined before deployment using a matrix (action, risk tier, human owner, approval path, audit log). | Draft section "A Practical Starting Point for Malawi and SADC" | Internal governance rule |
| The goal is appropriate autonomy, not maximum autonomy. | Draft closing | Internal governance rule |

## Notes

- No client names, deployments, revenue figures, or performance metrics are claimed in the draft.
- No external regulatory citations are added beyond the draft's general reference to legal or regulatory consequences.
- Any claim not listed above should be treated as Needs verification before publication.
