const path = require("node:path")

const content = require(path.resolve(
  __dirname,
  "..",
  ".content-build",
  "index.js"
))

const {
  allProjects,
  engineeringStories,
  getEditorialProjects,
  getEngineeringStoryBySlug,
  getFeaturedProjects,
  getProjectAssetPath,
  getProjectBySlug,
  getProjectFiltersWithCounts,
  getPublicEngineeringStories,
  getPublicProjects,
  PROJECT_CATEGORIES,
  PROJECT_CATEGORY_META,
  profile,
  siteConfig,
} = content

const errors = []
const warnings = []

function fail(message) {
  errors.push(message)
}

function warn(message) {
  warnings.push(message)
}

function check(condition, message) {
  if (!condition) fail(message)
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0
}

function isValidUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === "http:" || url.protocol === "https:"
  } catch {
    return false
  }
}

const validVisibility = new Set(["public", "draft", "hidden"])
const validPublication = new Set([
  "published",
  "in-development",
  "preview-available",
  "archived",
  "local-only",
  "unknown",
])
const validContentStatus = new Set(["confirmed", "needs-review", "unverified"])
const validImageSource = new Set([
  "development-screenshot",
  "production-screenshot",
  "archived-preview",
  "figma-design-reference",
  "independent-recreation",
  "extension-icon",
  "placeholder",
])

const expectedCategoryCounts = {
  "zid-themes": 16,
  "salla-themes": 2,
  "web-applications": 2,
  "shared-libraries": 4,
  "developer-tools": 1,
  "legacy-products": 2,
}

check(allProjects.length === 27, `Expected 27 projects, found ${allProjects.length}`)

for (const category of PROJECT_CATEGORIES) {
  const count = allProjects.filter((project) => project.category === category).length
  check(
    count === expectedCategoryCounts[category],
    `Expected ${expectedCategoryCounts[category]} ${category} projects, found ${count}`
  )
  check(Boolean(PROJECT_CATEGORY_META[category]), `Missing category metadata for ${category}`)
}

const ids = new Set()
const slugs = new Set()
const displayOrders = new Map()

for (const project of allProjects) {
  check(isNonEmptyString(project.id), `Project is missing an id: ${project.slug}`)
  check(isNonEmptyString(project.slug), `Project ${project.id} is missing a slug`)
  check(isNonEmptyString(project.title), `Project ${project.slug} is missing a title`)
  check(
    isNonEmptyString(project.shortDescription),
    `Project ${project.slug} is missing a shortDescription`
  )
  check(isNonEmptyString(project.overview), `Project ${project.slug} is missing an overview`)
  check(isNonEmptyString(project.role), `Project ${project.slug} is missing a role`)
  check(
    isNonEmptyString(project.teamContext),
    `Project ${project.slug} is missing teamContext`
  )
  check(
    PROJECT_CATEGORIES.includes(project.category),
    `Project ${project.slug} has an invalid category: ${project.category}`
  )
  check(
    validVisibility.has(project.visibility),
    `Project ${project.slug} has invalid visibility: ${project.visibility}`
  )
  check(
    validPublication.has(project.publicationStatus),
    `Project ${project.slug} has invalid publicationStatus: ${project.publicationStatus}`
  )
  check(
    validContentStatus.has(project.contentStatus),
    `Project ${project.slug} has invalid contentStatus: ${project.contentStatus}`
  )
  check(
    validImageSource.has(project.imageSource),
    `Project ${project.slug} has invalid imageSource: ${project.imageSource}`
  )
  check(
    typeof project.showcaseAuthorized === "boolean",
    `Project ${project.slug} must define showcaseAuthorized`
  )

  if (ids.has(project.id)) fail(`Duplicate project id: ${project.id}`)
  ids.add(project.id)

  if (slugs.has(project.slug)) fail(`Duplicate project slug: ${project.slug}`)
  slugs.add(project.slug)

  const orderKey = `${project.category}:${project.displayOrder}`
  if (displayOrders.has(orderKey)) {
    fail(
      `Duplicate displayOrder ${project.displayOrder} in ${project.category}: ${displayOrders.get(orderKey)} and ${project.slug}`
    )
  }
  displayOrders.set(orderKey, project.slug)

  if (project.visibility === "public" && !project.showcaseAuthorized) {
    fail(`Project ${project.slug} is public but not showcaseAuthorized`)
  }

  if (project.featured) {
    check(
      typeof project.featuredOrder === "number",
      `Featured project ${project.slug} is missing featuredOrder`
    )
  }

  for (const [key, value] of Object.entries({
    liveUrl: project.liveUrl,
    previewUrl: project.previewUrl,
    figmaUrl: project.figmaUrl,
  })) {
    if (value !== undefined) {
      check(isValidUrl(value), `Project ${project.slug} has an invalid ${key}: ${value}`)
      check(
        !/^https?:\/\/(www\.)?(github|linkedin)\.com\/?$/i.test(value),
        `Project ${project.slug} uses a placeholder URL for ${key}`
      )
    }
  }

  for (const mediaKey of ["coverImage", "fullPageImage"]) {
    const media = project[mediaKey]
    if (media) {
      check(isNonEmptyString(media.src), `Project ${project.slug} ${mediaKey} is missing src`)
      check(isNonEmptyString(media.alt), `Project ${project.slug} ${mediaKey} is missing alt`)
    }
  }

  for (const mediaKey of ["desktopImages", "mobileImages"]) {
    const mediaList = project[mediaKey] || []
    for (const [index, media] of mediaList.entries()) {
      check(
        isNonEmptyString(media.src),
        `Project ${project.slug} ${mediaKey}[${index}] is missing src`
      )
      check(
        isNonEmptyString(media.alt),
        `Project ${project.slug} ${mediaKey}[${index}] is missing alt`
      )
    }
  }

  for (const [index, video] of (project.videos || []).entries()) {
    check(
      isNonEmptyString(video.src),
      `Project ${project.slug} videos[${index}] is missing src`
    )
  }

  if (project.visibility === "public" && project.individualContributions.length === 0) {
    fail(`Public project ${project.slug} has no individual contributions`)
  }

  if (project.imageSource === "placeholder") {
    const hasMedia =
      Boolean(project.coverImage) ||
      Boolean(project.fullPageImage) ||
      (project.desktopImages || []).length > 0 ||
      (project.mobileImages || []).length > 0 ||
      (project.videos || []).length > 0
    if (hasMedia) {
      warn(
        `Project ${project.slug} has media but imageSource is placeholder; update imageSource`
      )
    }
  }
}

const featured = getFeaturedProjects({ includeUnlisted: true })
check(featured.length === 6, `Expected 6 featured projects, found ${featured.length}`)
const featuredOrders = new Set()
for (const project of featured) {
  check(
    !featuredOrders.has(project.featuredOrder),
    `Duplicate featuredOrder: ${project.featuredOrder}`
  )
  featuredOrders.add(project.featuredOrder)
}

const expectedFeaturedOrder = [
  "ai-shopping-assistant",
  "al-nassr",
  "al-qadsiah",
  "kail",
  "promate",
  "zid-zeyada",
]
check(
  JSON.stringify(featured.map((project) => project.slug)) ===
    JSON.stringify(expectedFeaturedOrder),
  `Featured order mismatch: ${featured.map((project) => project.slug).join(", ")}`
)

const publicProjects = getPublicProjects()
check(publicProjects.length === 26, `Expected 26 public projects, found ${publicProjects.length}`)
check(
  publicProjects.every(
    (project) => project.visibility === "public" && project.showcaseAuthorized
  ),
  "getPublicProjects returned an unlisted or unauthorized project"
)
check(
  !publicProjects.some((project) => project.slug === "nextjs-kpi-dashboard"),
  "Draft KPI dashboard leaked into public projects"
)
check(
  getProjectBySlug("nextjs-kpi-dashboard") === undefined,
  "Draft KPI dashboard is retrievable by slug without includeUnlisted"
)
check(
  Boolean(getProjectBySlug("nextjs-kpi-dashboard", { includeUnlisted: true })),
  "Draft KPI dashboard is missing from editorial lookup"
)
check(
  getEditorialProjects().some((project) => project.slug === "nextjs-kpi-dashboard"),
  "Draft KPI dashboard is missing from editorial projects"
)
for (const project of allProjects) {
  if (project.visibility === "public" && project.showcaseAuthorized) {
    check(
      Boolean(getProjectBySlug(project.slug)),
      `Project ${project.slug} is not retrievable by public slug`
    )
  }
  check(
    Boolean(getProjectBySlug(project.slug, { includeUnlisted: true })),
    `Project ${project.slug} is not retrievable by editorial slug`
  )
}

const storySlugs = new Set(engineeringStories.map((story) => story.slug))
const projectSlugs = new Set(allProjects.map((project) => project.slug))

for (const project of allProjects) {
  for (const storySlug of project.relatedCaseStudies) {
    check(
      storySlugs.has(storySlug),
      `Project ${project.slug} references unknown case study: ${storySlug}`
    )
  }
}

for (const story of engineeringStories) {
  check(isNonEmptyString(story.id), `Story is missing an id: ${story.slug}`)
  check(isNonEmptyString(story.slug), `Story ${story.id} is missing a slug`)
  check(isNonEmptyString(story.title), `Story ${story.slug} is missing a title`)
  check(isNonEmptyString(story.summary), `Story ${story.slug} is missing a summary`)
  check(isNonEmptyString(story.context), `Story ${story.slug} is missing context`)
  check(isNonEmptyString(story.problem), `Story ${story.slug} is missing a problem`)
  check(
    validVisibility.has(story.visibility),
    `Story ${story.slug} has invalid visibility: ${story.visibility}`
  )
  check(
    validContentStatus.has(story.contentStatus),
    `Story ${story.slug} has invalid contentStatus: ${story.contentStatus}`
  )
  check(
    story.personalContribution.length > 0,
    `Story ${story.slug} has no personal contribution`
  )
  for (const projectSlug of story.relatedProjects) {
    check(
      projectSlugs.has(projectSlug),
      `Story ${story.slug} references unknown project: ${projectSlug}`
    )
  }
}

const publicStories = getPublicEngineeringStories()
check(
  !publicStories.some((story) => story.slug === "shared-api-compatibility"),
  "Draft shared API story leaked into public stories"
)
check(
  getEngineeringStoryBySlug("shared-api-compatibility") === undefined,
  "Draft shared API story is retrievable without includeUnlisted"
)
check(
  Boolean(getEngineeringStoryBySlug("shared-api-compatibility", { includeUnlisted: true })),
  "Draft shared API story is missing from editorial lookup"
)

const filterCounts = getProjectFiltersWithCounts()
const allFilter = filterCounts.find((filter) => filter.id === "all")
check(Boolean(allFilter), "Missing all-projects filter")
check(allFilter && allFilter.count === publicProjects.length, "All-projects filter count mismatch")
for (const filter of filterCounts) {
  if (filter.id === "all") continue
  const expected = publicProjects.filter(
    (project) => project.category === filter.id
  ).length
  check(
    filter.count === expected,
    `Filter ${filter.id} count mismatch: expected ${expected}, found ${filter.count}`
  )
}

check(isNonEmptyString(profile?.name), "Profile name is missing")
check(profile?.name === "Amira Yasser", "Profile name mismatch")
check(isNonEmptyString(profile?.title), "Profile title is missing")
check(isNonEmptyString(profile?.summary), "Profile summary is missing")
check(isNonEmptyString(profile?.hero?.headline), "Profile hero headline is missing")
check(isNonEmptyString(profile?.hero?.supportingLine), "Profile hero supporting line is missing")
if (profile?.contact?.email) {
  check(
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.contact.email),
    `Profile email is invalid: ${profile.contact.email}`
  )
}
for (const social of profile?.contact?.socials || []) {
  check(isValidUrl(social.url), `Profile social URL is invalid: ${social.url}`)
}
check(profile?.contact?.socials?.length === 0, "Unconfirmed social URLs should stay empty")
check(siteConfig?.canonicalUrl === "", "Canonical URL should stay empty until confirmed")

for (const category of PROJECT_CATEGORIES) {
  const assetPath = getProjectAssetPath(category, "example-slug", "home-full.webp")
  check(
    assetPath === `/projects/${category}/example-slug/home-full.webp`,
    `Unexpected asset path for ${category}: ${assetPath}`
  )
}

const summary = {
  projects: allProjects.length,
  publicProjects: publicProjects.length,
  featuredProjects: featured.map((project) => project.slug),
  categories: Object.fromEntries(
    PROJECT_CATEGORIES.map((category) => [
      category,
      allProjects.filter((project) => project.category === category).length,
    ])
  ),
  engineeringStories: engineeringStories.length,
  publicEngineeringStories: publicStories.length,
  profile: profile?.name,
}

if (warnings.length > 0) {
  console.warn("Content validation warnings:")
  for (const warning of warnings) console.warn(`- ${warning}`)
}

if (errors.length > 0) {
  console.error("Content validation failed:")
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}

console.log("Content validation passed.")
console.log(JSON.stringify(summary, null, 2))
