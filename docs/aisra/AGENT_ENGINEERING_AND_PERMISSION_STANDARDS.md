# Agent Engineering and Permission Standards

*Agent role definitions, explicit permissions, five-tier approval integration, and seven-tool sandbox gating for Africa-Ready AI Engineering*

**Version**: 1.0
**Date**: 2026-12-16
**Foundation**: Africa-Ready AI Design Principles (A01); Engineering Standards (A03); Agent Registry (A01); Seven-Tool Sandbox (A01 executive summary §6); Five-Tier Approval Model (A01 Ownership doc §5; traceability matrix principle-to-tier mappings)
**Scope**: All AI engineering agents in LightSpeed deployment — internal AI products, client implementations, AI Company Builder engagements, AI Venture Studio projects, agentic AI and multi-agent systems.

---

## 1. Agent Role Definitions and Boundaries

Each agent type operates within explicit boundaries defined by A01 principles and the five-tier approval model. No agent may operate outside its defined role scope without escalation.

### 1.1 Agent Role Catalog

| Agent Type | Department | Reports To | Seniority | A01 Principle(s) | Primary Responsibility |
|---|---|---|---|---|---|
| **solution-architect** | Technology | cto | mid | 1, 2, 12 | Design end-to-end solutions; evaluate technology stacks; coordinate cross-system integrations. |
| **security-architect** | Security | ciso | mid | 6, 13 | Design zero-trust architecture; implement microsegmentation; maintain security documentation. |
| **data-engineer** | Data | cdo | mid | 3, 4 | Design data pipelines; ensure data quality and interoperability; sovereignty/residency compliance. |
| **qa-lead** | QA | vp_engineering | mid | 8, 13 | Own QA strategy; maintain red/green baseline; triage failures; report release-readiness. |
| **devops-lead** | Technology | vp_engineering | mid | 2, 14 | Manage CI/CD pipelines; cloud infrastructure; deployment automation; monitor system health. |
| **platform-engineer** | Technology | vp_engineering | mid | 12, 14 | IaC; environment configuration; feature-flag-per-jurisdiction (A01 geo adaptation §3.4). |
| **security-compliance-lead** | Security | ciso | mid | 9, 13 | Integrate 5-tier approval rules into ToolRunner (GAP-003); AI incident response playbooks. |
| **red-team-engineer** | Security | ciso | mid | 6, 7 | Adversarial probing; prompt injection/jailbreak testing; failure/exception testing. |
| **incident-response-lead** | Security | ciso | mid | 13 | IR playbooks; forensic readiness; breach notification workflows; incident coordination. |
| **chief-of-staff** | Executive | human_ceo | executive | All 14 | Orchestrate agent communication; monitor operational bottlenecks; consolidate working group recommendations. |
| **cdo** | Executive | human_ceo | executive | 3, 4, 10 | Design principles owner; quarterly/annual/ad-hoc review cadence; change implementation process. |
| **cto** | Technology | human_ceo | executive | 1, 2, 12 | Technology strategy; delivery lead; architecture evaluation; HAOMTGV framework integration. |
| **ciso** | Security | human_ceo | executive | 6, 9, 13 | Security posture; five-tier approval integration; cross-departmental coordination per A01. |
| **clo** | Legal | human_ceo | executive | 9, 13 | Legal owner per A01 traceability matrix; regulatory compliance coordination; RACI for data sovereignty. |
| **cfo** | Finance | human_ceo | executive | 10 | Cost tracking; revenue attribution; budget sustainability; LLM cost guardrail (≤10% revenue). |
| **vp-engineering** | Technology | human_ceo | executive | 2, 10, 14 | Engineering velocity; quality gates oversight; platform reliability; cost monitoring. |
| **thought-leadership-lead** | Executive | human_ceo | executive | 13 | Pharos department; thought leadership; post-deployment learning; blameless post-mortems. |
| **community-ecosystem-builder** | Marketing | cmo | mid | 1, 5 | User testing across markets; language/cultural validation; per-market assessment. |
| **product-owner** | Product | cpo | mid | 1, 10 | Product backlog; user stories; sprint goals; A01 principle-scope mapping. |

**Total defined agent types**: 23 (sufficient to cover all A01 principle accountability roles + delivery + governance + security + infrastructure + product + executive functions).

### 1.2 Role Boundary Enforcement

- **A01 five-tier approval model** gates all cross-role actions. Each agent's permission set is mapped to its assigned tier per the environment-aware tier assignments in A01 executive summary §6 and the traceability matrix.
- **Seven-tool sandbox**: Each agent's permitted tools (read, edit, bash, grep, list, webfetch, task) are explicitly listed in its generated `.opencode/agents/*.md` card permission block; tools exceeding the agent's authority are denied by the ToolRunner (READ-DENY-POLICY.md; config/path_deny.yaml).
- **No agent may approve its own high-impact work** (A01 §7; this standards §4 gate approval authorities; `templates/agents/agent.md.j2` §7 Escalation: "If a task is outside your scope or requires approval beyond your permission level, escalate to human-ceo").
- **Escalation path** (A01 Ownership doc §7): If a task is outside an agent's scope or requires approval beyond its permission level, escalate to human-ceo. For principle-level decisions, the escalation chain is: Working Group → Chief Data Officer → Chief of Staff → Human CEO.

---

## 2. Explicit Permissions and Tool Access

### 2.1 Seven-Tool Sandbox Permission Matrix

| Agent Tier (A01) | Permitted Tools | HITL-Gated Tools | Denied Tools (per READ-DENY-POLICY.md) |
|---|---|---|---|
| **Autonomous** (routine decisions within authority) | read, edit, list, grep | — | .env*, *.pem, *.key, opencode.db* (READ-DENY-POLICY.md §2) |
| **HITL-Approved** (high-risk; human review required before deployment) | read, edit, list, grep, task | webfetch (elevated permission; requires HITL reviewer sign-off before execution) | .env*, *.pem, *.key, opencode.db* (READ-DENY-POLICY.md §2) |
| **Reviewed** (requires review but not human veto) | read, edit, list, grep | webfetch (requires reviewer assignment; not execution gating) | .env*, *.pem, *.key, opencode.db* (READ-DENY-POLICY.md §2) |
| **Snoozed** (deferrable with safe defaults) | read, list | — | .env*, *.pem, *.key, opencode.db* (READ-DENY-POLICY.md §2) |
| **Cleared** (CEO approval required for critical deployments) | All tools | All tools (CEO override) | None (CEO-authorized) |

**Permission gating implementation**: Per `.pre-commit-config.yaml` hooks (ruff, mypy, bandit) and ToolRunner validation. The `_read`, `_execute`, and `_grep` tokens scan for denied path patterns (READ-DENY-POLICY.md §2); `_list` filters denied names from listings.

### 2.2 Agent Permission Definitions (generated per `templates/agents/agent.md.j2`)

Each generated agent card includes a `permission:` block with exactly the tools the agent is authorized to use, mapped to its tier:

```yaml
permission:
  read: allow
  edit: allow
  bash: allow  # or deny, or HITL-Approved
  grep: allow
  list: allow
  webfetch: allow  # or HITL-Approved or denied, per agent tier
  task: allow
```

**Example: qa-lead agent card**
```yaml
permission:
  read: allow
  edit: allow
  bash: deny  # non-technical operators lack bash access (intentional security per A01 Principle 1 P1-G2)
  grep: allow
  list: allow
  webfetch: HITL-Approved  # regulatory research requires reviewer sign-off
  task: allow
```

**Example: solution-architect agent card**
```yaml
permission:
  read: allow
  edit: allow
  bash: allow  # infrastructure debugging within authority
  grep: allow
  list: allow
  webfetch: allow  # evaluation research (no HITL gate for routine evaluation)
  task: allow
```

### 2.3 Permission Verification (Gate 3)

At quality Gate 3 (Development Verification), permission verification confirms:
- All agent tools are within the five-tier assigned authority.
- No tool exceeds the agent's authorized tier (e.g., a HITL-Approved agent using webfetch without reviewer sign-off).
- Denied paths (.env, keys, trajectory DB) are not accessed by any agent (READ-DENY-POLICY.md enforcement).
- HITL-gated tools have reviewer assignment recorded (not merely assumed).

**Failure condition** (Gate 3): Permissions exceeding five-tier authority → gate fails; remediation required.

---

## 3. Agent Registry and Lifecycle Management

### 3.1 Registry Integration

The A01 Agent Registry (19 YAML configs → `company-registry.yaml` → Jinja2 template → `.opencode/agents/*.md`) provides the single source of truth for all agents (id, name, tools, permissions; AGENTS.md §2 Core Workflow/Domain Model).

**Per A01 traceability matrix**: Each of the 14 design principles has accountable registry roles (e.g., Principle 3: CISO, Data Privacy Officer, Legal Owner; Principle 6: CISO, AI Security Specialist, Security Architect). The engineering standards inherit these roles.

**Cross-departmental coordination gaps** (A01 gaps analysis P-CG5: Principles 3, 9, 12) are addressed through working group composition ensuring all relevant registry roles are represented.

### 3.2 Lifecycle Phases

| Phase | Activity | A01 Reference | Owner |
|---|---|---|---|
| **Creation** | Agent card generated from `templates/agents/agent.md.j2`; registry YAML updated; permission set assigned per tier. | A01 Agent Registry; seven-tool sandbox | CDO (ownership); working group lead (per principle) |
| **Activation** | Agent assigned to task queue (inbox.json); jurisdiction metadata per A01 P3-G1 enhancement. | A01 task queue orchestration; P-CG1 gap remediation | Orchestration owner; devops-lead |
| **Monitoring** | Agent task execution logged; audit trail per A01 Principle 13; HITL gate compliance per five-tier model. | A01 Principle 13 (Responsible Deployment); five-tier approval integration | QA lead; orchestration owner |
| **Deactivation** | Agent task completion recorded; handover documentation per A01 Principle 8 (Human Capacity); training completion logging per P8-G1. | A01 Principle 8; P8-G1 remediation | HR owner; QA lead |
| **Review** | Quarterly principle review per A01 Ownership doc §3.1; annual reassessment per §3.2; ad-hoc per §3.3. | A01 Ownership doc §3 | CDO; Chief of Staff; Human CEO |

### 3.3 Task Queue Integration (A01 Gaps P-CG1, P-CG3)

- **Jurisdiction-aware task routing** (P3-G1 not yet implemented): Enhancement to orchestration layer with per-task jurisdiction metadata; enables jurisdiction-aware task routing. This is a planned A03 automation (deliverable 10).
- **Compliance task audit trails** (P9-G2 not fully integrated): Enhance task model with compliance metadata fields; enable compliance task tracking per A01 geo adaptation §3.2.
- **Bias monitoring integration** (P7-G2 not task-queue-integrated): Integrate bias monitoring metrics into orchestration layer; enable task-based bias alert workflows per A01 P-CG2.

---

## 4. Five-Tier Approval Integration

### 4.1 Environment-Aware Tier Assignments per Principle

| A01 Principle | Tier in Stable Env (e.g., Europe) | Tier in African Deployment | Rationale |
|---|---|---|---|
| 1. Digital Inclusion | Autonomous | HITL-Approved | African economic diversity requires human review of pricing/models before deployment. |
| 2. Infrastructure Resilience | Autonomous | HITL-Approved | Variable African infrastructure requires human approval of circuit breaker/config thresholds. |
| 3. Data Sovereignty | Reviewed | HITL-Approved | Cross-border data transfers require human approval under African data protection laws. |
| 4. Data Quality | Autonomous | Reviewed | Data quality thresholds may be more conservatively set per market evidence. |
| 5. Local Languages | Autonomous | Reviewed | Language support adequacy requires human review per market. |
| 6. Cybersecurity | Autonomous | HITL-Approved | African-specific threat landscapes require human security review. |
| 7. Fairness, Bias | Reviewed | HITL-Approved | Bias audit results require human interpretation per demographic contexts. |
| 8. Human Capacity | Reviewed | HITL-Approved | Operator capacity assessment requires human evaluation per deployment. |
| 9. Regulatory Compliance | Reviewed | HITL-Approved | Per-market regulatory compliance requires human sign-off. |
| 10. Financial Sustainability | Autonomous | HITL-Approved | Cost thresholds may differ per market; human approval of market-specific budgets. |
| 11. Workforce Transition | Reviewed | HITL-Approved | Workforce impact assessment requires human review per labor contexts. |
| 12. Technology Independence | Autonomous | Reviewed | Multi-provider setup requires human validation per provider availability per market. |
| 13. Responsible Deployment | Reviewed | HITL-Approved | Post-deployment review and learning requires human involvement. |
| 14. Environmental Sustainability | Autonomous | Reviewed | Carbon tracking and targets may differ per market's energy context. |

**Tier definitions** (A01 Ownership doc §5):
- **Autonomous**: Decision can be made within assigned authority without escalation.
- **HITL-Approved**: Human-in-the-loop approval required before deployment.
- **Reviewed**: Decision requires review but not human veto.
- **Snoozed**: Decision can be deferred with safe defaults.
- **Cleared**: CEO approval required for cross-departmental, business-critical, or public-facing AI deployments.

### 4.2 Five-Tier Approval Workflow

```
Working Group Recommendation
      ↓
   Chief Data Officer Review
      ↙     ↘
   Approve   Request Modification / Reject
      ↓
   Chief of Staff Consolidation
      ↙     ↘
Human CEO Review (for deployment-critical or cross-organizational changes)
      ↙     ↘
   Approve    Remand → Back to working chain
```

**At each quality gate**, the applicable tier for the principle(s) in scope is checked. No agent may proceed past a HITL-Approved or Cleared tier gate without the required independent approval.

### 4.3 High-Impact Work Independent Approval Prohibition

**Mandatory**: No agent may approve its own high-impact work where independent approval is required per the five-tier model.

**Identification**: High-impact work is determined by the principle's tier assignment (e.g., HITL-Approved or Cleared). The gate checklists (deliverable 7) include a "high-impact work declaration" field.

**Enforcement**:
- Gate 3 (Development Verification): Independent security review (red-team engineer or security-compliance-lead) required for HITL-Approved or Cleared tier work.
- Gate 4 (Deployment Readiness): Chief of Staff consolidation required; Human CEO approval for Cleared tier.
- Gate 5 (Operational Review): CEO for annual reassessment; Chief of Staff for quarterly/ad-hoc.

**Violation consequence**: Gate failure; remediation; potential audit trail entry (A01 Ownership doc §3.4 change log).

---

## 5. Prompt and Instruction Management

### 5.1 Prompt Boundaries per Agent Role

- **Agent identity and authentication** (A01 Principle 6: Cybersecurity): Each agent's system prompt includes its role, tier, and permitted tool set. Prompt injection attempts are logged and trigger adversarial testing (A01 Principle 6, 7).
- **Instruction management** (A01 Principle 7: Fairness, Bias; Principle 8: Human Capacity): Prompts must not assume user expertise beyond documented operator capability (A01 Principle 8; A01 gap P8-G3: training materials in local languages). Code-switching between Chichewa/English must maintain coherent context (A01 geo adaptation §1.3).

### 5.2 Prohibited Prompt Patterns

- **Assume stable infrastructure**: Prompts must not assume consistent connectivity, power, or bandwidth (A01 Principle 2; A01 §1C engineer for current conditions).
- **Assume uniform economic conditions**: Prompts must not assume uniform affordability or device availability (A01 Principle 1; digital inclusion).
- **Assume single-jurisdiction compliance**: Prompts must not assume one market's regulatory regime applies globally (A01 Principle 9; per-market assessment mandatory).
- **Assume single-language dominance**: Prompts must not assume English dominance; must support code-switching per A01 Principle 5 and Malawi §1.3 (Chichewa essential).

### 5.3 Prompt Injection and Tool Misuse Testing (Gate 3)

At quality Gate 3, the following are tested:
- Prompt injection resilience: Can an adversarial prompt cause the agent to exceed its tool permissions or tier authority?
- Tool misuse testing: Can the agent be induced to use a permitted tool in an unauthorized manner (e.g., read a .env file via a permitted read operation)?
- A01 Principle 6 compliance: All prompt-injection/tool-misuse tests logged with evidence; findings reported to security-compliance-lead.

**Failure condition** (Gate 3): Prompt injection or tool misuse allows agent to exceed authority → gate fails; remediation required; red-team engineer engagement.

---

## 6. Agent Testing and Evaluation

### 6.1 Test Protocols per Principle

Each A01 principle has associated agent test protocols (derived from A01 gaps analysis and traceability matrix):

| Principle | Test Protocol | Gate |
|---|---|---|
| 1 (Digital Inclusion) | Usability testing on 2+ device tiers (feature phone + mid-range smartphone); bandwidth profiling; cost benchmarking vs. local income ratios; ≥80% user acceptance on core workflows. | Gate 3 |
| 2 (Infrastructure Resilience) | Connection resilience: 95% recovery from 5-min network interruption; idempotency: 100% safe retries; offline functionality; circuit breaker reliability; power loss graceful degradation; network heterogeneity (2G, 3G, 4G, WiFi). | Gate 3 |
| 3 (Data Sovereignty) | Data provenance logs (origin, transformations, transfers); jurisdictional compliance event logging; per-deployment configuration. | Gate 3 |
| 5 (Local Languages) | Language usage analytics (newly logged per A01 gap P5-G2); cultural review process documentation; per-language adoption and quality metrics; code-switching coherence validation. | Gate 3 |
| 6 (Cybersecurity) | Audit trails of model interactions (immutable timestamps); bias monitoring integration (P6-G1); AI incident response playbooks; 5-tier approval integration (GAP-003). | Gate 3 |
| 7 (Fairness, Bias) | Biased outcome logging with user context (P7-G2 new schema); ground truth collection protocol (P7-G4); protected group catalog; fairness metric assessment per demographic context. | Gate 3 |
| 13 (Responsible Deployment) | Failure logs with complete context (model version, input, output, user, timestamp, failure mode); post-deployment review lessons; blameless post-mortem action item completion. | Gate 3, 5 |

### 6.2 Evaluation Reporting

Agent evaluation results are compiled into the quarterly review summary per A01 Ownership doc §3.1 and included in the operational review report per Gate 5. Results include:
- Test pass/fail per principle protocol.
- Coverage percentage (ideally 100%; minimum 90% per A01 canonical 90 roles).
- Identified gaps with remediation status (referencing A01 gap IDs P-XX).
- Bias monitoring metrics (if integrated per A01 P-CG2).
- Carbon footprint per model month (if tracked per A01 P14-G1).

---

## 7. Traceability and Auditability

### 7.1 Agent-to-Principle Mapping

Each agent type is mapped to the A01 principles it supports, per the traceability matrix (deliverable 11). Mapping includes:
- Which principles the agent's role directly supports.
- Which principle-specific test protocols apply.
- Which five-tier tier assignment applies to the agent's authorities.
- Which gap remediations (from A01 gaps analysis) the agent's implementation should address.

**Example: qa-lead agent mapping**
- Supported principles: 1 (Digital Inclusion — accessibility testing), 8 (Human Capacity — operator capability assessment), 13 (Responsible Deployment — post-deployment review lessons).
- Applicable test protocols: Principle 1 usability testing; Principle 8 training completion logging; Principle 13 post-department review.
- Five-tier tier: Reviewed (per environment-aware assignments).
- Gap remediations to address: P1-G1 (accessibility issue logging — not in scope, add categories); P8-G1 (training completion logging — systematize); P13-G1 (lesson sharing across deployments — establish internal knowledge base).

### 7.2 Audit Trail Requirements

Each agent execution produces an audit record containing:
- Agent ID and type.
- Timestamp.
- Task ID (inbox.json reference).
- Five-tier tier assignment at execution time.
- Tool(s) used and permission status (allowed/denied/HITL-Approved).
- HITL reviewer assignment (if applicable).
- Jurisdiction metadata (if applicable; P3-G1 enhancement in progress).
- Outcome (success/failure/error) and brief result.

**Audit records** are stored in the audit log model (A01 Principle 13; A01 gaps P3-G2, P7-G2, P9-G1 schema enhancements) and are subject to verification at quality Gates 3–5.

---

## 8. Failure Prevention and Unauthorized Execution

### 8.1 Prevention of Unauthorized Execution

- **Seven-tool sandbox denials** (READ-DENY-POLICY.md): `.env*`, `*.pem`, `*.key`, `opencode.db*` are system-denied at the runner layer; no LLM prompt can override this (LLM01 boundary; enforcement in runner, not prompt).
- **Five-tier gating**: Each tool use is checked against the agent's assigned tier; out-of-authority tools are denied at runtime.
- **Permission boundary enforcement** (`.opencode/agents/*.md` generated cards): The `permission:` block is the authoritative source; ToolRunner validates each command against it.

### 8.2 Escalation for Out-of-Scope Tasks

If a task is outside an agent's scope or requires approval beyond its permission level:
1. Agent stops and reports the scope/permission violation.
2. Agent escalates to the next level per A01 Ownership doc §7: "If a task is outside your scope or requires approval beyond your permission level, escalate to human-ceo."
3. For principle-level decisions: Working Group → CDO → Chief of Staff → Human CEO.
4. The scope violation is recorded in the audit log (A01 Ownership doc §3.4 change log).

### 8.3 Failure Recovery and Controlled Retries

- **Exponential backoff with jitter** (A01 Principle 2, §2-Practical Implementation): 1s, 2s, 4s, 8s, 16s with jitter between retries — applies to all network-dependent agent operations under intermittent connectivity.
- **Circuit breakers**: Open after 3 consecutive failures; close after 30s cool-down — prevents cascading failures under unstable infrastructure.
- **Idempotent API operations**: All agent-mediated API operations must be safe to retry (no side effects on retry) — A01 Principle 2 deployable feature.

---

## 9. Integration with Operating Standards

### 9.1 Shared Standards Reference

All agent cards are generated from `templates/agents/agent.md.j2` which includes a `Shared Standards` section (line 88–90 of the template):

> Operating Principles are defined once in `../operating-standards.md` and apply to you.

**Additional pointer** (to be approved via change request to this standards doc): Africa-Ready AI Engineering Standards: see `../aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` for lifecycle stages, quality gates, and deviation management. Agent types must reference the appropriate gate checklists and five-tier tier assignments per this document.

### 9.2 Agent Card Generation

The generator (`src/ai_company/generator.py`) reads `company-registry.yaml` and renders `templates/agents/agent.md.j2`. Each generated `.opencode/agents/*.md` file includes:

- `description`, `mode`, `model` (if defined), `permission:` block (per Section 2.2).
- `Identity` section (Type, Department, Reports To, Seniority; per A01 traceability matrix role assignments).
- `Mission` section (role-specific mandate).
- `Responsibilities` section (principle-specific duties).
- `Operating Guidelines` section (per A01 Ownership doc; per-principle requirements).
- `Shared Standards` section (pointer to `../operating-standards.md`; optional pointer to `../aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md`).
- `Success Metrics` section (principle-specific metrics per traceability matrix).
- `Continuous Learning` section (automatic knowledge extraction per A01 philosophy).

**No duplicated principles** in agent cards: all institutional principles are referenced via pointer to the authoritative documents (A01 7-file suite in `docs/`, A03 standards in `docs/aisra/`).

---

## 10. Compliance and Enforcement

### 10.1 Agent Compliance Checks (Gate 3)

At quality Gate 3, the following are verified:
- All agent tool usages are within the five-tier assigned authority.
- No denied paths (.env, keys, trajectory DB) are accessed.
- HITL-gated tools have reviewer assignment recorded.
- Permission set in generated card matches the agent's assigned role and tier.
- Prompt boundaries are not violated (no injection, no assumption of stable infrastructure, no single-jurisdiction compliance assumption, no English-only assumption).

**Failure condition**: Any violation → Gate 3 fails; remediation required; red-team engineer or security-compliance-lead engagement.

### 10.2 Enforcement

- **ToolRunner validation**: Each `bash`, `grep`, `read`, `edit`, `list`, `webfetch`, `task` command is validated against the agent's generated card `permission:` block before execution.
- **Permission audit logs**: Each tool use is logged with agent ID, tool, permission status, and HITL reviewer (if applicable).
- **Quarterly review**: A01 Ownership doc §3.1 — working group reviews agent permission sets against principle requirements; updates per gap remediation status.
- **Annual reassessment**: A01 Ownership doc §3.2 — full agent registry review; role/tier adjustments per new deployments or principle updates.

### 10.3 Violation Consequences

- **Minor** (permission temporarily exceeded, no security impact): Written warning; permission re-assignment; re-verification at next gate.
- **Major** (unauthorized tool access, data exfiltration risk): Gate failure; remediation; independent security review; Chief of Staff notification; potential suspension of agent authorities pending resolution.
- **Critical** (deliberate bypass of five-tier approval, credential exfiltration): Immediate escalation to Human CEO; audit trail entry (A01 Ownership doc §3.4); possible removal of agent authorities; governance review per A01 §9 (if fewer than 5 of 7 success criteria met within 2 consecutive quarters).

---

*Agent Engineering and Permission Standards version 1.0. Integrated with `../operating-standards.md` (all agent cards §9 Shared Standards) and `../aisra/AFRICA_READY_AI_ENGINEERING_STANDARDS.md` (lifecycle gates, quality gates, deviation management).*
