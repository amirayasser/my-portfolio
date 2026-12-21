# Shared Portfolio Rules — authoritative for all agents

Read PORTFOLIO_SPEC.md, this file, HANDOFF.md (if it exists), and only relevant source files before work. The user has an existing Next.js portfolio; preserve valuable architecture and verified content. This file overrides any conflicting earlier visual direction.

## Definitive visual direction: Modern Sketchbook + Soft Neo-Brutalism

**This redesign prompt is the definitive visual direction. It overrides all previous visual design instructions, including the former "Quiet Luxury Tech" direction, rejected color palettes, Instrument Serif / Manrope typography choices, dark-template styling, lavender/muted-purple-only theming, editorial-serif headings, generic AI-template styling, e-commerce/fashion/creative-agency framing, and any conflicting hero, motion, typography, palette, or section instructions. Content integrity, accessibility, engineering, and completeness rules in this file and PORTFOLIO_SPEC.md still apply.**

### Concept
A frontend engineer's sketchbook brought to life through code. Calm, curious, thoughtful, collaborative, detail-oriented; creative without being theatrical. Distinctive personal portfolio, not generic AI template, corporate resume, e-commerce/fashion site, design-only portfolio, or creative agency. Contemporary frontend interfaces + handmade pencil details + friendly expressive typography + subtle interactive animations.

### Palette (restrained; `ql-*` design tokens)
Warm off-white / ivory paper backgrounds; natural graphite; deep charcoal typography; accents chosen from fresh mint, olive, lavender, muted purple, mauve. Mint + olive emphasized; not every color on every screen. Accents appear in pencil highlights, buttons, small illustrations, hand-drawn stickers, selected section backgrounds, decorative details. Light-first. No neon, black-and-purple or black-purple gradients, full-page gradients, excessive glassmorphism, pop-art overload, dominant dark backgrounds, washed-out/dull/excessively purple results. Subtle luminous shiny details only when consistent.

| Token | Current value | Use |
|---|---|---|
| `canvas` | #F7F3EA | warm ivory paper |
| `surface-raised` | #FFFDF8 | paper panels |
| `surface` / `surface-tinted` | #EFE9DC / #ECE4D2 | quiet paper shadows |
| `lavender` | #E3DFF3 | selected panels + accents |
| `purple-soft` | #E8E2F4 | lavender/purple tints |
| `mauve-soft` | #F0E4EA | restrained mauve |
| `accent` / `purple` | #7B6BA8 | muted purple |
| `accent-strong` / `purple-strong` | #5A4E80 | readable purple |
| `primary` / `olive-strong` | #4A6B52 | readable olive emphasis + actions |
| `olive` | #6F7B4F | olive accent |
| `olive-soft` | #DDE3C8 | olive tint |
| `mint` | #BFE3D0 | fresh mint accent + buttons |
| `mint-strong` | #8CC4A8 | restrained mint |
| `ink` | #26231F | deep charcoal |
| `ink-muted` / `graphite` | #5C554C / #3F3A34 | graphite + body emphasis |
| `ink-subtle` | #6E665C | captions |
| `mauve` | #B08A9E | decorative mauve |
| `border` / `border-strong` | ink alpha | pencil-ish light borders |
| `shadow-offset` | 3px 3px 0 ink-alpha | subtle offset shadows |

### Typography
Friendly, bold, contemporary sans-serif with slightly playful personality. **Outfit** is the main display + body typeface (Space Grotesk / Sora acceptable alternatives); **Caveat** only for small handwritten annotations, arrows, sketchbook notes. Short expressive headlines; selected words highlighted with irregular pencil / marker strokes. No fashion-editorial serif, thin elegant type, generic corporate type, excessive letter spacing, extremely oversized headlines, long formal marketing, all-handwritten text. Body stays highly readable; navigation labels, screenshots, technology logos, content alignment stay modern and precise. Logical heading hierarchy.

### Handmade pencil system
Reusable components: `PencilFrame`, `SketchCard`, `SketchButton`, `PencilHighlight`, `HandDrawnUnderline`, `SketchArrow`, `DoodleDecoration`, `SketchDivider`. Original SVG paths, irregular double strokes, graphite texture, subtle hatching, controlled imperfections. Handmade appearance in selected card frames, section dividers, underlines, arrows, small stars/sparkles, illustrations, text highlights, timeline connections, technical diagrams, small annotations. Do not simulate handmade styling with ordinary thick black CSS borders alone. Keep workmanship polished, not unfinished or messy.

### Navigation + hero (required direction)
Compact framed navigation; distinctive Amira wordmark; Home, About, Skills, Experience, Projects, Contact (+ Engineering / Lab as appropriate); responsive mobile; active indication; smooth anchors; pencil-highlight on active; keyboard access. Hero: balanced two-column; short intro "Hey, I'm Amira Yasser!"; headline "I build cool things for the web." with "for the web" highlighted; "Frontend Engineer"; concise supporting copy; compact outlined buttons ("See my work"; "Download CV" when available; optional Contact Me + configured socials); original artistic **croquis** illustration slot (young adult female software developer at a laptop, loose expressive graphite, hatching, minimal facial detail, contemporary, side-profile/three-quarter, unfinished sketch; not cartoon/anime/3D/stock/realistic photo/basic-shape character); handmade pencil frame; at most two handwritten notes. Do not create unattractive placeholder characters. Not full-screen; no enormous type; no long corporate copy.

### Frontend-engineering identity
Clear professional title; recognizable technology logos; actual production contributions; technical case studies; interactive components; programming-related sketches (browser, component trees, HTML/CSS/JS, UI state, API flows, technical diagrams). No fake terminals, meaningless code, floating logos, unrelated decoration.

### Motion
Calm, purposeful subtle interactions: pencil lines drawing on view; heading underlines; pencil highlights; gentle button press; offset-shadow transitions; small arrow motion; small star/sparkle reactions; smooth project cards; technology icon hover; smooth filtering; scroll reveals; pencil scroll progress; sketched back-to-top; optional page transitions. Signature `ScrollingProjectPreview`. Small interactions ~180–350ms; longer previews based on measured travel. No scroll hijacking, excessive parallax, constant motion, rotating cards, bouncing type, intrusive cursors, long loading, WebGL, 3D. Full `prefers-reduced-motion` support; content available without animation.

## Homepage + gallery requirements (preserve)
Mandatory homepage order (may refine but not remove): Navigation · Hero · Technology strip · About Me · Technical Skills · Professional Experience · Engineering Specializations · Featured Projects · Engineering Case Studies · Engineering Playground (when meaningful) · Education/Certifications (when verified) · Contact · Footer. Do not remove Skills or Experience. Full skills: Frontend; State Management & Data; Browser/Platform; Architecture & Tools; Platforms per spec + this redesign. No progress bars or invented proficiency. About heading "A little about me." Skills heading "My engineering toolkit." Technical Skills use a **hand-drawn motherboard** concept: accessible category tabs, sequential chip reveal, sketched circuit traces, recognizable logos; keep the separate technology strip. Experience heading "My journey so far." Experience cards in **reverse chronological order (Neoxero first)** beside a sticky, tilted, **hand-drawn graphite Snakes-and-Ladders-style ladder** (no wood colors, no 3D) climbed by a scroll-linked croquis figure with multiple poses; ladder reads earliest (bottom) → latest (top); no scroll hijacking; static ladder + figure at top under reduced motion. Cards: role/company/dates, one-line summary, 5–7 strong-verb impact bullets (no invented metrics/ownership), focus-area chips, stack row. Real employment info; conceptual milestones are not invented titles/dates. Specializations: Frontend Engineering; Advanced UI Engineering; Reusable Component Systems; Platform Integration & Debugging. Featured: heading "Things I've helped build."; 4–6 compact "software project file" cards (file tab with category + handwritten number, sketched browser window wrapping `ScrollingProjectPreview`, per-category accent via `PROJECT_CATEGORY_ACCENT`, tech labels; not e-commerce product cards); preview, name, category, concise description, one contribution, technologies, View Details, optional live/preview; responsive 3/2/1; View All Projects. Case studies heading "Behind the interface."; homepage shows 3–4 `featured` stories as an editorial, demo-first showcase (alternating two-column rows, demo inside a sketched software window, concise challenge/problem/contribution/tech/link) + link to all; demos are illustrative and must not misrepresent company work or mock AI output; preserve documented stories; Context / Problem / Constraints / My contribution / Solution overview / Relevant concepts / Trade-offs / Related projects; individual vs shared vs Tech Lead vs extended vs implemented explicit. Contact heading "Let's build something meaningful."; verified contact only. Playground heading "My little code lab."; only clearly marked planned / independently implemented demos; nothing AI-generated presented as Amira's work. 

Complete `/projects` inventory with filters All Projects · Zid Themes · Salla Themes · Web Applications · Shared Libraries · Legacy Products; curated ordering; draft/visibility controls; no removing verified projects. `/projects/[slug]`, `/engineering`, `/engineering/[slug]`, `/about`, `/contact`, `/lab`. **ScrollingProjectPreview** requirements unchanged (fixed viewport; measured travel; no overflow; reset; responsive; loading; keyboard + touch; reduced motion; separate from navigation; full-page screenshots when authorized; intentional sketch placeholder when missing; correct source labels; never fabricate screenshots). Project detail pages include overview, purpose, role, individual contributions, team context, technologies, screenshots when available, desktop/mobile, demos, challenges, **Behind the interface**, related stories, live/preview when configured, prev/next. E-commerce disclaimer + source labels. Content integrity + attribution rules below.

## Engineering and content rules
- Work in portfolio workspace only. Preserve verified source/content. Inspect before editing; never overwrite unrelated work. Preserve all documented professional content + project inventory; do not invent client metrics, customer counts, employment dates, education, certifications, contact details, project URLs, screenshots, achievements, technical ownership, performance, client identity; mark uncertain details for review; distinguish individual vs team contributions. No confidential/proprietary material. Assets require authorization. No fabricated contact submission.
- Keep typed centralized data, reusable components and tokens; no unnecessary global state or dependencies. Do not change stack gratuitously. Prefer Server Components where possible; client components only when needed. Strict TypeScript. App Router. No rewriting unrelated functionality. No hardcoding professional content throughout JSX. Monorepo-free.
- No fabricated URLs, screenshots, client outcomes, credentials, personal details or ownership. Keep private evidence and internal claims out of public bundles. Hide draft/hidden/unauthorized content from public routes, listings, generated params, sitemap. Local editorial preview allowed without shipping private content. Optional fields disappear cleanly. No private repository links or commit hashes in public bundles.
- Do not deploy, push, commit or access external company systems without explicit permission. Do not expose secrets. No copying proprietary code or designs into demos.
- Semantic HTML; CSS custom properties; reusable design tokens; optimized images + stable dimensions; lightweight SVG; CSS simple animation; meaningful alt; decorative SVG `aria-hidden`; no broken URLs/empty fake buttons. Responsive mobile-first; keyboard accessible; visible focus; contrast; reduced motion; no horizontal overflow. No unnecessary dependencies. Respect reference-license attribution where required.
- Media source labels: development-screenshot, production-screenshot, archived-preview, figma-design-reference, independent-recreation, placeholder (+ custom label). Figma references labeled original design reference — frontend implementation contribution; not implemented screenshots. Production captures labeled production screenshot — merchant configuration may vary. Customizable e-commerce disclaimer: live storefronts may differ due to merchant configuration/content changes, third-party extensions, subsequent updates, theme replacement; original design references vs implementation screenshots distinguished; no unrelated replacement themes.
- Run relevant existing checks; report real results. Do not claim success for checks not run, or claim visual validation when screenshot inspection was unavailable. Do not mark unfinished work complete. No test framework invention; use existing `npm run typecheck`, `npm run validate`, `npm run validate:content`, `npm run lint`, `npm run build`, tests if configured.

## Redesign phases
Use the same workspace sequentially. Complete stable intermediate states. Required execution model for this redesign:

### Phase A — Visual Foundation and Hero
Inspect existing architecture + reference; replace rejected colors/typography; establish handmade pencil system; navigation; hero; original/prepared croquis slot; reusable pencil components; validate actual visual direction if screenshots/browser available, otherwise report validation limits. No sacrificing required features silently. Update HANDOFF.md.

### Phase B — Homepage and Signature Features
About; full Skills; staircase Experience; Technology strip; Engineering Specializations; Featured Projects + ScrollingProjectPreview; Engineering highlights/case studies; Contact + Footer. Preserve ScrollingProjectPreview. Restore nothing at the cost of removing professional content.

### Phase C — Remaining Pages and Quality
Complete Projects Gallery; project details; Engineering case-study routes; Contact/About; Lab foundation; responsive refinement; accessibility; motion refinement; screenshot/desktop+mobile review if available; tests + production build. Update PROJECT_RULES.md + HANDOFF.md + CONTENT_GUIDE.md / CONTENT_TODO.md where accurate. Report actual results, missing assets, known issues, remaining work, next-agent instructions. No deployment/push without permission.

## Handoff
Maintain HANDOFF.md in repo root. Include current phase + status; completed features; important decisions; files created/modified; key interfaces/routes; commands actually run + results; known bugs/missing content/blockers; remaining tasks; precise next-agent instructions; modified files; visual decisions; validation results; missing assets. Keep concise + actionable. Token-efficient work; don't regenerate unchanged files or print complete sources. Preserve this rules file and the specification as shared reference documents.
