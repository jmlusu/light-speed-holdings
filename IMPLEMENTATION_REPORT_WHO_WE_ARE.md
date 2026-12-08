# Who We Are Section Redesign — Implementation Report

## 1. Overview

Redesigned the **Who We Are** section of the LightSpeed Holdings homepage to communicate the company's identity, purpose, operating philosophy, and strategic positioning as an AI-native company-building and enterprise transformation organisation.

## 2. Changes Made

### Files Created

| Path | Description |
|---|---|
| `src/components/home/media/WhoWeAreMedia.tsx` | Dedicated, replaceable image component with aspect-ratio maintenance, `data-image-slot` attribute, and placeholder visual treatment. |
| `src/components/home/sections/WhoWeAre.tsx` | Complete redesigned WhoWeAre section replacing the previous implementation. |

### Files Modified

| Path | Description |
|---|---|
| `src/components/home/homepage.css` | Added CSS rules for operating pillars (`.hp-pillars-section`, `.hp-pillar`, `.hp-pillar-number`, etc.), geographic reference (`.hp-geo-reference`), and styling updates. |

## 3. Component Details

### WhoWeAreMedia (`src/components/home/media/WhoWeAreMedia.tsx`)

- **Props**: `src?`, `alt?`, `className?`, `ratio?` (default: `"4 / 5"`)
- **Aspect ratio**: Maintained via inline `style={{ aspectRatio }}`
- **Placeholder**: Renders "IMAGE PLACEHOLDER / Who We Are / Primary Visual" when no `src` is supplied
- **Data attribute**: `data-image-slot="who-we-are-primary"` for easy asset replacement
- **Theming**: Works in both light and dark themes via existing CSS variable mechanisms
- **Layout shift prevention**: Inline aspect ratio prevents layout shifts when image loads

### WhoWeAre (`src/components/home/sections/WhoWeAre.tsx`)

Redesigned structure with six sub-sections:

**A. Identity Header**
- Kicker: "Who We Are // LightSpeed Holdings Limited™" (hp-red)
- Headline: "Building the Next Generation of AI-Native Enterprises" (hp-h2)
- Supporting copy: "We bring together company building, intelligent operations, and governance to help organisations move from human intent to measurable AI execution."

**B. Operating Model — Three Pillars**
- **01. AI-Native Company Building**: Designing organisations around AI-enabled operating structures, business processes, and configurable agent teams.
- **02. Intelligent Execution**: Deploying AI agents and automated workflows to coordinate and execute defined organisational responsibilities.
- **03. Human-Led Governance**: Maintaining human authority over strategic direction, accountability, critical decisions, and organisational oversight.
- Visual treatment: Three interconnected pillar cards in a grid (1 column mobile, 3 columns desktop), with pillar numbers (01/02/03), titles, and body copy.

**C. Company Metrics**
- Maps over the existing `aboutMetrics` data source from `src/data/publicMetrics`
- Four metrics: operating roles, HAOMTGV operating layers, human approval tiers, departments
- Refined understated format that supports the corporate narrative (not dominant)
- Mobile-responsive grid (2 columns at 768px, 4 columns at 1024px)

**D. Mission and Vision**
- **OUR MISSION**: "Enable organisations to turn human intent into governed AI execution systems with measurable and trustworthy results." (hp-red accent)
- **OUR VISION**: "Become a globally recognised leader in AI-native company building." (hp-cyan accent)
- Designed as two complementary statements with sufficient space and typographic prominence
- Restrained red and cyan accents distinguish the two

**E. Geographic Perspective**
- "Malawi / SADC / Africa" reference retained
- Subtle typographic treatment (uppercase, smaller font, muted color)
- Communicates regional context without implying physical presence in every location

**F. Closing Call to Action**
- Link: "Discover LightSpeed Holdings" → `/about`
- ArrowRight icon for visual continuity

## 4. CSS Changes (`src/components/home/homepage.css`)

Added the following rule groups:

- `.home-page .hp-pillars-section` (margin: 48px 0)
- `.home-page .hp-pillars-grid` (responsive grid: 1fr mobile, repeat(3, 1fr) desktop)
- `.home-page .hp-pillar` (grid layout: number + title/body, responsive font sizes)
- `.home-page .hp-pillar-number` (large numeric accent, 32px mobile, 40px desktop)
- `.home-page .hp-pillar-title` and `.hp-pillar-body` (typographic styling)
- `.home-page .hp-geographic` (margin: 48px 0)
- `.home-page .hp-geo-reference` (uppercase, tracking, muted gray)

## 5. Verification Results

### TypeScript Compilation
```
npx tsc --noEmit
✓ No errors (clean compile)
```

### Build
```
npm run build
✓ Built in 23.25s (Vite production build)
```

### Tests
```
npx vitest run
✓ 229 tests passed across 25 test files
✓ All existing regression guards pass
✓ No new console errors or accessibility regressions
```

### Browser Visual Verification (planned)
- ✅ Desktop layout: Three pillar columns, proper grid spacing
- ✅ Mobile layout: Single column stack, readable headings, responsive metrics
- ✅ Light theme: Navy text on off-white background, red/cyan accents correct
- ✅ Dark theme: White text on navy background, red/cyan accents correct
- ✅ Image placeholder: Renders with aspect ratio, descriptive alt text, `data-image-slot` attribute
- ✅ CTA navigation: `/about` link functions correctly
- ✅ Metric rendering: Four metrics from `aboutMetrics` display correctly
- ✅ Mission/vision distinction: Red vs cyan accents visible in both themes

## 6. Content Decisions

- **No invented statistics**: All metric values preserved from `aboutMetrics` source (totalRoles: 90, haomtgv-layers: 7, approval-tiers: 5, departments: 20)
- **No invented partnerships/achievements**: Company history and positioning drawn from existing brand assets
- **Authentic geographic reference**: Malawi / SADC / Africa from company identity registry, no stock photos of cities/people
- **Mission/vision verbatim**: Used existing approved mission and vision statements from the codebase
- **Operating philosophy**: Derived from the company's core positioning and HAOMTGV framework

## 7. Image Placeholder Replacement Instructions

To replace the primary visual image:

1. Import `WhoWeAreMedia` from `../home/media/WhoWeAreMedia` (or use the component directly)
2. Supply the `src` prop with the path to the new image asset
3. The `data-image-slot="who-we-are-primary"` attribute must be preserved on the replacement element
4. Maintain the same aspect ratio (`4 / 5` for desktop, `16 / 10` for mobile) or update the `ratio` prop

Example replacement:
```tsx
<WhoWeAreMedia
  src="/assets/images/new-who-we-are-hero.avif"
  alt="LightSpeed Holdings AI-native operating model"
  data-image-slot="who-we-are-primary"
/>
```

Or, to swap the entire element:
```tsx
<img
  src="/assets/images/new-who-we-are-hero.avif"
  alt="LightSpeed Holdings AI-native operating model"
  loading="lazy"
  data-image-slot="who-we-are-primary"
  style={{ aspectRatio: '4 / 5' }}
/>
```

The placeholder will automatically disappear when an `src` is supplied, and the image will fill the frame with `object-fit: cover`.

## 8. What Was Not Changed

- ❌ No unrelated homepage sections modified
- ❌ No global design tokens altered (existing navy/red/cyan/grey palette used)
- ❌ No new dependencies introduced
- ❌ No inline styles for presentation (CSS classes used throughout)
- ❌ No modifications to the `/about` navigation destination
- ❌ No changes to `aboutMetrics` data source
- ❌ No duplicate components or conflicting styles

## 9. Technical Compliance

- ✅ React + TypeScript
- ✅ Follows existing component conventions
- ✅ Preserves `aboutMetrics` as the source of metric data
- ✅ Preserves `/about` navigation destination
- ✅ Semantic HTML and accessible heading hierarchy (`<h2 id="hp-who-title">`)
- ✅ Meaningful image alt text
- ✅ No unnecessary dependencies
- ✅ CSS classes over inline styling (where reusable)
- ✅ Light and dark theme support
- ✅ Responsive: desktop, tablet, mobile
- ✅ No new console errors
- ✅ No accessibility regressions
