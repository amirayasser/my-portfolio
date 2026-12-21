import type { SiteConfig } from "./types"

export const siteConfig: SiteConfig = {
  name: "Amira Yasser",
  title: "Amira Yasser — Frontend Engineer",
  description:
    "Frontend engineer building and maintaining production e-commerce systems, reusable React components, interactive interfaces and data-driven applications.",
  canonicalUrl: "",
  routes: {
    home: "/",
    projects: "/projects",
    engineering: "/engineering",
    about: "/about",
    contact: "/contact",
    lab: "/lab",
  },
}

export const CONTENT_RULES = {
  defaultPublicationStatus: "unknown",
  defaultImageSource: "placeholder",
  publicRequiresVisibility: "public",
  publicRequiresShowcaseAuthorization: true,
} as const
