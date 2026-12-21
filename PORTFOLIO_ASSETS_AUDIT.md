# Portfolio Assets Audit

> Audit date: 2026-12-18
> Status: audit and planning report only. No project files, content entries, or assets were created, moved, renamed, or modified.

> **Currency note (2026-12-19):** Sections 0–9 below are the 2026-12-18 snapshot (asset counts there are superseded). Section 10 was fully revised on 2026-12-19 against current content/files — treat §10 as the current source of truth for asset availability and gallery plans.

## 0. Method and evidence

- Inspected: project data in `src/content/projects/*` (index, zid-themes, salla-themes, web-applications, shared-libraries, developer-tools, legacy-products), `src/content/types.ts`, media helpers in `src/content/media.ts`, asset rules in `public/projects/README.md`, the `public/` tree, `src/content/engineering-stories.ts`, `src/content/lab.ts`, `src/content/internal/review-notes.ts`, `CONTENT_TODO.md`, and consuming routes/components (`src/app/projects/[slug]/page.tsx`, ProjectGallery, Projects, ProjectPreviewWindow, ScrollingProjectPreview, `src/components/project-detail/*`).
- Verified the two configured external links for Foldiva via fetch (2026-12-18): VS Code Marketplace listing `https://marketplace.visualstudio.com/items?itemName=amirayasser.foldiva` and GitHub repo `https://github.com/amirayasser/foldiva`. Both reachable.
- No other project defines `liveUrl`, `previewUrl`, `figmaUrl`, `coverImage`, `fullPageImage`, `desktopImages`, `mobileImages`, or `videos`.
- All 27 content project entries have `imageSource: "placeholder"`. `public/projects/` contains only `.gitkeep` placeholders; zero images/videos exist in the workspace.
- Two projects named by the user were located outside the portfolio workspace (read-only inspection):
  - Clinic / booking system: `D:\self-projects\doctor-appointments`
  - E-commerce kit: `D:\work\Neoxero\startupkit-n-packages\zid-start-theme`
- Legacy unwired dataset: `src/data/projects.ts` (zid-ecommerce, kpi-dashboard, ai-search; Neoxero) is not routed; only a type import in the unused `ProjectCard.tsx`.

## 1. Name mapping

| Mentioned | Matched | Evidence / notes |
|---|---|---|
| E-commerce Kit / Packages | **Zid Theme Startup Kit** at `D:\work\Neoxero\startupkit-n-packages\zid-start-theme` | README: "modern, production-ready startup kit for Zid themes development" (React 18, Vite 6, Tailwind, Redux `@neoxero/zid-store`, `@neoxero/zid-ui`, Storybook). Not yet a portfolio content entry. |
| Clinic Management System | **doctor-appointments** at `D:\self-projects\doctor-appointments` | React 19 + Vite + Redux Toolkit + Firebase + Radix UI; GitLab repo `gitlab.com/amirayasser/doctor-appointments`. `review-notes.ts` already has an empty `"booking"` key — likely this project. Not yet a portfolio content entry. |
| AI Shopping Assistant | `ai-shopping-assistant` (web-applications) | Also legacy dataset entry "AI Search & Assistant" (unwired, Neoxero). |
| Jersey Customization | `al-nassr` (zid-themes) | Only extensions; original customizer by others (see review notes). |
| KPI Dashboard | `nextjs-kpi-dashboard` (web-applications, draft/hidden) + legacy `kpi-dashboard` (unwired) | Draft, attribution unresolved. |
| Storefront Migration | Themes with Twig→Jinja migration contributions, `onepage`, legacy-modernization story | Migration tasks executed; strategy led by Tech Lead. |
| Salla / Zid storefront projects | `salla-themes` + `zid-themes` entries | Covered by category data. |
| Foldiva VS Code Extension | `foldiva` (developer-tools) | `liveUrl` + `previewUrl` verified. |

## 2. Section A — Project inventory

Table A columns: Project | Category | Status | Live Website | Interactive Demo | GitHub | Figma | Screenshots | Full-page | Video | Access

Legend: ✅ verified/reachable · ❌ none configured · ⚠️ draft/hidden · 📁 external repo (outside portfolio)

### Content projects (27 total; 26 public, 1 draft)

| Project | Category | Status | Live | Demo | GitHub | Figma | Shots | Full-page | Video | Access |
|---|---|---|---|---|---|---|---|---|---|---|
| al-nassr | zid-themes | published* | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| al-qadsiah | zid-themes | published* | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| kail | zid-themes | published* | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| promate | zid-themes | published* | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| warazan | zid-themes | published* | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| rybal | zid-themes | published* | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| arasco | zid-themes | published* | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| el-dirah | zid-themes | published* | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| lights | zid-themes | published* | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| turath | zid-themes | published* | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| inin-theme-v2 | zid-themes | published* | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| snoor | zid-themes | published* | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| el-gaze3 | zid-themes | published* | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| levari | zid-themes | published* | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| matcha | zid-themes | published* | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| elqarat | zid-themes | published* | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| zeyada | salla-themes | published† | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| alasly | salla-themes | in-development | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| ai-shopping-assistant | web-applications | in-development | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| nextjs-kpi-dashboard | web-applications | ⚠️ draft | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| zid-template-kit | shared-libraries | in-development | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| shared-core | shared-libraries | in-development | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| shared-store | shared-libraries | in-development | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| shared-ui | shared-libraries | in-development | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| foldiva | developer-tools | published | ✅ Marketplace | ✅ Marketplace | ✅ `github.com/amirayasser/foldiva` | ❌ | ❌ | ❌ | ❌ | public |
| zeyada | legacy-products | published† | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |
| onepage | legacy-products | unknown | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | shared repo |

\* `publicationStatus: "unknown"` for all zid-themes — confirmation required before public showcase.
† Self-reported publication, not independently verified.

### Projects located externally (not yet in portfolio content)

| Project | Path | Stack | Live | GitHub/GitLab | Shots available | Access |
|---|---|---|---|---|---|---|
| doctor-appointments (clinic/booking) | `D:\self-projects\doctor-appointments` | React 19, Vite, Redux Toolkit, Firebase, Radix UI | ❌ | GitLab (private remote) | `dist/`, `public/` build output | local repo |
| Zid Theme Startup Kit (e-commerce kit) | `D:\work\Neoxero\startupkit-n-packages\zid-start-theme` | React 18, Vite 6, Tailwind, Redux, Storybook | ❌ | private Neoxero repo | `demos/`, `storybook-static/`, `.vitrin/`, `dist/` | internal |

### Unwired legacy dataset (not routed, do not publish as-is)

| Entry | Note |
|---|---|
| zid-ecommerce | `src/data/projects.ts`, Neoxero |
| kpi-dashboard | `src/data/projects.ts`, Neoxero |
| ai-search | `src/data/projects.ts`, Neoxero |

## 3. Section B — Asset availability

**Global findings**

- Media convention: `public/projects/<category>/<slug>/` with fixed filenames from `src/content/media.ts`: `cover.webp`, `home-full.webp`, `desktop.webp`, `mobile.webp`, `feature-demo.mp4`, resolved through `getProjectAssetPath()`.
- Current asset count in workspace: **0 images, 0 videos** (only `.gitkeep` per category).
- Figma: **0 references** anywhere in the repo.
- External links: **2** (both Foldiva, both verified).
- `public/projects/README.md` omits `developer-tools` from its category list although `src/content/types.ts` defines 6 categories — doc fix needed.
- Rule (existing README): do not create a folder per project ahead of approved assets; create it when the first authorized file lands.

**Per-project availability:** identical to Table A (all ❌ except foldiva).

**Screenshot sources that exist locally (for future authorized captures)**

- Zid kit: `demos/`, `storybook-static/` (run `npm run build:storybook` first), `.vitrin/`, `dist/`.
- Clinic: `dist/` (run `npm run build` first), `public/`.
- Foldiva: Marketplace listing screenshots + repo README assets (already public).

## 4. Section C — Recommended presentation

| Project group | Count | Presentation | Rationale |
|---|---|---|---|
| Zid themes (published, authorized) | ≤16 | Design-reference cards + full-page captures labeled as development/production screenshots | `ECOMMERCE_STOREFRONT_DISCLAIMER` already exists; live storefronts differ from implementation |
| Salla themes (zeyada, alasly) | 2 | Same as Zid themes; alasly marked in-development | publication status self-reported/pending |
| ai-shopping-assistant | 1 | Concept/feature walkthrough; keep mock/API boundary explicit (story review notes) | in-development, no live URL |
| nextjs-kpi-dashboard | 1 | **Keep hidden** (draft) until attribution confirmed | review notes: shared manager Git identity |
| shared-libraries (4) | 4 | Architecture/usage cards, no screenshots required | code-level work, no UI to capture |
| foldiva | 1 | Live link + GitHub + Marketplace screenshots | only project with verified public links |
| legacy-products (zeyada, onepage) | 2 | Migration narrative cards; no performance/deployment claims; purchase figure stays private | review notes restrictions |
| doctor-appointments | 1 | Local build screenshots (dist/) labeled as development build; no live URL claim | new project, needs content entry + permission confirmation |
| Zid Theme Startup Kit | 1 | Storybook/demo captures + component showcase | new project, internal repo — confirm publish permission first |

## 5. Screenshot recommendations (what to capture, in order)

1. **foldiva** — Marketplace screenshots already exist publicly; reuse only if license/permission allows, otherwise capture own VS Code UI runs.
2. **Zid Theme Startup Kit** — run Storybook, capture component gallery (`desktop.webp`/`mobile.webp`), demo pages (`home-full.webp`), one short feature clip (`feature-demo.mp4`).
3. **doctor-appointments** — `npm run build` then serve `dist/`; capture booking flow screens (doctor list → slot → confirmation) as `cover.webp` + `home-full.webp`.
4. **Featured themes (fo1–fo6)** — only after `publicationStatus` confirmed: full-page captures from local theme builds (`zid-start-theme` dist for kit-based themes), never from live merchant storefronts without permission.
5. **Remaining themes** — same recipe, lowest priority (16 near-identical cards do not each need unique media; group presentation is acceptable).

Do not capture: internal dashboards, customer data, real orders, `.env` files, GitLab/Neoxero private UI.

## 6. Section D — Action items

**Required (blocking public showcase)**

| # | Item |
|---|---|
| R1 | Confirm `publicationStatus` for all 16 zid-themes (`CONTENT_TODO.md` / review notes) |
| R2 | Confirm showcase authorization + media permission for every project (general review note) |
| R3 | Confirm Zeyada purchase figure or remove it permanently from public copy |
| R4 | Confirm zeyada publication + alasly status |
| R5 | Resolve nextjs-kpi-dashboard attribution or keep it draft forever |
| R6 | Decide slugs for the two new projects (`booking` vs `doctor-appointments`; kit name) and add content entries — an empty `"booking"` key already exists in `review-notes.ts` |
| R7 | Confirm permission to publish the Zid Theme Startup Kit (Neoxero/internal) |

**Optional (quality)**

| # | Item |
|---|---|
| O1 | Add `developer-tools` to `public/projects/README.md` category list |
| O2 | Remove or archive unwired `src/data/projects.ts` + unused `ProjectCard.tsx` (or wire them properly) |
| O3 | Add `figmaUrl`/`liveUrl` where they actually exist |
| O4 | Add `review-notes` entries for doctor-appointments and the kit (keys for O6) |

**Impossible without user-provided material**

- Live URLs, GitHub links, Figma files for any project except Foldiva — none exist in the repos/data.
- Client screenshots for themes — must come from authorized captures; nothing in workspace.

## 7. Section E — Priority

1. **Foldiva** — only fully linkable project; finish its case-study page first.
2. **Doctor-appointments (booking)** — local build ready to capture; needs content entry + permission.
3. **Zid Theme Startup Kit** — Storybook/demos ready; needs permission (internal repo).
4. **Featured themes (al-nassr, al-qadsiah, kail, promate, zeyada, ai-shopping-assistant)** — after R1–R3 confirmations.
5. **Remaining themes + shared libraries** — group/low-detail presentation.
6. **nextjs-kpi-dashboard** — stays hidden until attribution resolved.

## 8. Proposed asset organization (answer: where do project images go?)

Follow the existing convention exactly — no new structure:

```
public/projects/<category>/<slug>/
├── cover.webp        # card/listing cover
├── home-full.webp    # full-page screenshot (ScrollingProjectPreview)
├── desktop.webp      # desktop viewport
├── mobile.webp       # mobile viewport
└── feature-demo.mp4  # short feature video
```

Concrete destinations for the two new projects (pending slug decision in R6):

```
public/projects/web-applications/booking/        # or doctor-appointments/
public/projects/shared-libraries/zid-start-theme/  # or a more fitting category/slug
```

Workflow per file:

1. Confirm Amira has permission to showcase the asset.
2. Drop the file into the folder above with the standard filename (create the folder only then).
3. Update the project entry in `src/content/projects/`: set `imageSource` (e.g. `"production"`/`"development"` per existing type), `coverImage`, `fullPageImage`, `desktopImages`, `mobileImages`, `videos` via `getProjectAssetPath()`.
4. Run `npm run typecheck && npm run validate:content && npm run lint && npm run build`.

Rules that stay in force (from `public/projects/README.md`): never fabricate screenshots/logos/URLs; Figma images labeled as design references; live URLs kept separate from preview URLs; no folders ahead of approved assets.

## 9. Next step

Approve this plan (or correct the two slugs in R6), then start with Foldiva (E1) — it needs no new permissions, only case-study writing — followed by a first capture batch for the kit and clinic.

---

# Section 10 — Visual Gallery Plans (revised 2026-12-19, supersedes the 2026-12-18 Section 10)

> Audit and planning only — no galleries were implemented and no portfolio UI was changed during this phase.
> This revision re-verifies every asset against the workspace on 2026-12-19 (content entries in `src/content/projects/*`, files and pixel dimensions in `public/projects/`, `src/content/internal/review-notes.ts`, `src/content/engineering-stories.ts`, and the consuming components). Corrections to the previous Section 10 are flagged inline with **(fix)**.

**Current coverage (verified):**

- **8 of 27** content projects are wired with real assets: `al-nassr`, `al-qadsiah`, `promate`, `warazan`, `rybal`, `arasco`, `alasly`, `foldiva`.
- **1 project has assets on disk but is not wired**: `el-dirah` (16 files; content entry still `placeholder` with commented-out asset template).
- **18 projects have zero asset files.**
- Videos: **0 anywhere.** Figma files/references: **0.** Verifiable before/after pairs: **0 captured today** (configuration-state pairs are collectable for a few projects, see below).
- `showcaseAuthorized: true` is set in content for all public projects, but `CONTENT_TODO.md` and `review-notes.ts` state this is an **unverified assumption** — every Zid/Salla capture below is gated by R1/R2 confirmation regardless of the flag. Zid themes also have `publicationStatus: "unknown"`.

## 10.1 Existing presentation primitives — and one live problem

| Primitive | Where | Behavior |
|---|---|---|
| Scrolling auto-preview | `ScrollingProjectPreview` (`fullPageImage`, hover/button/reduced-motion aware) | Long page scrolls inside a fixed viewport — the space-efficient pattern for full-page shots |
| Detail hero | `ProjectDetailHero` | If `coverImage` exists it renders a **static full-width `Image`**, not the scroll preview |
| Detail gallery | `ProjectDetailShowcase` + `globals.css:709-718` | Desktop images: **1 column, full width**; mobile images: 3 columns (2 on small screens); videos: 2-column grid with controls |
| Source labels | `getSourceLabel` / media `label` | Production/development/etc. label under visuals |

**Live problem (implementation-phase fix, not done here):** because the detail hero prefers a static `coverImage`, the wired long-page covers render as enormous static hero images — e.g. Promate's 1794×24856 cover at the 58rem detail width is ~12,800px tall on the page; Warazan's cover is 4868×32768 (45.8MB file). The same full-width stacking applies to tall/4K images in the desktop gallery (Warazan, Rybal). **Recommendation for the implementation phase:** hero uses the scroll-preview treatment for `fullPageImage` (or a short viewport crop as `coverImage`, kept distinct from the full page), and the desktop gallery becomes a 2-column landscape grid. Until then, do not wire more long-page assets into `coverImage`.

**Not present yet** (candidates only): lightbox/zoom, bento/mixed-size grids, carousels, device frames, before/after slider. Sketchbook styling (`.55rem` bordered cards, uppercase captions) suits bordered image cards; **no artificial device frames** unless a later design pass proves otherwise.

## 10.2 Global gallery rules (all projects)

- Max **6–8 visible images** per project (El Dirah is the sole justified exception at 8–9, see its plan); long pages only in scroll-preview or lightbox; nothing else at full page width by default.
- No carousel as default; no hiding key engineering evidence behind interaction; every image clickable to full size in the implementation phase (`<dialog>` lightbox candidate).
- Captions name the **feature/state**, not "screenshot 1" (several current labels are generic — e.g. Rybal's `product-details-2/-3` — and should be renamed when wired: verified visually 2026-12-19, `-2` = mobile product page top, `-3` = same page with back-in-stock modal open).
- Prefer feature-first rows (image/pair + 1–2 lines on the actual contribution) over page-type dumps. Screenshots that show no documented contribution are supporting context at most.
- Heavy files (Warazan `full-home.png` 45.8MB, Rybal `product-details.png` 9.7MB, `home.png` 5.7MB, Promate 6.5MB) need resized/WebP derivatives at implementation time; wired filenames currently use `.jpeg`/`.png` rather than the `media.ts` `.webp` convention — functional, standardize only when touching those entries.
- Mobile galleries must not overflow horizontally (current 3→2 column mobile grid already complies).

## 10.3 Per-project gallery plans

Format per project: **Available** (categorized, with device/type/version/relevance) · **Recommended gallery** (structure + layout + count worth displaying) · **Collect** (next single asset first) · **Video vs. static** · **Gates/notes**.

### Developer tools

**Foldiva** (`developer-tools`, published, solo project — permission clear)
- **Available (1, wired):** `cover.png` 512×512 extension icon (`imageSource: extension-icon`); Marketplace + GitHub links verified. No in-editor screenshots, no video, no Figma.
- **Recommended (3–4 visuals):** icon inline with intro → 2-col feature row: large JSON **folded vs. expanded** (a genuine before/after pair of the same file — the only verifiable pair worth building here) → optional command-palette/toolbar shot. Layout: small bordered cards in the existing video-grid style, **not** device-framed (it's a desktop IDE).
- **Collect first:** VS Code screenshot of Foldiva folding a large JSON/JSONC file.
- **Video:** a 5–10s clip of the fold command beats a third static shot — preferred over extra stills.

### Featured projects (homepage order fo1–fo6)

**AI Shopping Assistant** (`web-applications`, fo1, in-development, **0 assets**)
- **Available:** none. Contributions (verified in content): search interceptor w/ native input discovery + capture-phase keys, debounced autocomplete, results modal (RTL), settings UI, dashboard KPIs/charts + DataTable. Shadow DOM base infra was **another engineer's** — screenshots must not imply otherwise.
- **Recommended (5–6):** hero = storefront search with autocomplete **open state** (main overview) → feature rows: results modal, settings UI, dashboard KPI/DataTable view → 1 mobile widget shot only if a real mobile capture exists (responsive claim currently unevidenced).
- **Collect first:** autocomplete-open state on a host storefront search input.
- **Video:** one short clip (type → debounced suggestions) is worth more than a second dashboard still; optional.
- **Gates:** mock/API boundary must stay explicit in captions (review notes) — no fabricated AI results; `in-development` label.

**Al Nassr** (`zid-themes`, fo2, **1 wired**)
- **Available:** `home-full.jpeg` 1794×6390, production (store.alnassr.sa), used as both cover and full page. No internal-page, feature, mobile, or video assets.
- **Recommended (4–5):** scroll-preview hero (fix §10.1) → feature row: cart/MiniCart open state → feature row: conditional-price state (same component, two config states = legitimate configuration pair, **not** a redesign before/after) → 1 mobile homepage.
- **Collect first:** cart/MiniCart state.
- **Video:** not needed; static states explain the work.
- **Gates:** jersey customizer was built by others — never present a customization screenshot as own work (review notes); R1/R2.

**Al Qadsiah** (`zid-themes`, fo3, **5 wired**, production)
- **Available:** desktop full page 1794×7533; jersey-customization feature 1767×926 (landscape); membership page 1562×3387; mobile full page 440×7965; mobile product page 360×3811. **None of the documented contributions is captured**: All Players banner, player category page, metafield-driven cards, size chart (price slider/tags also uncaptured). The jersey-feature shot's relevance to own work is **unverified** — contributions list does not include a jersey customizer for this slug.
- **Recommended (5–6 visible, breadth already good):** scroll-preview hero (desktop full) → device pair: mobile product page beside a **new desktop product-page capture** (currently mobile-only) → jersey feature only if ownership/relevance is confirmed, otherwise drop → membership as supporting grid item (keep only if tied to stated work; currently tangential).
- **Collect first:** All Players banner (signature contribution, still missing).
- **Video:** a price-slider/tag-controls clip beats another generic page shot.
- **Gates:** confirm All Players/player-category scope before publication (review notes); R1/R2.

**Kail** (`zid-themes`, fo4, featured, **0 assets**)
- **Available:** none. Contributions: animated hover button, two product-card variants, Visit Us section, scroll-triggered logo, custom pagination, conditional fields.
- **Recommended (5–6 incl. 1 clip):** hero (desktop homepage viewport) → hover-button **clip** (3–5s) → card-variant pair (two variants side-by-side = verifiable configuration comparison) → pagination/Visit Us crop → 1 mobile homepage.
- **Collect first:** homepage (desktop viewport, not another full-page-only capture).
- **Video:** yes for the hover animation — motion is the contribution; a still frame undersells it.
- **Gates:** do not claim GSAP/library ownership (review notes); R1/R2.

**Promate** (`zid-themes`, fo5, **1 wired**, production, extreme aspect)
- **Available:** `desktop.jpeg` 1794×24856 (≈14:1, 6.5MB) as cover + full page. No feature crops, no mobile.
- **Recommended (4–5):** scroll-preview hero **only** for the full page (never static full-width — see §10.1) → viewport crops as feature rows: inline search open state, search-history/suggested-keywords panel, mega menu open → 1 mobile homepage. Crops are more readable than relying on the long page alone.
- **Collect first:** inline search open state.
- **Video:** alternative to two of the crops — a short typing→results clip covers debounce + history in one asset; pick either, not both.
- **Gates:** don't name a storage API for history persistence until confirmed (review notes); R1/R2.

**Zeyada** (`legacy-products`, fo6, featured, **0 assets**)
- **Available:** none in workspace (archived previews may exist in the legacy repo — unverified here).
- **Recommended (4–5, deliberately modest):** hero → wishlist feature row (synced/optimistic-removal state) → 1 mobile. Portal-based section ordering and the CDN utility are **invisible in screenshots** — evidence them with text/diagram, not gallery images; don't force a 6-shot gallery.
- **Collect first:** homepage (archived preview or development build, labeled as such).
- **Video:** no — states are static-explainable.
- **Gates:** historical purchase figure stays out of copy (R3); no performance/deployment claims; migration strategy was Tech-Lead-owned (review notes).

### Other Zid themes

**Warazan** (`zid-themes`, **5 wired**, development screenshots)
- **Available:** `full-home.png` 4868×32768 (45.8MB — extreme, needs derivative); `product-page.png` 1440×3179; `header.png`, `quick-view.png`, `pop-up-ad.png` all 5760×4096. Visually verified 2026-12-19: `quick-view.png` is a genuine implemented quick-view modal (single real screenshot, not a design mock).
- **Recommended (6 visible max incl. clip):** scroll-preview hero → **2-col landscape grid** for header + quick-view (current 1-col full-width CSS stacks these 4K files — worst offender) → product-page feature row → drop `pop-up-ad.png` unless space allows (pop-up ads are not in the documented contributions: reels viewer, overlay/scroll-lock, autoplay fix, infinite scroll, header/nav). Header shot is relevant; quick-view is supporting evidence.
- **Collect first:** **reels viewer** — the signature feature has zero captures. A short reel-playing clip is better than a still.
- **Video:** yes — reels/autoplay/scroll-lock are motion behaviors; one short clip replaces 2 stills.
- **Gates:** don't claim universal autoplay reliability (review notes); R1/R2 (files currently in repo despite `publicationStatus: unknown` — confirm showcase permission covers these exact captures).

**Rybal** (`zid-themes`, **13 wired**, development screenshots — heaviest curation case)
- **Available (all wired):** cover `ribalherosection.png` 1920×1080; full page `home.png` 750×19280 (mobile-width full page); desktop: `cart.png` 2880×3404, `cart-1.png` 2880×1712, `product-details.png` 2880×19168 (extreme tall), `ribal-productdetails.png` 1920×1080 viewport; mobile: `cart-modal.png` 375×812, `cart-2.png` 375×2387, `product-details-1.png` 375×7549 (full), `product-details-2.png` 375×812, `product-details-3.png` 375×812, `ribal-productdetailsmobile.png` 370×801, `ribal-productdetailssimilarprods.png` 440×798.
  Visually verified 2026-12-19: `product-details-2` = mobile product page **top** (gallery/price); `product-details-3` = same page with **back-in-stock modal open** (distinct interactive state, not a duplicate); `ribal-productdetailsmobile` = **lower-page crop** of the same mobile product page (upsell bundles/delivery) — i.e. a crop of `product-details-1`, so the three overlap. **(fix)** Previous §10 called all of these near-duplicates; `-2`/`-3` are genuinely different states.
- **Recommended (7 visible + 3 lightbox-only):** hero-section cover → desktop product viewport (`ribal-productdetails`) → mobile product top (`product-details-2`) → modal state (`product-details-3`, feature row: interactive state) → desktop cart (`cart-1`, landscape crop; drop `cart.png` duplicate page) → mobile cart (`cart-2`) → similar-products (`ribal-productdetailssimilarprods`). Lightbox/scroll-only: `home.png`, `product-details.png`, `product-details-1.png`. Drop from visible set: `ribal-productdetailsmobile` (crop of `-1`), `cart-modal.png` (keep only if cart pair needs a third state — prefer lightbox).
- **Collect first:** OpenLayers map screenshot — signature contribution, zero captures (same gap: dual-handle price slider, image-zoom dialog; the zoom dialog is **not** `product-details-3`, that is the back-in-stock modal).
- **Video:** price-slider drag clip beats a fourth product-page still.
- **Gates:** OpenLayers rationale unconfirmed (review notes); R1/R2.

**Arasco** (`zid-themes`, **1 wired**, production)
- **Available:** `desktop.jpeg` 1794×3473 (shop.al-emar.com) as cover + full page. No feature/mobile assets.
- **Recommended (4–5):** scroll-preview hero → configurable-grid **pair** (contained/fluid or grid/slider — two states of the same section, labeled as configuration states) → offer-countdown crop → 1 mobile homepage.
- **Collect first:** one alternate grid-layout state (the pair is the evidence).
- **Video:** row-by-row reveal animation could be a 3s clip, but the grid pair carries more weight; video optional.
- **Gates:** confirm which options are merchant-configurable vs hardcoded before captioning (review notes); R1/R2.

**El Dirah** (`zid-themes`, **16 files on disk, 0 wired** — entry still `placeholder`) **(fix: previously counted as 17 and as wired)**
- **Available (unwired, source/version/permission unconfirmed):** desktop-width (1440): `cover.png` 1440×1024 landscape, `desktop.png` 1440×4372 full page, `all products.png`, `all products for store.png`, `all stores page.png`, `product page.png`, `Store profile page.png`, `profile (1).png` 1440×1251; mobile-width (440): `mobile.png` 440×3539, `all products (1).png`, `all products for store (1).png`, `all stores.png`, `product page (1).png`, `store profile page (1).png`, `profile.png` 440×1344, `side menu.png` 440×956. Naming verified by dimensions: `profile (1).png` is the **desktop** capture and `profile.png` the mobile one — **not inverted (fix)**; the `(1)` suffix simply marks the second capture of the same page. Filenames contain spaces/parentheses and don't follow the `media.ts` convention — rename to standard names at wiring time.
- **Recommended (8–9 visible — the one justified larger gallery; multi-store breadth is the contribution):** landscape `cover.png` as main overview → scroll-preview for `desktop.png` → internal pages in 2-col grid, pick 3 (all-stores listing, product page, store profile) → device pairs: product page D+M, profile D+M → `side menu.png` as supporting mobile-nav shot. Remaining captures stay lightbox-only/reference.
- **Collect first:** cross-store cart / free-shipping-progress state — documented contributions with no capture yet. (Nothing else critical is missing.)
- **Video:** not needed; page breadth is already evidenced statically.
- **Gates:** confirm capture source + showcase permission for all 16 files **before wiring any**; cross-store cart scope needs review (review notes); R1/R2.

**Lights** (`zid-themes`, **0 assets**) — Contributions: header + mobile menu, barcode search UI, configurable news bar, category visibility, upsells.
- **Recommended (4–5):** hero → **device pair: desktop header vs. mobile menu open** (the responsive-navigation evidence; two different states) → barcode-search feature row → 1 mobile homepage (can double as the pair's mobile side if menu is open in it).
- **Collect first:** mobile menu open state.
- **Video:** not needed.
- **Gates:** barcode integration may depend on platform APIs — confirm before detailing (review notes); R1/R2.

**Turath** (`zid-themes`, **0 assets**) — Contributions: bundle accordion, variant-aware stock, product-stats refactor (invisible), cart fixes, loyalty redemption + progress indicator.
- **Recommended (4–5):** hero → bundle-accordion open state → variant/stock state pair (two variants, different stock labels) → loyalty progress indicator crop.
- **Collect first:** bundle accordion open state.
- **Video:** no — states compare well statically.
- **Gates:** loyalty integration details to confirm (review notes); R1/R2.

**inin** (`zid-themes`, **0 assets**) **(fix:** previous §10 described this as "configurable section/Storybook-built UI" — actual contributions are search/MiniCart**)**
- Contributions: product suggestions, persistent search history, configurable search, desktop+mobile MiniCart w/ auto-open, category variants, Storybook.
- **Recommended (4–5):** hero → search-suggestions/history state → **MiniCart device pair** (desktop + mobile, auto-open state) → optional Storybook shot labeled as development tooling (1, supporting only).
- **Collect first:** MiniCart pair (one capture session, both devices).
- **Video:** auto-open behavior is a 2s clip candidate, optional — pair of stills suffices.
- **Gates:** Storybook depth unconfirmed — "contributions", not ownership (review notes); R1/R2.

**Snoor** (`zid-themes`, **0 assets**) — Contributions: product-card variants, product grid, services/features sections, animated-button/slider fixes.
- **Recommended (4–5):** hero → card-variant pair → services/features section → animation-fix evidence only as a **verifiable same-component pair** or short clip (a generic before/after slider with mismatched captures would be fabrication — don't).
- **Collect first:** two card variants in one capture.
- **Video:** yes if the fixed animation is motion-based (3–5s), else the pair suffices.
- **Gates:** CSS-vs-library for animation fixes unconfirmed (review notes); R1/R2.

**El Gaze3** (`zid-themes`, **0 assets**) — Contributions: Fetch/XHR cart-mutation interception + Redux refresh, payment-related integration, variant/field fixes, migration.
- **Recommended (3–4, deliberately small):** hero → cart page state → optional stale-vs-refreshed cart pair **only if both states are genuine captures of the same cart** (otherwise the interception itself has no honest screenshot — evidence it in text + the `external-cart-synchronization` story, whose demo is a labeled conceptual diagram). No payment UI screenshots (scope unreviewed; never real payment data).
- **Collect first:** cart page (desktop).
- **Video:** no.
- **Gates:** payment scope review; present interception as a guarded fix, not a general solution (review notes); R1/R2.

**Levari** (`zid-themes`, **0 assets**) — Contributions: price-based variant sorting, default variant selection, product detail page, MiniCart, reviews/questions.
- **Recommended (4–5):** hero → product-detail feature row (variant selector showing default-selection state) → MiniCart state → reviews/questions crop.
- **Collect first:** product detail page with variants visible.
- **Video:** no.
- **Gates:** default-selection rules may be merchant-specific (review notes); R1/R2.

**Matcha** (`zid-themes`, **0 assets**) — Contributions: IntersectionObserver lazy rendering (invisible), media behavior, review pagination, iOS video-modal fix, cart-price fix.
- **Recommended (4 incl. 1 clip):** hero → review-pagination state → **iOS video modal** (recording preferred; a still labeled with device/OS if recorded on iOS) → mobile homepage. Don't attempt to "screenshot" lazy rendering.
- **Collect first:** video modal on iOS.
- **Video:** yes for the modal — device-specific behavior is the point.
- **Gates:** no universal performance claims (review notes); R1/R2.

**Elqarat** (`zid-themes`, **0 assets**) — Contributions: product-grid options, banner sizing, category layout options, localization fixes.
- **Recommended (4–5):** hero → grid-options **pair** (two layouts, same products — configuration pair) → category-layout/banner-size state → localized UI state if a second locale capture legitimately exists.
- **Collect first:** alternate grid layout state.
- **Video:** no.
- **Gates:** localization fixes may be platform-driven (review notes); R1/R2.

### Salla themes

**zeyada** (`salla-themes`, **0 assets**, publication self-reported)
- Contributions: digital-product file info, product options/attachments/size guide, sessionStorage TTL offer caching (invisible), merchant settings + tests.
- **Recommended (4–5):** hero → digital-product page feature row (file info + options/size-guide states) → merchant-settings shot labeled as settings UI → 1 mobile.
- **Collect first:** digital-product page.
- **Video:** no.
- **Gates:** R4 (publication unverified); settings/tests scope confirm (review notes).

**Alasly** (`salla-themes`, **1 wired**, development screenshot, in-development)
- **Available:** `full-page.jpeg` 1763×18321 as cover + full page. No feature/mobile assets.
- **Recommended (4):** scroll-preview hero (fix §10.1 static-cover issue) → Stories/social-embed crop → three-color customization pair (two colorways of the same section, if capturable) → 1 mobile homepage.
- **Collect first:** Stories/YouTube/Instagram embed state.
- **Video:** deferred-iframe loading is invisible in stills; a short clip is optional, not required.
- **Gates:** in-development — keep `development-screenshot` label; do not claim publication/approval (review notes); R1/R2/R4.

### Web applications

**Next.js KPI Dashboard** (`web-applications`, draft, `showcaseAuthorized: false`, **0 assets**)
- **Recommended:** none. No gallery, no collection, until attribution/features are confirmed (R5). Stays hidden.

### Shared libraries (4)

**Zid Template Kit** (`shared-libraries`, **0 assets**) — Contributions: configurable sections, navigation/category layouts, search/product options, Storybook.
- **Recommended (0–1):** keep sketch placeholder; optionally **one** Storybook/component-gallery screenshot labeled as development tooling. No device gallery — it's a foundation kit, and original architecture is not claimed.
- **Collect:** only if a Storybook capture already exists; not worth a dedicated session now.
- **Video:** no.

**Shared Core** (`shared-libraries`, **0 assets**) — product-field helpers, conditional/required logic, mini-search/barcode, language/WhatsApp components.
- **Recommended (0–1):** placeholder only; at most one real component-state shot (e.g. mini-search/barcode UI) if one already exists. Distinguish team vs. individual work in any caption (review notes).

**Shared Store** (`shared-libraries`, **0 assets**) — API-response adaptation/normalization data layer.
- **Recommended (0):** **no screenshots** — response normalization cannot be evidenced by a UI capture; text + the (draft) `shared-api-compatibility` story carry it. Explicitly not a gallery gap.

**Shared UI** (`shared-libraries`, **0 assets**) — minor exports/maintenance only.
- **Recommended (0):** placeholder only. A gallery would overstate ownership (review notes). CONTENT_TODO also flags whether this should appear publicly at all — editorial decision pending.

### Legacy products

**OnePage** (`legacy-products`, **0 assets**, `publicationStatus: unknown`)
- **Recommended (0–1):** sketch placeholder + migration narrative, grouped with the `legacy-modernization` story (review notes: group if no useful preview exists). One archived Twig preview **only if a legitimate capture already exists** — do not rebuild the old UI to manufacture one.
- **Video:** no.

### Not-yet-content projects (external repos, verified present 2026-12-19)

**Doctor-Appointments / Booking** (`D:\self-projects\doctor-appointments`; empty `"booking"` key already in review-notes)
- **Available:** `public/` 1 image, `dist/` 5 images — build output/assets, **not verified as usable UI screenshots**; no captures exist in this portfolio. Needs a content entry + permission confirmation first (R6).
- **Recommended target (4–5, once entered):** feature-first booking flow — doctor list → slot selection → confirmation (3 states, one row each) + 1 mobile responsive shot. No full-page home needed.
- **Collect first (after entry exists):** doctor-list screen from a local build.
- **Video:** flow clip optional; 3 stills suffice.

**Zid Theme Startup Kit** (`D:\work\Neoxero\startupkit-n-packages\zid-start-theme`; internal Neoxero repo)
- **Available (external):** `demos/` 3 images, `storybook-static/` 30 images (bundled Storybook assets — verify content before reuse), `.vitrin/` 1 image. Nothing verified as a portfolio-ready capture.
- **Recommended target (3–4, once R7 permission + entry exist):** 1–2 Storybook component-gallery shots labeled development/design → 1 demo-storefront hero. No device-pair theatrics.
- **Collect first:** Storybook component gallery capture.
- **Video:** no.

## 10.4 Gap analysis summary

| Visual category | Covered today | Missing / weak |
|---|---|---|
| Desktop homepage | 8 wired projects (al-nassr, al-qadsiah, promate, warazan, arasco, alasly + rybal hero section, foldiva icon n/a) + el-dirah on disk | kail, ai-shopping-assistant, zeyada + 9 zero-asset themes (featured ones first) |
| Internal pages | al-qadsiah membership; warazan product/quick-view; rybal cart/product details; el-dirah (disk) | Most themes: no internal page at all |
| Feature/interactive states | warazan quick-view; rybal mobile modal state (`-3`) | Signature features uncaptured: warazan reels, rybal map/slider/zoom, al-qadsiah All Players/size chart, promate search states, arasco grid variants |
| Mobile | wired: al-qadsiah, rybal only; disk: el-dirah | al-nassr, promate, warazan, arasco, alasly (desktop-only wired set) |
| Tablet | **none anywhere** | Collect only if a specific responsive claim needs it (rybal/el-dirah layouts) — not a blanket gap |
| Full-page long shots | 7 wired (several extreme aspect/weight) | Presentation risk (§10.1), not a capture gap |
| Video | **none** | Worthwhile for exactly: foldiva fold, kail hover, warazan reels, promate search **or** its crops, matcha iOS modal |
| Figma | **none** (no files, no `figmaUrl`, no `figma-design-reference` entries) | Not a gap unless design files exist outside the repo — none verified |
| Before/after | **none captured** | Only honest builds: foldiva folded/expanded; configuration-state pairs (kail cards, arasco/elqarat grids, alasly colorways, al-nassr price states) — label as configuration states, not redesigns |

Near-duplicate risk is concentrated in Rybal (handled in its plan) and El Dirah's desktop/mobile page pairs (keep pairs only where they evidence responsive work). Reusable assets: El Dirah's 16 files become usable the moment permission/source is confirmed and they're renamed/wired — no re-capture needed for pages already shot.

## 10.5 Prioritized collection checklist (one asset at a time)

Ask for **#1 only**; move down the list as each lands:

1. **Foldiva — VS Code in-editor folding screenshot** (folded vs. expanded pair if possible) ← current ask; unblocks the only fully-public project
2. Kail — desktop homepage viewport (featured, zero assets)
3. AI Shopping Assistant — storefront autocomplete-open state (featured fo1, zero assets)
4. Warazan — reels viewer capture or short clip (signature feature)
5. Rybal — OpenLayers map screenshot (signature feature)
6. Promate — inline search open state (featured)
7. Al Nassr — cart/MiniCart state (featured)
8. Al Qadsiah — All Players banner (actual contribution, uncaptured)
9. Zeyada — homepage (archived preview or dev build, labeled)
10. Arasco — alternate grid-layout state (completes the pair)
11. El Dirah — cross-store cart/free-shipping state **plus** permission/source confirmation to wire the existing 16 files (confirmation first, capture second)
12. Mobile homepage for each wired desktop-only project (al-nassr, promate, warazan, arasco, alasly) — one capture session each
13. Remaining zero-asset themes in display order (lights → elqarat), first asset per project = its signature feature state, not a generic homepage, where the feature is capturable

Non-collection follow-ups (implementation phase, not now): fix hero static-cover treatment (§10.1); 2-col desktop gallery grid; Rybal visible-set dedupe to 7 (§10.3); rename El Dirah files to standard names on wiring; resize/WebP derivatives for Warazan/Rybal/Promate heavy files; rename generic Rybal media labels; add `developer-tools` to `public/projects/README.md`; R1/R2 permission confirmation gates every Zid/Salla capture above, including files already in the repo.
