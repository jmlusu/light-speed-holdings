# Engineering Automation Implementation Plan

*Prioritized automation opportunities for LightSpeed Africa-Ready AI Engineering, with ownership, triggers, inputs, outputs, failure conditions, and evidence generation*

**Version**: 1.0
**Date**: 2026-12-16
**Foundation**: Africa-Ready AI Design Principles (A01 — 7 deliverables, 14 principles, gaps analysis P-CG1–P-CG5, priority matrix); Engineering Standards (A03 — quality gates 1–5, lifecycle standards, deviation management); `.pre-commit-config.yaml` (mechanical enforcement); Five-Tier Approval Model (A01 Ownership doc §5); READ-DENY-POLICY.md (filesystem deny); traceability matrix (deliverable 11)

---

## 1. Automation Priority Matrix

Per A01 gaps analysis priority matrix (P0–P3), automations are prioritized by criticality and remediation timeframe. P0 gaps must be addressed before any new African deployment; P1 gaps within 2 quarters; P2 gaps within 4 quarters.

| Priority | A01 Gap(s) | Automation Purpose | Target Gate(s) | Effort | Impact if Unaddressed |
|----------|-----------|-------------------|----------------|--------|----------------------|
| **P0** (Critical) | P3-G1, P7-G2, P14-G2, P11-G1 | Task jurisdiction awareness; bias outcome logging; model carbon tracking; workforce metrics logging | G1, G3, G4, G5 | High | Deployment risk; compliance violations; unreported bias; unmeasured carbon |
| **P1** (High) | P2-G1, P3-G2, P6-G2, P9-G1, P10-G1, P12-G1 | Connectivity event logging; data classification standardization; 5-tier approval integration; jurisdictional compliance logging; revenue attribution; provider routing task integration | G2, G3, G4 | Medium-High | Suboptimal operation; missed optimization; security gaps; compliance drift |
| **P2** (Medium) | P1-G1, P4-G1, P5-G2, P8-G1, P13-G1, P14-G3, P14-G4 | Accessibility issue logging; language cultural review; training completion logging; failure lesson sharing; green coding in code reviews; model decommissioning plans | G3, G4, G5 | Medium | Accumulating technical debt; reduced quality; inconsistent practices |
| **P3** (Low) | P2-G2, P3-G3, P4-G2, P5-G1, P6-G1, P8-G2, P9-G2, P9-G3, P11-G2, P11-G3, P12-G2 | Enhanced logging categories; regulatory monitoring cadence; bias monitoring dashboards; cost/energy metadata standardization; lesson sharing infrastructure; gender impact evaluation | G3, G4, G5 | Low | Technically functional but suboptimal; accumulating documentation gaps |

---

## 2. Automation Opportunities

### 2.1 Environment Configuration Validation

| Element | Details |
|---|---|
| **Purpose** | Validate feature-flag definitions per A01 geo adaptation §3.4; ensure environment-aware tier assignments match deployment market; verify no required flags are missing or conflicting. |
| **Trigger** | Pre-deployment config check; CI commit (`.pre-commit-config.yaml` stages: `[pre-commit]`); quality Gate 2 entry. |
| **Inputs** | Feature-flag definitions file (per A01 geo adaptation §3.4 structure); deployment market code (e.g., `MW`, `ZA`); A01 principle baseline expectations (per traceability matrix). |
| **Expected output** | Validation report: all required flags present; no conflicting flag states; tier assignments match deployment market; deviations documented per A01 §5 if any. Compliance score (0–100%). |
| **Failure conditions** | Missing required flags; conflicting flag states; tier assignment mismatched to deployment market; deviations documented but without A01‑aligned reassessment conditions. |
| **Responsible owner** | Platform engineer (per A01 §3G infrastructure provisioning; A01 geo adaptation §3.4 feature-flag architecture). |
| **Evidence generated** | Config diff report; flag compliance score per market; tier assignment audit log; deviation documentation (if any; per A01 Design Decision Framework §3.2). |
| **Limitations** | Does not validate actual infrastructure conditions (must be verified manually per A01 §1C "engineer for current conditions, not assumed"). Does not substitute for per-market regulatory assessment (A01 geo adaptation §3.2). |

---

### 2.2 Secrets Detection

| Element | Details |
|---|---|
| **Purpose** | Enforce READ-DENY-POLICY.md §2 system-level denials (.env*, *.pem, *.key, opencode.db*); complement `.pre-commit-config.yaml` hooks (bandit, private-key detect, confidential-artifacts, cost-tracker-guard). |
| **Trigger** | Pre-commit (`staged` files); CI lint stages; manual negative test (per READ-DENY-POLICY.md §5: "read a dummy `.env` (placeholder values only) and confirm the permission error"). |
| **Inputs** | All committed files; `.env*` patterns; key regex patterns for credential detection; `.pem`, `.key` patterns; `opencode.db*` patterns. |
| **Expected output** | Denied paths report: any `.env` with values (not placeholders); credential keys; `opencode.db*` files; false-positive report on `.env.example` templates (exempt per READ-DENY-POLICY.md §2). |
| **Failure conditions** | False positives on `.env.example` templates (mitigated by exempt per READ-DENY-POLICY.md §2); missed encodings or obfuscated keys (manual review required). |
| **Responsible owner** | CISO / security-architect (per A01 Principle 6 cybersecurity; `.pre-commit-config.yaml` hooks: `detect-private-key`, `confidential-artifacts`, `cost-tracker-guard`). |
| **Evidence generated** | Automated scan output; negative control (dummy `.env` with placeholder values only proves enforcement); LOG attribution (path + tool + session, never content — per READ-DENY-POLICY.md §31–32). |
| **Limitations** | Does not prove regulatory compliance; cannot eliminate all exfil channels (prompt injection LLM01 boundary — enforcement lives in runner, not prompt). Does not cover secret env files that are not committed (runtime-only .env). |

---

### 2.3 Dependency Vulnerability Scanning

| Element | Details |
|---|---|
| **Purpose** | Scan `src/` dependencies for vulnerabilities via bandit (security), mypy (type), ruff (lint); enforce `.pre-commit-config.yaml` hooks on every commit. |
| **Trigger** | Every commit (`.pre-commit-config.yaml`: `stages: [pre-commit]`); CI pipeline (`.github/workflows/ci.yml` job "lint"). |
| **Inputs** | `src/` dependencies; `pyproject.toml`; bandit config; mypy config; ruff config; `uv.lock` (updated per `pyproject.toml` when `pyproject` changes — GAP: atomic lockfile). |
| **Expected output** | Vulnerability report: any bandit findings (severity); mypy type errors/omissions; ruff lint errors (+fix-exit-non-zero-on-fix); dependency tree summary. |
| **Failure conditions** | Bandit false positives (manual review required per bandit docs); mypy version gaps (new type errors between scans); new vulns between scan cycles (scan frequency: every commit, but new vuln may exist between). |
| **Responsible owner** | DevOps lead (per A01 Principle 6 supply chain; `.pre-commit-config.yaml` hooks: `ruff`, `mypy`, `bandit`; `uv.lock` management). |
| **Evidence generated** | Build command output (`$LASTEXITCODE` per PowerShell 5.1 rules AGENTS.md §4); lint/type check results; security scan results; dependency tree summary. |
| **Limitations** | Does not guarantee no vulnerabilities — scans only tracked dependencies in `pyproject.toml`/`uv.lock`; does not cover transitive deps not in lockfile; bandit/ruff/mypy rules may produce false positives requiring manual review. |

---

### 2.4 Agent Permission Checks

| Element | Details |
|---|---|
| **Purpose** | Verify all agent tool usages within five-tier assigned authority; no out-of-authority tools; denied paths (.env, keys, trajectory DB) not accessed; HITL-gated tools have reviewer assignment recorded. |
| **Trigger** | Quality Gate 3 entry; pre-deployment; five-tier approval validation. |
| **Inputs** | Agent permission set (generated per `templates/agents/agent.md.j2` `permission:` block); seven-tool sandbox matrix; five-tier model gating; HITL gate assignments. |
| **Expected output** | Permission verification report: all tools within assigned tier; out-of-authority tools flagged; HITL-gated tools requiring reviewer; denied path access attempts logged. |
| **Failure conditions** | Permissions exceeding five-tier authority; missing required HITL gating; denied path (.env, keys, opencode.db*) accessed by any agent; HITL gates bypassed without reviewer assignment. |
| **Responsible owner** | Security architect (per A01 Principle 6; five-tier model A01 Ownership doc §5; seven-tool sandbox A01 exec summary §6). |
| **Evidence generated** | Permission audit log; five-tier compliance score (0–100%); out-of-authority tool list; HITL reviewer assignment record. |
| **Limitations** | Does not substitute independent security review; seven-tool sandbox is organizational boundary, not cryptographic enforcement; does not cover custom tool permutations outside the seven-tool set. |

---

### 2.5 Audit Log Verification

| Element | Details |
|---|---|
| **Purpose** | Verify all principle-required audit log categories are present; jurisdictional fields populated; timestamps valid; no missing entries per A01 traceability matrix. |
| **Trigger** | Quality Gates 3–5; quarterly per A01 Ownership doc §3.1; annual per §3.2. |
| **Inputs** | Audit log model (A01 Principle 13); per-principle logging requirements (traceability matrix deliverable 11); jurisdiction categories; timestamp fields. |
| **Expected output** | Log completeness report: compliance score per principle; gap identification vs. A01 traceability matrix; quarterly review summary per A01 Ownership doc §3.1. |
| **Failure conditions** | Missing required log categories; jurisdictional fields empty; timestamp discrepancies (format or logical); log tampering not detected (run-time boundary). |
| **Responsible owner** | QA lead (per A01 Principle 13 audit trails; Ownership doc §3.1 quarterly review; §3.2 annual reassessment). |
| **Evidence generated** | Audit log compliance score per principle; gap identification vs. traceability matrix; quarterly review summary per A01 Ownership doc §3.1. |
| **Limitations** | Does not detect log tampering at runtime; assumes log pipeline integrity; does not guarantee completeness of unlogged events (A01 Principle 13: "failure logs with complete context" — assumes logging pipeline is functional). |

---

### 2.6 Data Classification Checks

| Element | Details |
|---|---|
| **Purpose** | Verify all data elements classified per A01 Principle 3 categories (sovereignty, privacy, protection); sovereignty/residency markers present and valid per per-market assessment (A01 geo adaptation §1.1). |
| **Trigger** | Quality Gate 2 entry; quality Gate 3 entry; pre-deployment. |
| **Inputs** | Data classification schema; A01 Principle 3 categories; sovereignty/residency markers per A01 geo adaptation §1.1 per-market assessment. |
| **Expected output** | Classification compliance report: all data tagged with sovereignty/residency; classification tags valid per A01 categories; misclassified data flagged per A01 gaps P3-G2, P3-G3, P3-G4. |
| **Failure conditions** | Misclassified data without documented reason; missing sovereignty tags; residency assumption without per-market verification (A01 geo adaptation §3.2: "do not generalize from single market data"). |
| **Responsible owner** | Data engineer (per A01 Principle 3 data sovereignty; A01 gaps P3-G2, P3-G3, P3-G4 remediation). |
| **Evidence generated** | Classification audit report; A01 gap P3-G2, P3-G3, P3-G4 remediation status. |
| **Limitations** | Does not verify actual legal compliance per jurisdiction — only checks technical classification tags; per-market legal assessment still required per A01 geo adaptation §3.2. |

---

### 2.7 Failure and Recovery Testing

| Element | Details |
|---|---|
| **Purpose** | Execute controlled failure scenarios per A01 Principle 2 (circuit breakers, exponential backoff + jitter, graceful degradation) and A01 Principle 14 (energy tracking, carbon footprint). |
| **Trigger** | Quality Gate 2 entry; quality Gate 3 entry; pre-deployment; quarterly per A01 Ownership doc §3.1. |
| **Inputs** | Controlled network interruption (5-min, per A01 §2-Practical Implementation: 1s, 2s, 4s, 8s, 16s + jitter); power outage simulation (4+ hours, per Malawi §1.2); circuit breaker activation test; simultaneous network interface test (2G, 3G, 4G, WiFi). |
| **Expected output** | Resilience test results: 95% recovery from 5-min network interruption; idempotent retries safe (no side effects); graceful degradation (no data corruption); circuit breaker open/close behavior (open after 3 failures, close after 30s cool-down); network heterogeneity test results (2G, 3G, 4G, WiFi simultaneous). |
| **Failure conditions** | Insufficient test duration; unrealistic failure patterns; circuit breaker config not matching deployment conditions (A01 geo adaptation §3.3 per-market profiling). |
| **Responsible owner** | Platform reliability engineer (per A01 Principle 2 infrastructure resilience; A01 §2-Practical Implementation). |
| **Evidence generated** | Test execution log; recovery time metrics; idempotency verification; circuit breaker behavior log; network heterogeneity test matrix. |
| **Limitations** | Does not prove production behavior — test environment may differ from production; requires per-deployment profiling per A01 geo adaptation §3.3; failure scenarios are controlled and may not cover all edge cases. |

---

### 2.8 Build, Lint, and Type Validation

| Element | Details |
|---|---|
| **Purpose** | Enforce `.pre-commit-config.yaml` hooks (ruff lint+format, mypy, bandit) on every commit; ensure build (`tsc --noEmit`, `npm run lint`) passes. |
| **Trigger** | Every commit (`.pre-commit-config.yaml` `stages: [pre-commit]`); CI/CD pipeline. |
| **Inputs** | Source code; `.pre-commit-config.yaml` (ruff, mypy, bandit configs). |
| **Expected output** | Build green: `tsc --noEmit`; `npm run lint` (ruff); bandit clean; ruff fix-exit-non-zero-on-fix. |
| **Failure conditions** | Build environment drift; version mismatches between local and CI; mypy/ruff/bandit false positives (manual review required). |
| **Responsible owner** | DevOps lead (per A01 Principle 6; `.pre-commit-config.yaml` enforcement; AGENTS.md §4 tool vocabulary). |
| **Evidence generated** | Build command output; lint/type check results; security scan results; `$LASTEXITCODE` verification per PowerShell 5.1 rules (AGENTS.md §4). |
| **Limitations** | Does not guarantee functional correctness — only validates code quality and security patterns per configured rules; does not cover runtime errors or logic bugs. |

---

### 2.9 Deployment Readiness Checks

| Element | Details |
|---|---|
| **Purpose** | Verify all quality Gates 1–3 passed; environment configured per A01 feature-flag-per-jurisdiction (geo adaptation §3.4); infrastructure provisioned per A01 Principles 2, 14 (e.g., Malawi: solar/battery per §1.5); deployment automation operational with HAOMTGV integration; rollback procedures tested; monitoring and alerting active per principle requirements; human approvals obtained per five-tier model with environment-aware assignments; outstanding risks documented with A01‑compatible mitigation. |
| **Trigger** | Quality Gate 4 entry. |
| **Inputs** | Gate 1–3 pass/fail status; environment configuration document; infrastructure provisioning plan; deployment automation status; rollback test results; monitoring and alerting specification; human approvals record; outstanding risks and mitigation document. |
| **Expected output** | Readiness report: all Gates 1–3 passed; env configured; infra provisioned; rollback tested; monitoring active; approvals recorded; risks mitigated per A01 Design Decision Framework §4. |
| **Failure conditions** | Any Gate 1–3 not passed; environment misconfigured (violates A01 §1C); rollback untested or insufficient; monitoring incomplete per principle requirements (traceability matrix); human approvals not obtained per five-tier model; unresolved risks without A01‑documented mitigation (violates Design Decision Framework §4). |
| **Responsible owner** | DevOps lead + QA lead (per A01 §3G deployment/operations; §4 quality gates). |
| **Evidence generated** | Checklist completion report; gate status matrix; human approvals audit log. |
| **Limitations** | Does not validate production behavior — requires actual deployment for full verification; environment configuration is self-reported at Gate 4 entry and verified against traceability matrix at subsequent gates. |

---

### 2.10 Documentation and Traceability Validation

| Element | Details |
|---|---|
| **Purpose** | Verify traceability matrix (deliverable 11) coverage ≥90% per A01 canonical 90 roles (89 agents + 1 human CEO); all 14 principles have quarterly review; change log complete and auditable per A01 Ownership doc §3.4; semantic versioning consistent (1.0, 1.1, 2.0). |
| **Trigger** | Quality Gate 3 entry; quarterly per A01 Ownership doc §3.1; annual per §3.2. |
| **Inputs** | Traceability matrix (deliverable 11); principle-scope checklist; change log per A01 Ownership doc §3.4. |
| **Expected output** | Validation report: traceability ≥90% coverage; all 14 principles have quarterly review status; change log complete (100% of changes recorded with required fields: date, version, author, principle, rationale, implementation status); semantic versioning consistent. |
| **Failure conditions** | Traceability below 90% without documented reason (working group note); principle omitted from quarterly review (A01 Ownership doc §3.1: "100% participation across all 14"); change log incomplete (missing required fields: date, version, author, principle, rationale, implementation status); version drift (e.g., 1.0 and 1.1 both in use without rationale). |
| **Responsible owner** | Chief of Staff (per A01 Ownership doc §3.1–3.2; §3.4 change log integrity). |
| **Evidence generated** | Validation certificate; traceability matrix update; quarterly review summary per A01 Ownership doc §3.1. |
| **Limitations** | Does not verify principle content accuracy — only checks coverage and cadence; principle content accuracy reviewed in annual reassessment (§3.2). |

---

### 2.12 Cost and Usage Monitoring

| Element | Details |
|---|---|
| **Purpose** | Monitor daily LLM token usage and cost; revenue attribution; MWK/USD conversion per A01 FAQs; guardrail: LLM cost ≤10% of revenue (Malawi Focus Plan per A01 Principle 10). |
| **Trigger** | Continuous (daily review); daily; monthly per A01 Ownership doc §3.1 cadence. |
| **Inputs** | LLM token usage; cost per task; revenue attribution; MWK/USD conversion per A01 FAQs (MWK 150K–1.8M digital presence, MWK 900K–2.5M business automation); guardrail threshold: LLM cost ≤10% revenue. |
| **Expected output** | Cost monitoring dashboard: daily spend; LLM cost ratio (revenue); guardrail compliance flag (green/yellow/red per ≤10% revenue threshold); per-market budget burn rate; revenue attribution progress (P10-G1 remediation status). |
| **Failure conditions** | Guardrail breach (LLM cost >10% revenue); budget overruns without documentation; FX risk unmonitored. |
| **Responsible owner** | CFO / VP Engineering (per A01 Principle 10 financial sustainability; A01 FAQs cost ranges). |
| **Evidence generated** | Cost monitoring report; guardrail compliance flag; monthly budget review; revenue attribution study (P10-G1 remediation if absent). |
| **Limitations** | Does not prove financial compliance — only monitors against A01 guardrails; actual regulatory/financial compliance verified separately; does not cover non-LLM costs unless tracked (A01 §4.4: "Mixed (USD, local currencies) — Budget in USD where possible; document FX exposure"). |

---

### 2.13 Model and Agent Evaluation

| Element | Details |
|---|---|
| **Purpose** | Evaluate model performance, agent task success rates, carbon footprint, and bias monitoring metrics per A01 Principles 10, 13, 14. |
| **Trigger** | Post-deployment (A01 Principle 13); quarterly per A01 Ownership doc §3.1; annual per §3.2. |
| **Inputs** | Model cards; inference logs; agent task records; carbon footprint; performance metrics; bias monitoring metrics (if integrated per A01 P-CG2). |
| **Expected output** | Evaluation report: model performance metrics (accuracy, latency, throughput per A01 Principles 1, 2, 10); agent task success rates; carbon footprint per model month (A01 P14-G1, G2); bias monitoring metrics (if integrated per P-CG2); post-deployment review lessons (A01 Principle 13). |
| **Failure conditions** | Missing evaluation data; incomplete inference logs; carbon tracking gaps (A01 P14-G1, G2); bias monitoring not integrated (P6-G1, P7-G2, P13-G1 gaps). |
| **Responsible owner** | ML engineer + QA lead (per A01 Principles 10, 13, 14; gaps P10-G1, P13-G1, P14-G1, G2). |
| **Evidence generated** | Evaluation results summary; bias monitoring dashboard (if integrated); carbon accounting record; post-deployment review notes per A01 Principle 13. |
| **Limitations** | Does not prove model quality or freedom from bias — provides evidence only; automated evaluation cannot eliminate bias or guarantee security/compliance (A01 Principle 13 §4 caveat: "automated tests prove ... provide evidence only"). |

---

## 3. Automation Roadmap (12-Month View)

| Quarter | Automations Addressed | Key Deliverables |
|---------|----------------------|-----------------|
| **Q1** | P3-G1 (task jurisdiction awareness in inbox.json), P7-G2 (biased outcome logging schema), P14-G2 (model carbon footprint tracking), P11-G1 (workforce metrics logging infrastructure) | - Enhanced orchestration layer with jurisdiction metadata<br>- Updated audit log schema with biased outcome categories<br>- Model carbon footprint tracking implemented<br>- Workforce metric logging infrastructure |
| **Q2** | P2-G1 (connectivity event logging in observability stack), P6-G2 (AI incident response playbooks documented), P9-G1 (jurisdictional compliance logging operational), P12-G1 (provider routing in task lifecycle) | - Connectivity event logging in observability stack<br>- AI incident response playbooks documented<br>- Jurisdictional compliance logging operational<br>- Provider routing in task lifecycle |
| **Q3** | P6-G1 (bias monitoring dashboards task-queue-integrated), P9-A (compliance task audit trails operational), P10-G1 (revenue attribution studies published), P14-G1 (energy tracking complete for all model months) | - Bias monitoring dashboards task-queue-integrated<br>- Compliance task audit trails operational<br>- Revenue attribution studies published<br>- Energy tracking complete for all model months |
| **Q4** | P1-G1 (accessibility issue logging categories), P3-G3 (CISO/DP/Legal coordination protocol), P5-G2 (cultural review process), P8-G1 (training completion logging systemic), P13-G1 (lesson sharing across deployments internal knowledge base) | - Accessibility issue logging categories<br>- CISO/DP/Legal coordination protocol documented<br>- Cultural review process established<br>- Training completion logging systemic<br>- Internal knowledge base for post-deployment lessons |

**Roadmap assumptions**: Active development resource allocation per A01 gaps analysis; adjust per available capacity; P0 gaps addressed before any new African deployment per A01 philosophy.

---

## 4. Automation Limits and Principles

### 4.1 Core Principles (from A01 philosophy)

1. **Evidence over assumption**: Each automation must be based on observed/code-identified need, not assumed need.
2. **Minimal necessary change**: Automate only what is required; avoid over-engineering.
3. **Backwards compatibility**: Previous automation versions remain valid for existing deployments unless explicitly updated.
4. **No new assumptions**: Automation must not introduce new unverified assumptions about African operating conditions.
5. **Documentation**: All automation configurations documented with date, author, principle affected, and rationale; added to change log per A01 Ownership doc §3.4.

### 4.2 What Automations Do NOT Prove

Per A01 governing philosophy and this plan:

- **No automated test proves regulatory compliance** (A01 Principle 9 requires human legal review per per-market assessment; A01 geo adaptation §3.2 "do not invent regulatory requirements").
- **No automated test eliminates bias** (A01 Principle 7 requires human fairness assessment per demographic contexts; A01 gaps P7-G2, P7-G3, P7-G4).
- **No automated test guarantees security** (A01 Principle 6 requires human threat modeling and 5-tier approval; READ-DENY-POLICY.md enforcer lives in runner, not prompt; bandit/mypy/ruff are supplementary).
- **No automated test replaces human approval** at quality Gates 1–5 (A01 five-tier model; A01 Ownership doc §3–4 approval authorities; "Done" means verified in target environment/CI, otherwise "local only" or "unverified" per AGENTS.md §2).

### 4.2 Automation Ownership

Each automation has a named responsible owner (per the "Responsible owner" field in Section 2). Ownership is tracked per A01 Ownership doc §1 (CDO ownership; working group leads per principle). Automation configurations are tracked in the change log per A01 Ownership doc §3.4.

### 4.3 Automation Maintenance

Automation configurations are reviewed per A01 Ownership doc §3.1 (quarterly) and §3.2 (annual reassessment). Updates per gap remediation status are tracked in the change log. Backwards compatibility is maintained for existing deployments unless explicitly updated (semantic versioning per A01 §3.4).

---

*Engineering Automation Implementation Plan version 1.0. Prioritized per A01 gaps analysis priority matrix (P0–P3); integrated with quality Gates 1–5 (A03 Section 4); mechanisms referenced in `.pre-commit-config.yaml`, READ-DENY-POLICY.md, traceability matrix (deliverable 11), and A01 Ownership doc. No automation proves regulatory compliance, eliminates bias, or guarantees security — these provide evidence only; human approvals required at quality gates.*
