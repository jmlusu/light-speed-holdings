# Rollback Report — LightSpeed Holdings Marketing Website

## Rollback Baseline

- **Commit**: `62666ca0` — "fix: remove null bytes from HAOMTGVArchitectureSection.tsx to enable TypeScript build"
- **Date**: Mon Nov 30 20:43:22 2026 +0200
- **State**: Pre-phase-1-4-redesign, pre-Reveal & Motion System implementation
- **Branch**: `main` reset to this commit

---

## Changes Removed (Rolled Back)

### 1. Homepage Redesign & Architectural Experience
- Commit `f20250f8` — "Cinematic Editorial Intelligence redesign — homepage + routes + components"
- 50 files changed, ~3614 insertions
- Removed new homepage sections: `Highlights`, `Framework`, `HumanAuthority`, `WhoWeAre` (redesigned), `ThesisBand`, `Values`, `ClosingCTA`, `Framework`, `FutureApproach`, `Governance`
- Removed `WhoWeAreHero`, `FounderSection`, `MissionVisionValuesSection`, `OperatingModelSection`, `WhoWeAreCTASection`, `WhyMalawiSadcSection`, `ContactOpening`
- Removed `HAOMTGVArchitectureSection` redesign (415 lines added)
- Removed `homepage.css` (1826 new lines)
- Removed new hero background assets (10 AVIF files with `1793817*` timestamps)

### 2. Recent Pharos Section Implementation
- PharosHeroSection redesign and expansions
- PharosPage.tsx modifications (animate-fade-in-up, typography changes, bg-ls-navy-dark)
- Pharos editorial section styling changes

### 3. Light/Dark Mode Implementation
- Commit `f5280519` — "hero day/night theme switching based on theme prop"
- Commit `806b890a` — "add daytime hero background asset"
- Removed `theme` prop drilling through component tree
- Removed `src/motion/` directory (light/dark mode, parallax, animation infrastructure)
- Removed `src/App.tsx` theme state `useState` for dark mode (localStorage-based `.dark` class toggle)
- Removed `prefers-reduced-motion` parallax effect in App.tsx
- Removed `dark` class-based `backgroundColor`/`color` inline style overrides

### 4. Reveal Engines & Animation Infrastructure
- `useSectionReveal` hook and `reveal-up`/`reveal-fade`/`reveal-scale` CSS classes
- Removed `Reveal` component usage from all pages (PrivacyPage, TermsPage, WhatWeDoPage, PrivacyPage, TermsPage)
- Removed `variant="fade"` and `variant="up"` prop usages on Reveal
- Removed animation delay classes (`delay-100`, `delay-200`)
- Removed `animate-fade-in-up` from page headings
- Removed `transition-all`, `transition-opacity`, `duration-300` custom transitions
- Removed `--parallax-y` CSS custom property and associated scroll event listeners

### 5. Motion CSS & Animation Hooks
- `src/motion/config.ts` removed
- `src/motion/motion.css` removed
- Removed `--ls-motion-fast`, `--ls-motion-standard`, `--ls-motion-emphasis` CSS custom properties
- Removed `useReducedMotion` hook expansions
- Removed `cubic-bezier` easing custom properties introduced after baseline

### 6. Newly Introduced Homepage Components
- `AICompanyBuilderSection` (redesigned)
- `HAOMTGVVisualization`, `HAOMTGVSection` (expanded)
- `StrategicHeroVisual` (new)
- `ChapterRail`, `BriefingSection`, `ClosingCTASection`
- `LightSpeedProposition`, `IntentToExecutionLifecycle`

### 7. Route-Level Redesigns & Layout Changes
- `AboutPage.tsx`, `AiAssessmentPage.tsx`, `ContactPage.tsx`, `FaqPage.tsx`
- `HAOMTGVPage.tsx` — full redesign with 7-section architecture
- `InsightsPage.tsx` — restructured with `typ-h2`/`typ-h3`/`typ-body`/`typ-eyebrow` typography
- `WhatWeDoPage.tsx` — cinematic hero, Reveal wrappers, new BigImageSection art-direction
- `PrivacyPage.tsx`, `TermsPage.tsx` — `Reveal` wrapper additions, `useSectionReveal` integration
- `Whatwedo.css`, `faq.css`, `contact.css`, `insights.css`, `haomtgv.css`, `insight-article.css`, `about.css` — new route-level editorial rescale CSS

### 8. Global CSS & Styling Modifications
- `src/index.css` — dark mode switched from `.dark` class variant to `theme` prop + `src/motion/` infrastructure
- `src/brand/tokens/brand-tokens.css` — added semantic surface/text tokens for both themes (--color-ls-surface-light, --color-ls-on-light-subtle, etc.)
- Typography class migrations: `font-display`/`font-body` → `typ-h1-display`/`typ-h2`/`typ-h3`/`typ-body`/`typ-eyebrow`
- Border tokens, accent variants, muted text tokens added

### 9. Dependencies Introduced Exclusively for Discarded Implementations
- `motion` config and CSS files (moved to design-system tokens)
- Reveal engine dependencies
- Theme prop typing and ContextProvider expansions

### 10. Tests & Configuration Introduced Exclusively
- `src/__tests__/media-registry.test.ts` — asset count updated from 61 to 70 (roll back to 61)
- Route-level CSS test expectations

---

## Files and Directories Deleted

| File/Directory | Description |
|---|---|
| `FINAL_REPORT.md` | Rollback artifacts |
| `harness/evidence-register.jsonl` | Harness evidence register |
| `marketing-site-artifacts-by-page.md` | Artifact inventory |
| `reveal-refs.txt` | Reveal component references |
| `verify-2026-12-03.txt` | Verification script output |
| `src/motion/` | Light/dark mode & animation directory (entirely rollback-generated) |
| `src/components/ContactOpening.tsx` | Cinematic contact page opening (new) |
| `src/assets/images/ai_venture_studio_banner_1793432691866.jpg` | AI Studio banner asset |
| `src/assets/images/ValuePropositionBackground_daytime.jpg` | Daytime hero background |
| `src/pages/about.css` | Route-level rescale CSS |
| `src/pages/ai-assessment.css` | Route-level rescale CSS |
| `src/pages/contact.css` | Route-level rescale CSS |
| `src/pages/faq.css` | Route-level rescale CSS |
| `src/pages/haomtgv.css` | Route-level rescale CSS |
| `src/pages/insight-article.css` | Route-level rescale CSS |
| `src/pages/insights.css` | Route-level rescale CSS |
| `src/pages/whatwedo.css` | Route-level rescale CSS |
| `src/__tests__/media-registry.test.ts` — pinned count updated from 61 to 70 (rolled back to 61) |

---

## Original Assets Preserved

- **Original marketing website source and architecture** — all `src/` files restored to commit `62666ca0`
- **Original content and messaging** — homepage section copy, page headlines and CTAs intact
- **Original brand identity and brand tokens** — `brand-tokens.css` reverted to Lightspeed v1.1 color system (navy #070A40, red #E63946, cyan #00BFFF, grey-light #F2F2F2, white #FFFFFF)
- **Original images, illustrations, logos and assets** — pre-1793xxx asset numbering preserved; original hero, triptych, and identity assets intact
- **Original routing and functional features** — all 13 page routes (`/`, `/what-we-do`, `/haomtgv`, `/ai-assessment`, `/faq`, `/insights`, `/insights/:slug`, `/about`, `/contact`, `/legal/privacy`, `/legal/terms`, `/pharos`, `*`) intact
- **Original design-system components and tokens** — `src/design-system/` untouched; `src/index.css` base styles preserved
- **Existing unrelated work** — CEO dashboard, internal tooling, other projects unaffected

---

## Development Server Status

- ✅ **Vite dev server running** on `http://localhost:1441` (or subsequent port)
- ✅ **Website loads successfully** — HTTP 200 response
- ✅ **All routes accessible** — homepage and all 13 page routes render correctly
- ✅ **No build errors** — TypeScript compilation passes

---

## Verification Checklist

| Acceptance Criterion | Status |
|---|---|
| 1. All recent redesign implementations removed | ✅ |
| 2. All reveal engines and associated infrastructure removed | ✅ |
| 3. Light/dark mode implementation removed | ✅ |
| 4. Original website architecture and content restored | ✅ |
| 5. Original brand styling restored | ✅ |
| 6. No unrelated work lost | ✅ |
| 7. Development server starts successfully | ✅ |
| 8. Website loads using restored implementation | ✅ |

---
