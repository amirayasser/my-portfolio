import {
  PROJECT_CATEGORY_META,
  PROJECT_FILTERS,
  type Project,
  type ProjectCategory,
  type ProjectFilterId,
} from "../types"
import { zidThemeProjects } from "./zid-themes"
import { sallaThemeProjects } from "./salla-themes"
import { webApplicationProjects } from "./web-applications"
import { sharedLibraryProjects } from "./shared-libraries"
import { developerToolProjects } from "./developer-tools"
import { legacyProductProjects } from "./legacy-products"

export const allProjects: Project[] = [
  ...zidThemeProjects,
  ...sallaThemeProjects,
  ...webApplicationProjects,
  ...sharedLibraryProjects,
  ...developerToolProjects,
  ...legacyProductProjects,
]

export const projectsByCategory: Record<ProjectCategory, Project[]> = {
  "zid-themes": zidThemeProjects,
  "salla-themes": sallaThemeProjects,
  "web-applications": webApplicationProjects,
  "shared-libraries": sharedLibraryProjects,
  "developer-tools": developerToolProjects,
  "legacy-products": legacyProductProjects,
}

export function isPublicProject(project: Project): boolean {
  return project.visibility === "public" && project.showcaseAuthorized
}

export function sortProjects(projects: Project[]): Project[] {
  return [...projects].sort((a, b) => {
    const categoryDifference =
      PROJECT_CATEGORY_META[a.category].displayOrder -
      PROJECT_CATEGORY_META[b.category].displayOrder
    if (categoryDifference !== 0) return categoryDifference

    const orderDifference = a.displayOrder - b.displayOrder
    if (orderDifference !== 0) return orderDifference

    return a.title.localeCompare(b.title)
  })
}

export function getPublicProjects(): Project[] {
  return sortProjects(allProjects.filter(isPublicProject))
}

export function getEditorialProjects(): Project[] {
  return sortProjects(allProjects.filter((project) => project.visibility !== "hidden"))
}

export function getProjectsByCategory(
  category: ProjectFilterId,
  options: { includeUnlisted?: boolean } = {}
): Project[] {
  const source = options.includeUnlisted ? allProjects : getPublicProjects()
  const filtered =
    category === "all"
      ? source
      : source.filter((project) => project.category === category)
  return sortProjects(filtered)
}

export function getProjectBySlug(
  slug: string,
  options: { includeUnlisted?: boolean } = {}
): Project | undefined {
  const source = options.includeUnlisted ? allProjects : getPublicProjects()
  return source.find((project) => project.slug === slug)
}

export function getFeaturedProjects(
  options: { limit?: number; includeUnlisted?: boolean } = {}
): Project[] {
  const source = (
    options.includeUnlisted ? allProjects : getPublicProjects()
  ).filter((project) => project.featured)

  const sorted = source.sort((a, b) => {
    const featuredDifference =
      (a.featuredOrder ?? Number.MAX_SAFE_INTEGER) -
      (b.featuredOrder ?? Number.MAX_SAFE_INTEGER)
    if (featuredDifference !== 0) return featuredDifference
    return a.displayOrder - b.displayOrder
  })

  return typeof options.limit === "number"
    ? sorted.slice(0, options.limit)
    : sorted
}

export function getAdjacentProjects(
  slug: string,
  options: { includeUnlisted?: boolean } = {}
): { previous?: Project; next?: Project } {
  const project = getProjectBySlug(slug, options)
  if (!project) return {}

  const source = options.includeUnlisted ? allProjects : getPublicProjects()
  const categoryProjects = sortProjects(
    source.filter((candidate) => candidate.category === project.category)
  )
  const index = categoryProjects.findIndex((candidate) => candidate.slug === slug)

  return {
    previous: index > 0 ? categoryProjects[index - 1] : undefined,
    next:
      index >= 0 && index < categoryProjects.length - 1
        ? categoryProjects[index + 1]
        : undefined,
  }
}

export function getRelatedProjects(
  project: Project,
  options: { limit?: number; includeUnlisted?: boolean } = {}
): Project[] {
  const source = options.includeUnlisted ? allProjects : getPublicProjects()
  const related = sortProjects(
    source.filter(
      (candidate) =>
        candidate.category === project.category &&
        candidate.slug !== project.slug
    )
  )
  return typeof options.limit === "number"
    ? related.slice(0, options.limit)
    : related
}

export function getProjectCounts(
  options: { includeUnlisted?: boolean } = {}
): Record<ProjectFilterId, number> {
  const counts = {} as Record<ProjectFilterId, number>
  for (const filter of PROJECT_FILTERS) {
    counts[filter.id] = getProjectsByCategory(filter.id, options).length
  }
  return counts
}

export function getProjectFiltersWithCounts(
  options: { includeUnlisted?: boolean } = {}
) {
  return PROJECT_FILTERS.map((filter) => ({
    ...filter,
    count: getProjectsByCategory(filter.id, options).length,
  }))
}
