# Agent Instruction Integration Plan

*How the Africa-Ready AI Engineering Standards integrate into the working instructions of LightSpeed agents*

**Version**: 1.0
**Date**: 2026-12-16
**Foundation**: Africa-Ready AI Design Principles (A01 — 7 deliverables in `docs/`); Engineering Standards (A03 — all deliverables in `docs/aisra/`); Operating Standards (`../operating-standards.md`); Agent Registry (`company-registry.yaml` → `templates/agents/agent.md.j2` → `.opencode/agents/*.md`); Five-Tier Approval Model (A01 Ownership doc §5; environment-aware tier assignments §6); HAOMTGV Framework (A01 executive summary §5)

---

## 1. Integration Philosophy

### 1.1 Pointer vs. Duplication

**Principle**: Institutional principles are defined once in A01 (7 design principle files in `docs/`) and referenced, not duplicated, in agent instructions.

**Integration mechanism**: A concise pointer in the shared standards section of agent cards, leveraging the existing `../operating-standards.md` pointer that all 89+ agent cards already inherit via `templates/agents/agent.md.j2` §9 Shared Standards.

**Added pointer** (to be approved via change request to `operating-standards.md` and this standards doc):
> "Africa-Ready AI Engineering Standards: see `../aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` for lifecycle stages, quality gates (5 mandatory gates), and deviation management (Design Decision Framework). Agent types must reference the appropriate gate checklists and five-tier tier assignments per this document."

**Rationale** (A01 philosophy, A01 Ownership doc, CODING_STANDARDS.md §2):
- Principles defined once; no duplication across 89 agent cards.
- Single source of truth: A01 suite in `docs/`, A03 standards in `docs/aisra/`.
- Agent cards inherit `../operating-standards.md` pointer automatically; added pointer is an extension, not a replacement.
- Avoids the duplicated-verification problem noted in `CODING_STANDARDS.md` §2: "The duplicated Verification table (AGENTS.md §6 vs §10, exact copies until 2026-10-12) is the worked example — one lives, one points."

### 1.2 Approved Integration Instructions per Agent Type

| Agent Type | Integration Instruction (concise, for agent card Operating Guidelines section) | Reference Documents |
|---|---|---|
| **Architecture agents** (solution-architect, board-technology, caio, llm-platform-owner) | "Establish best-in-class target per A01 Best-in-Class First (§1). Evaluate globally competitive options before assessing constraints. Document design→deployment→investment per A01 Design Decision Framework. Distinguish target architecture from current implementation via traceability matrix (deliverable 11). Operate through quality Gates 1–5; no gate may be skipped. HITL-Approved/Cleared tier decisions require independent approval per five-tier model." | `../aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` §1–4, §6; traceability matrix (deliverable 11); A01 Design Decision Framework §2; five-tier model (A01 Ownership doc §5) |
| **Engineering agents** (lead-backend, lead-frontend, senior-backend-engineer, senior-frontend-engineer, integration-engineer, product-owner) | "Translate A01 principles into engineering requirements via lifecycle standards (Section 3 of Standards). Operate through quality Gates 1–5 (Section 4). Document material trade-offs per A01 Design Decision Framework. Respect five-tier approval boundaries (A01 §6; seven-tool sandbox gating). Provide evidence for completed work (deliverable 7 checklists). Do not approve own high-impact work independently. Operate per environment-aware tier assignments." | `../aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` §3, §4; deliverable 7 checklists; five-tier model (A01 Ownership doc §5); environment-aware tier assignments (A01 exec summary §6) |
| **Security agents** (security-architect, ciso, ai-security-specialist, red-team-engineer, security-compliance-lead, devsecops-lead) | "Implement A01 Principle 6 (Cybersecurity) requirements: seven-tool sandbox gating, five-tier approval integration (GAP-003), threat modeling, incident playbooks. Prompt injection and tool misuse testing (A01 Principles 6, 7). Adversarial and failure testing (A01 Principles 2, 14). No automated test proves regulatory compliance, bias elimination, or guaranteed security — these provide evidence only. Operate per environment-aware tier assignments; HITL-Approved/Cleared decisions require independent review." | `../aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` §4F; GAP-003; A01 Principles 6, 7, 14; five-tier model (A01 Ownership doc §5); seven-tool sandbox (A01 exec summary §6) |
| **Data agents** (data-engineer, cdo, business-intelligence-engineer, data-privacy-officer) | "Implement A01 Principle 3 (Data Sovereignty, Privacy, Protection) and Principle 4 (Data Quality, Interoperability, Accessibility). Data classification per A01 gap P3-G2, P3-G4. Provenance logging per P3-G2 standardization. Sovereignty and residency per A01 geo adaptation §1.1. Synthetic/test data practices per A01 Principle 7 P7-G4. Operate per environment-aware tier assignments; Principle 3 HITL-Approved for cross-border transfers." | `../aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` §4D; A01 gaps P3-G2, P3-G4; geo adaptation §1.1; Principle 7 P7-G4; five-tier model (A01 Ownership doc §5) |
| **QA agents** (qa-lead, test-engineering-lead) | "Operate quality Gates 1–5 (Standards Section 4). Gate 3 owner: development verification with principle-specific test coverage. Gate 4 operator: deployment readiness confirmation with monitoring/rollback/human approvals. Gate 5: operational review with A01 benchmarks (performance metrics, reliability targets, cost guardrails, user outcomes, reassessment schedule). Principle-specific test protocols per traceability matrix (deliverable 11). Do not represent automated tests as proving compliance, eliminating bias, or guaranteeing security." | `../aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` §4; deliverable 7 checklists; traceability matrix (deliverable 11); A01 Ownership doc §3.1–3.3 |
| **DevOps and infrastructure agents** (devops-lead, platform-engineer, platform-reliability-engineer, release-manager, cio) | "Implement A01 Principles 2 (Infrastructure Resilience), 14 (Environmental Sustainability). Circuit breakers, exponential backoff with jitter (A01 §2-Practical Implementation). Infrastructure provisioning with solar/battery per Malawi §1.5. Deployment automation via HAOMTGV. Cost monitoring per A01 Principle 10 (LLM ≤10% revenue guardrail per Malawi Focus Plan). Environment configuration with feature flags per A01 geo adaptation §3.4. Operate per environment-aware tier assignments." | `../aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` §3G, §4G; A01 §2, §14, §3.4, §1.5; five-tier model (A01 Ownership doc §5) |
| **Project management and orchestration agents** (chief-of-staff, orchestration-owner, workflow-owner) | "Oversee quality gate progression (Standards Section 4). Manage deviation requests per A01 §5 (Design Decision Framework). Consolidate working group recommendations per A01 Ownership doc §3.2. Ensure quarterly/annual/ad-hoc review cadence (A01 §3). Escalation: 12-month unresolved temporary constraints → Chief of Staff → Human CEO per A01 §7. No agent approves own high-impact work independently." | `../aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` §4, §5, §7; A01 Ownership doc §3, §7; five-tier model (A01 Ownership doc §5) |

### 1.3 Integration Implementation Steps

**Step 1: Operating Standards update** (`../operating-standards.md`)
- Add the Africa-Ready AI Engineering Standards pointer to the Shared Standards section (line 88–90 of `agent.md.j2` inherited section).
- No agent cards need manual editing; they are regenerated from `templates/agents/agent.md.j2`.

**Step 2: Generator configuration** (optional, per approved change)
- If the added pointer in Step 1 is approved, the generator (`src/ai_company/generator.py`) will automatically include it in all newly generated `.opencode/agents/*.md` cards.
- No code changes to the generator are required for the pointer itself; it's a text string in the template.

**Step 3: Agent onboarding**
- New agents generated after the pointer addition inherit the pointer automatically.
- Existing agents: regenerate cards via `uv run python -m ai_company_generator` or equivalent; or manually edit the `Operating Guidelines` section to add the pointer (one-line addition).

**Step 4: Verification**
- Verify that >95% of agent cards include the pointer (spot-check via `.opencode/agents/` directory listing).
- Verify that the pointer text is consistent across all cards (automated grep check).
- Verify that no agent cards duplicate principles from A01 or A03 (visual check; CODING_STANDARDS.md §2 compliance).

### 1.4 Integration Non-Goals (to prevent scope creep)

- **Do not embed full principle text** in agent cards (violates CODING_STANDARDS.md §2 one-source-of-truth rule).
- **Do not hand-edit 89+ agent cards** (violates the automation/pointer philosophy; use the template/regeneration path).
- **Do not create agent-specific principle summaries** (creates duplication; the pointer + traceability matrix provide the linkage).
- **Do not modify the seven-tool sandbox** or five-tier model (these are A01 institutional structures; changes require separate governance change, not an A03 delivery).

---

## 2. Traceability and Audit

### 2.1 Agent-to-Principle Mapping per Integration

Each agent type is mapped to the A01 principles it supports per the traceability matrix (deliverable 11), with the integration pointer providing the linkage to A03 engineering standards.

**Example: qa-lead agent integration mapping**
- **A01 principles supported**: 1 (Digital Inclusion — usability testing, accessibility), 8 (Human Capacity — operator capability), 13 (Responsible Deployment — post-deployment reviews).
- **Integration pointer**: `../aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` — for lifecycle stages, quality gates, and deviation management.
- **Traceability matrix reference**: Principle 1 → Gate 3 test protocol (usability testing on 2+ device tiers); Principle 8 → Gate 3 test protocol (training completion logging); Principle 13 → Gates 3, 5 test protocols (failure logging, post-deployment review).
- **Five-tier tier**: Reviewed (per environment-aware assignments; A01 Ownership doc §5).
- **Integration pointer function**: Provides the "how" — how to operate through gates, what checklists to use, what deviation process to follow.

### 2.2 Audit Trail for Integration

Each agent execution produces an audit record (A01 Principle 13) containing:
- Agent ID and type.
- Integration pointer reference (was the pointer present? was it followed?).
- Quality gate status at execution time (which of Gates 1–5 was the operation subject to? was it passed/failed?).
- Deviation status (was an approved deviation in effect? was the deviation request ID recorded?).
- Principle compliance status (which A01 principles apply to this execution? which gate checklists were completed?).

**Audit records** are stored per A01 Principle 13 and A01 Ownership doc §3.4 change log.

---

## 3. Compliance and Enforcement

### 3.1 Integration Compliance Checks

At onboarding and per A01 Ownership doc §3.1 (quarterly), verify:
- The integration pointer (`../aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md`) is present in the agent's `Operating Guidelines` section.
- The pointer text is consistent across all agent cards (automated grep for the exact pointer string).
- No agent cards duplicate A01 or A03 principle text (visual check; CODING_STANDARDS.md §2).
- Agent types reference the appropriate gate checklists and five-tier tier assignments per the Standards (per the integration table in Section 1.2).

**Failure condition** (integration compliance): Pointer missing or inconsistent; principle text duplicated; agent type not referencing gate checklists/tiers per Standards → compliance violation; remediation per A01 Ownership doc §3.1–3.3.

### 3.2 Enforcement

- **Onboarding**: New agents cannot be assigned to tasks without the pointer present and verified.
- **Quarterly review**: A01 Ownership doc §3.1 — working group checks agent card pointers during principle review; updates per gap remediation status.
- **Annual reassessment**: A01 Ownership doc §3.2 — full agent registry review; pointer consistency check; role/tier adjustments per new deployments or principle updates.
- **Violation consequence**:
  - Minor (pointer text inconsistency): Written warning; pointer corrected; re-verification.
  - Major (principle text duplicated; agent type not referencing gates): Gate failure; remediation; Chief of Staff notification.
  - Critical (deliberate removal of pointer to hide non-compliance): Immediate escalation to Human CEO; audit trail entry (A01 Ownership doc §3.4); potential governance review per A01 §9 (if fewer than 5 of 7 success criteria met within 2 consecutive quarters).

---

## 4. Summary

The Agent Instruction Integration Plan provides a concise, single-pointer integration of the Africa-Ready AI Engineering Standards into all agent working instructions, avoiding the duplication pitfall that CODING_STANDARDS.md §2 warns against. The pointer in `../operating-standards.md` (inherited by all agent cards) is extended with an additional pointer to `../aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md`, which provides the detailed lifecycle stages, quality gates (5 mandatory gates), and deviation management (Design Decision Framework). Agent types have approved concise integration instructions (Section 1.2) that reference the Standards for gate operations, five-tier tier assignments, and deviation processes. No principles are duplicated; all linkage is via the pointer + traceability matrix (deliverable 11).

*Agent Instruction Integration Plan version 1.0. Integrated with `../operating-standards.md` (all agent cards §9 Shared Standards); `../aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` (lifecycle, gates, deviation); `templates/agents/agent.md.j2` (generation template, Shared Standards section §9).*
