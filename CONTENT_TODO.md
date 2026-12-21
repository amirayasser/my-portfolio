# Content TODO

Items that must be confirmed before public release. Do not invent values.

## Authorization and publishing

- [ ] Confirm showcase authorization for project names and copy. `showcaseAuthorized` is currently `true` for the documented inventory except the draft KPI dashboard; verify this assumption.
- [ ] Confirm which projects may be public at launch and which stay `draft` or `hidden`.
- [ ] Confirm `publicationStatus` for Zid themes currently marked `unknown`.
- [ ] Confirm zeyada's published status independently; currently reported by Amira only.
- [ ] Confirm alasly is not yet approved. It is marked `in-development`.
- [ ] Keep the Next.js KPI Dashboard hidden until attribution and features are confirmed.
- [ ] Approve or remove the Zeyada historical purchase figure; it stays out of public copy until confirmed.

## Media and links

- [ ] Add authorized cover/full-page/desktop/mobile images under `public/projects/<category>/<slug>/`.
- [ ] Update each project's `imageSource` from `placeholder` when real assets are added.
- [ ] Add `liveUrl`, `previewUrl`, or `figmaUrl` only when confirmed and appropriate.
- [ ] Label any Figma asset as a design reference, not an implemented screenshot.
- [ ] Add feature videos only with permission.

## Profile and contact

- [ ] Confirm whether the existing email `amirayasser402@gmail.com` should remain public.
- [ ] Add GitHub/LinkedIn/CV URLs only when confirmed. Current `socials` is intentionally empty.
- [ ] Set `siteConfig.canonicalUrl` when the production domain is confirmed.
- [ ] Confirm availability wording.

## Copy review

- [ ] Review all project contributions against `src/content/internal/review-notes.ts`.
- [ ] Confirm Kail animation implementation before naming GSAP or another library.
- [ ] Confirm Rybal library selection rationale.
- [ ] Confirm Shared Store adapter scope and response-mapping details.
- [ ] Confirm El Gaze3 payment integration scope.
- [ ] Keep the Shared API Compatibility engineering story in draft until reviewed.
- [ ] Confirm the exact wording of the Twig-to-Jinja recognition; do not imply an award or migration leadership.

## Editorial decisions

- [ ] Approve the final featured order: AI Shopping Assistant, Al Nassr, Al Qadsiah, Kail, Promate, Zeyada.
- [ ] Decide whether Shared UI should appear in the public gallery or stay grouped with the ecosystem.
- [ ] Decide whether OnePage needs its own visual preview or should remain grouped with migration experience.

## Redesign assets

- [ ] Supply an original artistic croquis drawing (WebP / PNG / SVG) of a young adult female software developer at a laptop for `public/illustrations/croquis-frontend-engineer.webp`; `CroquisIllustration` will use it automatically.
- [ ] Supply official permitted Twig + Zid logo assets; currently original letterforms are used.
- [ ] Add verified Education / Certifications only when confirmed.
- [ ] Add independently implemented Engineering Playground demos; currently planned-only on `/lab`.

## Later phases

- [x] Redesign navigation, footer, typography, palette, hero, featured work, engineering strengths, contact, skills, staircase experience, technology strip, case studies, gallery, project details, engineering routes, about/contact/lab.
- [x] Replace legacy `src/data` homepage sources with `src/content` for public pages; unused legacy sources retained only as history.
- [x] Build filterable gallery + ScrollingProjectPreview; verified scroll travel, keyboard/touch control, reduced-motion alternative, placeholder/missing media.
- [x] Build dynamic project + engineering detail routes.
- [x] Update PROJECT_RULES / CONTENT_GUIDE / HANDOFF; full available QA run. Screenshot inspection + real authorized assets remain open above.
