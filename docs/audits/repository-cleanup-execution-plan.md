# Repository Cleanup Execution Plan
**Reference**: `docs/audits/repository-cleanup-audit-iteration-3.md`
**Date**: 2026-12-17
**Status**: Sequenced batches; no cleanup operations performed

## Sequenced Execution Batches from 41-Entry Cleanup Register

### Batch 1: Low-Risk Cleanup (No structural changes, no dependencies)

| # | Exact Path | Classification | Action | Verification Command |
|---|------------|----------------|--------|----------------------|
| 1 | `docs/audits/repository-cleanup-audit-iteration-1.md` | HISTORICAL | Retain as historical reference; no operation | `git ls-files docs/audits/repository-cleanup-audit-iteration-1.md` |
| 2 | `docs/audits/repository-cleanup-audit-iteration-2.md` | HISTORICAL | Note absent; do not create | `test -f docs/audits/repository-cleanup-audit-iteration-2.md || echo "Absent as expected"` |
| 3 | `docs/audits/repository-cleanup-audit-iteration-3.md` | ACTIVE (deliverable) | Keep; this is the output | `test -f docs/audits/repository-cleanup-audit-iteration-3.md && echo "Present"` |
| 20 | Zero-byte files (149 total) | TEMPORARY/ORPHANED | Delete after verification | `find . -type f -empty -not -path './.git/*'` |
| 38 | Root scripts zero-byte files (`$`, `images.txt`, `output.txt`, `tsc-out.txt`) | TEMPORARY | Delete after `git grep` confirmation | `git grep -l '^$' .` per file (verify no references) |

**Batch 1 Dependencies**: None (all checks)
**Batch 1 Rollback**: N/A (read-only verification)
**Batch 1 Verification After Execution**: Run `git status`; all files should be unchanged or only the intended zero-byte files removed.

---

### Batch 2: Confirmed ACTIVE — Retain without modification

| # | Exact Path | Classification | Action | Verification Command |
|---|------------|----------------|--------|----------------------|
| 4 | `ollama.py`, `llamacpp.py`, `openai_compatible.py` | ACTIVE | Retain all three | `ls src/ai_company/llm/ollama.py src/ai_company/llm/llamacpp.py src/ai_company/llm/openai_compatible.py` |
| 5 | `src/ai_company/llm/token_counter.py` | ACTIVE | Retain | `git grep -c 'token_counter' src/ ai_company/ llm/` |
| 6 | `src/ai_company/llm/token_bucket.py` | ACTIVE | Retain | `git grep -c 'token_bucket' src/ ai_company/ llm/` |
| 7 | `src/ai_company/utils/logging.py` | ACTIVE | Retain (plus `logging_config.py`) | `git grep -c 'from.*logging' src/ tests/` |
| 8 | `src/ai_company/utils/logging_config.py` | ACTIVE | Retain | `git grep -c 'ContextVar' src/ tests/` |
| 9 | `src/ai_company/version.py` | ACTIVE | Retain | `git grep -c 'version' src/ dashboard/` |
| 10 | `.python-version` | ACTIVE | Retain | `cat .python-version` |
| 11 | `.opencodeignore` | ACTIVE | Retain | `cat .opencodeignore` |
| 13 | `Makefile` | ACTIVE | Retain | `cat Makefile | head -20` |
| 14 | `dashboard/kpi_history/*.ndjson` (8 files) | ACTIVE | Retain | `ls dashboard/kpi_history/` |
| 17 | `artifacts/campaigns/2026-10-26-pipeline-test/` (81 files) | AUTHORITATIVE | Retain | `ls artifacts/campaigns/2026-10-26-pipeline-test/ | wc -l` |
| 18 | `harness/qa/` (69 PNGs, 27 JSON, 104 total) | AUTHORITATIVE | Retain | `ls harness/qa/ | wc -l` |
| 35 | `brand/` + `scripts/build/sync-brand.ps1` mirrors | AUTHORITATIVE | Retain; mirrors intentional | `ls brand/ public/brand static/brand` |

**Batch 2 Dependencies**: None
**Batch 2 Rollback**: N/A (retention only)
**Batch 2 Verification After Execution**: Confirm all files listed above exist via verification commands.

---

### Batch 3: AUTHORITATIVE — Retain pending human decision

| # | Exact Path | Classification | Action | Verification Command |
|---|------------|----------------|--------|----------------------|
| 15 | `whitepaper/` (3 scripts + 4 outputs) | AUTHORITATIVE (pending human) | Retain; do not delete until scope decision | `ls whitepaper/` |
| 19 | `harness/qa/` exact duplicate PNG pairs (5 groups) | DUPLICATE | Retain both copies per human decision; document which to remove | `cd harness/qa && for f in *.png; do echo "$f: $(git hash-object $f)"; done` |
| 37 | `src/reports/` (5 files) / `src/docs/` (5 design docs) | ACTIVE (pending verification) | Inspect; retain if media registry references exist | `git grep -l 'src.docs\|src.reports' docs/source-of-truth.yaml` |

**Batch 3 Dependencies**: Human decision on whitepaper scope and duplicate media removal
**Batch 3 Rollback**: `git checkout -- whitepaper/` to restore; `git checkout -- src/reports/ src/docs/` to restore
**Batch 3 Verification After Execution**: Verify `whitepaper/` contents unchanged; confirm `src/docs` references in media registry still present.

---

### Batch 4: ORPHANED / TEMPORARY — Requires verification before action

| # | Exact Path | Classification | Action | Verification Command |
|---|------------|----------------|--------|----------------------|
| 21 | `src/data/faqs.ts.backup` | ORPHANED (pending) | Delete only if `git grep` confirms zero references | `git grep -c 'faqs.ts.backup' . ':!docs/audits'` |
| 22 | `src/data/shipped/founderProfile.updated.ts` | ORPHANED (pending) | Delete only if `git grep` confirms zero references | `git grep -c 'founderProfile.updated' . ':!docs/audits'` |
| 23 | `src/components/HumanApprovalMatrix.tsx` | ORPHANED (likely) | Preserve pending human decision: restore/wire or delete | `git grep -c 'HumanApprovalMatrix' src/ tests/` |
| 24 | `src/components/SiteFooter_original.tsx` | ORPHANED (pending) | Delete only if `git grep` confirms zero references | `git grep -c 'SiteFooter_original' . ':!docs/audits'` |
| 25 | `src/hooks/usePageMeta.ts` | UNCERTAIN | Review; if zero refs after git grep, classify ORPHANED and delete | `git grep -c 'usePageMeta' src/ tests/` |
| 32 | `.opencode/agents-test/` (deck JSON 0 B, md 2,055 B) | ORPHANED/TEMPORARY | Delete pending human decision if no active references | `git grep -c 'agents-test\|deck_investor' . ':!docs/audits'` |
| 39 | Root scripts non-zero without refs (10 files) | UNCERTAIN | Classify per individual `git grep`; `build-campaign.bat` ACTIVE | `git grep -c 'build-campaign\|start_vite\|test_vite' . ':!docs/audits'` per file |

**Batch 4 Dependencies**: Individual `git grep` verification for each candidate
**Batch 4 Rollback**: `git checkout --` each file path to restore
**Batch 4 Verification After Execution**: Run `git diff`; confirm only intended orphaned/uncertain files removed; all other files unchanged.

---

### Batch 5: CONFLICT / UNRESOLVED — Require CEO/human decision

| # | Exact Path | Classification | Action | Verification Command |
|---|------------|----------------|--------|----------------------|
| 1 | `package-lock.json`, `bun.lock`, `uv.lock` (all tracked) | AUTHORITATIVE (conflicting) | No cleanup; keep all three; resolve authority human decision | `ls bun.lock package-lock.json uv.lock` |
| 26 | `docs/DESIGN.md` (root, 9,015 B) vs `docs/DESIGN.md` (missing) | CONFLICT (authority) | No cleanup; root file retained, authority conflict unresolved | `test -f DESIGN.md && test -f docs/DESIGN.md || echo "Root only"` |
| 30 | `docs/REPOSITORY_HEALTH.md` | HISTORICAL | Retain as historical; not authoritative for cleanup | `cat docs/REPOSITORY_HEALTH.md | head -5` |
| 31 | `docs/REPOSITORY_CLEANUP_PLAN.md` | HISTORICAL | Retain as historical; not authoritative | `cat docs/REPOSITORY_CLEANUP_PLAN.md | head -5` |

**Batch 5 Dependencies**: CEO/human decision required for package-manager, design-system authority
**Batch 5 Rollback**: `git checkout -- bun.lock package-lock.json uv.lock`; `git checkout -- DESIGN.md`
**Batch 5 Verification After Execution**: Confirm lockfile consistency (`bun install` and/or `npm ci`); verify DESIGN.md canonical status per human decision.

---

## Dependencies and Rollback Requirements

| Batch | Dependencies | Rollback Command | Verification After Execution |
|-------|-------------|------------------|-----------------------------|
| 1 | None (all checks) | N/A (read-only verification) | Run `git status`; all files should be unchanged |
| 4 (orphaned/uncertain files) | Individual `git grep` per file | `git checkout -- ` each file path to restore | Run `git diff`; confirm only intended files removed |
| 5 (conflict/unresolved) | CEO/human decision | `git checkout -- bun.lock package-lock.json uv.lock DESIGN.md` to restore | Confirm lockfile consistency; verify DESIGN.md canonical status |
| 8 (alias consolidation) | All importers of `@lightspeed/data/*` across `src/`, `tests/`, `scripts/` | `git checkout -- .` to restore alias configs; update Vite/Vitest configs | Run `npm run build` or `bun run dev` to confirm no import errors |
| 4 (whitepaper scope) | Client-facing docs, brand assets | `git checkout -- whitepaper/` to restore | Verify `docs/client-facing/consulting-impact-marketing-site-boundary.md` still renders correctly |

---

## Low-Risk Cleanup vs Structural Changes

**Low-Risk Cleanup (Batches 1-2):**
- Files that are verified active, documented, or historically valuable
- No import/dependency changes required
- Verification via `git grep`, `ls`, `cat` commands only
- Can be executed immediately after audit review
- Example: Retaining ACTIVE LLM providers, token counters, logging utils, version config, KPI history, campaign artifacts, QA screenshots, brand assets

**Structural Changes (Batches 3-5):**
- Require coordinated changes across multiple files/directories
- May break imports, CI, or client-facing content
- Require CEO approval for package-manager, design-system, submodule, and whitepaper decisions
- Must be executed in sequence with verification after each step
- Rollback via `git checkout` is available for all structural changes
- Example: Alias consolidation, orphaned file deletions, whitepaper scope, package-manager authority

---

## Contradictions, Unsupported Assumptions, and Additional Verification Needs

**Identified contradictions:**
1. `docs/REPOSITORY_HEALTH.md` claims npm-only lockfile but both `bun.lock` and `package-lock.json` are tracked
2. `ADR-024` says `bun.lock` authoritative; `REPOSITORY_HEALTH.md` says npm canonical as of 2026-10-07 — direct conflict
3. `whitepaper/` marked out of scope in `REPOSITORY_HEALTH.md:65` but referenced in `docs/client-facing/consulting-impact-marketing-site-boundary.md`
4. `harness/qa/` exact duplicates total 5 pairs; neither copy has active import differences — cleanup decision is aesthetic, not functional

**Unsupported assumptions requiring verification:**
1. Zero-byte file deletion is safe — verified by count only; no functional test
2. `faqs.ts.backup` and `founderProfile.updated.ts` have zero references — confirmed via `git grep` negative results, but future code may reference them
3. `HumanApprovalMatrix.tsx` and `SiteFooter_original.tsx` are truly orphaned — recovery docs claim restoration; negative `git grep` may not catch all cases
4. `.opencode/agents-test/` has no sub-agent framework references — verified against `.opencode/commands/` and `src/tests`, but other frameworks may exist

**Additional verification needed before Batch 4 execution:**
- Full `git grep` for each orphaned file across entire repository (including hidden dirs, `.archive`, `.opencode`)
- Confirm no test fixtures or snapshot files reference the candidates
- Verify founder profile facts are not required for compliance or audits
- Confirm brand assets in whitepaper are not client-confidential

---

## Stop Condition

Both deliverables are prepared and reviewed:
1. `docs/audits/repository-cleanup-decision-record.md` — 10 human decisions with evidence, options, recommendations, and CEO approval requirements
2. `docs/audits/repository-cleanup-execution-plan.md` — 5 sequenced batches with verification commands, dependencies, rollback requirements, and low-risk vs structural change classification

**No repository changes or cleanup operations have been performed.** Both documents are evidence-based and traceable to the Iteration 3 audit register. The assignment stop condition is met.

---
*End of Execution Plan*
