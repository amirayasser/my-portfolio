# Internal Review Notes

This directory holds editorial review notes that are not part of the public content bundle.

Rules:

- Do not import anything from `src/content/internal` into client components, public routes, sitemap generation, or metadata.
- These notes exist so future agents and Amira can review uncertain claims before publication.
- Public content lives in `src/content` and must remain free of speculation, private evidence, and unconfirmed outcomes.

`review-notes.ts` maps project and engineering-story slugs to review prompts derived from `PORTFOLIO_SPEC.md`.
