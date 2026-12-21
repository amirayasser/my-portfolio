# Amira Yasser — Portfolio V1

## Goal and scope
Redesign the existing Next.js portfolio into a polished, light-first, interactive professional portfolio for recruiters, technical interviewers and freelance clients. Implement now with the available content; missing media and URLs must not block development. Read PROJECT_RULES.md for the authoritative visual direction and phase boundaries. Preserve useful existing code. Do not deploy or push without permission.

## Profile
- Name: Amira Yasser
- Title: Frontend Engineer
- Experience: 2+ years of professional React experience (self-reported); targeting mid-level opportunities.
- Summary: Frontend engineer building and maintaining production e-commerce systems, reusable React components, interactive interfaces and data-driven applications. Experienced in platform integrations, complex UI implementation, legacy modernization and production debugging.
- Personal strengths: curious, collaborative, detail-oriented; participates in technical discussions, proposes solutions and investigates new platform features before integrating their behavior into React.
- Recognition (self-reported): recognized by team leadership in a meeting for being an early adopter of Twig-to-Jinja migration, working through early challenges and converting multiple difficult themes before the wider team. The lead designed the original migration strategy and converter. Do not claim an award, migration leadership or independent architecture ownership.
- Contact, CV, photo, employment dates, education and social URLs: preserve only confirmed existing values; otherwise leave unset. Do not invent.
- Suggested hero: “Thoughtful design. Purposeful code.” Supporting line: “I'm Amira Yasser, a Frontend Engineer building refined interfaces, reusable component systems, and reliable frontend experiences.” Use natural concise English. Do not describe her as a senior engineer or AI model engineer.

## Routes and experience
- `/`: editorial hero, selected work, engineering strengths, concise experience and contact CTA.
- `/projects`: all authorized projects; category filters for All Projects, Zid Themes, Salla Themes, Web Applications, Shared Libraries, Legacy Products. Large previews, title, category, one contribution, minimal technologies, detail link. Keep all projects in the content inventory rather than collapsing storefronts into one entry.
- `/projects/[slug]`: overview, role, individual contributions, team context, technical highlights, images/videos, optional preview/live links, related stories, next/previous navigation.
- `/engineering` and `/engineering/[slug]`: selected technical case studies, not a duplicate of the project gallery.
- `/about`, `/contact`: factual biography and available contact methods only.
- `/lab`: foundation for future independently rebuilt demos; hide unfinished demos and avoid presenting agent-generated code as Amira's independent work.
- Featured order (editable provisional choice): AI Shopping Assistant, Al Nassr, Al Qadsiah, Kail, Promate, Zeyada. Final order should account for real visual appeal, contribution depth, recognizable clients and available assets, not commit totals.

## Data architecture
Use centralized typed content (adapt to existing structure): profile, projects by category, engineering stories, skills and experience. Each project should support id, slug, title, category, platform, shortDescription, overview, role, individualContributions, teamContext, engineeringHighlights, technologies, relatedCaseStudies, featured, featuredOrder, displayOrder, publicationStatus, liveUrl, previewUrl, coverImage, fullPageImage, desktopImages, mobileImages, videos, imageSource, visibility, contentStatus. Separate public content from internal review notes. No private repository links or commit hashes in public bundles. Optional fields should disappear cleanly when absent. Draft/unauthorized projects must not appear on public routes, listings or sitemap; allow a local editorial preview without shipping private content. All names/assets require showcase permission before public release.

Image source values: development-screenshot, production-screenshot, archived-preview, figma-design-reference, independent-recreation, placeholder. Publication status: published, in-development, preview-available, archived, local-only, unknown. Default unknown unless confirmed. Publication status is separate from portfolio showcase authorization.

## Project inventory
All entries describe team projects, with candidate individual contributions based on audits and Amira's recollection. They are not independently verified by the portfolio builder. Keep claims editable and flag uncertain details for review. Never claim complete project ownership.

### Zid Themes
Common context: React 18, JavaScript, Vite, Tailwind/SCSS, Zid SDK, Twig/Jinja, Redux where applicable. Do not assume every technology is used in every feature.

| Project | Category / key contribution | Individual contribution candidates |
|---|---|---|
| Al Nassr | Sports / jersey customization extensions | Cart and MiniCart; conditional price visibility; add-to-cart fixes; responsive components; Jinja migration. Original jersey customizer was created by others; Amira adapted related patterns elsewhere. |
| Al Qadsiah | Sports / player showcase | All Players Banner, player category page, metafield-driven cards, size chart, adapted price slider, tag controls, migration. |
| Kail | Fashion / advanced visual UI | Animated hover button, two product card variants, Visit Us section, scroll-triggered logo, custom pagination, conditional product fields, responsive UI, migration. Do not claim GSAP ownership without confirmation. |
| Promate | E-commerce / rich inline search | Debounced product search, persistent history, categories, suggested keywords, brands showcase, configurable sections, mega menu and recursive category flattening. |
| Warazan | Lifestyle / interactive media | Reels viewer, full-screen responsive overlay, body scroll hook, autoplay fix, IntersectionObserver infinite scroll, header/navigation. |
| Rybal | Retail / interactive map | OpenLayers map, dual-handle price range slider, image zoom dialog, gallery, upsell sections, responsive cart. Library selection rationale unconfirmed. |
| Arasco | Commercial / configurable layouts | Product grid with contained/fluid and grid/slider options, row-by-row reveal, animated category border, offer countdown, product variable table. |
| El Dirah | Multi-store marketplace | Store listing, store-type filtering, cards, pagination, cross-store cart presentation, free shipping progress. |
| Lights | E-commerce / navigation | Header, mobile menu, barcode search UI integration, configurable news bar, category visibility, upsell, responsive improvements. |
| Turath | E-commerce / cart business logic | Bundle accordion, variant-aware stock display, product statistics refactor, cart fixes, loyalty redemption and progress indicator. |
| inin | Fashion / search and minicart | Product suggestions, persistent history, configurable search, desktop/mobile MiniCart, automatic opening, category variants, Storybook contributions. |
| Snoor | Boutique / configurable UI | Product card variants, product grid, services/features sections, animated button and slider fixes. |
| El Gaze3 | E-commerce / cart synchronization | Fetch/XHR interception to detect external cart mutations and refresh Redux state, payment-related integration, product fields/variants fixes, migration. |
| Levari | Fashion / variant behavior | Price-based variant sorting, default selection, product detail page, MiniCart, reviews/questions. |
| Matcha | Lifestyle / lazy rendering | IntersectionObserver section lazy rendering, media improvements, review pagination, iOS video modal and cart price fixes. |
| Elqarat | E-commerce / configurable layout | Product grid options, banner sizing, category layout options and localization fixes. |

### Salla Themes
Shared context: Twig + React/Vite client components alongside TypeScript/TanStack Start SSR using Twilight engine. The team owns underlying architecture, not Amira alone.
- **zeyada** — published according to Amira, not independently verified. Contributions: digital-product file information, product options, attachments/size guide, sessionStorage TTL caching for special offers, dependency compatibility fix, merchant settings, associated tests.
- **alasly** — preparing for publication according to Amira; do not claim approval. Contributions: Stories and YouTube/Instagram embeds, deferred iframe loading, offers client/SSR integration, Shop By Occasion/Brands, three-color merchant customization with CSS variables and tests, bundle product, settings schema.

### Web Applications
- **AI Shopping Assistant** — flagship. Embeddable storefront widget plus React admin/merchant dashboard. Amira's main production contribution is the Search Interceptor: native search input discovery, capture-phase keyboard handling, debounced product autocomplete, configurable CTA placement, results modal, RTL and settings UI. Dashboard contributions include analytics KPIs/charts, plans, users, support requests, DataTable row measurement/search/pagination and defensive rendering. Base Shadow DOM/portal infrastructure was delivered by another engineer; Amira independently implemented it as a learning task but did not push her version. AI search used mocks in the audited branch with real endpoint wiring behind a flag; product suggestions used a real API. Do not claim live AI search, backend/proxy ownership, LLM training or RAG. Technologies: React, TanStack Query, JavaScript, Shadow DOM, DOM events, Vite.
- **Next.js KPI Dashboard** — draft only. React/Next.js project substantially rewritten, shared manager Git identity prevents attribution. No detailed features or outcomes until Amira confirms them. Keep hidden publicly.

### Shared Libraries
- **Zid Template Kit** — reusable storefront foundation; contributions in configurable React sections, navigation, category layouts, search, product options, theme integration and Storybook. Do not claim original architecture.
- **Shared Core** — product field helpers (including date/time), conditional/required field behavior, product search/recommendations, mini-search, barcode integration, language/WhatsApp components, tests/docs. Distinguish shared from individual work.
- **Shared Store** — important technical story: Amira reports adapting requests and normalizing differing API responses so legacy Twig and modern Jinja storefronts could consume compatible shared data. Other contributions include cart maintenance, upload integration and analytics. Exact adapter design and scope need review; do not equate API normalization with normalized Redux entity state or claim original Redux architecture.
- **Shared UI** — minor export/maintenance contribution. Group with ecosystem; no major ownership claim.

### Legacy Products
- **Zeyada** — established commercial Zid theme; Amira performed technical maintenance, customer-requested changes, new features and migration assistance. Contributions: wishlist SDK compatibility and synchronization, optimistic removal, storage and CustomEvent communication; variant ID correction via Fetch/XHR interception; defensive CDN URL utility with tests; React Portals to preserve merchant-defined section ordering; post-build minification troubleshooting; loyalty integration. Original converter/strategy led by Tech Lead; Amira added a limited script-handling case and executed migration tasks. Approximately 600 historical purchases are user-reported, not independently verified: keep number out of public copy until confirmed/approved, never imply personal support of all customers.
- **OnePage** — migration execution from Twig to Jinja and post-migration stabilization. Original Twig repository is separate, so modern repo history is incomplete. Group with migration experience if no useful visual preview. No additional audit needed by default.

## Engineering case studies (initial editorial inventory)
Use concise context → problem → constraints → personal contribution → implementation overview → trade-offs → related projects. Publish only confirmed facts; speculative rationale, outcomes and unconfirmed details stay in editorial notes. Diagrams are explanatory, not original proprietary diagrams.
1. Third-party Search Interception (AI Assistant): native input integration, event capturing, selector placement, autocomplete, Shadow DOM integration and mock/API boundary.
2. External Cart Synchronization (El Gaze3): external mutations, Fetch/XHR detection, singleton guards, dispatch ref, Redux refresh; discuss global patch risks as considerations, not proof of a perfect fix.
3. Shared API Compatibility (Store): legacy/new request and response adaptation; consistent consumer interface, backward compatibility; exact mapping pending review.
4. Dynamic Product Configuration (Core, Kail, Al Nassr): conditional fields, variants, dynamic price/image behavior; team-created patterns versus adaptations.
5. Interactive Reels (Warazan): overlays, scroll lock, responsive UI, autoplay debugging.
6. Legacy Modernization (Zeyada, OnePage, other themes): converter-assisted migration, translation/schema changes, stabilization, early adoption recognition. No claim of converter ownership.
7. Production Debugging (Zeyada): variant SDK interception, wishlist synchronization, CDN double transformation, build-time mangling, section ordering with portals. Do not claim verified performance or deployment outcomes.
8. Client/SSR UI Integration (Salla): offers integration through lazy client chunks; merchant color CSS variables; team-owned SSR foundation.
9. Advanced UI Engineering: card variants, animations, navigation, configurable layouts and galleries.

## Skills and copy
Group skills without proficiency scores: React/JavaScript/TypeScript/Next.js; Redux Toolkit/TanStack Query/API integration; browser DOM/events/Shadow DOM/IntersectionObserver/storage/Fetch/XHR; CSS/Tailwind/SCSS/responsive/RTL/animation; Vite/Web Components/Git/Storybook/Twig/Jinja/TanStack Start; debugging/compatibility/testing exposure. These are professional exposure and contribution areas, not a claim of mastery. Avoid internal anxieties, AI dependence or unsupported seniority in public copy. Independent lab work will be added later by Amira.

## Media and signature interaction
Implement reusable ScrollingProjectPreview: fixed-height viewport, full-page image scaled to width, starts at top, smooth vertical translation on hover to actual bottom, no blank gap, smooth reset, responsive measurement, keyboard/touch explicit preview control independent of detail navigation, reduced-motion alternative (manual viewing or static top), lazy loading, stable dimensions. Do not fabricate client screenshots. Use quiet labeled placeholders where missing. Optional neutral sample only in lab, explicitly a demo.

Use public/projects/<category>/<slug>/ for approved assets, e.g. home-full.webp, desktop.webp, mobile.webp, feature-demo.mp4. Use only authorized client names/designs/logos/screenshots. Figma images must be clearly labeled as design references, not implemented screenshots. Live links must not be presented as proof of work if the merchant replaced the theme.

Reusable note: “These projects were developed as customizable e-commerce themes. Live storefronts may differ from the original implementation due to merchant configurations, content updates, third-party extensions, subsequent development, or theme replacements. Previews may include original design references, development screenshots, or production captures. Individual engineering contributions are documented on each project page.”

## Technical requirements and completion
Preserve existing Next.js/TypeScript architecture where useful; prefer App Router, strict types, Tailwind/design tokens, semantic HTML, server components by default, CSS transitions and limited Motion where useful. Avoid gratuitous dependencies. No backend needed. Vercel-compatible build; no deployment yet. Responsive and RTL-aware where applicable, keyboard/focus/contrast/reduced motion, image optimization, no broken URLs, no fake contact submission. Metadata per route, sitemap/robots, editable canonical domain; omit unknown URLs and private/draft entries. Add focused tests for filtering, ordering, lookup, draft visibility, optional links, media labels, preview travel calculation where appropriate to existing test setup. Run lint, type checks, tests and build; report actual results and blockers. Inspect desktop/mobile screenshots if tooling is available. Document setup and content editing in README.md, CONTENT_GUIDE.md and CONTENT_TODO.md. Follow phase assignments in PROJECT_RULES.md; do not attempt all phases in one limited session.
