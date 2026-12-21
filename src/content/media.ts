import type { ProjectCategory } from "./types"

export const PROJECT_ASSET_ROOT = "/projects"

/** Concise note for customizable e-commerce storefronts. */
export const ECOMMERCE_STOREFRONT_DISCLAIMER =
  "These projects were developed as customizable e-commerce themes. Live storefronts may differ from the original implementation due to merchant configurations, content updates, third-party extensions, subsequent development, or theme replacements. Previews may include original design references, development screenshots, or production captures. Individual engineering contributions are documented on each project page."

export const PROJECT_MEDIA_FILENAMES = {
  cover: "cover.webp",
  fullPage: "home-full.webp",
  desktop: "desktop.webp",
  mobile: "mobile.webp",
  video: "feature-demo.mp4",
} as const

export function getProjectAssetDirectory(
  category: ProjectCategory,
  slug: string
): string {
  return `${PROJECT_ASSET_ROOT}/${category}/${slug}`
}

export function getProjectAssetPath(
  category: ProjectCategory,
  slug: string,
  fileName: string
): string {
  return `${getProjectAssetDirectory(category, slug)}/${fileName}`
}
