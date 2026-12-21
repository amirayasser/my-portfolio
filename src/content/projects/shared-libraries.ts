import type { Project } from "../types"

const sharedLibraryBase = {
  category: "shared-libraries",
  platform: "Shared ecosystem",
  role: "Frontend Engineer — contributor",
  teamContext:
    "Shared internal library used across Zid storefront themes. I contributed individual helpers and fixes within a team-owned codebase.",
  visibility: "public",
  showcaseAuthorized: true,
  publicationStatus: "in-development",
  contentStatus: "needs-review",
  imageSource: "placeholder",
  featured: false,
} satisfies Partial<Project>

export const sharedLibraryProjects: Project[] = [
  {
    ...sharedLibraryBase,
    id: "zid-template-kit",
    slug: "zid-template-kit",
    // Assets — save to public/projects/shared-libraries/zid-template-kit/ (cover.webp, home-full.webp, desktop.webp, mobile.webp, feature-demo.mp4), then uncomment:
    // liveUrl: "https://...",
    // previewUrl: "https://...",
    // coverImage: { src: "/projects/shared-libraries/zid-template-kit/cover.webp", alt: "Zid Template Kit cover", width: 1440, height: 900 },
    // fullPageImage: { src: "/projects/shared-libraries/zid-template-kit/home-full.webp", alt: "Zid Template Kit full page", width: 1440, height: 3600 },
    // desktopImages: [{ src: "/projects/shared-libraries/zid-template-kit/desktop.webp", alt: "Zid Template Kit desktop", width: 1440, height: 900 }],
    // mobileImages: [{ src: "/projects/shared-libraries/zid-template-kit/mobile.webp", alt: "Zid Template Kit mobile", width: 390, height: 844 }],
    // videos: [{ src: "/projects/shared-libraries/zid-template-kit/feature-demo.mp4", title: "Zid Template Kit demo" }],
    title: "Zid Template Kit",
    shortDescription:
      "Reusable Zid storefront foundation with configurable sections, navigation, and Storybook.",
    overview:
      "Zid Template Kit is a reusable storefront foundation. I contributed configurable React sections, navigation, category layouts, search, product options, theme integration, and Storybook work. Original architecture is not claimed.",
    individualContributions: [
      "Contributed configurable React sections.",
      "Worked on navigation and category layouts.",
      "Contributed search and product options.",
      "Worked on theme integration.",
      "Contributed to Storybook.",
    ],
    engineeringHighlights: [
      "Configurable React sections",
      "Navigation and category layouts",
      "Search and product options",
      "Storybook contributions",
    ],
    technologies: ["React", "Zid SDK", "Twig/Jinja", "Storybook"],
    relatedCaseStudies: ["advanced-ui-engineering"],
    textOnly: true,
    displayOrder: 10,
  },
  {
    ...sharedLibraryBase,
    id: "shared-core",
    slug: "shared-core",
    // Assets — save to public/projects/shared-libraries/shared-core/ (cover.webp, home-full.webp, desktop.webp, mobile.webp, feature-demo.mp4), then uncomment:
    // liveUrl: "https://...",
    // previewUrl: "https://...",
    coverImage: { src: "/projects/shared-libraries/core/DESKTOP.jpg", alt: "Shared Core cover", width: 1440, height: 900 },
    // fullPageImage: { src: "/projects/shared-libraries/shared-core/home-full.webp", alt: "Shared Core full page", width: 1440, height: 3600 },
    // desktopImages: [{ src: "/projects/shared-libraries/shared-core/desktop.webp", alt: "Shared Core desktop", width: 1440, height: 900 }],
    // mobileImages: [{ src: "/projects/shared-libraries/shared-core/mobile.webp", alt: "Shared Core mobile", width: 390, height: 844 }],
    // videos: [{ src: "/projects/shared-libraries/shared-core/feature-demo.mp4", title: "Shared Core demo" }],
    title: "Core Package",
    shortDescription:
      "Shared product field helpers, search/recommendations, and language/WhatsApp components.",
    overview:
      "Shared Core contains reusable product field helpers including date/time behavior, conditional and required field logic, product search and recommendations, mini-search, barcode integration, and language/WhatsApp components, with tests and documentation. Shared and individual work are distinguished.",
    individualContributions: [
      "Contributed product field helpers including date/time behavior.",
      "Implemented conditional and required field behavior.",
      "Worked on product search and recommendations.",
      "Contributed mini-search and barcode integration.",
      "Built language and WhatsApp components.",
      "Contributed tests and documentation.",
    ],
    engineeringHighlights: [
      "Product field helpers",
      "Conditional and required field behavior",
      "Search and recommendations",
      "Language and WhatsApp components",
    ],
    technologies: ["React", "JavaScript", "Zid SDK"],
    relatedCaseStudies: ["dynamic-product-configuration"],
    displayOrder: 20,
  },
  {
    ...sharedLibraryBase,
    id: "shared-store",
    slug: "shared-store",
    // Assets — save to public/projects/shared-libraries/shared-store/ (cover.webp, home-full.webp, desktop.webp, mobile.webp, feature-demo.mp4), then uncomment:
    // liveUrl: "https://...",
    // previewUrl: "https://...",
    coverImage: { src: "/projects/shared-libraries/store/DESKTOP.jpg", alt: "Shared Store cover", width: 1440, height: 900 },
    // fullPageImage: { src: "/projects/shared-libraries/shared-store/home-full.webp", alt: "Shared Store full page", width: 1440, height: 3600 },
    // desktopImages: [{ src: "/projects/shared-libraries/shared-store/desktop.webp", alt: "Shared Store desktop", width: 1440, height: 900 }],
    // mobileImages: [{ src: "/projects/shared-libraries/shared-store/mobile.webp", alt: "Shared Store mobile", width: 390, height: 844 }],
    // videos: [{ src: "/projects/shared-libraries/shared-store/feature-demo.mp4", title: "Shared Store demo" }],
    title: "Store package",
    shortDescription:
      "Shared storefront data layer adapting legacy and modern API responses for Twig and Jinja.",
    overview:
      "Shared Store is a shared storefront data layer. I adapted requests and normalized differing API responses so legacy Twig and modern Jinja storefronts could consume compatible shared data. Other contributions include cart maintenance, upload integration, and analytics. The exact adapter design and scope need review; API normalization is not equivalent to normalized Redux entity state, and original Redux architecture is not claimed.",
    individualContributions: [
      "Adapted requests and normalized differing API responses.",
      "Worked toward a compatible consumer interface for legacy and modern storefronts.",
      "Contributed cart maintenance.",
      "Contributed upload integration and analytics.",
    ],
    engineeringHighlights: [
      "Legacy/new API response adaptation",
      "Compatible consumer interface",
      "Cart maintenance",
      "Upload integration and analytics",
    ],
    technologies: ["React", "Zid SDK", "Twig/Jinja", "REST APIs"],
    businessContext:
      "Zid storefronts span legacy Twig and modern Jinja implementations that returned differing API response shapes, making shared consumers difficult to maintain while both had to keep working.",
    engineeringDecisions: [
      {
        title: "Adapter layer for legacy and modern API responses",
        decision:
          "Adapt requests and normalize differing API responses behind a compatible consumer interface for shared data.",
        rationale:
          "Legacy and modern storefronts must keep working while shared consumers need predictable behavior.",
        tradeoff:
          "Adapter logic can hide upstream API differences but adds maintenance surface; the exact mapping remains under review.",
      },
    ],
    relatedCaseStudies: [
      "shared-api-compatibility",
      "external-cart-synchronization",
    ],
    displayOrder: 30,
  },
  {
    ...sharedLibraryBase,
    id: "shared-ui",
    slug: "shared-ui",
    // Assets — save to public/projects/shared-libraries/shared-ui/ (cover.webp, home-full.webp, desktop.webp, mobile.webp, feature-demo.mp4), then uncomment:
    // liveUrl: "https://...",
    // previewUrl: "https://...",
    coverImage: { src: "/projects/shared-libraries/ui/DESKTOP.jpg", alt: "Shared UI cover", width: 1440, height: 900 },
    // fullPageImage: { src: "/projects/shared-libraries/shared-ui/home-full.webp", alt: "Shared UI full page", width: 1440, height: 3600 },
    // desktopImages: [{ src: "/projects/shared-libraries/shared-ui/desktop.webp", alt: "Shared UI desktop", width: 1440, height: 900 }],
    // mobileImages: [{ src: "/projects/shared-libraries/shared-ui/mobile.webp", alt: "Shared UI mobile", width: 390, height: 844 }],
    // videos: [{ src: "/projects/shared-libraries/shared-ui/feature-demo.mp4", title: "Shared UI demo" }],
    title: "UI package",
    shortDescription:
      "Minor shared UI exports and maintenance within the storefront ecosystem.",
    overview:
      "Shared UI is a shared component library within the Zid storefront ecosystem. My contribution was minor export and maintenance work; it is grouped with the ecosystem and not presented as major ownership.",
    individualContributions: ["Contributed minor exports and maintenance."],
    engineeringHighlights: [],
    technologies: ["React", "Zid SDK"],
    relatedCaseStudies: [],
    displayOrder: 40,
  },
]
