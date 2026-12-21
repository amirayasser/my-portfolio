export const PROJECT_CATEGORIES = [
  "zid-themes",
  "salla-themes",
  "web-applications",
  "shared-libraries",
  "developer-tools",
  "legacy-products",
] as const

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]

export type ProjectFilterId = "all" | ProjectCategory

export const PROJECT_CATEGORY_META: Record<
  ProjectCategory,
  { label: string; description: string; displayOrder: number }
> = {
  "zid-themes": {
    label: "Zid Themes",
    description:
      "Customizable Zid storefront themes built with React, Zid SDK and Twig/Jinja migration work.",
    displayOrder: 10,
  },
  "salla-themes": {
    label: "Salla Themes",
    description:
      "Salla themes using Twig with React/Vite client components and TypeScript/TanStack Start SSR.",
    displayOrder: 20,
  },
  "web-applications": {
    label: "Web Applications",
    description:
      "Embeddable widgets, merchant dashboards and application interfaces.",
    displayOrder: 30,
  },
  "shared-libraries": {
    label: "Shared Libraries",
    description:
      "Reusable packages and helpers shared across the Zid storefront ecosystem.",
    displayOrder: 40,
  },
  "developer-tools": {
    label: "Developer Tools",
    description:
      "Developer-facing tools and extensions built to improve day-to-day workflows.",
    displayOrder: 50,
  },
  "legacy-products": {
    label: "Legacy Products",
    description:
      "Established products maintained, modernized and stabilized over time.",
    displayOrder: 60,
  },
}

/** Per-category colored-paper accent used on project cards. */
export const PROJECT_CATEGORY_ACCENT: Record<ProjectCategory, string> = {
  "zid-themes": "var(--ql-mint)",
  "salla-themes": "var(--ql-lavender)",
  "web-applications": "var(--ql-olive-soft)",
  "shared-libraries": "var(--ql-mauve-soft)",
  "developer-tools": "var(--ql-mint)",
  "legacy-products": "var(--ql-purple-soft)",
}

const PROJECT_ACCENT_PALETTE = [
  "var(--ql-mint)",
  "var(--ql-lavender)",
  "var(--ql-olive-soft)",
  "var(--ql-mauve-soft)",
  "var(--ql-purple-soft)",
] as const

export function getProjectDomains(
  project: Pick<Project, "domain" | "category" | "title" | "shortDescription">,
): string[] {
  if (Array.isArray(project.domain)) return project.domain
  if (project.domain) return [project.domain]
  const text = `${project.title} ${project.shortDescription}`.toLowerCase()
  if (text.includes("coffee") || text.includes("roast") || text.includes("matcha")) return ["Food & Beverage"]
  if (text.includes("fashion") || text.includes("apparel") || text.includes("abaya")) return ["Fashion"]
  if (text.includes("electronic") || text.includes("gadget") || text.includes("smart")) return ["Electronics"]
  if (text.includes("sport") || text.includes("jersey") || text.includes("club")) return ["Sports"]
  if (text.includes("food") || text.includes("sweet") || text.includes("bakery") || text.includes("cafe")) return ["Food & Dining"]
  if (text.includes("perfume") || text.includes("fragrance") || text.includes("beauty")) return ["Beauty & Fragrance"]
  if (text.includes("jewelry") || text.includes("watch")) return ["Jewelry & Accessories"]
  return [PROJECT_CATEGORY_META[project.category].label]
}

export function getProjectDomain(
  project: Pick<Project, "domain" | "category" | "title" | "shortDescription">,
): string {
  return getProjectDomains(project).join(" · ")
}

export function getProjectAccent(
  project: Pick<Project, "slug" | "category" | "accentColor">,
): string {
  if (project.accentColor) return project.accentColor
  let hash = 0
  for (let i = 0; i < project.slug.length; i += 1) {
    hash = (hash * 31 + project.slug.charCodeAt(i)) >>> 0
  }
  return PROJECT_ACCENT_PALETTE[hash % PROJECT_ACCENT_PALETTE.length]
}

export const PROJECT_FILTERS: { id: ProjectFilterId; label: string }[] = [
  { id: "all", label: "All Projects" },
  ...PROJECT_CATEGORIES.map((category) => ({
    id: category,
    label: PROJECT_CATEGORY_META[category].label,
  })),
]

export type PublicationStatus =
  | "published"
  | "in-development"
  | "preview-available"
  | "archived"
  | "local-only"
  | "unknown"

const PUBLICATION_STATUS_LABELS: Record<PublicationStatus, string> = {
  published: "Published",
  "in-development": "In Development",
  "preview-available": "Preview Available",
  archived: "Archived",
  "local-only": "Local Only",
  unknown: "Unknown",
}

export function formatPublicationStatus(status: PublicationStatus): string {
  return PUBLICATION_STATUS_LABELS[status] ?? status
}

export type Visibility = "public" | "draft" | "hidden"

export type ContentStatus = "confirmed" | "needs-review" | "unverified"

export type ImageSource =
  | "development-screenshot"
  | "production-screenshot"
  | "archived-preview"
  | "figma-design-reference"
  | "independent-recreation"
  | "extension-icon"
  | "placeholder"

export interface ProjectMedia {
  src: string
  alt: string
  width?: number
  height?: number
  label?: string
}

/**
 * Explicit desktop + mobile screenshot pairing for the device showcase
 * composition on project detail pages. Both images must belong to the same
 * project (ideally the same page). Omit when no verified pair exists; the
 * detail page then falls back to the standard screenshot gallery.
 */
export interface ProjectShowcasePair {
  desktop?: ProjectMedia
  mobile?: ProjectMedia
}

export type ProjectGallerySection =
  | {
      kind: "feature"
      title: string
      description?: string
      items: Array<{
        media: ProjectMedia
        title: string
        description?: string
      }>
    }
  | {
      kind: "comparison"
      title: string
      description?: string
      states: Array<{
        media: ProjectMedia
        stateLabel: string
        description?: string
      }>
    }
  | {
      kind: "pages"
      title: string
      description?: string
      items: ProjectMedia[]
    }
  | {
      kind: "long-page"
      title: string
      description?: string
      media: ProjectMedia
    }
  | {
      kind: "secondary"
      title: string
      description?: string
      items: ProjectMedia[]
    }

export interface ProjectVideo {
  src: string
  title?: string
  poster?: string
  caption?: string
}

export interface ProjectTechnicalChallenge {
  title: string
  challenge: string
  approach: string
}

export interface EngineeringDecision {
  title: string
  decision: string
  rationale?: string
  tradeoff?: string
}

export interface Project {
  id: string
  slug: string
  title: string
  category: ProjectCategory
  platform: string
  shortDescription: string
  overview: string
  role: string
  individualContributions: string[]
  contributionSections?: Array<{
    title: string
    items: string[]
  }>
  teamContext: string
  engineeringHighlights: string[]
  featuredFunctionality?: string[]
  /** Short feature tags for the showcase info card; falls back to technologies. */
  showcaseTags?: string[]
  technicalChallenges?: ProjectTechnicalChallenge[]
  businessContext?: string
  engineeringDecisions?: EngineeringDecision[]
  technologies: string[]
  relatedCaseStudies: string[]
  featured: boolean
  featuredOrder?: number
  displayOrder: number
  publicationStatus: PublicationStatus
  contentStatus: ContentStatus
  showcaseAuthorized: boolean
  /** When true, omit screenshot/placeholder preview frames on cards and detail hero. */
  textOnly?: boolean
  visibility: Visibility
  liveUrl?: string
  previewUrl?: string
  figmaUrl?: string
  /** Optional list of live merchant stores using this commercial theme. */
  clientStores?: Array<{
    name: string
    url: string
    domain?: string
  }>
  coverImage?: ProjectMedia
  fullPageImage?: ProjectMedia
  desktopImages?: ProjectMedia[]
  mobileImages?: ProjectMedia[]
  showcasePair?: ProjectShowcasePair
  gallerySections?: ProjectGallerySection[]
  videos?: ProjectVideo[]
  imageSource: ImageSource
  /** Optional industry/domain label(s) (e.g. "Sports", ["Beauty", "Fashion"]). */
  domain?: string | string[]
  /** Optional CSS color/var override for this project's Neobrutalism accent surface and shadow. */
  accentColor?: string
}

export type ShowcaseDemoType =
  | "video"
  | "interactive"
  | "animated-svg"
  | "before-after"
  | "screenshot"
  | "pending"

export interface ShowcaseDemo {
  type: ShowcaseDemoType
  videoSrc?: string
  posterSrc?: string
  screenshotSrc?: string
  caption?: string
  altText?: string
}

export interface EngineeringStory {
  id: string
  slug: string
  title: string
  summary: string
  context: string
  problem: string
  constraints: string[]
  personalContribution: string[]
  implementationOverview: string[]
  tradeoffs: string[]
  relatedProjects: string[]
  technologies: string[]
  visibility: Visibility
  contentStatus: ContentStatus
  displayOrder: number
  featured: boolean
  demo?: ShowcaseDemo
}

export interface ContactChannel {
  label: string
  url: string
}

export interface ProfileContact {
  email?: string
  cvUrl?: string
  location?: string
  socials: ContactChannel[]
}

export interface ProfileHero {
  headline: string
  supportingLine: string
  primaryCta: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
}

export interface Profile {
  name: string
  title: string
  experienceSummary: string
  summary: string
  strengths: string[]
  recognition: string
  availability?: string
  hero: ProfileHero
  contact: ProfileContact
}

export interface ExperienceEntry {
  id: string
  company: string
  role: string
  location?: string
  period: string
  type: string
  summary: string
  /** Concise impact bullets, most important first (aim for 5–7). */
  contributions: string[]
  /** Short capability chips for quick scanning; must reflect documented work. */
  focusAreas?: string[]
  skills: string[]
}

export interface SkillGroup {
  id: string
  label: string
  description?: string
  skills: string[]
}

export interface SiteConfig {
  name: string
  title: string
  description: string
  canonicalUrl: string
  routes: {
    home: string
    projects: string
    engineering: string
    about: string
    contact: string
    lab: string
  }
}
