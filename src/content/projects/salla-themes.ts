import type { Project } from "../types"

const sallaTechnologies = [
  "React",
  "Vite",
  "Twig",
  "TypeScript",
  "TanStack Start",
  "Twilight",
]

const sallaBase = {
  category: "salla-themes",
  platform: "Salla",
  role: "Frontend Engineer — contributor",
  teamContext:
    "Team-owned Salla theme architecture using Twig with React/Vite client components and TypeScript/TanStack Start SSR on the Twilight engine. I contributed individual features within the shared architecture.",
  visibility: "public",
  showcaseAuthorized: true,
  contentStatus: "needs-review",
  imageSource: "placeholder",
  technologies: sallaTechnologies,
  featured: false,
} satisfies Partial<Project>

export const sallaThemeProjects: Project[] = [
  {
    ...sallaBase,
    // Salla-platform zeyada — distinct from the Zid theme `zid-zeyada`.
    id: "salla-zeyada",
    slug: "salla-zeyada",
    domain: "Electronics",
    // Assets — save to public/projects/salla-themes/zeyada/ (cover.webp, home-full.webp, desktop.webp, mobile.webp, feature-demo.mp4), then uncomment:
    // liveUrl: "https://...",
    previewUrl: "https://demostore.salla.sa/dev-qannwurzyi4kjt59",
    // coverImage: { src: "/projects/salla-themes/zeyada/cover.webp", alt: "zeyada cover", width: 1440, height: 900 },
    // fullPageImage: { src: "/projects/salla-themes/zeyada/home-full.webp", alt: "zeyada full page", width: 1440, height: 3600 },
    desktopImages: [{ src: "/projects/salla-themes/zeyada/desktop.jpeg", alt: "zeyada desktop", width: 1440, height: 900 }],
    mobileImages: [{ src: "/projects/salla-themes/zeyada/mobile.jpg", alt: "zeyada mobile", width: 390, height: 844 }],
    // videos: [{ src: "/projects/salla-themes/zeyada/feature-demo.mp4", title: "zeyada demo" }],
    title: "zeyada",
    shortDescription:
      "Published general-purpose Salla theme showcased for electronics (phones, laptops, screens, audio) with digital-product options and offers caching.",
    overview:
      "zeyada is a published, general-purpose Salla theme showcased with an electronics storefront (phones, monitors, laptops, and audio) that merchants can customize for any catalog.",
    individualContributions: [
      "Implemented digital-product file information.",
      "Built product options, attachments, and size guide interfaces.",
      "Added sessionStorage TTL caching for special offers.",
      "Fixed a dependency compatibility issue.",
      "Implemented merchant settings.",
      "Wrote associated tests.",
    ],
    engineeringHighlights: [
      "Digital-product file information",
      "sessionStorage TTL offers caching",
      "Merchant settings and tests",
    ],
    relatedCaseStudies: [
      "client-ssr-ui-integration",
      "advanced-ui-engineering",
    ],
    publicationStatus: "published",
    displayOrder: 10,
  },
  {
    ...sallaBase,
    id: "alasly",
    slug: "alasly",
    domain: "Fashion · Abayas",
    title: "alasly",
    previewUrl: "https://preview.salla.design/dev-5xsjn2szdna2aybg/ar",
    shortDescription:
      "Customizable Salla theme showcased for abayas and fashion with Stories/embeds, deferred iframes, and merchant color customization.",
    overview:
      "alasly is a customizable Salla theme showcased with an abayas and fashion storefront, pairing social Stories and occasion-based browsing with dynamic merchant color theming.",
    individualContributions: [
      "Built Stories and YouTube/Instagram embeds.",
      "Implemented deferred iframe loading.",
      "Integrated offers across client and SSR surfaces.",
      "Built Shop By Occasion and Brands sections.",
      "Implemented three-color merchant customization with CSS variables and tests.",
      "Worked on the bundle product and settings schema.",
    ],
    engineeringHighlights: [
      "Stories and social embeds",
      "Deferred iframe loading",
      "Offers client/SSR integration",
      "Merchant color customization with tests",
    ],
    relatedCaseStudies: [
      "client-ssr-ui-integration",
      "advanced-ui-engineering",
    ],
    publicationStatus: "in-development",
    displayOrder: 20,
    featured: true,
    featuredOrder: 2,
    imageSource: "development-screenshot",
    coverImage: {
      src: "/projects/salla-themes/alasly/hero-desktop.webp",
      alt: "alasly storefront full-page screenshot",
      label: "alasly — homepage",
      width: 1440,
      height: 1656,
    },
    fullPageImage: {
      src: "/projects/salla-themes/alasly/full-page.jpeg",
      alt: "alasly storefront full-page screenshot",
      label: "alasly — full page",
      width: 1763,
      height: 18321,
    },
    mobileImages: [
      { src: "/projects/salla-themes/alasly/mobile.jpg",
        alt: "Al asly mobile homepage", 
        label: "Mobile homepage", 
        width: 440, 
        height: 7965 },
    ],
    gallerySections: [
      {
        kind: "long-page",
        title: "Full-page theme preview",
        description: "Fixed-height scrollable preview of the in-development theme (1763×18321).",
        media: {
          src: "/projects/salla-themes/alasly/full-page.jpeg",
          alt: "alasly storefront full-page screenshot",
          label: "alasly — full page",
          width: 1763,
          height: 18321,
        },
      },
    ],
  },
]
