# Portfolio Handoff

## Targeted refinements — Case Studies, Skills, Header, Experience ladder, Project cards (2026-12)

Status: **Complete and visually reviewed** (headless Chrome via CDP, desktop 1366 + mobile 390). No deployment/push. Sections not listed here were not redesigned.

### Completed
- **Engineering Case Studies** (`EngineeringCaseStudies.tsx`): editorial demo-first showcase, alternating two-column rows (`.showcase-row--flip`), demo inside a sketched software window (`ShowcaseWindow`) with 4 original SVG demos (search interception, cart sync, product configuration, advanced UI). Uses `getFeaturedEngineeringStories({ limit: 4 })`; featured: `third-party-search-interception`, `external-cart-synchronization`, `dynamic-product-configuration`, `advanced-ui-engineering` (`legacy-modernization` → `featured: false`). New types `ShowcaseDemo` / `demo?` on `EngineeringStory`.
- **Technical Skills** (`Skills.tsx`): hand-drawn motherboard — accessible category tabs, sequential chip reveal, corner circuit traces (`BoardTraces`), logo chips, IC label. Tech strip kept separate.
- **Header** (`Navigation.tsx`): layered paper edge (`.site-header__paper-layer`), ruled-notebook frame, `<AY/>` code monogram with blinking cursor, colored-pencil active highlight, hand-drawn underline that draws on hover, press states. Pencil-frame border widened (`width:107.4%; max-width:none`) so strokes don't cut content.
- **Experience** (`Experience.tsx`, `ExperienceLadder.tsx`, `content/experience.ts`):
  - Cards reverse-chronological (Neoxero → Go Serv → Spica; data already newest-first). Ladder milestones run earliest (bottom) → latest (top).
  - `ExperienceLadder`: sticky pixel-space SVG (ResizeObserver), tilted bowed graphite rails with hatch pattern + mint accent, many rungs (milestone rungs tinted), pegs, hatched cast shadow, flag at top, Caveat milestone labels (hidden when column < 120px).
  - Croquis climber with 4 poses (reach / pull, mirrored) driven by scroll progress in quarter-rung steps; passive scroll + rAF; DOM writes only (`style.transform`, `data-pose`); milestones gain `.is-reached`. Reduced motion: figure placed at top, no listeners/animation.
  - Card: header (company/role + period pill), one-line summary, "Key contributions" (Neoxero 7 strong-verb bullets; 2 columns ≥1100px), "Focus areas" chips (new optional `focusAreas` on `ExperienceEntry`), "Stack" row. Wording only — no new metrics, dates, titles or ownership.
- **Project cards** (`Projects.tsx`, `ProjectGallery.tsx`, new `ProjectPreviewWindow.tsx`): "software project file" look — folder tab with category + handwritten number, browser-window chrome labelled `~/projects/{slug}` around the **unchanged** `ScrollingProjectPreview`, `</>` symbol, tech labels, per-category accent (`PROJECT_CATEGORY_ACCENT` in `content/types.ts`) for layered offset shadows, arrow nudge. All data/links preserved.
- Removed `--ql-wood` / `--ql-wood-dark` tokens. `PROJECT_RULES.md` updated for the new Skills / Experience / Featured / Case-study directions.

### Validation (actually run)
- `npx tsc --noEmit` → pass. `npx eslint` on changed components/content → pass. Earlier `next build` in this round → pass.
- CDP script: experience order Neoxero, Go Serv, Spica; figure climbs (y ≈ 482 → 111) with milestones 0 → 3 reached; preview hover travels exactly to the image bottom (gap 0) and resets on leave; horizontal overflow 0 at 1366 and 390; no console errors.

### Known issues / next steps
- Project screenshots are still sketch placeholders (no authorized captures).
- Climber is a back-view croquis at small scale; if a richer illustration is wanted, replace the `cf-*` paths inside `ExperienceLadder.tsx` (keep `data-pose-part` groups 0–3).
- Rerun `npm run build` after any further edits.

## Redesign — Modern Sketchbook + Soft Neo-Brutalism (Phases A–C)

Status: **Complete implementation; visual screenshot inspection unavailable in this session.** Build, typecheck, lint (0 errors), content validation, and production build pass. No deployment/push. Full redesign instructions in `PROJECT_RULES.md`; this section appends to prior phase history without deleting it.

### Completed tasks
- Replaced rejected palette + typography with warm ivory paper, graphite/charcoal, fresh mint, olive, lavender, muted purple, mauve; restrained offset shadows; light-first. **Outfit** display + body, **Caveat** small annotations (Google Fonts via `next/font`); removed Instrument Serif / Manrope. Sketchbook + soft neo-brutalism + hand-drawn graphite + croquis direction.
- Reusable pencil components: `PencilFrame`, `SketchCard`, `SketchButton`, `PencilHighlight`, `HandDrawnUnderline`, `SketchArrow`, `DoodleDecoration`, `SketchDivider`. Original irregular SVG strokes, underlines, arrows, sparkles, dividers; no ordinary thick CSS border alone.
- Compact framed `Navigation`: Amira wordmark; Home / About / Skills / Experience / Projects / Engineering / Contact; mobile menu + Escape; keyboard focus; active route + scroll-spy; smooth anchors; pencil active mark; `ScrollProgress` + `BackToTop`.
- `Hero`: balanced two-column; "Hey, I'm Amira Yasser!"; "I build cool things for the web." with `PencilHighlight` on "for the web"; Frontend Engineer; concise React + 2+ years copy; **See my work**; **Contact Me** / **Download CV** when `profile.contact.cvUrl`; optional configured socials downstream. Original `CroquisIllustration` slot at `public/illustrations/croquis-frontend-engineer.webp`, with lightweight hand-drawn technical scaffold + two handwritten notes fallback; no invented character/screenshot.
- `TechStrip`: React, Next.js, JavaScript, TypeScript, Redux Toolkit, Tailwind CSS, TanStack Query; local recognizable SVG logos under `public/tech/`; compact.
- `About` homepage + `/about`; heading "A little about me."; verified contributions + suggested sketchbook copy; `profile.recognition` preserved; `/contact`; no invented personal details.
- `Skills`; heading "My engineering toolkit."; Frontend; State Management and Data; Browser and Platform Engineering; Architecture and Tools; Platforms; complete required + existing skills incl. React/Next.js/JavaScript/TypeScript/HTML/CSS/SCSS/Tailwind; Redux Toolkit/TanStack Query/REST API; Shadow DOM/Web Components/DOM Events/Fetch/XHR/IntersectionObserver/LocalStorage/SessionStorage; Git/Vite/Storybook/TanStack Start/Twig/Jinja; Zid/Salla; recognizable logos + original monogram fallbacks; **handmade folded-paper technology tiles** with accent icon wells + per-category paper accents, not only square borders; no progress/percentages.
- `Experience` staircase timeline; heading "My journey so far."; real Neoxero / Go Serv / Spica entries incl. verified periods + contributions; conceptual milestone labels separated from employment facts; documented production e-commerce, shared React packages, customer features, maintenance, SDKs, request adaptation + response normalization, debugging, platform research, legacy Twig→Jinja migration, collaboration/initiative; team-lead recognition separated. Original **vertical wooden ladder/staircase** SVG + staggered draw/reveal; companies + milestones on vertical timeline; responsive compact mobile; reduced motion. Neoxero contribution list extended only with documented repo/spec material.
- `EngineeringSpecializations`; heading "What I do best."; Frontend Engineering; Advanced UI Engineering; Reusable Component Systems; Platform Integration & Debugging; original technical SVG diagrams; no metrics.
- `Projects`; heading "Things I've helped build."; supporting copy; six `getFeaturedProjects({ limit: 6 })`; compact `PencilFrame` cards; category; title; description; contribution; tech; **View Details**; optional live/preview; View All Projects. Featured inventory unchanged. `ScrollingProjectPreview` preserved + restyled; intentional original sketch placeholder replaces prior neutral fashion demo; measured travel; responsive; keyboard + explicit touch control; reset; reduced motion; lazy loading; source labels; `calculatePreviewTravel`. 
- `EngineeringCaseStudies`; heading **Behind the interface.**; supporting copy; six teaser + full `/engineering`. `/engineering` + `/engineering/[slug]` created for all public stories. Structured Context / Problem / Constraints / My Contribution / Solution Overview / Trade-offs / Relevant Concepts / Related Projects / prev-next. Original explanatory `EngineeringDiagram` pencil diagrams; no invented architecture/results. Individual vs shared vs Tech Lead + extended/implemented wording preserved. Project pages add **Behind the interface.** related-story links + previously shown contributions/team/features/challenges/media. `shared-api-compatibility` remains draft.
- `Projects` gallery restyle; complete 25 public + draft excluded inventory; filters All Projects / Zid / Salla / Web Applications / Shared Libraries / Legacy; curated ordering; smooth filters; hover; placeholders; source labels; optional links. **ECOMMERCE_STOREFRONT_DISCLAIMER** added; e-commerce source-label notes preserved. `/projects/[slug]` generated for all public projects.
- `Contact`; heading "Let's build something meaningful."; verified **amirayasser402@gmail.com** only; send + copy; availability; optional configured socials; frame + sticker + offset; no fabricated contact. Footer name/title/nav/email + optional socials + trademark/attribution note. 
- `Lab`; heading "My little code lab."; supporting; planned-only independent rebuild list; no proprietary code; no AI-generated or unimplemented demos represented as Amira's work. 
- `PROJECT_RULES.md` rewritten: this redesign = definitive visual direction; conflicting Quiet Luxury Tech / serif / rejected palettes / old phase visuals removed; engineering/content rules retained; Phase A/B/C. `CONTENT_GUIDE.md` design-token + legacy sections updated.
- Reveal-on-scroll, drawn SVG, pencil highlights, button press, arrows, card hover, icon hover, filter transitions, progress, back-to-top; no scroll hijacking/marquee/parallax; reduced-motion CSS + JS paths. Croquis + project preview content remains available without animation.

### Files created
- `src/components/PencilFrame.tsx`, `SketchCard.tsx`, `SketchButton.tsx`, `PencilHighlight.tsx`, `HandDrawnUnderline.tsx`, `SketchArrow.tsx`, `DoodleDecoration.tsx`, `SketchDivider.tsx`, `CroquisIllustration.tsx`, `TechIcon.tsx`, `TechStrip.tsx`, `Skills.tsx`, `EngineeringSpecializations.tsx`, `EngineeringCaseStudies.tsx`, `EngineeringDiagram.tsx`, `ScrollProgress.tsx`, `BackToTop.tsx`
- `src/components/` rewrites listed below; `src/hooks/useInView.ts`
- `src/content/specializations.ts`, `src/content/lab.ts`; `ECOMMERCE_STOREFRONT_DISCLAIMER` in `src/content/media.ts`
- `src/app/engineering/page.tsx`, `src/app/engineering/[slug]/page.tsx`, `src/app/about/page.tsx`, `src/app/contact/page.tsx`, `src/app/lab/page.tsx`
- `public/tech/*.svg`: React, Next.js, JavaScript, TypeScript, HTML, CSS, SCSS, Tailwind, Redux, TanStack Query, TanStack Start, Git, Vite, Storybook, Jinja, Salla, Web Components; `public/illustrations/` slot.

### Files modified
- `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/globals.css`, `src/styles/tokens.css`
- `src/components/Hero.tsx`, `Navigation.tsx`, `Projects.tsx`, `Experience.tsx`, `About.tsx`, `Contact.tsx`, `SiteFooter.tsx`, `ScrollingProjectPreview.tsx`, `ProjectGallery.tsx`
- Replaced `EngineeringHighlights.tsx` consumers; `EngineeringHighlights.tsx` remains as unused legacy compatibility component (do not reintroduce old copy); legacy `ProjectCard.tsx`, `SectionHeader.tsx`, `src/data/*` unused.
- `src/content/skills.ts`, `src/content/experience.ts`, `src/content/media.ts`, `src/content/profile.ts` unchanged except profile preserved; `src/content/experience.ts` Neoxero contributions enriched; `src/content/types.ts` unchanged.
- `src/app/projects/page.tsx`, `src/app/projects/[slug]/page.tsx`; metadata in new routes.
- `PROJECT_RULES.md`, `CONTENT_GUIDE.md`, `HANDOFF.md`.

### Visual + implementation decisions
- Keep `ql-*` token namespace to avoid renaming working components; values + type + frames replaced. CSS class additions only; no new dependencies. Framer Motion retained for existing reveals; most pencil motion uses CSS + IntersectionObserver. Server Components default; client only for interactive navigation/previews/reveals/contact; `CroquisIllustration` server component passed into client hero. 
- Hero `motion` reveal respects `useReducedMotion`. `ScrollingProjectPreview` uses `ResizeObserver`; placeholder still tests real scroll distance; no fabricated screenshots. Croquis uses supplied external asset when present + replaceable; no generated unattractive person.
- Technology SVGs sourced as original downloads from Simple Icons CDN; brand marks remain trademarks of respective owners; no claim of redesigning brand logos. Fallbacks: Twig + Zid letterforms; conceptual DOM/API/storage skills use original pencil monograms; Salla + other available marks local. 
- Offline Outfit + Caveat fonts are fetched by Next at build; no external runtime font URLs in CSS.

### Validation results (actual commands run)
| Command | Result |
|---|---|
| `npm run typecheck` | Passed |
| `npm run validate` (typecheck + content) | Passed; 26 inventory, 25 public, featured order AI Shopping Assistant / Al Nassr / Al Qadsiah / Kail / Promate / Zeyada; categories 16/2/2/4/2; 9 stories, 8 public |
| `npm run validate:content` | Passed |
| `npm run lint` | **0 errors**; 5 pre-existing warnings in unused `src/components/ProjectCard.tsx` (unused imports + params) |
| `npm run build` | Passed; 42 routes prerendered; `/about`, `/contact`, `/engineering`, `/engineering/[slug]`, `/lab`, `/projects`, `/projects/[slug]`, `/`, `/_not-found`; 8 public engineering + 25 project destinations incl. generated params; existing project count |
| Tests | No test runner configured; not run. Content validation + targeted CDP browser checks instead |
| Browser layout (headless Chrome CDP; not image inspection) | No horizontal page overflow at 1280 + 390 on homepage; checked `/projects`, `/projects/ai-shopping-assistant`, `/engineering`, `/engineering/third-party-search-interception`, `/about`, `/contact`, `/lab`; mobile menu + Escape; scroll-spy Skills; reveal animations; `ScrollingProjectPreview` `--preview-travel` = rendered difference and final transform reaches exact bottom; screenshots were generated but image contents could not be inspected in this session |

### Missing assets + content
- **Original artistic croquis WebP/PNG/SVG** for `public/illustrations/croquis-frontend-engineer.webp`; slot ready. Fallback is honest hand-drawn technical scaffold, not claimed croquis.
- No authorized client screenshots, Figma refs, video, live/preview URLs; no fabricated. No `public/projects/**/*.webp`. No CV URL; no social URLs; no canonical domain; no verified education/certifications; no invented contact info. 
- Official **Twig** + **Zid** logo files unavailable; original letterforms used. Conceptual browser/API skills without brands use pencil monograms. 
- Content marked `needs-review` in source remains editable; do not treat candidate contributions as verified without Amira's confirmation. No verified independent Lab demos.

### Known issues + remaining work
- **Screenshot inspection unavailable**: headless screenshot capture worked but model cannot view image; computed DOM/layout checks passed. Compare supplied Figma + screenshots at desktop/mobile when image-capable browser tooling + reference image are available. 
- Replace croquis slot with supplied original artistic croquis; replace sketch previews with authorized `fullPageImage` + matching `imageSource`; add authorized desktop/mobile/video + links. Add verified Education/Certifications + Engineering Playground homepage teaser only when real independently implemented content exists. 
- Existing `EngineeringHighlights.tsx` retained unused rather than removed; legacy template `ProjectCard.tsx` retained unused + its 5 lint warnings; `src/data/*` retained legacy but not public. Content owners should confirm `contentStatus`, source labels, contributions, project ordering, showcase authorization. 
- Build output generated; no deploy/push. Next agents: run checks above; keep content integrity; preserve `ScrollingProjectPreview`; don't reintroduce rejected visuals; update this section + `PROJECT_RULES.md`; inspect reduced motion + keyboard + mobile; verify actual screenshots when available.

## Phase 01 — Foundation & Content

Status: **Complete**.

Scope completed: architecture inspection, centralized typed content, full project inventory, visibility/ordering/featured controls, optional media/link support, Quiet Luxury Tech tokens, asset conventions, validation, and documentation. No homepage redesign, no gallery/detail routes, no deployment.

## What was inspected and preserved

The app is a Next.js 16 App Router project with React 19, Tailwind CSS 4, Framer Motion and lucide-react. Before Phase 02, the homepage was an interactive dark template composed of:

- `src/app/page.tsx` — Hero, Projects, Experience, EngineeringHighlights, Skills, About, Contact.
- `src/components/ProjectCard.tsx` — legacy interactive mockups tied to three template-era project IDs.
- `src/data/projects.ts`, `experience.ts`, `highlights.ts`, `skills.ts` — legacy content sources.
- `src/components/Contact.tsx` — confirmed email `amirayasser402@gmail.com`; GitHub/LinkedIn links are generic placeholders and were not preserved as confirmed profile URLs.

Phase 02 replaced the homepage presentation with the light Quiet Luxury Tech design and moved the visible experience to `src/content`. The legacy `src/data` sources and unused template components were left in place but are no longer used by the homepage; do not use their template-era claims in new routes.

## Completed features

- Centralized typed content in `src/content`.
- All 26 documented projects populated across five categories:
  - Zid Themes: 16
  - Salla Themes: 2
  - Web Applications: 2
  - Shared Libraries: 4
  - Legacy Products: 2
- Visibility controls: `public`, `draft`, `hidden`, plus separate `showcaseAuthorized`.
- Publication status values: `published`, `in-development`, `preview-available`, `archived`, `local-only`, `unknown`.
- Content confidence: `confirmed`, `needs-review`, `unverified`.
- Configurable `displayOrder` per category, `featured` flags, and `featuredOrder`.
- Optional `liveUrl`, `previewUrl`, `figmaUrl`, cover/full-page/desktop/mobile images, and videos.
- Image source values including `placeholder`, `production-screenshot`, `figma-design-reference`, and others.
- Public-safe helpers that exclude draft/hidden content, plus editorial helpers with `{ includeUnlisted: true }`.
- Engineering case-study inventory (9 stories, 8 public, `shared-api-compatibility` in draft).
- Profile, experience, and skill-group content.
- Internal review notes kept out of the public barrel.
- Quiet Luxury Tech tokens in `src/styles/tokens.css`, mapped into Tailwind as `ql-*` utilities.
- Asset directory structure under `public/projects/<category>/`.
- Content validation script and npm scripts.

## Important decisions

- The new system lives in `src/content`; `src/data` and old template components remain unused legacy files.
- Legacy `src/data/projects.ts` contains template-era invented content and interactive mockups. Do not carry those claims forward.
- `showcaseAuthorized` is set to `true` for the documented inventory except the draft KPI dashboard, based on the specification being the working content authorization. This must be confirmed before release; flip individual projects to `false` to hide them.
- No project has authorized media yet. All projects use `imageSource: "placeholder"` and no media arrays/links.
- No social URLs, CV URL, location, or canonical domain were invented. Only the confirmed email is present.
- `nextjs-kpi-dashboard` uses `visibility: "draft"` and `showcaseAuthorized: false`; it is excluded from public listings and lookups.
- `shared-api-compatibility` is a draft engineering story because the adapter scope needs review.
- Design tokens use a `ql-*` namespace so the existing dark homepage is not visually changed during Phase 01. Typography tokens reference Instrument Serif and Manrope but the fonts are not loaded yet; Agent 02 decides whether to load them.
- The validation script compiles the content graph to `.content-build` (gitignored) and runs assertions with plain Node, avoiding new dependencies.

## Files created

- `src/content/types.ts`
- `src/content/config.ts`
- `src/content/profile.ts`
- `src/content/media.ts`
- `src/content/experience.ts`
- `src/content/skills.ts`
- `src/content/engineering-stories.ts`
- `src/content/index.ts`
- `src/content/projects/zid-themes.ts`
- `src/content/projects/salla-themes.ts`
- `src/content/projects/web-applications.ts`
- `src/content/projects/shared-libraries.ts`
- `src/content/projects/legacy-products.ts`
- `src/content/projects/index.ts`
- `src/content/internal/README.md`
- `src/content/internal/review-notes.ts`
- `src/styles/tokens.css`
- `scripts/validate-content.cjs`
- `public/projects/README.md`
- `public/projects/zid-themes/.gitkeep`
- `public/projects/salla-themes/.gitkeep`
- `public/projects/web-applications/.gitkeep`
- `public/projects/shared-libraries/.gitkeep`
- `public/projects/legacy-products/.gitkeep`
- `CONTENT_GUIDE.md`
- `CONTENT_TODO.md`
- `HANDOFF.md` (this file)

## Files modified

- `README.md` — adds a content/design-foundation section with validation commands and documentation links.
- `src/app/globals.css` — imports `src/styles/tokens.css`, adds `ql-*` Tailwind theme mappings, `.ql-satin`, `.ql-focus-ring`, and reduced-motion helper.
- `package.json` — adds `typecheck`, `validate:content`, and `validate` scripts.
- `eslint.config.mjs` — ignores `.content-build/**` and `scripts/**`.
- `.gitignore` — ignores `/.content-build/`.

## Key interfaces and routes

No new routes were added. The intended routes from the specification remain for later phases:

- `/`
- `/projects`
- `/projects/[slug]`
- `/engineering`
- `/engineering/[slug]`
- `/about`
- `/contact`
- `/lab`

Public content helpers:

```ts
getPublicProjects()
getEditorialProjects()
getProjectsByCategory(category, { includeUnlisted? })
getProjectBySlug(slug, { includeUnlisted? })
getFeaturedProjects({ limit?, includeUnlisted? })
getAdjacentProjects(slug, { includeUnlisted? })
getRelatedProjects(project, { limit?, includeUnlisted? })
getProjectFiltersWithCounts({ includeUnlisted? })
getProjectAssetDirectory(category, slug)
getProjectAssetPath(category, slug, fileName)
```

Engineering story helpers:

```ts
getPublicEngineeringStories()
getEngineeringStoryBySlug(slug, { includeUnlisted? })
getEngineeringStoriesForProject(projectSlug, { includeUnlisted? })
getProjectsForEngineeringStory(story, { includeUnlisted? })
getAdjacentEngineeringStories(slug, { includeUnlisted? })
getFeaturedEngineeringStories({ limit? })
getRelatedProjectsForStorySlug(storySlug, { includeUnlisted? })
```

## Commands run and results

| Command | Result |
|---|---|
| `npx tsc --noEmit` | Passed |
| `npm run typecheck` | Passed |
| `npm run validate:content` | Passed; 26 projects, 25 public, 6 featured, 16/2/2/4/2 category counts, 9 stories (8 public) |
| `npm run lint` | Passed with 0 errors; 13 pre-existing unused-import warnings in legacy components |
| `npm run build` | Passed; Next.js produced static `/` and `/_not-found` |

No tests were added because the project has no test runner configured; the validation script covers content invariants.

## Phase 03 — Projects Gallery & Interactive Previews

Status: **Complete for the gallery and preview scope**.

### Completed

- Added `/projects` with all public, authorized projects, six category filters and counts, configured ordering, contribution summaries, and optional live/preview links.
- Added `/projects/[slug]` static detail destinations using public project data, with an overview, individual contributions, team context, technologies, optional links, and media preview.
- Added reusable `ScrollingProjectPreview`. It measures the rendered image/content and viewport with `ResizeObserver`, travels exactly the measured difference, and resets on pointer exit. Full-page previews have an explicit touch/keyboard control; reduced-motion users can scroll the viewport manually.
- Added an original neutral HTML layout study for projects without media. It is labeled as a demonstration and not client work. Figma references receive a separate, explicit label.
- Added responsive gallery/detail styles using existing `ql-*` tokens; token values and palette were not changed for Phase 03.

### Files added or modified for Phase 03

- Added `src/app/projects/page.tsx` and `src/app/projects/[slug]/page.tsx`.
- Added `src/components/ProjectGallery.tsx`, `src/components/ScrollingProjectPreview.tsx`, and `src/components/SiteFooter.tsx`.
- Modified `src/components/Navigation.tsx` for working home anchors and Next.js links.
- `src/components/Projects.tsx` now serves the home featured-work section from centralized data; it is not used by the gallery route.
- Modified `src/app/globals.css` with gallery/detail-specific styles only; existing design tokens remain unchanged.
- Modified `src/app/page.tsx` to restore the homepage entry point after a brief interrupted Phase 02 attempt.

### Validation

| Command | Result |
|---|---|
| `npm run validate` | Passed; 26 inventory entries, 25 public projects, expected category counts and featured ordering. |
| `npm run lint` | Passed with 0 errors and 11 existing unused-import warnings in legacy components. |
| `npm run build` | Passed; `/projects` and 25 public `/projects/[slug]` pages prerendered. |

### Known issues and remaining work

- No authorized screenshots or confirmed live/preview URLs currently exist. The neutral demo is intentionally generic and must never be described as client work.
- Project-detail pages are a concise first destination for the gallery links. Phase 04 can add the full editorial detail structure and related engineering stories.
- Browser tooling was not available in this session, so actual desktop/mobile rendering and pointer/touch behavior still need visual inspection.
- Phase 02 was initially interrupted, then completed after the card-based personal portfolio direction was confirmed. See the Phase 02 handoff below.
- Social URLs, CV URL, canonical domain, and project media remain unset; do not invent them.

### Instructions for the next agent

1. Read this handoff and the shared rules/spec before starting the assigned phase.
2. Phase 04 should extend the existing `/projects/[slug]` destination instead of replacing its public lookup or duplicating media preview behavior.
3. Review the interrupted Phase 02 homepage work and resolve it within the assigned scope before release.
4. Use `src/content` public helpers; never expose drafts or `src/content/internal` notes.
5. Keep media source labels, reduced-motion behavior, keyboard access, and the demo/not-client-work label intact.

## Phase 04 — Individual Project Pages

Status: **Complete**.

### Completed

- Expanded `/projects/[slug]` into an editorial detail page using centralized public project content.
- Added separate overview, professional role, individual contribution, and explicit team-context sections.
- Added featured-functionality and technical-challenge sections, shown only when centralized content is available.
- Added optional desktop/mobile image galleries, video demonstrations, external/preview/Figma links, source labels, related engineering case-study summaries, and previous/next project navigation.
- Preserved `ScrollingProjectPreview`, including neutral demo labeling and reduced-motion behavior.
- Added optional `featuredFunctionality` and `technicalChallenges` fields to `src/content/types.ts`.
- Added confirmed, reviewable AI Shopping Assistant functionality and challenge entries to the centralized project model.
- Public lookup and static generation continue to exclude draft/hidden/unauthorized projects.

### Files created

- No new source files were created in Phase 04.

### Files modified

- `src/app/projects/[slug]/page.tsx`
- `src/app/globals.css`
- `src/content/types.ts`
- `src/content/projects/web-applications.ts`
- `HANDOFF.md`

### Validation

| Command | Result |
|---|---|
| `npm run validate` | Passed; 26 inventory entries, 25 public projects, draft KPI dashboard excluded. |
| `npm run lint` | Passed with 0 errors and 11 pre-existing unused-import warnings in legacy components. |
| `npm run build` | Passed; `/projects` and all 25 public `/projects/[slug]` routes prerendered statically. |
| HTTP representative routes | `/projects/ai-shopping-assistant` and `/projects/al-nassr` returned 200; the draft Next.js KPI Dashboard route returned 404 on the existing dev server. |

### Known issues and remaining work

- No authorized desktop/mobile galleries or video demonstrations are present. Those sections remain hidden until real media is added.
- No live, preview, or Figma URLs are confirmed. External-link sections remain hidden for projects without URLs.
- No project-specific technical challenges are populated except the reviewable AI Shopping Assistant entries; unavailable sections are hidden.
- Related case studies are displayed as editorial summaries because the `/engineering` routes remain a later phase. Do not turn them into broken links.
- Browser visual inspection at desktop/mobile widths was not available in this session.

### Instructions for the next agent

1. Phase 05 may add `/engineering` and `/engineering/[slug]`; if it does, related case-study entries can then be linked intentionally.
2. Add only authorized screenshots, Figma references, video demonstrations, and URLs to `src/content`/`public/projects`.
3. Preserve the explicit team-context and individual-contribution distinction on every populated project.

## Phase 03 — Gallery audit and preview polish

Status: **Complete**.

Scope completed: re-audited the existing gallery and signature preview against the Phase 3 assignment, with no homepage or palette changes.

### Additional completed changes

- Project cards now use the centralized category display names instead of raw slug text.
- `ScrollingProjectPreview` now exposes an explicit `calculatePreviewTravel(viewportHeight, contentHeight)` helper.
- Image and media labels now distinguish development screenshots, production screenshots, archived previews, Figma references, independent recreations, placeholders, and custom media labels.
- Full-page preview dimensions are measured with `ResizeObserver` and clamped to the exact rendered height difference.
- Lazy image loading remains enabled for gallery previews.
- The existing touch/keyboard control and reduced-motion manual viewport behavior remain isolated from project title/detail links.

### Files modified

- `src/components/ProjectGallery.tsx`
- `src/components/ScrollingProjectPreview.tsx`
- `HANDOFF.md`

### Validation

| Command | Result |
|---|---|
| `npm run validate` | Passed; 26 inventory entries, 25 public projects, draft/unauthorized projects excluded. |
| `npm run lint` | Passed with 0 errors and 11 pre-existing unused-import warnings in legacy components. |
| `npm run build` | Passed; `/projects` and all 25 public `/projects/[slug]` routes prerendered statically. |

### Known issues

- Authorized screenshots and live/preview URLs are still unavailable, so public projects intentionally use the neutral demonstration layout.
- Browser-based desktop/mobile visual inspection was not available.

### Instructions for the next agent

1. Replace the fallback demo only with authorized `fullPageImage` assets.
2. Set the matching `imageSource` value whenever a project media asset is added.
3. Do not claim live or preview URLs as proof of work unless their exact availability and authorization are confirmed.

## Phase 02 — Visual Identity & Homepage

Status: **Complete** (updated to apply the confirmed personal portfolio/card-grid direction).

### Completed

- Replaced the dark template homepage presentation with a light-first ivory/lavender layout using the established Quiet Luxury tokens and restrained mint accents.
- Loaded Instrument Serif and Manrope through `next/font` and connected them to the existing typography tokens.
- Added a personal Amira Yasser wordmark, fixed responsive navigation, and an animated-but-restrained mobile disclosure menu with keyboard-accessible controls.
- Reworked the hero with the suggested editorial headline, concise profile copy, a restrained satin/monogram signature, and clear work/about links.
- Replaced full-width alternating project showcases with six centrally ordered featured projects in a responsive card grid: three columns on desktop, two at tablet widths, and one on mobile. Cards include project preview/fallback, category, concise description, one individual contribution, technologies, and detail navigation.
- Used the reusable `ScrollingProjectPreview` in the contained card preview area; the original neutral demonstration remains clearly labeled as not client work.
- Presented engineering strengths as three compact blocks: Functional Engineering, Advanced UI Engineering, and Component Architecture.
- Reworked experience into a concise editorial list, added a brief factual About section, and added a contact CTA using the confirmed profile email.
- Updated the shared footer and used profile data rather than placeholder social links.
- Kept `/projects` filters and centralized project data. Refined the listing cards to remove the staggered layout and fit more projects in a scannable grid.
- Updated mobile preview pointer behavior so hover scrolling is mouse-only; touch users use the explicit preview control, independent of detail navigation.

### Design system and reusable components

- Design tokens remain in `src/styles/tokens.css`: ivory `#FCFAFF`, lavender `#EEE8FA`, muted accent `#9673CB`, readable primary purple `#60458C`, ink `#292335`, and restrained mint `#B8EDDA`.
- Typography tokens now resolve to Instrument Serif for display and Manrope for body copy.
- Reused/updated `Navigation`, `Hero`, `Projects`, `Experience`, `EngineeringHighlights`, `About`, `Contact`, `SiteFooter`, and `ScrollingProjectPreview`.
- Preserved the centralized `src/content` model and public project helpers; no project screenshots or URLs were invented.

### Files modified

- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/globals.css`
- `src/styles/tokens.css`
- `src/components/Navigation.tsx`
- `src/components/Hero.tsx`
- `src/components/Projects.tsx`
- `src/components/Experience.tsx`
- `src/components/EngineeringHighlights.tsx`
- `src/components/About.tsx`
- `src/components/Contact.tsx`
- `src/components/SiteFooter.tsx`
- `src/components/ProjectGallery.tsx`
- `src/components/ScrollingProjectPreview.tsx`
- `HANDOFF.md`

### Validation and visual review

| Check | Result |
|---|---|
| `npm run validate` | Passed; TypeScript and content validation passed, with 25 public projects and the draft project excluded. |
| `npm run lint` | Passed with 0 errors and 5 existing unused-import warnings in the unused legacy `src/components/ProjectCard.tsx`. |
| `npm run build` | Passed; `/`, `/projects`, and all 25 public project detail routes generated. |
| Browser review | Inspected homepage at desktop width 1280 and mobile width 390. Verified the mobile menu opens and the Zid filter returns 16 projects; draft KPI project does not appear publicly. Featured card preview measured about 254px high at mobile width. |

### Known issues and remaining work

- No authorized client screenshots are available yet. Featured and gallery cards use the original neutral demonstration layout, labeled as not client work.
- Social profiles, CV, canonical domain, and project live/preview links remain unset; do not invent them.
- Some centralized project contribution descriptions are still marked for content review in the source model; confirm them before public release.
- The legacy `ProjectCard.tsx` remains unused and has five existing lint warnings; it was not removed as part of this visual task.

### Instructions for the next agent

1. Continue with the assigned Phase 05 or Phase 06 scope; do not re-expand featured projects into full-width homepage sections.
2. Keep the responsive card grid, shared palette, and content model intact.
3. Replace preview demonstrations only with authorized media and update their source labels.
4. Revisit the old template files only if an assigned phase explicitly requires cleanup.
