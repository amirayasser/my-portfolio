import type { EngineeringStory, Project } from "./types"
import { allProjects, getPublicProjects } from "./projects"

export const engineeringStories: EngineeringStory[] = [
  {
    id: "third-party-search-interception",
    slug: "third-party-search-interception",
    title: "Third-party Search Interception",
    summary:
      "Integrating AI product search into a host storefront's existing search input without owning the host page.",
    context:
      "The AI Shopping Assistant ships as an embeddable storefront widget. Merchants already have native search inputs, and the widget must work with those inputs rather than replacing the storefront UI.",
    problem:
      "The widget needed to discover and control native search inputs, intercept keyboard interaction during the capture phase, and present product suggestions without breaking the host storefront's behavior.",
    constraints: [
      "Host storefront DOM and event behavior are outside the widget's ownership.",
      "Autocomplete requests must be debounced.",
      "CTA placement is configurable per merchant.",
      "The results modal must support RTL and settings UI.",
      "AI search used mocks in the audited branch, with real endpoint wiring behind a flag.",
    ],
    personalContribution: [
      "Implemented native search input discovery.",
      "Added capture-phase keyboard handling.",
      "Built debounced product autocomplete.",
      "Implemented configurable CTA placement and the results modal.",
      "Added RTL support and settings UI.",
      "Integrated within the Shadow DOM/portal boundary delivered by another engineer.",
    ],
    implementationOverview: [
      "The widget locates native search inputs and attaches capture-phase handlers.",
      "Debounced suggestions are rendered in the widget's overlay.",
      "CTA placement and settings are merchant-configurable.",
      "The results modal presents product suggestions while the host page keeps its own search behavior.",
    ],
    tradeoffs: [
      "Capturing events at the document level can interfere with host behavior if selectors are too broad.",
      "Debouncing trades immediacy for request stability.",
      "Mock and API boundaries require a flag to avoid presenting mock results as live AI search.",
    ],
    relatedProjects: ["ai-shopping-assistant"],
    technologies: [
      "React",
      "TanStack Query",
      "JavaScript",
      "Shadow DOM",
      "DOM events",
      "Vite",
    ],
    visibility: "public",
    contentStatus: "needs-review",
    displayOrder: 10,
    featured: true,
    demo: { type: "animated-svg", altText: "Conceptual diagram: AI search interceptor enhancing a storefront search input with autocomplete" },
  },
  {
    id: "external-cart-synchronization",
    slug: "external-cart-synchronization",
    title: "External Cart Synchronization",
    summary:
      "Refreshing Redux cart state when an external script mutates the cart through Fetch or XHR.",
    context:
      "Some Zid storefronts include third-party scripts that change the cart outside the theme's own React state.",
    problem:
      "The storefront's Redux cart could become stale when an external integration added or changed items through Fetch or XHR.",
    constraints: [
      "External scripts are not owned by the theme.",
      "Fetch and XHR both needed coverage.",
      "The interception had to avoid recursive or duplicate handling.",
      "Dispatch access had to remain reliable across modules.",
    ],
    personalContribution: [
      "Intercepted Fetch/XHR requests to detect external cart mutations.",
      "Added guards to avoid recursive handling.",
      "Used a dispatch reference to refresh Redux cart state.",
      "Worked on payment-related integration and variant fixes.",
    ],
    implementationOverview: [
      "Fetch and XHR wrappers observe cart-related requests.",
      "Singleton guards prevent repeated interception.",
      "A dispatch reference triggers a cart refresh after external mutations.",
      "The refresh keeps the React cart view aligned with server state.",
    ],
    tradeoffs: [
      "Patching global Fetch/XHR is invasive and can affect unrelated requests.",
      "Detection heuristics may miss unusual cart mutations.",
      "The implementation is a narrow, guarded fix rather than a perfect general solution.",
    ],
    relatedProjects: ["el-gaze3", "shared-store"],
    technologies: ["React", "Redux", "Fetch", "XHR", "Zid SDK"],
    visibility: "public",
    contentStatus: "needs-review",
    displayOrder: 20,
    featured: true,
    demo: { type: "before-after", altText: "Conceptual diagram: external cart mutation causing Redux state refresh" },
  },
  {
    id: "shared-api-compatibility",
    slug: "shared-api-compatibility",
    title: "Shared API Compatibility",
    summary:
      "Adapting legacy and modern storefront requests and responses behind a compatible consumer interface.",
    context:
      "Zid storefronts span legacy Twig and modern Jinja implementations.",
    problem:
      "Legacy and modern storefronts could return differing API response shapes, making shared consumers difficult to maintain.",
    constraints: [
      "Legacy and modern storefronts must keep working.",
      "The adapter scope and exact mapping still need review.",
      "API normalization is not the same as normalized Redux entity state.",
    ],
    personalContribution: [
      "Adapted requests and normalized differing API responses.",
      "Worked toward a compatible consumer interface for shared data.",
      "Contributed cart maintenance, upload integration, and analytics.",
    ],
    implementationOverview: [
      "Shared consumers request data through an adapter layer.",
      "Responses are mapped into a compatible shape.",
      "Backward compatibility is preserved while the exact mapping remains under review.",
    ],
    tradeoffs: [
      "Adapter logic can hide upstream API differences but adds maintenance surface.",
      "The full design and scope are not confirmed and remain in editorial review.",
    ],
    relatedProjects: ["shared-store"],
    technologies: ["React", "Zid SDK", "Twig/Jinja", "REST APIs"],
    visibility: "draft",
    contentStatus: "needs-review",
    displayOrder: 30,
    featured: false,
  },
  {
    id: "dynamic-product-configuration",
    slug: "dynamic-product-configuration",
    title: "Dynamic Product Configuration",
    summary:
      "Conditional product fields, variants, and dynamic price/image behavior across shared components and themes.",
    context:
      "Zid storefronts need configurable product attributes, variants, and conditional fields across multiple themes.",
    problem:
      "Product configuration logic varies by theme and category, while shared helpers need predictable behavior.",
    constraints: [
      "Conditional and required field behavior must work across themes.",
      "Variant selection affects price and images.",
      "Shared helpers must not assume every theme uses the same fields.",
    ],
    personalContribution: [
      "Contributed product field helpers including date/time behavior.",
      "Implemented conditional product fields in Kail and related theme work.",
      "Adapted variant and price/image patterns in Al Nassr and other themes.",
      "Implemented price-based variant sorting and default selection in Levari.",
      "Built variant-aware stock display in Turath.",
    ],
    implementationOverview: [
      "Product fields are described by configuration and shared helpers.",
      "Variants update price and imagery.",
      "Conditional and required rules gate visibility and validation.",
    ],
    tradeoffs: [
      "Shared helpers reduce duplication but can constrain theme-specific behavior.",
      "Conditional logic becomes harder to reason about as configurations grow.",
    ],
    relatedProjects: ["shared-core", "kail", "al-nassr", "levari", "turath"],
    technologies: ["React", "JavaScript", "Zid SDK"],
    visibility: "public",
    contentStatus: "needs-review",
    displayOrder: 40,
    featured: true,
    demo: { type: "animated-svg", altText: "Conceptual diagram: conditional product fields and variant selection" },
  },
  {
    id: "interactive-reels",
    slug: "interactive-reels",
    title: "Interactive Reels",
    summary:
      "A full-screen reels viewer with scroll locking, autoplay fixes, and responsive behavior.",
    context:
      "Warazan is a lifestyle storefront that needed an interactive reels experience.",
    problem:
      "The reels viewer needed a full-screen responsive overlay, reliable autoplay, and body scroll locking without breaking the page.",
    constraints: [
      "The overlay must work across screen sizes.",
      "Autoplay behavior varies by browser and device.",
      "Page scroll must not move behind the overlay.",
    ],
    personalContribution: [
      "Built the reels viewer.",
      "Implemented the full-screen responsive overlay.",
      "Added a body scroll lock hook.",
      "Fixed autoplay behavior.",
      "Implemented IntersectionObserver infinite scroll.",
    ],
    implementationOverview: [
      "Reels render in a responsive full-screen overlay.",
      "A body scroll lock hook prevents background scrolling.",
      "IntersectionObserver handles incremental loading.",
      "Autoplay behavior is handled defensively.",
    ],
    tradeoffs: [
      "Scroll locking can conflict with other overlays.",
      "Autoplay behavior requires device-specific handling.",
    ],
    relatedProjects: ["warazan"],
    technologies: ["React", "JavaScript", "IntersectionObserver", "Zid SDK"],
    visibility: "public",
    contentStatus: "needs-review",
    displayOrder: 50,
    featured: false,
  },
  {
    id: "legacy-modernization",
    slug: "legacy-modernization",
    title: "Legacy Modernization",
    summary:
      "Converter-assisted Twig-to-Jinja migration, translation and schema changes, and post-migration stabilization.",
    context:
      "Legacy Zid themes were migrated from Twig to Jinja with converter assistance led by the Tech Lead.",
    problem:
      "Migrated themes needed translation and schema updates plus stabilization, and some themes presented difficult early migration cases.",
    constraints: [
      "The migration strategy and converter were designed by the Tech Lead.",
      "I did not lead the migration or own the converter.",
      "Original Twig repositories are separate, so history is incomplete for some products.",
    ],
    personalContribution: [
      "Executed migration tasks across multiple themes.",
      "Worked through early migration challenges and converted multiple difficult themes before the wider team.",
      "Added a limited script-handling case.",
      "Performed post-migration stabilization on OnePage.",
      "Was recognized by team leadership in a meeting as an early adopter.",
    ],
    implementationOverview: [
      "Converter-assisted migration produced Jinja templates from Twig.",
      "Translation and schema changes were applied per theme.",
      "Post-migration fixes stabilized storefront behavior.",
    ],
    tradeoffs: [
      "Converter output still needs theme-specific fixes.",
      "Separate legacy repositories limit historical traceability.",
    ],
    relatedProjects: [
      "zid-zeyada",
      "onepage",
      "al-nassr",
      "al-qadsiah",
      "kail",
      "el-gaze3",
    ],
    technologies: ["Twig/Jinja", "Zid SDK", "React"],
    visibility: "public",
    contentStatus: "needs-review",
    displayOrder: 60,
    featured: false,
  },
  {
    id: "production-debugging",
    slug: "production-debugging",
    title: "Production Debugging",
    summary:
      "Debugging variant SDK interception, wishlist synchronization, CDN URL handling, build-time mangling, and section ordering.",
    context:
      "Zeyada is an established commercial theme with long-running merchant configurations and third-party integrations.",
    problem:
      "Production issues crossed SDK behavior, cart state, CDN URLs, build output, and merchant-defined section ordering.",
    constraints: [
      "Production behavior had to be fixed without breaking merchant customizations.",
      "The work touched third-party SDK and build tooling.",
      "No verified performance or deployment outcomes are claimed.",
    ],
    personalContribution: [
      "Corrected variant IDs via Fetch/XHR interception.",
      "Implemented wishlist SDK compatibility and synchronization with optimistic removal.",
      "Added storage and CustomEvent communication for wishlist state.",
      "Built a defensive CDN URL utility with tests.",
      "Used React Portals to preserve merchant-defined section ordering.",
      "Troubleshot post-build minification and integrated loyalty.",
    ],
    implementationOverview: [
      "Interception corrects variant data at the request boundary.",
      "Wishlist state synchronizes through storage and CustomEvents.",
      "Portals render sections into merchant-defined slots.",
      "A defensive CDN utility handles URL edge cases.",
    ],
    tradeoffs: [
      "Global interception and portal-based rendering add complexity.",
      "Build minification issues can be environment-specific.",
      "The fixes are maintenance-oriented rather than a rewrite.",
    ],
    relatedProjects: ["zid-zeyada", "el-gaze3"],
    technologies: [
      "React",
      "Zid SDK",
      "Fetch/XHR",
      "React Portals",
      "CustomEvent",
    ],
    visibility: "public",
    contentStatus: "needs-review",
    displayOrder: 70,
    featured: false,
  },
  {
    id: "client-ssr-ui-integration",
    slug: "client-ssr-ui-integration",
    title: "Client/SSR UI Integration",
    summary:
      "Integrating offers and merchant color customization across lazy client chunks and SSR.",
    context:
      "Salla themes combine Twig with React/Vite client components and TypeScript/TanStack Start SSR on the Twilight engine.",
    problem:
      "Client and SSR surfaces needed consistent offers behavior and merchant-configurable colors without owning the team's SSR foundation.",
    constraints: [
      "The SSR foundation is team-owned.",
      "Client chunks and SSR must agree on shared data.",
      "Merchant customization uses three colors via CSS variables.",
    ],
    personalContribution: [
      "Integrated offers across client and SSR surfaces.",
      "Deferred iframe loading for embeds.",
      "Implemented three-color merchant customization with CSS variables and tests.",
      "Built Stories and YouTube/Instagram embeds.",
      "Worked on bundle product and settings schema.",
    ],
    implementationOverview: [
      "Offers data is passed through client/SSR integration points.",
      "CSS variables carry merchant color choices.",
      "Embeds load lazily and defer iframes.",
    ],
    tradeoffs: [
      "Client/SSR integration increases coordination cost.",
      "CSS variable customization must preserve contrast and fallbacks.",
    ],
    relatedProjects: ["salla-zeyada", "alasly"],
    technologies: [
      "React",
      "Vite",
      "TypeScript",
      "TanStack Start",
      "Twig",
      "Twilight",
    ],
    visibility: "public",
    contentStatus: "needs-review",
    displayOrder: 80,
    featured: false,
  },
  {
    id: "advanced-ui-engineering",
    slug: "advanced-ui-engineering",
    title: "Advanced UI Engineering",
    summary:
      "Card variants, animations, navigation, configurable layouts, galleries, and interactive components across Zid themes.",
    context:
      "Multiple Zid themes required expressive but maintainable UI components.",
    problem:
      "Themes needed distinct visual behavior while staying configurable and responsive.",
    constraints: [
      "Components must remain responsive and configurable.",
      "Animations must not depend on unconfirmed libraries.",
      "Theme-specific visuals should not be over-generalized.",
    ],
    personalContribution: [
      "Built product card variants in Kail, Snoor, and related themes.",
      "Implemented animated hover buttons, scroll-triggered logos, and custom pagination.",
      "Built navigation, mega menu, and recursive category flattening.",
      "Implemented configurable grids, sliders, galleries, and image zoom.",
      "Worked on maps, reels, and overlay interactions.",
    ],
    implementationOverview: [
      "Theme components expose configuration options.",
      "Responsive behavior is handled per component.",
      "Animations use supported CSS and interaction patterns.",
    ],
    tradeoffs: [
      "Configurable components are harder to test.",
      "Visual variants increase the maintenance surface.",
    ],
    relatedProjects: [
      "kail",
      "snoor",
      "arasco",
      "elqarat",
      "rybal",
      "promate",
      "warazan",
    ],
    technologies: ["React", "JavaScript", "CSS", "Zid SDK"],
    visibility: "public",
    contentStatus: "needs-review",
    displayOrder: 90,
    featured: true,
    demo: { type: "animated-svg", altText: "Conceptual diagram: animated product cards with hover, navigation, and gallery interactions" },
  },
]

export function sortEngineeringStories(
  stories: EngineeringStory[]
): EngineeringStory[] {
  return [...stories].sort(
    (a, b) =>
      a.displayOrder - b.displayOrder || a.title.localeCompare(b.title)
  )
}

export function getPublicEngineeringStories(): EngineeringStory[] {
  return sortEngineeringStories(
    engineeringStories.filter((story) => story.visibility === "public")
  )
}

export function getEngineeringStoryBySlug(
  slug: string,
  options: { includeUnlisted?: boolean } = {}
): EngineeringStory | undefined {
  const source = options.includeUnlisted
    ? engineeringStories
    : getPublicEngineeringStories()
  return source.find((story) => story.slug === slug)
}

export function getEngineeringStoriesForProject(
  projectSlug: string,
  options: { includeUnlisted?: boolean } = {}
): EngineeringStory[] {
  const source = options.includeUnlisted
    ? engineeringStories
    : getPublicEngineeringStories()
  return sortEngineeringStories(
    source.filter((story) => story.relatedProjects.includes(projectSlug))
  )
}

export function getProjectsForEngineeringStory(
  story: EngineeringStory,
  options: { includeUnlisted?: boolean } = {}
): Project[] {
  const source = options.includeUnlisted ? allProjects : getPublicProjects()
  return story.relatedProjects
    .map((slug) => source.find((project) => project.slug === slug))
    .filter((project): project is Project => Boolean(project))
}

export function getAdjacentEngineeringStories(
  slug: string,
  options: { includeUnlisted?: boolean } = {}
): { previous?: EngineeringStory; next?: EngineeringStory } {
  const source = options.includeUnlisted
    ? sortEngineeringStories(engineeringStories)
    : getPublicEngineeringStories()
  const index = source.findIndex((story) => story.slug === slug)
  if (index === -1) return {}

  return {
    previous: index > 0 ? source[index - 1] : undefined,
    next: index < source.length - 1 ? source[index + 1] : undefined,
  }
}

export function getFeaturedEngineeringStories(
  options: { limit?: number } = {}
): EngineeringStory[] {
  const featured = getPublicEngineeringStories().filter(
    (story) => story.featured
  )
  return typeof options.limit === "number"
    ? featured.slice(0, options.limit)
    : featured
}

export function getRelatedProjectsForStorySlug(
  storySlug: string,
  options: { includeUnlisted?: boolean } = {}
): Project[] {
  const story = getEngineeringStoryBySlug(storySlug, options)
  if (!story) return []
  return getProjectsForEngineeringStory(story, options)
}
