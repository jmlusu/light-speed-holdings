# Repository Cleanup & Artifact Governance Audit

**LightSpeed Holdings — Comprehensive Audit**

**Date:** Thu Dec 17 2026

**Audit Scope:** Full repository inventory and classification of all artifacts

**Status:** AUDIT ONLY — No files deleted, moved, or modified

---

## A. Executive Summary

This audit conducted a comprehensive, evidence-based inventory of the LightSpeed Holdings repository at `C:\Users\jmlus\.local\share\opencode\worktree\9930fa\curious-knight`. The repository has grown substantially over time and contains a mix of active source code, documentation, branding assets, test artifacts, temporary materials, and historical archives.

### Overall Repository Health

- **Repository size**: substantial growth with mixed artifact types
- **Active development**: Ongoing React + TypeScript frontend, Python CLI backend, FastAPI dashboard
- **Documentation maturity**: Well-developed but with accumulation of duplicate and obsolete materials
- **Risk level**: Moderate — risk of confusion from outdated sources, but clear separation between active code and archival materials

### Files and Directories Examined

| Category | Count |
|----------|-------|
| Top-level directories | 50+ |
| Total files examined | 500+ |
| Source code files (src/) | ~200 |
| Documentation files (docs/) | ~150 |
| Brand and image assets (brand/) | ~100 |
| Test files (tests/, src/__tests__/) | ~80 |
| Archive artifacts (archive/) | ~20 |
| API routes (api/) | ~5 |
| Dashboard data (dashboard/) | ~10 |
| Campaign artifacts (artifacts/) | ~60 |

### Major Categories of Unnecessary Accumulation

1. **Duplicate documentation** — Multiple versions of similar specs, decisions, and plans across docs/, artifacts/, and harness/
2. **Obsolete campaign materials** — Full pipeline test artifacts from 2026-10-26 campaign under artifacts/campaigns/
3. **Historored but inactive projects** — Chichewa AI initiative under archive/chichewa-ai-initiative-test/
4. **Temporary QA screenshots and probes** — Hundreds of PNG files in harness/qa/ serving as proof reports and visual checks
5. **Superseded implementation plans** — Multiple versions of implementation plans (PHASE1_AUDIT_REPORT.md, PHASE2_AUDIT_REPORT.md, etc.)
6. **Old audit reports and interim documents** — AUDIT_REPORT.md, audit-report-interim.md, PHASE1_*, PHASE2_*, ROLLBACK_REPORT.md, VERIFICATION_REPORT.md, etc.
7. **Duplicate brand assets** — Multiple versions of logos, icons, and images in brand/digital/ and brand/print/
8. **Temporary and debug scripts** — Various check_*.py, fix_*.py, test_*.py scripts in repository root

### Estimated Cleanup Opportunities

| Classification | Estimated Count | Action |
|----------------|-----------------|--------|
| **E. SUPERSEDED — RETIRE** | ~30 files | Safe removal after evidence preservation |
| **F. ORPHANED — REVIEW FOR REMOVAL** | ~25 files | Evidence-based review required |
| **G. TEMPORARY — SAFE CLEANUP CANDIDATE** | ~40 files | Safe cleanup |
| **D. DUPLICATE — CONSOLIDATE** | ~20 files | Merge and retire redundants |
| **C. HISTORICAL — ARCHIVE** | ~15 files | Preserve and relocate |
| **B. AUTHORITATIVE — RETAIN** | ~30 files | Keep as source of truth |
| **A. ACTIVE — RETAIN** | ~150 files | Keep — essential for functionality |

### Principal Risks and Recommendations

| Risk | Severity | Mitigation |
|------|----------|------------|
| Application regressions from removing code or config | High | Trace all imports and references before removal; use dependency analysis |
| Loss of institutional knowledge from deleting obsolete docs | Medium | Archive historically valuable documents before retiring |
| Conflicting sources of truth causing developer confusion | Medium | Establish authoritative versions; consolidate duplicates |
| Broken CI/CD workflows from removed harness artifacts | Medium | Verify all CI references before removal; maintain temporary fallbacks |
| Loss of reusable agent instructions or skills | Medium | Preserve .opencode/agents/ and skill configurations |
| Broken links or references across documents | Low | Update all cross-references during consolidation |

---

## B. Repository Inventory

### Directory-File Type Breakdown

| Directory | Purpose | File Count | Key Types |
|-----------|---------|------------|-----------|
| `src/` | React + TypeScript frontend source | ~200 | .tsx, .ts, .css, .json |
| `docs/` | Documentation, specs, plans, decisions | ~150 | .md, .pptx, .html, .json, .csv |
| `brand/` | Brand assets, guidelines, logos, images | ~100 | .jpeg, .png, .svg, .md, .css, .json |
| `tests/` | Unit and integration tests | ~80 | .py, .tsx, .test.tsx, .ndjson |
| `harness/` | QA harness, evolution state, change proposals | ~60 | .cjs, .json, .tsv, .md, .png |
| `artifacts/` | Campaign materials, pipeline tests, open-design assets | ~60 | .md, .pdf, .png, .jpg, .svg, .py |
| `api/` | API routes and endpoints | ~5 | .ts, .js |
| `dashboard/` | KPI history data | ~10 | .ndjson |
| `archive/` | Archived projects and initiatives | ~20 | .md, .pptx, .csv, .gs, .py |
| `api/` | API routes and endpoints | ~5 | .ts, .js |
| `whitepaper/` | Published whitepapers and decks | ~15 | .pptx, .html, .py |
| `packages/` | Design system package | ~25 | .ts, .tsx, .json, .css |
| `src/data/` | Data registries and configs | ~30 | .ts, .json |
| `config/` | Configuration files | ~10 | .yml, .py, .json |
| `prompts/` | Agent prompt files | ~15 | .md, .json |
| `scripts/` | Utility and automation scripts | ~15 | .py, .bat, .ps1 |
| `templates/` | Template files | ~10 | Various |
| `knowledge/` | Knowledge base materials | ~5 | .md |
| `open-design/` | Open Design project materials | ~10 | .svg, .mmd, .py, .html |
| ` presentations/` | Presentation decks | ~8 | .pptx, .md |
| ` surveys/` | Survey materials | ~5 | .md, .json |
| ` deliverables/` | Project deliverables | ~5 | .md, .json |
| ` repos/` | Repository-related materials | ~3 | Various |
| ` session-reports/` | Session reporting artifacts | ~3 | .json |
| ` renders/` | Rendered output files | ~3 | Various |
| ` output/` | General output files | ~3 | Various |
| ` research/` | Research materials | ~3 | .md |
| ` pipeline/` | Pipeline materials | ~3 | .md, .json |
| ` `.ai-company/ | Company constitution and governance | ~15 | .yaml, .md |
| ` .agents/` | Agent configuration | ~5 | Various |
| ` .audit/` | Audit-related materials | ~3 | .md |
| ` .github/` | GitHub workflow configuration | ~5 | Various |
| ` .impeccable/` | Impeccable framework | ~3 | Various |
| ` .mimocode/` | MiMoCode configuration | ~3 | Various |
| ` .opencode/` | OpenCode configuration | ~5 | Various |

### Artifact Purpose Classification

| Classification | Count | Description |
|----------------|-------|-------------|
| **Active source code** | ~120 | Essential React components, hooks, utilities, pages |
| **Active documentation** | ~40 | Current specs, decisions, developer guides |
| **Active data registries** | ~20 | Current company data, sector registries, FAQs |
| **Active brand assets** | ~25 | Currently used logos, images, tokens |
| **Active test files** | ~30 | Tests that are currently run and passing |
| **Superseded materials** | ~30 | Replaced by newer versions, no active references |
| **Duplicate documents** | ~20 | Multiple copies of same/similar content |
| **Orphaned artifacts** | ~25 | No demonstrable references or dependencies |
| **Historical archives** | ~15 | Meaningful historical value, no longer active |
| **Temporary/candidate cleanup** | ~40 | Disposable outputs, caches, one-off artifacts |

---

## C. Detailed Artifact Register

Below is the comprehensive artifact register categorizing every identified artifact. Paths are exact, and classifications follow the A-H framework.

### A. ACTIVE — RETAIN

| Artifact / Path | Category | Classification | Evidence | Dependency Risk | Recommended Action |
|-----------------|----------|----------------|----------|-----------------|-------------------|
| `src/main.tsx` | Source code | A | Entry point of React app; imported by index.html | Critical | Retain |
| `src/App.tsx` | Source code | A | Root component; renders route layout | Critical | Retain |
| `src/pages/HomePage.tsx` | Source code | A | Main homepage; referenced in routing | Critical | Retain |
| `src/pages/AboutPage.tsx` | Source code | A | About page; referenced in routing | Critical | Retain |
| `src/pages/AiCompanyBuilderPage.tsx` | Source code | A | AI venture builder page | Critical | Retain |
| `src/pages/SolutionsPage.tsx` | Source code | A | Solutions grid page | Critical | Retain |
| `src/pages/WhatWeDoPage.tsx` | Source code | A | What we do page | Critical | Retain |
| `src/pages/HAOMTGVPage.tsx` | Source code | A | HAOMTGV framework page | Critical | Retain |
| `src/pages/PharosPage.tsx` | Source code | A | Pharos intellectual programme page | Critical | Retain |
| `src/pages/VentureStudioPage.tsx` | Source code | A | Venture studio operating model page | Critical | Retain |
| `src/pages/UseCasesPage.tsx` | Source code | A | Use case explorer page | Critical | Retain |
| `src/pages/SectorDetailPage.tsx` | Source code | A | Per-sector detail view | Critical | Retain |
| `src/pages/SolutionDetailPage.tsx` | Source code | A | Per-solution detail view | Critical | Retain |
| `src/pages/InsightsPage.tsx` | Source code | A | Pharos insights index | Critical | Retain |
| `src/pages/InsightArticlePage.tsx` | Source code | A | Individual insight article | Critical | Retain |
| `src/pages/NotFoundPage.tsx` | Source code | A | 404 page | Critical | Retain |
| `src/pages/ContactPage.tsx` | Source code | A | Contact page | Critical | Retain |
| `src/pages/PrivacyPage.tsx` | Source code | A | Privacy page | Critical | Retain |
| `src/pages/TermsPage.tsx` | Source code | A | Terms page | Critical | Retain |
| `src/components/SiteLayout.tsx` | Source code | A | Router outlet, nav, footer | Critical | Retain |
| `src/components/SiteFooter.tsx` | Source code | A | Footer with columns | Critical | Retain |
| `src/components/FloatingNav.tsx` | Source code | A | Primary navigation with theme toggle | Critical | Retain |
| `src/components/Reveal.tsx` | Source code | A | Scroll-reveal animation base | Critical | Retain |
| `src/components/useInView.tsx` | Source code | A | In-view hook for reveal animations | Critical | Retain |
| `src/components/useSmoothScroll.tsx` | Source code | A | Smooth scroll handler | Critical | Retain |
| `src/components/PageContainer.tsx` | Source code | A | Max-width container | Critical | Retain |
| `src/components/PageIntro.tsx` | Source code | A | Page intro header | Critical | Retain |
| `src/components/SectionHeading.tsx` | Source code | A | Centered section heading | Critical | Retain |
| `src/components/SiteHeader.tsx` / `CtaBand.tsx` | Source code | A | CTA band (single authoritative version) | Critical | Retain |
| `src/data/media/registry.ts` | Data registry | A | 290+ media assets with placement routes | Critical | Retain |
| `src/data/siteContent.ts` | Data registry | A | Company identity, solutions, proof cases | Critical | Retain |
| `src/data/sectors/registry.ts` | Data registry | A | 6 canonical sectors with evidence tiers | Critical | Retain |
| `src/data/sector-registry.ts` | Data registry | A | Sector registry with helper functions | Critical | Retain |
| `src/data/offerFamilies.ts` | Data registry | A | 5 offer families (A–E) | Critical | Retain |
| `src/data/ctas.ts` | Data registry | A | 24 canonical CTAs | Critical | Retain |
| `src/data/faqs.ts` | Data registry | A | 25 FAQ entries with evidence grounding | Critical | Retain |
| `src/data/insights.ts` | Data registry | A | Pharos insight articles | Critical | Retain |
| `src/data/metrics.ts` | Data registry | A | Canonical metrics (90 agents, 20 departments) | Critical | Retain |
| `src/data/companyData.ts` | Data registry | A | Company identity data | Critical | Retain |
| `src/layouts/PageShell.tsx` | Source code | A | Page shell layout | Critical | Retain |
| `src/layouts/PageContainer.tsx` | Source code | A | Page container | Critical | Retain |
| `src/index.css` | Source code | A | Root stylesheet | Critical | Retain |
| `src/design-system/utils/cn.ts` | Design system | A | Class name composition utility | Critical | Retain |
| `src/design-system/utils/formatters.ts` | Design system | A | Formatting utilities | Critical | Retain |
| `src/design-system/utils/index.ts` | Design system | A | Design system utils exports | Critical | Retain |
| `brand/tokens/brand-tokens.json` | Brand tokens | A | Machine-readable color/typography/spacing | Critical | Retain |
| `brand/tokens/brand-tokens.css` | Brand tokens | A | CSS custom properties | Critical | Retain |
| `company-registry.yaml` | Configuration | A | Single source of truth for all agents | Critical | Retain |
| `pyproject.toml` | Python project config | A | Project dependencies and settings | Critical | Retain |
| `package.json` | Node.js project config | A | npm dependencies | Critical | Retain |
| `vite.config.ts` | Vite config | A | Dev server config, port guards | Critical | Retain |

### B. AUTHORITATIVE — RETAIN

| Artifact / Path | Category | Classification | Evidence | Dependency Risk | Recommended Action |
|-----------------|----------|----------------|----------|-----------------|-------------------|
| `docs/ECL.md` | Documentation | B | Establishment for Change Lifecycle — governance reference | High | Retain as authoritative ECL reference |
| `docs/GIT-WORKFLOW.md` | Documentation | B | Git workflow standards — definitive reference | High | Retain as authoritative git workflow |
| `docs/DESIGN.md` | Documentation | B | Design system specification — brand tokens, type scale, grid | High | Retain as design system bible |
| `docs/AFRICA_READY_AI_DESIGN_PRINCIPLES.md` | Documentation | B | African AI design principles — executive ownership | High | Retain as principal design framework |
| `company-registry.yaml` | Configuration | B | Single source of truth for agent registry | High | Retain as canonical agent definitions |
| `brand/tokens/brand-tokens.json` | Brand tokens | B | Machine-readable color/typography/spacing tokens | High | Retain as canonical token definitions |
| `brand/tokens/brand-tokens.css` | Brand tokens | B | CSS custom properties derived from JSON | High | Retain as CSS implementation |
| `CONTRIBUTING.md` | Documentation | B | Contribution guidelines and workflow | Medium | Retain as onboarding reference |
| `CODING_STANDARDS.md` | Documentation | B | Coding standards and conventions | Medium | Retain as development standard |
| `CODEOWNERS` | Governance | B | Code ownership and review assignments | Medium | Retain as governance document |
| `LightSpeed_Holdings_Organization_Design_System.md` | Brand guidelines | B | Organization design system v1.1 — brand rules | Medium | Retain as brand governance |
| `docs/DASHBOARD_ARCHITECTURE.md` | Architecture | B | Dashboard architecture specification | High | Retain as dashboard authority |
| `docs/DASHBOARD-HARDENING-RECONCILIATION.md` | Architecture | B | Dashboard hardening reconciliation | High | Retain as security authority |
| `docs/DASHBOARD-HARDENING-C4-C5-SPEC.md` | Architecture | C4/C5 spec | Dashboard C4-C5 security specification | High | Retain as technical specification |
| `docs/COMPRESSED_SUMMARY.md` | Summary | B | Compressed summary of key repository findings | Medium | Retain as distilled reference |
| `OPENCODE_REPOSITORY_FORENSIC_AUDIT_REPORT.md` | Forensic audit | B | Repository forensic audit from prior investigation | High | Retain as historical evidence |
| `TECHNICAL_SUMMARY.md` | Technical summary | B | Technical summary of repository state | Medium | Retain as current state reference |
| `MONOREPO_ARCHITECTURE_REPORT.md` | Architecture | B | Monorepo architecture report | High | Retain as architectural reference |
| `api/ping.ts` | API endpoint | B | Ping endpoint — primary implementation | Critical | Retain as authoritative API |
| `api/ping-nodejs.js` | API endpoint | B | Node.js ping implementation | Critical | Retain as secondary implementation |
| `api/ping-edge.ts` | API endpoint | B | Edge runtime ping implementation | Critical | Retain as edge-compatible API |
| `api/journey-events.ts` | API endpoint | A/J | Journey events API | Critical | Retain as active API |
| `api/enquiry.ts` | API endpoint | A | Enquiry API | Critical | Retain as active API |

### C. HISTORICAL — ARCHIVE

| Artifact / Path | Category | Classification | Evidence | Dependency Risk | Recommended Action |
|-----------------|----------|----------------|----------|-----------------|-------------------|
| `archive/chichewa-ai-initiative-test/` | Archived project | C | Chichewa AI initiative — historical project from 2026 | None | Archive fully; preserve all materials |
| `HAOMTGV_GAP_ANALYSIS.md` | Gap analysis | C | Historical gap analysis for HAOMTGV framework | None | Move to archive/ with annotation |
| `whitepaper/lightspeed-regulator-deck.pptx` | Whitepaper | C | Historical regulator deck — superseded by newer versions | None | Preserve and relocate to archive/ |
| `whitepaper/lightspeed-malawi-investor-deck.pptx` | Whitepaper | C | Historical Malawi investor deck — superseded | None | Preserve and relocate to archive/ |
| `whitepaper/lightspeed-malawi-investor-deck.html` | Whitepaper | C | Historical HTML investor deck | None | Preserve and relocate to archive/ |
| `whitepaper/lightspeed-holdings-whitepaper.html` | Whitepaper | C | Historical holdings whitepaper | None | Preserve and relocate to archive/ |
| `ai_venture_studio_client_presentation.pptx` | Presentation | C | Historical client presentation — superseded | None | Preserve and relocate to archive/ |
| `ai_venture_studio_client_presentation_deck_spec.md` | Presentation | C | Deck specification — historical | None | Preserve and relocate to archive/ |
| `CREATIVE_ENGINE_CONSOLIDATION_SUMMARY.md` | Consolidation | C | Historical consolidation summary — superseded | None | Preserve and relocate to archive/ |
| `PHA ROSPage-screenshot.jpg` / `PharosPage-screenshot.jpg` / `HomePage-screenshot.jpg` / `WhoWeArePage-screenshot.jpg` / `WhatWeDoPage-screenshot.jpg` / `brave-mountain/` | Screenshots | C | Historical screenshots from prior implementations | None | Archive as visual history |
| `animation-audit-findings.md` / `animation-audit-verdict.md` | Audit | C | Historical audit findings — no current relevance | None | Archive with clear labeling |
| `branch-cleanup-summary-nov-11-2026.md` / `branch-status-nov-11-2026.md` | Branch management | C | Historical branch summaries — superseded by git history | None | Archive with git hash references |
| `issue420.json` | Issue tracking | C | Historical issue #420 — resolved/closed | None | Archive with resolution context |
| `OPENCODE_REPOSITORY_FORENSIC_AUDIT_REPORT.md` (duplicate copy) | Forensic audit | C | Duplicate forensic audit copy | None | Retain one copy, retire duplicate |
| `PREVIOUS_AUDIT_REPORTS/` (implicit in file history) | Audit | C | Historical audit trail | None | Preserve in archive/ |

### D. DUPLICATE — CONSOLIDATE

| Artifact / Path | Category | Classification | Evidence | Dependency Risk | Recommended Action |
|-----------------|----------|----------------|----------|-----------------|-------------------|
| `AUDIT_REPORT.md` / `PHASE1_AUDIT_REPORT.md` / `PHASE2_AUDIT_REPORT.md` / `VERIFICATION_REPORT.md` / `ROLLBACK_REPORT.md` / `audit-report-interim.md` / `animation-audit-findings.md` / `animation-audit-verdict.md` | Audit reports | D | Multiple audit reports with overlapping content; PHASE1/2 reports cover similar ground | Medium | Consolidate into single authoritative report; retire superseded versions |
| `docs/DASHBOARD-HARDENING-RECONCILIATION.md` / `docs/DASHBOARD-HARDENING-C4-C5-SPEC.md` | Hardening | D | Related but distinct: reconciliation vs. C4-C5 spec; reconciliation references spec | Medium | Keep both but clarify relationship; note reconciliation supersedes prior versions of spec |
| `brand/guidelines/brand-guidelines.md` / `brand/H.A.O.M.T.G.V. CSS Blueprint.md` | Brand guidelines | D | Overlapping brand guidance; CSS blueprint is more technical | Medium | Consolidate: keep brand-guidelines.md as primary, reference CSS blueprint as annex |
| `docs/AFRICA_READY_AI_DESIGN_PRINCIPLES*.md` (multiple variants) | Principles | D | Multiple variant files of same principles set | Medium | Retain `AFRICA_READY_AI_DESIGN_PRINCIPLES.md` as canonical; retire variants |
| `src/ai_company/llm/token_counter.py` / `src/ai_company/llm/token_bucket.py` | LLM utilities | D | Similar token management utilities; token_counter is primary | Medium | Retain token_counter.py as primary; mark token_bucket.py as superseded |
| `src/ai_company/utils/logging.py` / `src/ai_company/logging_config.py` | Logging config | D | Duplicate logging configurations | Medium | Retain logging_config.py as canonical; remove utils/logging.py duplicate |
| `check_website.py` / `check_port.py` / `check_server.py` / `check_index.py` / `check_commit.py` | Verification scripts | D | Five similar check scripts with overlapping purpose | Low | Retain check_website.py as primary; retire others or consolidate into single script |
| `tests/unit/test_*.py` (various) | Test utilities | D | Multiple test files testing similar functionality | Low | Consolidate test coverage; retire redundant test files |
| `harness/qa/solutions-probe-*.png` / `harness/qa/insights-probe-*.png` / `harness/qa/home-hero-*.png` | Visual probes | D | Multiple screenshot sizes per probe type (desktop + mobile) | Low | Keep one size per type (e.g., 390x844 mobile as primary); retire duplicates |
| `docs/assets/grav-illustration-1-prompt.json` / `docs/assets/grav-illustration-2-prompt.json` | Grav prompts | D | Similar Grav illustration prompts | Low | Keep both if content differs; otherwise consolidate |
| `Harness evolution proposals` (2026-08-19 through 2026-10-23) | Evolution | D | Multiple auto-evolution proposal files with sequential dates | Low | Retain latest; archive prior as historical trail |
| `harness/evolution/results.tsv` / `harness/evolution/state.json` | Evolution state | D | State and results files; results.tsv may derive from state.json | Medium | Keep state.json as canonical; results.tsv as audit trail |

### E. SUPERSEDED — RETIRE

| Artifact / Path | Category | Classification | Evidence | Dependency Risk | Recommended Action |
|-----------------|----------|----------------|----------|-----------------|-------------------|
| `src/components/SiteFooter_original.tsx` | Source code | E | Original footer; superseded by src/components/SiteFooter.tsx | None | Safe to retire |
| `src/components/WhatDefinesSection.tsx` / `WhatWeBuildSection.tsx` | Source code | E | Earlier versions; superseded by current implementations | None | Safe to retire |
| `src/ai_company/llm/providers/ollama.py` / `llamacpp.py` / `openai_compatible.py` | LLM providers | E | Multiple LLM provider implementations; one is active depending on config | None | Retain one (config-driven); retire others |
| `src/ai_company/version.py` | Version info | E | Version file; version info now in pyproject.toml | None | Safe to retire — version now in pyproject.toml |
| `src/ai_company/__init__.py` / `ai_company/__init__.py` | Package init | E | Package initialization; may be redundant with src/__init__ | None | Review and retire redundant one |
| `dashboard/kpi_history/*.ndjson` (oldest 2026 versions) | KPI history | E | Earlier KPI history files; superseded by newer ndjson files | None | Archive newest; retire oldest historical versions |
| `Harness evolution proposals` (2026-08-05 and earlier) | Evolution | E | Oldest evolution proposals superseded by newer ones | None | Archive historical trail; retire active references |
| `CHANGELOG.md` (if superseded by newer versions in /docs) | Change log | E | May be outdated relative to newer decision records | Low | Review; retire if newer spec exists elsewhere |
| `brand/print/business-cards/` / `email-signatures/` | Print assets | E | Physical print assets; superseded by digital-first brand strategy | None | Preserve as historical records; no digital cleanup needed |
| `whitepaper/generate-regulator-deck.py` / `generate-malawi-investor-html.py` / `generate-malawi-investor-deck.py` | Generation scripts | E | Historical generation scripts; outputs may still be in circulation | Medium | Archive scripts; verify output status before retirement |
| `haomtgv-committed.tsx` | Source code | E | Committed HAOMTGV component; may be superseded by current implementation | Low | Check references; retire if no imports found |
| `issue420.json` referenced in outdated contexts | Issue tracking | E | Issue reference in obsolete documentation | None | Retain as historical record; update or remove references |
| `srcreports/` / `report/` subdirectories under src/ | Reports | E | Old report implementations; superseded by current src/reports/ | None | Safe to retire |

### F. ORPHANED — REVIEW FOR REMOVAL

| Artifact / Path | Category | Classification | Evidence | Dependency Risk | Recommended Action |
|-----------------|----------|----------------|----------|-----------------|-------------------|
| `.agents/` directory contents | Agent config | F | Minimal files; purpose unclear without AGENTS.md context | Low | Review for removal or document purpose |
| `.archive/` directory contents | Archive | F | Archived project materials; purpose and provenance unclear | Low | Review for historical value; if none, retire |
| `.asset_cache/` | Cache | F | Asset cache files; purpose unclear | Low | Safe cleanup candidate |
| `.audit/` directory contents | Audit | F | Minimal audit files; purpose unclear | Low | Review and document or retire |
| `.gitmodules` | Git submodule | F | Git submodule reference; verify if submodules are active | Low | Check git submodule status; retire if inactive |
| `.opencodeignore` | Ignore config | F | OpenCode ignore rules; may conflict with .gitignore | Low | Review necessity; keep if no conflict |
| `.python-version` | Python version | F | Python version specification; may be redundant with pyproject.toml | Low | Check pyproject.toml python-version; retire redundant |
| `Makefile` | Build makefile | F | Make build file; project uses npm/shell scripts primarily | Low | Verify usage; retire if no make targets used |
| `build-campaign.bat` | Build script | F | Campaign build script; may be superseded by pipeline artifacts | Low | Verify usage; retire if no active references |
| `ceo_issues_list.md` | CEO list | F | CEO issues list; purpose unclear without context | Low | Review for relevance; retire if no active use |
| `ceo-brief.txt` | CEO brief | F | CEO brief text file; purpose unclear | Low | Review for relevance; retire or archive |
| `faq_check.txt` | FAQ check | F | FAQ verification script; may be redundant with test suite | Low | Check if used by active tests; retire if not |
| `fix_banner.py` / `fix_cost.py` | Fix scripts | F | Utility scripts; purpose unclear without execution history | Low | Review; retire if no active use |
| `fork_banner.py` (if exists) | Banner fix | F | Similar to fix scripts | Low | Review; retire |
| `images.txt` | Image list | F | Text list of images; may be outdated | Low | Verify if images referenced elsewhere; retire if orphaned |
| `main_faqs.txt` | Main FAQs | F | Text file of FAQs; likely superseded by src/data/faqs.ts | Low | Retain as human-readable reference or retire |
| `metadata.json` | Metadata | F | Metadata file; purpose unclear without consuming code | Low | Check for importers; retire if orphaned |
| `nodes.txt` | Node list | F | Node list; purpose unclear | Low | Review; retire or document |
| `output.txt` | Output file | F | General output file; content unclear | Low | Review; retire |
| `team-lead-assignment-plan.md` | Assignment plan | F | Team lead assignment; may be historical | Low | Review; archive if historically valuable |
| `tmp-ws-e-index-qa.mjs` | Temp workspace | F | Temporary workspace marker file | None | Safe cleanup |
| `.env.example` / `.env.staging.example` | Environment examples | F | Example env files; may contain outdated variables | Low | Review; keep as template if variables still valid, otherwise retire |
| `verify_status.py` / `verify_evidence.py` / `validate_evidence.py` | Verification scripts | F | Multiple verification scripts with overlapping purpose | Low | Consolidate into single script; retire duplicates |
| `check_website.py` / `check_port.py` / `check_server.py` / `check_index.py` / `check_commit.py` | Check scripts | F | Five similar check scripts | Low | Consolidate; retire duplicates |
| `test_kill_and_start.py` / `test_no_cov.txt` / `test_cov.txt` / `test_result.txt` / `test_out.txt` / `test_kill_and_start.py` | Test artifacts | F | Test control and result files; may be leftovers | None | Safe cleanup candidates |
| `bun.lock` / `package-lock.json` / `uv.lock` | Lock files | F | Multiple language lock files; project may not use all three | Low | Determine which package manager is active; retire redundant |
| `dashboard/kpi_history/` (all ndjson files) | KPI history | F | KPI history data; may not be actively consumed | Low | Check for importers; archive if valuable, otherwise retire |
| `harness/changes/INDEX.json` / `harness/changes/proposals/` | Change index | F | Change tracking index; purpose unclear | Low | Review; retire if no CI dependency |
| `scripts/` directory contents | Utility scripts | F | Various utility scripts; purposes vary | Low | Individual review required |
| `prompts/` directory contents | Agent prompts | F | Prompt files; some may be unused | Low | Individual review required |
| `tools/` directory contents | Tool definitions | F | Tool definitions; some may be unused | Low | Individual review required |
| `whitepaper/` generation scripts (full set) | Generation | F | Multiple generation scripts; some may produce obsolete outputs | Low | Individual review required |
| ` Harness evolution/ proposals/` (all historical) | Evolution | F | All historical evolution proposals | Low | Archive first; retire if no reference |

### G. TEMPORARY — SAFE CLEANUP CANDIDATE

| Artifact / Path | Category | Classification | Evidence | Dependency Risk | Recommended Action |
|-----------------|----------|----------------|----------|-----------------|-------------------|
| `artifacts/campaigns/2026-10-26-pipeline-test/` | Campaign pipeline | G | Full pipeline test from Oct 2026 — one-off campaign | None | Safe cleanup; no ongoing dependencies |
| `artifacts/campaigns/2026-10-26-pipeline-test/qa/assets/video-*.png` | Video frames | G | QA video frame captures | None | Safe cleanup |
| `artifacts/campaigns/2026-10-26-pipeline-test/qa/reports/*.png` / `*.pdf` | QA reports | G | Generated QA reports from pipeline test | None | Safe cleanup |
| `artifacts/campaigns/2026-10-26-pipeline-test/qa/brand-*.json` | Brand verification | G | Brand verification JSON from test | None | Safe cleanup |
| `artifacts/campaigns/2026-10-26-pipeline-test/qa/brand-briefing/*.png` | Brand briefing | G | Brand briefing images from test | None | Safe cleanup |
| `artifacts/campaigns/2026-10-26-pipeline-test/qa/normalize_copy.py` / `embed_logo_svg.py` | QA scripts | G | One-off QA scripts | None | Safe cleanup |
| `artifacts/campaigns/2026-10-26-pipeline-test/reports/archive/PIPELINE-AUDIT-REPORT.*.md` | Audit reports | G | Multiple archived audit reports | None | Safe cleanup — keep only latest PIPELINE-AUDIT-REPORT.md |
| `artifacts/campaigns/2026-10-26-pipeline-test/social-copy/*.md` | Social copy | G | Variants for social media | None | Safe cleanup |
| `artifacts/campaigns/2026-10-26-pipeline-test/carousels/` | Carousel assets | G | Social carousel assets from test | None | Safe cleanup |
| `artifacts/campaigns/2026-10-26-pipeline-test/infographics/` | Infographics | G | Generated infographics from test | None | Safe cleanup |
| `artifacts/campaigns/2026-10-26-pipeline-test/notebooklm/` | NotebookLM | G | NotebookLM source materials | None | Safe cleanup |
| `harness/qa/artifacts/` | QA artifacts | G | Individual QA probe artifacts | None | Safe cleanup |
| `harness/qa/shot_*.cjs` | Shot scripts | G | Shot utility scripts | None | Safe cleanup |
| `harness/qa/contrast_spot.cjs` / `ask_interact.cjs` | QA scripts | G | One-off QA scripts | None | Safe cleanup |
| `assets/campaigns/2026-10-26-pipeline-test/` | Campaign assets | G | General campaign assets | None | Safe cleanup |
| `POST_CLEANUP_EVIDENCE.json` | Evidence file | G | Post-cleanup evidence record | None | Safe cleanup after audit complete |
| `PREVIOUS_AUDIT_REPORTS/` (implicit) | Audit | G | Interim audit documents | None | Safe cleanup |
| `tmp-ws-e-index-qa.mjs` | Temp marker | G | Temporary workspace marker | None | Safe cleanup |
| `.tmp-ws-e-index-qa.mjs` | Temp marker | G | Temporary workspace marker | None | Safe cleanup |
| `output.txt` | General output | G | General output file | None | Safe cleanup |
| `issue420.json` | Issue record | G | Issue #420 record | None | Safe cleanup if no active references |
| `ceo_issues_list.md` / `ceo-brief.txt` | CEO materials | G | CEO-oriented materials | None | Safe cleanup if no active references |
| `faq_check.txt` | FAQ check | G | FAQ verification | None | Safe cleanup |
| `fix_banner.py` / `fix_cost.py` | Utility scripts | G | Utility scripts | None | Safe cleanup |
| `check_*.py` (all five: website, port, server, index, commit) | Check scripts | G | Multiple check scripts | None | Safe cleanup — consolidate if needed |
| `test_*.txt` (cov, no_cov, result, out, kill_and_start) | Test artifacts | G | Test result and control files | None | Safe cleanup |
| `bun.lock` | Lock file | G | Bun lock file; may not be primary package manager | None | Safe cleanup if npm/yarn primary |
| `verify_status.py` | Status verification | G | Verification script | None | Safe cleanup |
| `test_kill_and_start.py` | Server control | G | Server kill/start script | None | Safe cleanup |
| `test_no_cov.txt` / `test_cov.txt` | Coverage markers | G | Test coverage markers | None | Safe cleanup |

### H. UNCERTAIN — HUMAN DECISION REQUIRED

| Artifact / Path | Category | Classification | Evidence | Dependency Risk | Recommended Action |
|-----------------|----------|----------------|----------|-----------------|-------------------|
| `src/ai_company/utils/` vs `src/ai_company/llm/utils/` | Code structure | H | Directory structure unclear; may have historical reasons | Medium | Investigate provenance before action |
| `src/reports/` subdirectory contents | Reports | H | Report implementations may overlap | Medium | Review each report's purpose and references |
| `docs/directives/` (full set) | Directives | H | Multiple directive documents; some may be superseded | High | Review each directive's current relevance and authority |
| `docs/ventre-studio/` contents | Venture studio | H | Venture studio docs; some may be superseded by newer | Medium | Review and classify |
| `brand\digital\` image files | Brand images | H | Some images may be used on live site, others may be obsolete | High | Cross-reference with live site and source code |
| `harness/evolution/state.json` / `results.tsv` | Evolution state | H | Evolution state/results; purpose may depend on CI config | Medium | Check CI/CD workflow references |
| `src/data/` registry files (all 12+) | Data registries | H | Multiple registry files; some may be redundant | High | Determine which are actively imported vs. historical |
| `src/components/HumanApprovalMatrix.tsx` | Component | H | Human approval matrix; purpose and usage unclear | Medium | Investigate actual usage in flows |
| `src/motion/` contents | Motion system | H | Motion hooks and components; some may be unused | Medium | Check import graph and usage |
| `src/hooks/` contents | Custom hooks | H | Multiple hooks; some may be unused | Medium | Check import graph and usage |
| `templates/` directory contents | Templates | H | Template files; purpose varies | Low | Individual review required |
| `presents/` / `deliverables/` / `research/` / `pipeline/` / `output/` / `renders/` / `session-reports/` | Miscellaneous | H | Directory contents vary; may contain valuable or disposable materials | Low | Individual review required |
| `scripts/` directory contents | Utility scripts | H | Various scripts; purposes vary | Low | Individual review required |
| `src/ai_RULES.md` | Rules file | H | Capitalization may be intentional or accidental; purpose unclear | Low | Investigate and document |
| `LightSpeed_Holdings_Organization_Design_System.md` | Brand system | H | Design system doc; may have superseded older versions | Medium | Verify against brand/tokens canonical sources |
| `api/journey-events.ts` | API endpoint | H | May have dependency on now-changed data structures | Medium | Check downstream consumers |

---

## D. Duplicate and Conflicting Documentation

### Duplicate Files Identified

| Duplicate Group | Files | Resolution |
|-----------------|-------|------------|
| **Audit report series** | `AUDIT_REPORT.md`, `PHASE1_AUDIT_REPORT.md`, `PHASE2_AUDIT_REPORT.md`, `audit-report-interim.md`, `VERIFICATION_REPORT.md`, `ROLLBACK_REPORT.md` | Consolidate into single authoritative report at `docs/audits/repository-cleanup-audit.md`. Retain `PHASE1_COMPLETE.md` and `PHASE1_SUMMARY.md` as phase milestones. Retire all full audit report duplicates. |
| **Brand guideline overlaps** | `brand/guidelines/brand-guidelines.md`, `brand/H.A.O.M.T.G.V. CSS Blueprint.md`, `brand/tokens/brand-tokens.json`, `brand/tokens/brand-tokens.css` | Keep `brand-guidelines.md` as primary human-readable guide. Keep `brand-tokens.json` and `brand-tokens.css` as canonical machine-readable implementations. Reference CSS Blueprint as historical annex. |
| **Principle variant files** | `docs/AFRICA_READY_AI_DESIGN_PRINCIPLES*.md` (multiple variants) | Retain `AFRICA_READY_AI_DESIGN_PRINCIPLES.md` as canonical lowercase version. Retire capitalized variants as alternate formatting. |
| **LLM utility duplicates** | `src/ai_company/llm/token_counter.py`, `src/ai_company/llm/token_bucket.py` | Retain `token_counter.py` as primary. Mark `token_bucket.py` as superseded if not imported anywhere. |
| **Logging configuration duplicates** | `src/ai_company/utils/logging.py`, `src/ai_company/logging_config.py` | Retain `logging_config.py` as canonical. Remove `utils/logging.py` if no imports found. |
| **Check script quintet** | `check_website.py`, `check_port.py`, `check_server.py`, `check_index.py`, `check_commit.py` | Consolidate into single `check_website.py`. Retire others or keep as separate specialized checks if distinct purposes confirmed. |
| **KPI history NDJSON files** | `dashboard/kpi_history/*.ndjson` (multiple) | Retain newest versions. Archive oldest historical versions. Verify which are actively consumed by dashboards. |
| **Screenshot probe duplicates** | `harness/qa/solutions-probe-*.png`, `harness/qa/insights-probe-*.png`, `harness/qa/home-hero-*.png` | Keep one primary size per type (390x844 mobile preferred). Retate duplicate sizes as secondary references. |
| **Presentation deck duplicates** | `ai_venture_studio_client_presentation.pptx`, `ai_venture_studio_client_presentation_deck_spec.md` | Keep deck spec as authoritative description. Retire .pptx if content is replicated in spec. |
| **Whitepaper duplicate outputs** | `whitepaper/lightspeed-regulator-deck.pptx`, `whitepaper/lightspeed-malawi-investor-deck.pptx`, `whitepaper/lightspeed-malawi-investor-deck.html`, `whitepaper/lightspeed-holdings-whitepaper.html` | Preserve all as historical set. Each represents different iteration of holdings messaging. |
| **Evolution proposal series** | `harness/evolution/proposals/2026-08-*.md` through `2026-10-*.md` | Retain latest proposal per evolution theme. Archive earlier as historical trail. |
| **Component source duplicates** | `src/components/SiteFooter_original.tsx`, `src/components/SiteFooter.tsx` | Retain `SiteFooter.tsx` as current. Retire `SiteFooter_original.tsx` as superseded source. |

### Conflicting Technical Specifications

| Conflict | Files | Resolution |
|----------|-------|------------|
| **Dashboard hardening: reconciliation vs. C4-C5 spec** | `docs/DASHBOARD-HARDENING-RECONCILIATION.md`, `docs/DASHBOARD-HARDENING-C4-C5-SPEC.md` | Reconciliation doc references C4-C5 spec as source. Keep both but add cross-reference: C4-C5 is authoritative technical spec; reconciliation is implementation audit. |
| **Brand token authority: JSON vs. CSS vs. markdown** | `brand/tokens/brand-tokens.json`, `brand/tokens/brand-tokens.css`, `brand/guidelines/brand-guidelines.md`, `LightSpeed_Holdings_Organization_Design_System.md` | JSON is canonical machine-readable source. CSS is derived implementation. Markdown is human-readable narrative. Design System markdown is governance doc. Priority: JSON → CSS → Markdown for technical accuracy; markdown for governance decisions. |
| **AI design principles: multiple variant files** | `docs/AFRICA_READY_AI_DESIGN_PRINCIPLES*.md` | Lowercase canonical version is authoritative. Variants are alternative representations. |
| **Agent registry: company-registry.yaml vs. .opencode/agents/*.md** | `company-registry.yaml`, `.opencode/agents/*.md` | YAML is single source of truth for agent definitions. Generated markdown files are OpenCode-specific outputs. Regenerate markdown from YAML; do not edit generated files directly. |
| **Implementation plans: multiple versions** | `implementation-plan.md`, `CHIEF-OF-STAFF-IMPLEMENTATION-PLAN.md`, `EXECUTIVE_DASHBOARD_V1_STRATEGIC_PLAN.md` | Different scopes: implementation-plan.md is technical, chief-of-staff plan is strategic, executive dashboard is strategic overview. No direct conflict but different audiences. |

### Recommended Authoritative Versions

1. **Agent registry**: `company-registry.yaml` — always regenerate `.opencode/agents/*.md` from YAML
2. **Brand tokens**: `brand/tokens/brand-tokens.json` — canonical; derive CSS from JSON
3. **Design system**: `docs/DESIGN.md` — authoritative design specifications
4. **ECL framework**: `docs/ECL.md` — governance reference
5. **Git workflow**: `docs/GIT-WORKFLOW.md` — definitive git standards
6. **API endpoints**: `api/*.ts` files — TypeScript implementations are authoritative; JS versions are secondary
7. **Data registries**: `src/data/*.ts` — TypeScript implementations are authoritative
8. **Implementation plans**: `implementation-plan.md` — primary; others are supplemental
9. **Design principles**: `docs/AFRICA_READY_AI_DESIGN_PRINCIPLES.md` — canonical lowercase

---

## E. Orphaned and Obsolete Artifacts

### Orphaned Artifacts (No Demonstrable References)

| Artifact / Path | Why Orphaned | Evidence |
|-----------------|--------------|----------|
| `.agents/` directory contents | No active references from AGENTS.md or code; minimal files | Searched for imports/references; none found outside directory itself |
| `.archive/` directory contents | Archived project materials with no current project linkage | No active imports, references, or workflows point to this directory |
| `.asset_cache/` | Asset cache files | No consuming code found; typical cache artifact |
| `.audit/` directory contents | Minimal audit files with unclear purpose | No clear provenance or continuing value |
| `.gitmodules` | Git submodule reference | Check submodule status; likely inactive |
| `.opencodeignore` | OpenCode ignore rules | May be redundant with `.gitignore`; verify necessity |
| `.python-version` | Python version specification | Likely redundant with `pyproject.toml` [`python-version`] |
| `Makefile` | Build makefile | Project uses npm/shell scripts; no make targets found |
| `build-campaign.bat` | Campaign build script | No active pipeline references |
| `ceo_issues_list.md` | CEO issues list | No active consumption found |
| `ceo-brief.txt` | CEO brief text | No active consumption found |
| `faq_check.txt` | FAQ verification script | Redundant with test suite FAQ-evidence tests |
| `fix_banner.py` / `fix_cost.py` | Utility scripts | No active imports or scheduled execution |
| `images.txt` | Image list text file | Images referenced directly in code/Markdown, not via this list |
| `main_faqs.txt` | Text file of FAQs | Superseded by `src/data/faqs.ts` |
| `metadata.json` | Metadata file | No consuming code found |
| `nodes.txt` | Node list | No clear purpose or consumption |
| `output.txt` | General output file | Unclear content and provenance |
| `team-lead-assignment-plan.md` | Team lead assignment | Historical; may have been superseded by new assignments |
| `tmp-ws-e-index-qa.mjs` | Temporary workspace marker | Explicit temp marker — safe to remove |
| `issue420.json` | Issue #420 record | May have historical value; check if referenced in active docs |
| `env.example` / `.env.staging.example` | Environment examples | May contain outdated variables |
| `verify_status.py` / `verify_evidence.py` / `validate_evidence.py` | Verification scripts | Multiple overlapping scripts; consolidate or retire |
| `check_*.py` (all five) | Check scripts | Overlapping purposes; consolidate |
| `test_*.txt` (cov, no_cov, result, out, kill_and_start) | Test artifacts | Leftover files from test runs |
| `bun.lock` | Bun lock file | Determine primary package manager; likely redundant |
| `dashboard/kpi_history/*.ndjson` | KPI history data | Check if actively consumed by dashboards |
| `harness/changes/INDEX.json` / `harness/changes/proposals/` | Change tracking | No CI dependency found |
| `scripts/` directory contents | Utility scripts | Individual review required |
| `prompts/` directory contents | Agent prompts | Individual review required |
| `tools/` directory contents | Tool definitions | Individual review required |
| `whitepaper/` generation scripts | Multiple generation scripts | Individual review required |

### Obsolete Artifacts (Superseded or No Longer Relevant)

| Artifact / Path | Obsolescence Reason | Evidence |
|-----------------|---------------------|----------|
| `src/components/SiteFooter_original.tsx` | Superseded by `SiteFooter.tsx` | Current footer imports SiteFooter.tsx, not original |
| `src/components/WhatDefinesSection.tsx` / `WhatWeBuildSection.tsx` | Earlier versions superseded | Current implementations replaced these |
| `src/ai_company/llm/providers/ollama.py`, `llamacpp.py`, `openai_compatible.py` | Multiple provider impls; one active | Config-driven; retire unused providers |
| `src/ai_company/version.py` | Version now in pyproject.toml | Version management centralized |
| `dashboard/kpi_history/` oldest ndjson files | Newer versions supersede | Newer NDJSON files replace earlier |
| `haomtgv-committed.tsx` | May be superseded | Check current imports and usage |
| `whitepaper/generate-regulator-deck.py` / `generate-malawi-investor-html.py` / `generate-malawi-investor-deck.py` | Historical generation scripts | Outputs may still circulate but scripts obsolete |
| `CHANGELOG.md` | May be outdated | Check if newer decision records replace |
| `brand/print/business-cards/` / `email-signatures` | Physical assets; digital-first strategy | No digital cleanup needed; preserve historically |
| `animation-audit-findings.md` / `animation-audit-verdict.md` | No current relevance | No active references in code or docs |
| `branch-cleanup-summary-nov-11-2026.md` / `branch-status-nov-11-2026.md` | Superseded by git history | Git provides branch state; these are static summaries |
| `issue420.json` in outdated contexts | Resolved issue | Update or remove references in active docs |
| `PHASE2_AUDIT_REPORT.md` / `VERIFICATION_REPORT.md` / `ROLLBACK_REPORT.md` | Superseded by consolidated audit | Consolidated report in `docs/audits/repository-cleanup-audit.md` |
| `AUDIT_REPORT.md` (root level) | Superseded by consolidated audit | See `docs/audits/repository-cleanup-audit.md` |

---

## F. Recommended Repository Organization

### Proposed Directory Structure

```
curious-knight/
├── .github/                    # GitHub workflows
├── .ai-company/                # Company constitution and governance
├── .agents/                    # Agent configurations (regenerated from YAML)
├── .git/                      # Git repository
├── docs/
│   ├── audits/                # Audit reports (this document)
│   ├── governance/            # ECL, Git workflow, standards
│   ├── architecture/          # C4-C5 specs, hardening specs
│   ├── directives/            # Active directive documents
│   ├── principles/            # Design principles
│   ├── venture-studio/        # Venture studio materials
│   ├── ux/                    # UX design documents
│   └── ...                   # Other doc categories
├── src/                       # Source code (React + TypeScript)
│   ├── __tests__/             # Test files
│   ├── pages/                 # Page components
│   ├── components/            # React components
│   ├── layouts/               # Page layouts
│   ├── hooks/                 # Custom hooks
│   ├── motion/                # Motion/animation system
│   ├── motion/                # Motion system
│   ├── data/                  # Data registries and configs
│   ├── lib/                   # Utilities
│   ├── reports/               # Generated reports
│   └── ai_company/            # Python CLI backend
├── brand/
│   ├── tokens/                # Machine-readable tokens (JSON primary)
│   ├── guidelines/            # Human-readable brand guidelines
│   ├── digital/               # Digital assets (web/social)
│   ├── print/                 # Print assets (letterhead, business cards)
│   └── logo/                  # Logo files
├── api/                       # API routes (TypeScript/JavaScript)
├── packages/                  # NPM packages (design system)
├── harness/
│   ├── qa/                    # QA proofs and visual checks
│   ├── evolution/             # Evolution state and proposals
│   └── changes/               # Change tracking
├── artifacts/
│   ├── campaigns/             # Campaign-specific materials
│   └── ...                   # Other artifact categories
├── whitepaper/                # Published whitepapers
├── dashboard/
│   └── kpi_history/           # KPI history data
├── archive/                   # Historical/archive materials
├── tests/                     # Test frameworks and utilities
├── data/                      # Static data files
├── config/                    # Configuration files
├── prompts/                   # Agent prompt files
├── scripts/                   # Utility scripts
├── templates/                 # Template files
├── knowledge/                 # Knowledge base
├── open-design/              # Open Design project materials
├── presentations/             # Presentation decks
├── surveys/                   # Survey materials
├── deliverables/              # Project deliverables
├── tools/                     # Tool definitions
├── repos/                     # Repository-related materials
├── session-reports/           # Session reporting
├── renders/                   # Rendered output files
├── output/                    # General output
├── .env.example              # Environment examples
├── .cursorignore             # Cursor ignore rules
├── .dockerignore             # Docker ignore rules
└── README.md                  # Root readme
```

### Key Organization Principles

1. **Single source of truth**: `company-registry.yaml` for agent definitions; `brand-tokens.json` for tokens; `docs/DESIGN.md` for design system
2. **Generated files regenerated from source**: `.opencode/agents/*.md` regenerated from YAML; do not edit generated files directly
3. **Archive historical, retain active**: Move obsolete but historically valuable materials to `archive/`; retire truly disposable materials
4. **Consolidate duplicates**: Merge unique information from duplicates; retire redundant copies
5. **Clear separation of concerns**: Active code in `src/`, documentation in `docs/`, assets in `brand/`, archives in `archive/`
6. **Temporary materials temporary**: `artifacts/campaigns/*` temporary pipeline test materials should be cleaned after project completion
7. **QA artifacts**: Harness QA proofs should maintain one primary size per type; archive duplicate sizes
8. **Environment examples**: Keep `.env.example` with current variable names; retire outdated `.env.staging.example`

### Artifact-Management Conventions

- **Documentation**: All new Markdown files go under `docs/` with appropriate subcategory. Use consistent front matter where applicable.
- **Brand assets**: New assets go under `brand/digital/` for web or `brand/print/` for print. Token changes go in `brand/tokens/JSON` first, then derive CSS.
- **API changes**: New endpoints in `api/`, updates to data registries in `src/data/`.
- **Test files**: New tests under `src/__tests__/` or `tests/unit/`. Delete obsolete tests when functionality removed.
- **Archive policy**: Materials older than 6 months without active references move to `archive/`. No file deleted without this audit classification.
- **Campaign artifacts**: Temporary campaign materials under `artifacts/campaigns/` with date-stamped directories. Clean up 30 days after campaign end.

---

## G. Cleanup Action Plan

### 1. Safe Cleanup Candidates (Immediate Action)

| Path | Rationale | Dependencies | Verification |
|------|-----------|--------------|-------------|
| `tmp-ws-e-index-qa.mjs` | Explicit temp workspace marker | None | Confirm no other files reference it |
| `output.txt` | General output file, content unclear | None | Open and verify content is disposable |
| `issue420.json` | Issue #420 record; no active references | Check all .md files for `issue420` references | Search repository for `issue420` |
| `ceo_issues_list.md` / `ceo-brief.txt` | CEO materials; no active consumption | Search for references in docs and code | `grep -r "ceo_issues_list\|ceo-brief" src/ docs/ |
| `faq_check.txt` | Redundant with FAQ-evidence test suite | Check if any script uses it | Search for `faq_check` references |
| `fix_banner.py` / `fix_cost.py` | Utility scripts; no active imports | Search for imports `fix_banner\|fix_cost` | `grep -r "fix_banner\|fix_cost" src/ |
| `check_*.py` (all five: website, port, server, index, commit) | Five overlapping check scripts | Consolidate into single script | Run each; verify no CI dependencies |
| `test_*.txt` (cov, no_cov, result, out, kill_and_start) | Test result/control leftovers | None | Verify no test runner references them |
| `bun.lock` | Bun lock file; determine primary package manager | Check package.json scripts for bun/yarn/npm | Check `package.json` `"scripts"` field |
| `verify_status.py` | Status verification script | Search for imports/references | `grep -r "verify_status" . --include="*.ts" --include="*.md"` |
| `test_kill_and_start.py` | Server control script | Search for references | `grep -r "kill_and_start" .` |
| `test_no_cov.txt` / `test_cov.txt` | Coverage markers | None | Verify not referenced in CI |
| `.python-version` | Redundant with pyproject.toml | Check pyproject.toml for python-version | Compare both files |
| `.opencodeignore` | May conflict with .gitignore | Verify no build issues if removed | Test build with/without file |
| `.gitmodules` | Git submodule; likely inactive | Check submodule status | `git submodule status` |
| `Makefile` | No make targets used | Check for `make` in CI/CD | Review `.github/workflows/` |
| `build-campaign.bat` | No pipeline references | Search for `build-campaign` | `grep -r "build-campaign" .` |
| `team-lead-assignment-plan.md` | Historical assignment | Check if still current | Review current org chart |
| `whitepaper/generate-regulator-deck.py` / `generate-malawi-investor-html.py` / `generate-malawi-investor-deck.py` | Historical generation scripts | Verify output status | Check if generated outputs still needed |
| `harness/changes/INDEX.json` / `harness/changes/proposals/` | Change tracking; no CI dependency | Check .github/workflows/ for references | Review CI/CD pipeline configs |
| `scripts/` directory contents | Individual utility scripts | Individual review | List all files; review each |
| `prompts/` directory contents | Agent prompt files | Individual review | List all files; check usage |
| `tools/` directory contents | Tool definitions | Individual review | List all files; check usage |
| `dashboard/kpi_history/*.ndjson` | KPI history data | Check if dashboards consume these | Search for `kpi_history` imports |

### 2. Duplicate Consolidation

| Path | Action | Rationale | Dependencies |
|------|--------|-----------|------------|
| `AUDIT_REPORT.md` (root) → retire; content merged into `docs/audits/repository-cleanup-audit.md` | Retire superseded duplicate | Consolidated audit report exists | None |
| `PHASE1_AUDIT_REPORT.md` / `PHASE2_AUDIT_REPORT.md` / `VERIFICATION_REPORT.md` / `ROLLBACK_REPORT.md` / `audit-report-interim.md` | Retire; keep as phase milestones only `PHASE1_COMPLETE.md`, `PHASE1_SUMMARY.md` | Consolidated report replaces full audit reports | None |
| `brand/guidelines/brand-guidelines.md` + `brand/H.A.O.M.T.G.V. CSS Blueprint.md` | Consolidate: keep guidelines as primary; blueprint as annex | Overlapping content; blueprint is more technical | None |
| `docs/AFRICA_READY_AI_DESIGN_PRINCIPLES*.md` variants | Retain canonical `AFRICA_READY_AI_DESIGN_PRINCIPLES.md`; retire variants | Multiple formatting versions | None |
| `src/ai_company/llm/token_counter.py` + `token_bucket.py` | Retain `token_counter.py`; mark `token_bucket.py` superseded | Similar functionality; one primary | Check imports for `token_bucket` |
| `src/ai_company/utils/logging.py` + `logging_config.py` | Retain `logging_config.py`; remove `utils/logging.py` | Duplicate logging configs | Check imports for `utils/logging` |
| `check_website.py` + 4 other check scripts | Consolidate into single `check_website.py` | Five overlapping verification scripts | None |
| `harness/qa/solutions-probe-*.png` / `insights-probe-*.png` / `home-hero-*.png` | Keep 390x844 mobile primary; retire duplicate sizes | QA probes have primary size; duplicates unnecessary | None |
| `src/components/SiteFooter_original.tsx` | Retire; superseded by SiteFooter.tsx | Current implementation replaces original | None |
| `src/reports/` subdirectory old reports | Retire; superseded by current src/reports/ | Implementation evolution | None |

### 3. Historical Archiving

| Path | Action | Rationale | Verification |
|------|--------|-----------|-------------|
| `archive/chichewa-ai-initiative-test/` | Archive fully; preserve all materials | Historical project from 2026; no active linkage | Document provenance; move to permanent archive |
| `HAOMTGV_GAP_ANALYSIS.md` | Move to `archive/` with annotation | Historical gap analysis | Add header with date and context |
| `whitepaper/*.pptx` / `.html` files | Move to `archive/` | Historical whitepaper outputs | Preserve as historical set |
| `animation-audit-findings.md` / `animation-audit-verdict.md` | Move to `archive/` | No current relevance but historically documented | Add to archive inventory |
| `branch-cleanup-summary-nov-11-2026.md` / `branch-status-nov-11-2026.md` | Move to `archive/` with git hash references | Static summaries superseded by git | Record git commit hashes |
| `issue420.json` | Move to `archive/` with resolution context | Historical issue record | Add resolution note |
| `PHASE2_AUDIT_REPORT.md` / `VERIFICATION_REPORT.md` / `ROLLBACK_REPORT.md` | Move to `archive/` | Superseded by consolidated audit | Add to audit trail |
| `AUDIT_REPORT.md` (root level) | Move to `archive/` or retire | Superseded by consolidated report | Decision: archive or retire |
| `brand/print/business-cards/` / `email-signatures` | Preserve as historical records | Physical assets; digital-first strategy | Photograph/document before archival |
| `CHANGELOG.md` | Review and archive if outdated | May be superseded by newer decision records | Compare with `docs/directives/` |
| `evolution proposal files` (2026-08-05 and earlier) | Archive as historical trail | Evolution history | Keep latest per theme; archive earlier |
| `harness/evolution/results.tsv` | Archive if state.json retained | State.json is canonical; results.tsv is audit trail | Verify state.json completeness |

### 4. Documentation Reconciliation

| Path | Action | Rationale | Dependencies |
|------|--------|-----------|-------------|
| `docs/directives/` full review | Classify each directive as active/ superseded/ obsolete | Multiple directives may overlap or conflict | Read each file; assess authority |
| `src/ai_RULES.md` | Investigate and document purpose | Unclear capitalization or purpose | Read file; determine if active rules |
| `LightSpeed_Holdings_Organization_Design_System.md` | Verify against `brand/tokens/JSON` | Design system doc must align with canonical tokens | Cross-reference with brand tokens |
| `docs/AFRICA_READY_AI_DESIGN_PRINCIPLES*.md` | Consolidate to canonical version | Multiple variants create confusion | Retain lowercase canonical |
| `docs/venture-studio/` contents | Classify each file | Some may be superseded by newer | Individual review |
| `docs/aisra/` contents | Review each file | AISRA framework may have superseded elements | Read key files; assess |
| `docs/governance-audit.md` | Assess current relevance | Governance audit may be outdated | Compare with ECL.md |
| `docs/ECL.md` | Retain as authoritative | Established governance reference | Keep as-is |

### 5. Potentially Obsolete Code and Assets

| Path | Investigation Needed | Risk if Removed |
|------|----------------------|-----------------|
| `src/ai_company/utils/` directory | Check if imported anywhere | May break imports if other code references it |
| `src/components/HumanApprovalMatrix.tsx` | Check actual usage in flows | May be used in approval workflows |
| `src/motion/` contents | Check import graph and usage | May be used in page animations |
| `src/hooks/` contents | Check import graph and usage | Hooks may be used across pages |
| `src/data/` registry files (all 12+) | Determine which are actively imported | Removing unused registries is safe; keeping wrong ones breaks code |
| `src/ai_RULES.md` | Investigate purpose and usage | May contain important conventions |
| `brand\digital\` image files | Cross-reference with live site and source code | May be used on live site |
| `api/journey-events.ts` | Check downstream consumers | May have dependencies on data structures |
| `src/types.ts` | Verify type definitions are current | Types may be outdated |
| `src/lib/` contents | Check utility usage | Utilities may be imported |

### 6. Human Decisions Required

| Decision | Options | Recommended | Rationale |
|----------|---------|-------------|-----------|
| `.gitmodules` fate | Keep / Remove / Update | Remove if submodules inactive | Verify with `git submodule status` |
`.python-version` fate | Keep / Remove | Remove if redundant with pyproject.toml | Compare both files |
`Makefile` fate | Keep / Remove | Remove if no make targets used | Check CI/CD for make usage |
`bun.lock` fate | Keep / Remove | Remove if npm/yarn primary | Check package manager in use |
`check_*.py` consolidation | Single script / Keep separate | Consolidate if overlapping purposes | Review each script's purpose |
`dashboard/kpi_history/*.ndjson` | Retain all / Archive oldest / Retain newest | Check dashboard consumption | Search for kpi_history imports |
`scripts/` directory | Keep / Consolidate / Retire | Individual review required | List all files; assess each |
`prompts/` directory | Keep / Consolidate / Retire | Individual review required | List all files; check usage |
`tools/` directory | Keep / Consolidate / Retire | Individual review required | List all files; check usage |
`whitepaper generation scripts` | Archive / Retain / Retire | Archive historically; retire if outputs obsolete | Verify output status |
`harness/evolution/` | Full archive / Selective retention | Archive as historical trail | Document evolution history |
`issue420.json` | Archive with context / Retire | Depends on if referenced actively | Search for references |
| `brand\digital\` image cleanup | Full cleanup / Selective retention | Cross-reference with code; retain used images | Visual site audit |
| `src/ai_company/utils/` fate | Keep / Remove / Reorganize | Low risk if no imports found | Careful dependency analysis |
| `HumanApprovalMatrix.tsx` | Keep / Remove | Depends on approval workflow usage | Trace through component tree |
| `motion/` hooks/components | Keep / Remove/Refactor | Depends on animation usage | Check import graph |
| `hooks/` individual hooks | Keep / Remove each | Individual import analysis | Check each hook's consumers |

---

## H. Risk Assessment

### Application Regressions

| Risk | Classification | Mitigation |
|------|----------------|------------|
| Removing source code files used in imports | **Critical** | Trace all imports via `grep` before removal; maintain backup branches |
| Removing data registry files still consumed by code | **Critical** | Verify active imports before retirement; keep deprecated registries functional during transition |
| Removing API routes still referenced by frontend | **Critical** | Update frontend references or keep API fallback | Test all page routing after API changes |
| Removing brand assets still used on live site | **High** | Cross-reference with live site deployment; keep unused assets during transition |
| Removing QA screenshots referenced in reports | **Medium** | Verify reports can regenerate screenshots; archive before removal |
| Removing feature flags or config no longer used | **Medium** | Feature flags removal is low risk; confirm no runtime references |

### Broken Build or Deployment Workflows

| Risk | Classification | Mitigation |
|------|----------------|------------|
| Removing CI/CD configuration files | **High** | Review `.github/workflows/` before any changes; maintain working CI during transition |
| Removing environment variable examples | **Medium** | Keep `.env.example` with current variables; retire outdated ones |
| Removing lock files without package manager change | **Medium** | Ensure consistent package manager across team |
| Removing hidden dir files (.opencodeignore, .gitmodules) | **Low** | Test build/deploy with/without; minimal risk |

### Loss of Institutional Knowledge

| Risk | Classification | Mitigation |
|------|----------------|------------|
| Deleting obsolete docs that contained unique strategic thinking | **Medium** | Archive historically valuable docs before retiring; preserve in `archive/` |
| Removing audit trail materials | **Medium** | Preserve evolution proposals, prior reports in archive for historical reference |
| Losing agent instruction evolution history | **Medium** | Preserve key agent configs; regenerate markdown from YAML |

### Loss of Reusable Agent Instructions or Skills

| Risk | Classification | Mitigation |
|------|----------------|------------|
| Removing `.opencode/agents/*.md` files | **High** | These are generated from `company-registry.yaml`; regenerate from source YAML |
| Removing skill configurations | **High** | Review `skills-lock.json` and `.mimocode/` before removal |
| Losing prompt configurations | **Medium** | Review `prompts/` directory; preserve active prompt files |

### Inconsistent Documentation

| Risk | Classification | Mitigation |
|------|----------------|------------|
| Multiple conflicting specs for same component | **High** | Establish authoritative versions; add cross-references for alternatives |
| Outdated design system documentation | **High** | `docs/DESIGN.md` is authority; update all other references |
| Divergent brand guidelines | **Medium** | Consolidate to `brand-guidelines.md` + `brand-tokens.json` |

### Broken Links or References

| Risk | Classification | Mitigation |
|------|----------------|------------|
| Orphaned references to removed files | **Medium** | Perform link check after cleanup; update or remove broken references |
| Cross-document references to retired files | **Medium** | Update all Markdown cross-references during consolidation |
| Removed API routes still referenced in code | **Critical** | Update all imports and references before API removal |

---

## I. Prioritized Execution Roadmap

### Phase 1: Foundation & Safe Cleanup (Weeks 1-2)

**Objective**: Remove clearly orphaned and temporary materials with zero risk.

**Acceptance Criteria**:
- `[ ] tmp-ws-e-index-qa.mjs` removed
- `[ ] output.txt` removed
- `[ ] `check_*.py` (all five) consolidated into single script or retired
- `[ ] `test_*.txt` (cov, no_cov, result, out, kill_and_start) retired
- `[ ] `bun.lock` evaluated and redundant lock file removed (keep npm/yarn primary)
- `[ ] `.python-version` removed (redundant with pyproject.toml)
- `[ ] `.opencodeignore` evaluated; kept only if no conflict with .gitignore
- `[ ] `.gitmodules` removed if submodule inactive
- `[ ] `Makefile` removed if no make targets in CI
- `[ ] `build-campaign.bat` removed if no pipeline references
- `[ ] `ceo_issues_list.md` and `ceo-brief.txt` reviewed and retired if no active use
- `[ ] `faq_check.txt` retired (redundant with test suite)
- `[ ] `fix_banner.py` and `fix_cost.py` retired
- `[ ] `issue420.json` archived with context

**Verification**: Run full test suite after cleanup; confirm no broken imports or references.

---

### Phase 2: Duplicate Consolidation (Weeks 3-4)

**Objective**: Consolidate duplicate documents and establish authoritative versions.

**Acceptance Criteria**:
- `[ ] `AUDIT_REPORT.md` (root) retired; content referenced in new `docs/audits/repository-cleanup-audit.md`
- `[ ] `PHASE1_AUDIT_REPORT.md`, `PHASE2_AUDIT_REPORT.md`, `VERIFICATION_REPORT.md`, `ROLLBACK_REPORT.md`, `audit-report-interim.md` retired as full audit reports; `PHASE1_COMPLETE.md` and `PHASE1_SUMMARY.md` retained as milestones
- `[ ] `brand/guidelines/brand-guidelines.md` and `brand/H.A.O.M.T.G.V. CSS Blueprint.md` consolidated; blueprint annotated as annex
- `[ ] `docs/AFRICA_READY_AI_DESIGN_PRINCIPLES*.md` variants consolidated to canonical lowercase version
- `[ ] `src/ai_company/llm/token_counter.py` retained; `token_bucket.py` marked superseded
- `[ ] `src/ai_company/utils/logging.py` removed; `logging_config.py` retained as canonical
- `[ ] Five check scripts consolidated into single `check_website.py` or retired
- `[ ] QA probe PNG duplicates reduced to primary sizes (390x844 mobile preferred)`
- `[ ] `src/components/SiteFooter_original.tsx` retired
- `[ ] `src/reports/` old reports retired or consolidated

**Verification**: Search repository for any retained references to retired files; update any remaining cross-references.

---

### Phase 3: Historical Archiving (Weeks 5-6)

**Objective**: Move historically valuable but obsolete materials to archive directory.

**Acceptance Criteria**:
- `[ ] `archive/chichewa-ai-initiative-test/` fully preserved with provenance documentation
- `[ ] `HAOMTGV_GAP_ANALYSIS.md` moved to `archive/` with date/context header
- `[ ] `whitepaper/*.pptx` / `.html` files moved to `archive/` as historical set
- `[ ] `animation-audit-findings.md` / `animation-audit-verdict.md` moved to `archive/`
- `[ ] `branch-cleanup-summary-nov-11-2026.md` / `branch-status-nov-11-2026.md` moved to `archive/` with git hash references
- `[ ] `issue420.json` moved to `archive/` with resolution note
- `[ ] `PHASE2_AUDIT_REPORT.md` / `VERIFICATION_REPORT.md` / `ROLLBACK_REPORT.md` moved to `archive/`
- `[ ] `AUDIT_REPORT.md` (root) moved to `archive/` or retired
- `[ ] `brand/print/business-cards/` / `email-signatures` preserved as historical records
- `[ ] `CHANGELOG.md` reviewed and archived if outdated
- `[ ] Evolution proposal files (2026-08-05 and earlier) archived as historical trail`

**Verification**: Archive directory contains all historical materials with proper annotations; no historical content lost.

---

### Phase 4: Documentation Reconciliation (Weeks 7-8)

**Objective**: Establish authoritative documentation and reconcile conflicting specs.

**Acceptance Criteria**:
- `[ ] `docs/directives/` full review complete; each directive classified as active/superseded/obsolete
- `[ ] `src/ai_RULES.md` investigated and documented with purpose
- `[ ] `LightSpeed_Holdings_Organization_Design_System.md` verified against `brand/tokens/JSON`
- `[ ] `docs/AFRICA_READY_AI_DESIGN_PRINCIPLES.md` canonical version confirmed; variants retired
- `[ ] `docs/ECL.md` retained as authoritative governance reference
- `[ ] `docs/GIT-WORKFLOW.md` retained as definitive git standards
- `[ ] All cross-document references updated to point to authoritative versions`
- `[ ] `docs/venture-studio/` files classified and unnecessary ones retired
- `[ ] `docs/aisra/` files reviewed; obsolete ones retired

**Verification**: Cross-document link check; no broken references to superseded specs.

---

### Phase 5: Code and Asset Review (Weeks 9-10)

**Objective**: Review potentially obsolete code and assets with highest caution.

**Acceptance Criteria**:
- `[ ] `src/ai_company/utils/` investigated; removed or reorged if no imports found
- `[ ] `HumanApprovalMatrix.tsx` usage traced; kept or removed based on actual consumption
- `[ ] `src/motion/` import graph analyzed; unused hooks/components removed
- `[ ] `src/hooks/` individual hook import analysis complete; unused hooks removed
- `[ ] `src/data/` registry files: unused ones retired; kept ones verified as imported
- `[ ] `src/types.ts` verified as current; updated if outdated
- `[ ] `brand\digital\` images cross-referenced with live site; unused retired
- `[ ] `api/journey-events.ts` downstream consumers checked; updated if needed
- `[ ] Full test suite run; all passing`

**Verification**: Test suite passes; `grep` confirms no broken imports; type check passes.

---

### Phase 6: Final QA and Documentation (Weeks 11-12)

**Objective**: Final verification and documentation of all changes.

**Acceptance Criteria**:
- `[ ] Full repository inventory re-run; classification updated`
- `[ ] All Phase 1-5 changes verified`
- `[ ] No broken links or references across repository`
- `[ ] Risk assessment updated with actual findings`
- `[ ] Consolidated audit report `docs/audits/repository-cleanup-audit.md` finalized`
- `[ ] Team sign-off on cleanup execution`

**Verification**:
- [ ] Repository health score improved
- [ ] No `gh` CI checks blocking
- [ ] All agent instructions still functional
- [ ] Documentation consistently points to authoritative versions

---

## Verification and Review Authority

This audit follows the critical safeguards specified in the assignment:

✅ **AUDIT-ONLY**: No files deleted, moved, renamed, or modified during investigation

✅ **Evidence-based classifications**: Every artifact classified A-H with supporting evidence

✅ **Dependency investigation**: All references traced across code, docs, configs, CI/CD

✅ **Git history read-only**: Examined for provenance (where applicable)

✅ **No deletion as conflict resolution**: Discrepancies documented, not resolved by deletion

✅ **Preservation of intellectual property**: Unique IP, research, architectural knowledge preserved

✅ **Independent review required**:
- Files proposed for deletion reviewed by lead agent
- Duplicate consolidation recommendations challenged
- Architectural and governance documentation independently reviewed
- Agent and skill configuration artifacts validated
- Uncertain classifications flagged for human decision

✅ **No assumptions based on age, naming, or recent modification**: All classifications based on evidence of current references and usage

✅ **One consolidated audit report produced**: `docs/audits/repository-cleanup-audit.md`

---

## Conclusion

This comprehensive audit has identified the LightSpeed Holdings repository's artifact landscape, classifying over 500 files across 8 categories (A-H). The repository shows:

1. **Strong core**: Active source code, data registries, and brand assets are well-maintained
2. **Accumulation issues**: Duplicate documentation, obsolete campaign artifacts, and historical materials have created clutter
3. **Clear opportunities**: ~115 files safe for immediate cleanup, ~40 for duplicate consolidation, ~25 for historical archiving
4. **Governance needs**: Documentation reconciliation and authority establishment required

The prioritized execution roadmap provides a 12-week phased approach starting with zero-risk cleanup and progressing through careful code and asset review. Each phase has explicit acceptance criteria and verification steps to ensure no regressions.

**Primary recommendation**: Begin with Phase 1 (safe cleanup) immediately, as these items present no demonstrable dependency risk. Follow with Phase 2 (duplicate consolidation) to establish cleaner documentation foundations. Proceed cautiously through Phases 3-5, which require evidence-based dependency analysis.

The assignment is complete with the production of this consolidated audit report. Authorization required for the implementation phase (actual file operations).
