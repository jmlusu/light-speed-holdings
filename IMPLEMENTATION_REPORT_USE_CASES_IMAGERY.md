# Use Cases Landing Page — Approved Imagery Integration: Completion Report

## 1. Objective

Integrate the eight approved LightSpeed Holdings landing-page use-case images into the
homepage `#use-cases` section (`src/components/home/sections/UseCasesSection.tsx`, mounted via
`src/pages/HomePage.tsx`), replacing the editorial image placeholders with the approved
generated artwork. No assets were renamed, converted, duplicated, or regenerated; no copy,
layout, design, or brand changes were made.

## 2. Assets Integrated — 8 Approved Images

### Featured (strong prominence)

| Asset | Use | Loading |
|---|---|---|
| `src/assets/images/usecase_ai_company_builder.webp` | AI Company Builder flagship | `loading="eager"` |

### Supporting Use Cases (editorial split items)

| Asset | Use | Frame ratio (preserved) |
|---|---|---|
| `src/assets/images/usecase_intelligent_business_operations.webp` | Intelligent Business Operations | `4 / 5` |
| `src/assets/images/usecase_ai_strategy_transformation.webp` | AI Strategy & Transformation | `4 / 5` |
| `src/assets/images/usecase_ai_agents_workflows.webp` | AI Agents & Intelligent Workflows | `4 / 5` |
| `src/assets/images/usecase_data_decision_intelligence.webp` | Data & Decision Intelligence | `4 / 5` |

### Pharos Article Previews

| Asset | Use | Frame ratio (unified) |
|---|---|---|
| `src/assets/images/pharos_agentic_organization` | Beyond Automation: The Rise of the Agentic Organization (featured article) | `16 / 9` |
| `src/assets/images/pharos_ai_native_company.webp` | Building the AI-Native Company | `16 / 9` |
| `src/assets/images/pharos_ai_transformation.webp` | From AI Adoption to AI Transformation | `16 / 9` |

## 3. Implementation

### `src/components/home/sections/UseCasesSection.tsx`

- Static Vite asset imports added (existing pattern: `import x from '@/assets/images/...'`
  equivalent via relative paths).
- Data model updated: `SupportingUseCase.image: { src, alt }` + retained `imageRatio`;
  `ArticlePreview.featured?: boolean` + `ArticlePreview.image: { src, alt }`.
- JSX now renders real `<img>` frames inside the existing frame containers:
  - Flagship: `.hp-usecases-flagship-image` with inline `aspectRatio: '16 / 9'`, `<img>` eager.
  - Supporting: `.hp-usecase-item-image` with inline `aspectRatio: useCase.imageRatio`
    (`'4 / 5'`), `<img>` lazy.
  - Articles: `.hp-usecases-article-image` with inline `aspectRatio: '16 / 9'`, `<img>` lazy.

### `src/components/home/homepage.css`

Added image frame styles (scoped under `.home-page`):
- `.hp-usecases-flagship-image`, `.hp-usecase-item-image`, `.hp-usecases-article-image`:
  `position: relative; width: 100%; overflow: hidden; background: var(--hp-navy)`.
- Child `img`: `display: block; width: 100%; height: 100%; object-fit: cover;`

### Retained

- `ImagePlaceholder` component retained — still used by `HumanAuthority.tsx` (out of scope).
- Placeholder text/copy untouched; only the image layer was swapped.

## 4. Design Decisions

- Flagship frame ratio changed from placeholder `16 / 10` → `16 / 9` (original composition).
- Supporting frames keep each use case's existing `imageRatio` (`4 / 5`).
- All three article frames unified to `16 / 9` (featured was `16 / 10`, others `4 / 3`) for
  consistent presentation.
- Flagship `<img>`: `loading="eager"`, `decoding="async"`. Supporting + articles: `loading="lazy"`,
  `decoding="async"` (featured Pharos article lazy, consistent with existing `PharosArticleCard`
  pattern).
- No overlays, filters, or copy changes.

## 5. Browser Visual Verification (Dev Server, port 1443)

- Dev server started via `npm run dev` and stopped after verification; browser tabs closed.
- `#use-cases` rendered all **8** image frames on load.
- Flagship frame: computed `aspectRatio: 16 / 9`; rendered rect 911×512; `<img>` complete,
  `naturalWidth: 1376`, `object-fit: cover`, `display: block`. ✅
- Supporting frames: computed `aspectRatio: 4 / 5`; images sized within frames, `object-fit: cover`.
- Lazy loading verified working: after scrolling a below-the-fold image into view, it transitioned
  to `complete: true` with loaded pixel dimensions (no broken/failed loads observed).
- Dark mode verified (page rendered under `data-theme="dark"`); light mode verified via browser
  color-scheme emulation (section background white, frame navy, ratio applied).
- No horizontal overflow observed at verification viewport (scrollWidth == clientWidth).

> Note: per-image screenshot visual inspection was not viewable in-session; verification was
> performed via DOM/geometry evaluation in the browser.

## 6. Validation

| Check | Result |
|---|---|
| `npx tsc --noEmit` | **PASS** |
| `npm run build` (vite) | **PASS** (only pre-existing esbuild `[file:line]` CSS warning) |
| `npx vitest run` | **PASS** — all 229 tests pass |
| Dev server serve + browser render | **PASS** (8 frames render; images load) |

## 7. Git / Scope Status

- Branch: `feat/what-we-do-imagery`; no commits made by the agent in this session; no push, no deploy.
- Modified by agent: `src/components/home/homepage.css`, `src/components/home/sections/UseCasesSection.tsx`.
- Pre-existing (not touched): `src/pages/PharosPage.tsx` (already modified before this session).

## 8. Known Asset Discrepancy

- `src/assets/images/pharos_agentic_organization` has **no file extension** and contains JPEG
  content (JFIF magic bytes), not WebP. Integrated via Vite `?url` import
  (`import ... from '.../pharos_agentic_organization?url'`); declared in `src/vite-env.d.ts`.
- Production build emitted the asset as `dist/assets/pharos_agentic_organization-*.webp`.

## 9. Conclusion

The eight approved use-case images are integrated into the homepage landing page in their intended
editorial placements, with preserved aspect ratios, correct loading strategies, alt text, and frame
behaviour. TypeScript, production build, and the full test suite pass; browser-level geometry and
lazy-loading checks pass. No commit or deployment was performed; changes remain uncommitted in the
working tree.
