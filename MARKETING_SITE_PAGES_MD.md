# Marketing Site Pages - Whole Page Documentation

## Site Overview

- **Name**: LightSpeed Holdings Marketing Site
- **Type**: Vite/React Single Page Application (SPA)
- **Framework**: React Router DOM v6
- **Development Port**: 1441 (`vite dev --host 0.0.0.0 --port 1441`)
- **Preview Port**: 1440 (`vite preview --host 0.0.0.0 --port 1440`)
- **Production Build**: `dist/` directory (output of `vite build`)
- **Base URL**: `http://localhost:1441` (dev) or `http://lightspeedholdings.vercel.app` (production)

---

## Route Map

| Route | Component | Title |
|-------|-----------|-------|
| `/` | `HomePage` | Homepage — Cinematic Editorial Intelligence |
| `/what-we-do` | `WhatWeDoPage` | What We Do — Company Presentation |
| `/haomtgv` | `HAOMTGVPage` | HAOMTGV — Operating Architecture |
| `/ai-assessment` | `AiAssessmentPage` | AI Assessment |
| `/faq` | `FaqPage` | FAQ |
| `/insights` | `InsightsPage` | Insights — Research & Thought Leadership |
| `/insights/:slug` | `InsightArticlePage` | Insights Article (dynamic) |
| `/about` | `AboutPage` | About |
| `/contact` | `ContactPage` | Contact |
| `/legal/privacy` | `PrivacyPage` | Privacy Policy |
| `/legal/terms` | `TermsPage` | Terms of Service |
| `/pharos` | `PharosPage` | Pharos — Research Practice |

---

## Page Descriptions

### HomePage (`/`)
**Cinematic editorial intelligence homepage** with a fixed palette rhythm (navy → image → paper → navy → paper → navy → paper → navy → paper).

- Hero section with cinematic hero image
- Who We Are section
- Thesis Band
- How We Build section
- Framework section
- Values section
- Governance section
- Use Cases section (full editorial depth)
- Pharos Insights section
- FAQ section
- Closing CTA

### WhatWeDoPage (`/what-we-do`)
**Company presentation** leading with the AI Company Builder proposition.

- WhatWeDoHero component
- CompanyBuilderSection (89 AI agents · 5-tier approval matrix · 1 Human CEO)
- DeliverablesSection
- TransformationSection
- SixCapabilitiesSection
- DeliveryPathwaySection
- UseCasePreviews (8 featured use cases)
- AudienceSection
- DistinctCTA ("Let's Build What's Next")

### HAOMTGVPage (`/haomtgv`)
**HAOMTGV — LightSpeed's documented operating architecture** for intelligent organizations.

- 7-dimension framework (HAOMTGV)
- Pillars/visual representation
- Dimension descriptions and names

### AiAssessmentPage (`/ai-assessment`)
**AI assessment wizard** or evaluation page for prospective clients.

### FaqPage (`/faq`)
**Frequently asked questions** page with categorized questions.

### InsightsPage (`/insights`)
**Insights catalog** — research and thought-leadership articles.

- 15 insight categories (Agentic AI, AI Governance, AI Policy, Data Architecture, Digital Transformation, African AI, Malawi Technology, African Technology, Market Intelligence, Operating Models, AI Implementation, etc.)
- 12 insight teasers with titles, topics, and links to full articles
- Each insight links to `/insights/:slug` route

### InsightArticlePage (`/insights/:slug`)
**Individual insight article page** — dynamic route based on slug.

- Title, meta information (category, date, read time)
- Article excerpt and full content
- "Browse the full research library" link

### AboutPage (`/about`)
**Company information page** displaying legal name, tagline, hero headline, north star, and company profile.

### ContactPage (`/contact`)
**Contact form and information page** — contact form for inquiries.

### PrivacyPage (`/legal/privacy`)
**Privacy policy page** with disclosure of data practices, compliance with Malawi Data Protection Act, GDPR-level handling for donor/UN data.

### TermsPage (`/legal/terms`)
**Terms of service page** — terms and conditions for site usage and engagements.

### PharosPage (`/pharos`)
**Research and thought-leadership practice** of LightSpeed Holdings — 10 editorial movements.

1. **Hero** — lighthouse positioning statement
2. **Featured research** — the lead essay analysis
3. **Knowledge library** — four publication formats (featured article, knowledge library cards, original frameworks, latest articles)
4. **HAOMTGV** — the documented operating architecture (7 dimensions)
5. **Original frameworks** — published and forthcoming work
6. **Research & whitepapers** — three forthcoming titles with cover placeholders
7. **Latest articles** — four published analyses from the Pharos desk
8. **Topic explorer** — ten thematic research subjects
9. **The Pharos perspective** — three perspective pillars (explore, interpret, anticipate)
10. **Closing invitation** — "Read with intent. Decide with evidence."

---

## Design System & Branding

### Color Palette
- **Navy**: `#070A40` — dominant color, headlines, logo text, primary surfaces
- **Red**: `#E63946` — accent elements, CTAs, key highlights
- **Cyan**: `#00BFFF` — shield base, links on dark, taglines on navy
- **Grey-Light**: `#F2F2F2` — backgrounds, cards, callout boxes
- **White**: `#FFFFFF` — clean backgrounds, text on navy
- **Grey-Dark**: `#6B7280` — secondary text, captions
- **Grey-Light-Text**: `#9CA3AF` — tertiary text on dark surfaces

### Typography
- Primary: Arial / system UI fallback
- Hierarchy: navy headlines, cyan accents, red CTAs

### Responsive Design
- Mobile-first approach
- Tailwind CSS configured for the project
- `min-h-screen w-full overflow-x-hidden` body classes

### Theme Support
- Light/dark theme toggle
- Persisted via `localStorage` (`lightspeed_theme`)
- Auto-detection via `prefers-color-scheme`

### Assets (from `dist/` build)
- **~50+ .webp images**: hero carousels, use case illustrations, solution graphics
- **CSS**: `assets/index-D1NhHOw0.css` (352 KB gzipped)
- **JS bundles**:
  - `assets/vendor-react-CfH7wzGy.js` (236 KB gzipped — React, React-DOM, React-Router-DOM)
  - `assets/vendor-ui-BTv7-1pf.js` (16 KB gzipped — lucide-react, recharts, clsx, tailwind-merge)
  - `assets/index-T0r-XyBR.js` (391 KB gzipped — main application bundle)
- **Favicon/SVG/ICO**: `favicon.ico`, `favicon.svg`
- **Social sharing**: `og-default.png`
- **Sitemap**: `sitemap.xml`
- **Robots**: `robots.txt`

### Static Source Assets
- `src/assets/images/`: Pharos lighthouse, HAOMTGV pillars, closing CTA horizon, value proposition backgrounds
- `public/assets/catalog/`: Use case SVG illustrations (8 use cases)
- `static/brand/`: Brand templates, guidelines, pitch deck templates

---

## Key Components (by page)

### HomePage Sections (in order)
- `Hero` — cinematic hero with theme toggle
- `WhoWeAre` — company description
- `ThesisBand` — "Aspire. Act. Achieve."
- `HowWeBuild` — methodology overview
- `Framework` — visual framework display
- `Values` — core values grid
- `Governance` — 5-tier approval matrix overview
- `UseCasesSection` — full editorial use case presentation
- `PharosInsightsSection` — research insights carousel
- `FaqSection` — frequently asked questions
- `ClosingCTA` — primary/secondary action buttons

### WhatWeDoPage Sections
- `WhatWeDoHero` — hero section for this page
- `CompanyBuilderSection` — AI Company Builder proposition
- `DeliverablesSection` — what LightSpeed delivers
- `TransformationSection` — transformation narratives
- `SixCapabilitiesSection` — six core capabilities
- `DeliveryPathwaySection` — delivery pipeline
- `UseCasePreviews` — 8 use case cards (Agent Orchestration, Governed Deployment, Department Distribution, Cost Optimization, Research Acceleration, Customer Insights, Multi-Modal Deployment, Incident Response)
- `AudienceSection` — target audience messaging
- `DistinctCTA` — primary/secondary call-to-action

### PharosPage Structure (10 sections)
- Hero section (lighthouse image)
- Featured research section
- Knowledge library section (4 formats)
- HAOMTGV framework section (7 dimensions)
- Original frameworks section
- Research & whitepapers section (3 forthcoming)
- Latest articles section (4 published)
- Topic explorer section (10 themes)
- Pharos perspective section (3 pillars)
- Closing invitation section

### InsightsPage
- Insight category filter/tabs
- Insight teasers grid/list
- "Browse full research library" CTA

---

## Navigation & Routing

- **Router**: `createBrowserRouter` from `react-router-dom`
- **Root layout**: `SiteLayout` wrapper
- **Index route**: `/` renders `HomePageRoute`
- **Named routes**: `what-we-do`, `haomtgv`, `ai-assessment`, `faq`, `insights`, `insights/:slug`, `about`, `contact`, `legal/privacy`, `legal/terms`, `pharos`, `*` (404)
- **Legacy redirects**: Managed via `LEGACY_REDIRECTS` from `./lib/legacyRedirects`
- **Theme transition**: Smooth 400ms CSS transition on theme change

---

## Development Commands

| Command | Port | Description |
|---------|------|-------------|
| `npm run dev` (or `vite dev`) | 1441 | Development server, hot module replacement |
| `npm run preview` | 1440 | Production preview server serves `dist/` |
| `npm run build` | N/A | `vite build` → outputs to `dist/` |
| `npm run lint` | N/A | Code linting |
| `npm test` | N/A | Jest/pytest test suite |

---

## Notes on Screenshot Capture

The marketing site is a **React SPA** where page content is rendered dynamically by JavaScript after the initial HTML load. The root HTML contains:

```html
<div id="root" class="w-full min-h-screen"></div>
<script type="module" src="/src/main.tsx"></script>
```

Actual page content (hero text, sections, use case cards, etc.) is injected by the React application after hydration. Standard browser screenshot tools capture the DOM at a point in time; due to the dynamic nature of this SPA, a "whole page screenshot" would need to:

1. Wait for React hydration to complete
2. Capture the full rendered DOM including all dynamic content
3. Account for varying page heights across routes

The browser automation tools available in this environment currently cannot reliably connect to `localhost:1441` for screenshot capture, but the full page structure and content are documented above.

---
*Documentation generated from codebase analysis of `C:\Users\jmlus\light-speed-holdings` marketing site (Vite/React SPA).*
