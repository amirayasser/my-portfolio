# Project Assets

Approved project media lives under `public/projects/` using this structure:

```
public/projects/<category>/<slug>/
```

Categories:

- `zid-themes`
- `salla-themes`
- `web-applications`
- `shared-libraries`
- `legacy-products`

Standard file names:

| File | Purpose |
|---|---|
| `cover.webp` | Card / listing cover image |
| `home-full.webp` | Full-page screenshot for ScrollingProjectPreview |
| `desktop.webp` | Desktop viewport capture |
| `mobile.webp` | Mobile viewport capture |
| `feature-demo.mp4` | Short feature video |

Rules:

- Only add assets that Amira has permission to showcase publicly.
- Never fabricate client screenshots, logos, or URLs.
- Figma images must be labeled as design references, not implemented screenshots.
- Keep live URLs separate from preview URLs and do not imply a live storefront is proof of the original implementation.
- Use `placeholder` as the `imageSource` until an authorized asset exists.
- Use `getProjectAssetPath()` from `src/content/media.ts` to build paths consistently.
- When an asset is added, update the project's `imageSource`, `coverImage`, `fullPageImage`, `desktopImages`, `mobileImages`, or `videos` fields in `src/content/projects/`.
- Do not create one folder per project ahead of approved assets; create it when the first authorized file is added.

Category and slug values must match `src/content/types.ts` and the project entries in `src/content/projects/`.
