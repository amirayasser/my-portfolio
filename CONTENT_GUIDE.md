# Content Guide

`src/content` is the single source of truth for portfolio content. Do not hardcode project, profile, skill, experience, or engineering-story copy inside components.

## Structure

```
src/content/
  types.ts                  Types, categories, category metadata, filters
  config.ts                 Site config and content policy defaults
  profile.ts                Name, title, summary, hero copy, contact
  experience.ts             Experience timeline
  skills.ts                 Skill groups (no proficiency scores)
  media.ts                  Asset path helpers and standard filenames
  projects/
    zid-themes.ts           16 Zid storefront projects
    salla-themes.ts         2 Salla theme projects
    web-applications.ts     AI Shopping Assistant + draft KPI dashboard
    shared-libraries.ts     4 shared ecosystem projects
    legacy-products.ts      Zeyada + OnePage
    index.ts                Combined list, ordering, lookup and visibility helpers
  engineering-stories.ts    9 engineering case studies + helpers
  index.ts                  Public-safe barrel export
  internal/
    review-notes.ts         Private editorial notes (never import into public routes)
```

## Project model

Each project supports:

- Identity: `id`, `slug`, `title`, `category`, `platform`
- Copy: `shortDescription`, `overview`, `role`, `individualContributions`, `teamContext`, `engineeringHighlights`
- Reference: `technologies`, `relatedCaseStudies`
- Ordering: `displayOrder`, `featured`, `featuredOrder`
- Editorial controls: `publicationStatus`, `contentStatus`, `showcaseAuthorized`, `visibility`, `imageSource`
- Optional links: `liveUrl`, `previewUrl`, `figmaUrl`
- Optional media: `coverImage`, `fullPageImage`, `desktopImages`, `mobileImages`, `videos`

Optional fields must stay `undefined` or empty when unavailable. Never invent URLs, screenshots, client outcomes, or personal information.

## Categories

Categories and labels come from `PROJECT_CATEGORIES` and `PROJECT_CATEGORY_META` in `src/content/types.ts`.

- `zid-themes` — Zid Themes (16)
- `salla-themes` — Salla Themes (2)
- `web-applications` — Web Applications (2)
- `shared-libraries` — Shared Libraries (4)
- `legacy-products` — Legacy Products (2)

Use `PROJECT_FILTERS` for the gallery filter bar. Use `getProjectFiltersWithCounts()` when filters need public counts.

## Ordering and featured projects

- `displayOrder` is the order inside a category. It must be unique within the category and normally increments by 10 so items can be inserted later.
- `featured` marks a project for the homepage featured section.
- `featuredOrder` controls the order of featured projects only.
- Current provisional featured order: AI Shopping Assistant, Al Nassr, Al Qadsiah, Kail, Promate, Zeyada.

Helpers:

```ts
getPublicProjects()
getEditorialProjects()
getProjectsByCategory("zid-themes")
getFeaturedProjects({ limit: 6 })
getProjectBySlug("zeyada")
getAdjacentProjects("zeyada")
getRelatedProjects(project, { limit: 3 })
```

## Visibility and publication controls

`visibility` values:

- `public` — eligible for public routes, listings and sitemap.
- `draft` — editorial preview only; never public.
- `hidden` — excluded from editorial listings too.

`showcaseAuthorized` is a separate permission flag. A project is public only when:

```ts
project.visibility === "public" && project.showcaseAuthorized
```

`publicationStatus` describes the product lifecycle (`published`, `in-development`, `preview-available`, `archived`, `local-only`, `unknown`) and is separate from showcase authorization. `contentStatus` describes copy confidence (`confirmed`, `needs-review`, `unverified`).

Public helpers exclude draft/hidden projects automatically. For local editorial preview, pass `{ includeUnlisted: true }`:

```ts
getProjectBySlug("nextjs-kpi-dashboard", { includeUnlisted: true })
getProjectsByCategory("web-applications", { includeUnlisted: true })
```

Never import draft metadata into public routes, sitemap generation, or public metadata.

## Optional links and media

Leave links unset unless they are real, authorized, and current. Do not present a live storefront as proof of the original implementation when a merchant may have replaced or reconfigured the theme.

```ts
liveUrl?: string
previewUrl?: string
figmaUrl?: string
```

Media fields are optional. When present, expect:

```ts
coverImage?: { src, alt, width?, height?, label? }
fullPageImage?: { src, alt, width?, height?, label? }
desktopImages?: ProjectMedia[]
mobileImages?: ProjectMedia[]
videos?: { src, title?, poster?, caption? }[]
```

`imageSource` is required and defaults to `placeholder`. Figma images must be labeled as design references, not implemented screenshots.

Asset paths:

```ts
getProjectAssetDirectory(category, slug) // /projects/<category>/<slug>
getProjectAssetPath(category, slug, "home-full.webp")
```

See `public/projects/README.md` for the asset directory structure and standard filenames.

## Engineering stories

`src/content/engineering-stories.ts` holds technical case studies separate from the project gallery. Each story uses context → problem → constraints → personal contribution → implementation → trade-offs → related projects.

Helpers:

```ts
getPublicEngineeringStories()
getEngineeringStoryBySlug("legacy-modernization")
getEngineeringStoriesForProject("zeyada")
getProjectsForEngineeringStory(story)
getAdjacentEngineeringStories("production-debugging")
getFeaturedEngineeringStories({ limit: 2 })
```

`shared-api-compatibility` is intentionally `draft` because the adapter scope is unconfirmed.

## Profile, skills and experience

- `profile` — confirmed name, title, summary, strengths, recognition wording, hero copy, and contact email. Social URLs and CV are intentionally unset because the old placeholder links were not confirmed.
- `experiences` — existing confirmed employment entries, with copy aligned to the specification.
- `skillGroups` — exposure areas grouped without proficiency scores.

## Internal review notes

`src/content/internal/review-notes.ts` contains private review prompts derived from `PORTFOLIO_SPEC.md`. It must not be imported by client components, public routes, sitemap generation, or metadata. Use it only when reviewing copy locally.

## Design tokens

Modern Sketchbook + Soft Neo-Brutalism tokens live in `src/styles/tokens.css` and are mapped into Tailwind in `src/app/globals.css` under a `ql-*` namespace. The homepage is light-first warm paper with graphite + charcoal type, mint/olive/lavender/muted-purple/mauve accents, Outfit type, Caveat annotations, original hand-drawn SVG pencil details, and subtle offset shadows. See PROJECT_RULES.md for the definitive visual direction.

Examples:

```tsx
<section className="bg-ql-canvas text-ql-ink" />
<div className="rounded-ql-xl border border-ql-border bg-ql-surface-raised shadow-ql-soft" />
<a className="bg-ql-mint text-ql-ink hover:bg-ql-mint-strong" />
<span className="text-ql-ink-muted" />
```

Reusable pencil components: `PencilFrame`, `SketchCard`, `SketchButton`, `PencilHighlight`, `HandDrawnUnderline`, `SketchArrow`, `DoodleDecoration`, `SketchDivider`. Use `ql-primary` for readable emphasis, `ql-accent` for restrained decorative accents, `ql-mint` / `ql-olive` / `ql-lavender` sparingly, and `ql-focus-ring` or visible focus styles.

## Validation

```bash
npm run typecheck
npm run validate:content
npm run validate
npm run lint
npm run build
```

`validate:content` compiles the content graph to `.content-build` (gitignored) and checks counts, unique ids/slugs, category ordering, featured order, visibility rules, draft leakage, story references, optional-URL validity, media `alt` text, and asset path conventions.

## Legacy data warning

`src/data/projects.ts`, `src/data/experience.ts`, `src/data/highlights.ts`, and `src/data/skills.ts` contain template-era placeholder content and are not used by the homepage. All public professional content should come from `src/content`; legacy sources must not be reintroduced.
