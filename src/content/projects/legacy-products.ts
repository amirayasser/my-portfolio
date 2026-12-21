import type { Project } from "../types"

const legacyBase = {
  category: "legacy-products",
  platform: "Zid",
  role: "Frontend Engineer — contributor",
  teamContext:
    "Legacy Zid product maintained by the team. I performed maintenance, customer-requested changes, and migration tasks; original architecture and converter strategy were team-owned.",
  visibility: "public",
  showcaseAuthorized: true,
  contentStatus: "needs-review",
  imageSource: "placeholder",
  featured: false,
} satisfies Partial<Project>

export const legacyProductProjects: Project[] = [
  {
    ...legacyBase,
    // Zid-platform Zeyada — distinct from the Salla theme `salla-zeyada`.
    id: "zid-zeyada",
    slug: "zid-zeyada",
    domain: "Food & Multi-purpose",
    // Assets — save to public/projects/legacy-products/zeyada/ (cover.webp, home-full.webp, desktop.webp, mobile.webp, feature-demo.mp4), then uncomment:
    liveUrl: "https://neoxeroco-com.dev.zid.store/",
    previewUrl: "https://neoxeroco-com.dev.zid.store/",
    // Add live merchant stores using this theme:
    clientStores: [
      { name: "Well Hub", url: "https://well-hub.com", domain: "Health & Care" },
      { name: "Albrwaz", url: "https://albrwaz.net/", domain: "Men's Fabrics" },
      { name: "Sama Alkaif", url: "https://samaalkaif.com.sa/", domain: "Spices & Coffee" },
      { name: "Nakhlat", url: "https://nakhlat.com/", domain: "Dates" },
      { name: "Khaisha", url: "https://khaisha.ae/ar-sa/", domain: "Coffee Equipment" },
      { name: "Rahal Fiber", url: "https://rahalfiber.com/", domain: "Men's Fabrics" },
      { name: "Altamimi Tex", url: "https://altamimitex.net/", domain: "Men's Fabrics" },
      { name: "Beytna Plus", url: "https://beytnaplus.com/", domain: "Office Furniture" },
      { name: "Mesk Global", url: "https://meskg.com/", domain: "Displays & Screens" },
      { name: "MyHobby4Pets", url: "https://myhobby4pets.net/", domain: "Pet Supplies" },
      { name: "PC Palace", url: "https://pcpalace.com.sa/ar/", domain: "Computers & Gaming" },
    ],
    // coverImage: { src: "/projects/legacy-products/zeyada/cover.webp", alt: "Zeyada cover", width: 1440, height: 900 },
    // fullPageImage: { src: "/projects/legacy-products/zeyada/home-full.webp", alt: "Zeyada full page", width: 1440, height: 3600 },
    desktopImages: [{ src: "/projects/legacy-products/zeyada/desktop.jpeg", alt: "Zeyada desktop", width: 1440, height: 900 }],
    mobileImages: [{ src: "/projects/legacy-products/zeyada/mobile.jpg", alt: "Zeyada mobile", width: 390, height: 844 }],
    // videos: [{ src: "/projects/legacy-products/zeyada/feature-demo.mp4", title: "Zeyada demo" }],
    title: "Zeyada",
    shortDescription:
      "Versatile commercial Zid theme showcased as a food market, customizable by merchants for any product catalog.",
    overview:
      "Zeyada is an established, multi-purpose commercial Zid theme—showcased as a grocery and food market—that merchants purchase and customize for any product vertical.",
    individualContributions: [
      "Implemented wishlist SDK compatibility and synchronization.",
      "Added optimistic removal and storage/CustomEvent communication.",
      "Corrected variant IDs via Fetch/XHR interception.",
      "Built a defensive CDN URL utility with tests.",
      "Used React Portals to preserve merchant-defined section ordering.",
      "Troubleshot post-build minification and integrated loyalty.",
      "Added a limited migration script-handling case and executed migration tasks.",
    ],
    engineeringHighlights: [
      "Wishlist SDK synchronization",
      "Variant ID correction via Fetch/XHR interception",
      "Defensive CDN URL utility with tests",
      "Portal-based section ordering",
      "Post-build minification troubleshooting",
    ],
    technologies: [
      "React",
      "Zid SDK",
      "Twig/Jinja",
      "Fetch/XHR",
      "CustomEvent",
    ],
    relatedCaseStudies: ["production-debugging", "legacy-modernization"],
    publicationStatus: "published",
    displayOrder: 10,
    featured: true,
    featuredOrder: 6,
  },
  {
    ...legacyBase,
    id: "onepage",
    slug: "onepage",
    domain: "Watches · Single-Product",
    // Assets — save to public/projects/legacy-products/onepage/ (cover.webp, home-full.webp, desktop.webp, mobile.webp, feature-demo.mp4), then uncomment:
    // liveUrl: "https://...",
    previewUrl: "https://neoxero01.zidthemestore.com/ar-eg/",
    // coverImage: { src: "/projects/legacy-products/onepage/cover.webp", alt: "OnePage cover", width: 1440, height: 900 },
    // fullPageImage: { src: "/projects/legacy-products/onepage/home-full.webp", alt: "OnePage full page", width: 1440, height: 3600 },
    desktopImages: [{ src: "/projects/legacy-products/onepage/desktop.jpeg", alt: "OnePage desktop", width: 1440, height: 900 }],
    mobileImages: [{ src: "/projects/legacy-products/onepage/mobile.jpeg", alt: "OnePage mobile", width: 390, height: 844 }],
    // videos: [{ src: "/projects/legacy-products/onepage/feature-demo.mp4", title: "OnePage demo" }],
    title: "Monfared",
    shortDescription:
      "Budget-friendly single-page Zid theme for focused single-product stores, showcased with watches.",
    overview:
      "Monfared is an affordable single-page Zid theme built for merchants selling a single focused product (showcased with watches), migrated from Twig to Jinja and stabilized.",
    individualContributions: [
      "Executed the Twig-to-Jinja migration.",
      "Performed post-migration stabilization.",
    ],
    engineeringHighlights: [
      "Twig-to-Jinja migration",
      "Post-migration stabilization",
    ],
    technologies: ["Twig/Jinja", "Zid SDK"],
    relatedCaseStudies: ["legacy-modernization"],
    publicationStatus: "unknown",
    displayOrder: 20,
  },
]
