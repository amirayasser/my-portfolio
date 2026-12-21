import type { Project } from "../types"

const webApplicationBase = {
  category: "web-applications",
  platform: "Web application",
  role: "Frontend Engineer — contributor",
  showcaseAuthorized: true,
  imageSource: "placeholder",
  featured: false,
} satisfies Partial<Project>

export const webApplicationProjects: Project[] = [
  {
    ...webApplicationBase,
    id: "ai-shopping-assistant",
    slug: "ai-shopping-assistant",
    domain: "AI & E-Commerce",
    // Assets — save to public/projects/web-applications/ai-shopping-assistant/ (cover.webp, home-full.webp, desktop.webp, mobile.webp, feature-demo.mp4), then uncomment:
    // liveUrl: "https://...",
    // previewUrl: "https://...",
    coverImage: { src: "/projects/web-applications/ai-shopping-assistant/Cover.jpg", alt: "AI Shopping Assistant cover", width: 1440, height: 900 },
    // fullPageImage: { src: "/projects/web-applications/ai-shopping-assistant/home-full.webp", alt: "AI Shopping Assistant full page", width: 1440, height: 3600 },
    // desktopImages: [{ src: "/projects/web-applications/ai-shopping-assistant/desktop.webp", alt: "AI Shopping Assistant desktop", width: 1440, height: 900 }],
    // mobileImages: [{ src: "/projects/web-applications/ai-shopping-assistant/mobile.webp", alt: "AI Shopping Assistant mobile", width: 390, height: 844 }],
    // videos: [{ src: "/projects/web-applications/ai-shopping-assistant/feature-demo.mp4", title: "AI Shopping Assistant demo" }],
    title: "AI Shopping Assistant",
    role: "Frontend Engineer — Company Admin Dashboard Owner & Widget Contributor",
    shortDescription:
      "Company Admin Dashboard (owned end-to-end), embeddable AI Shopping Assistant widget features, and Client Dashboard Support page.",
    overview:
      "AI Shopping Assistant is an internal, team-developed e-commerce product combining an embeddable storefront widget, a Company Admin Dashboard, and a Client Dashboard. I owned the Company Admin Dashboard implementation end-to-end (UI, frontend business logic, and backend/API integration), built the storefront search interceptor, debounced autocomplete, results modal, RTL support, and widget settings UI within the shared Shadow DOM/portal architecture, and implemented the Support page in the Client Dashboard.",
    individualContributions: [
      "Owned the Company Admin Dashboard implementation end-to-end, covering UI development, frontend business logic, and backend/API integration.",
      "Implemented dashboard features for managing subscription plans, feature availability, users, and related configurations.",
      "Built analytics views, including KPIs and charts.",
      "Implemented data-driven interfaces with tables, search, pagination, row measurement, and defensive rendering.",
      "Built the storefront search interceptor, including native input discovery and capture-phase keyboard handling.",
      "Implemented debounced product autocomplete and configurable CTA placement.",
      "Built the search results modal, RTL support, and widget settings UI.",
      "Implemented the Support page within the Client Dashboard.",
    ],
    contributionSections: [
      {
        title: "Company Admin Dashboard",
        items: [
          "Owned the Company Admin Dashboard implementation end-to-end, covering UI development, frontend business logic, and backend/API integration.",
          "Implemented dashboard features for managing subscription plans, feature availability, users, and related configurations.",
          "Built analytics views, including KPIs and charts.",
          "Implemented data-driven interfaces with tables, search, pagination, row measurement, and defensive rendering.",
        ],
      },
      {
        title: "AI Shopping Assistant Widget",
        items: [
          "Built the storefront search interceptor, including native input discovery and capture-phase keyboard handling.",
          "Implemented debounced product autocomplete and configurable CTA placement.",
          "Built the search results modal, RTL support, and widget settings UI.",
        ],
      },
      {
        title: "Client Dashboard",
        items: [
          "Implemented the Support page within the Client Dashboard.",
        ],
      },
    ],
    teamContext:
      "This was a team-developed product. I owned the Company Admin Dashboard implementation and contributed specific features to the shared AI widget and Client Dashboard.\n\nThe base Shadow DOM and portal infrastructure for the widget was delivered by another engineer. I built the search interception, autocomplete, results experience, and settings UI within that shared architecture.\n\nThe product was developed internally but was not commercially launched.",
    engineeringHighlights: [
      "End-to-end Company Admin Dashboard",
      "Native search input interception",
      "Debounced autocomplete and results modal",
      "DataTable measurement and pagination",
    ],
    featuredFunctionality: [
      "Company Admin Dashboard: subscription plans, feature availability, users, KPIs, charts, and DataTable interfaces",
      "Native search input discovery and capture-phase keyboard handling",
      "Debounced product autocomplete, configurable CTA placement, RTL results modal, and settings UI",
      "Client Dashboard Support page",
    ],
    technicalChallenges: [
      {
        title: "Integrating with an existing host search",
        challenge:
          "Native search inputs and event behavior belong to the merchant storefront, not the embeddable widget.",
        approach:
          "Discover native inputs defensively, handle capture-phase keyboard events, and render suggestions within the widget boundary.",
      },
      {
        title: "Keeping autocomplete requests controlled",
        challenge:
          "Search suggestions need to remain responsive without issuing a request for every keystroke.",
        approach:
          "Debounce product requests and present defensive, configurable results UI.",
      },
    ],
    technologies: [
      "React",
      "TanStack Query",
      "JavaScript",
      "Shadow DOM",
      "DOM events",
      "Vite",
    ],
    businessContext:
      "Merchants needed AI-powered product search integrated into their existing storefront search input, without replacing the host storefront's native search UI or owning the host page.",
    engineeringDecisions: [
      {
        title: "Capture-phase keyboard handling on native inputs",
        decision:
          "Discover native search inputs defensively and attach capture-phase keyboard handlers so the widget can intercept and augment the host search.",
        rationale:
          "Host storefront DOM and event behavior are outside the widget's ownership.",
        tradeoff:
          "Capturing events at the document level can interfere with host behavior if selectors are too broad.",
      },
      {
        title: "Debounced product autocomplete",
        decision:
          "Debounce product suggestions and present defensive, configurable results UI within the widget boundary.",
        rationale:
          "Search suggestions need to remain responsive without issuing a request for every keystroke.",
        tradeoff: "Debouncing trades immediacy for request stability.",
      },
      {
        title: "Mock/API boundary behind a flag",
        decision:
          "Use mocks in the audited branch with real endpoint wiring behind a flag.",
        rationale:
          "AI search used mocks in the audited branch; product suggestions used a real API.",
        tradeoff:
          "Avoids presenting mock results as live AI search; live AI search is not claimed.",
      },
    ],
    relatedCaseStudies: ["third-party-search-interception"],
    publicationStatus: "in-development",
    contentStatus: "needs-review",
    visibility: "public",
    displayOrder: 10,
    featured: true,
    featuredOrder: 1,
  },
  {
    ...webApplicationBase,
    id: "nextjs-kpi-dashboard",
    slug: "nextjs-kpi-dashboard",
    domain: "Analytics",
    title: "KPI Dashboard",
    role: "Frontend Engineer — contributor",
    shortDescription:
      "A data-driven analytics dashboard built with Next.js for exploring business data through interactive tables, advanced filtering, reports, charts, and KPI visualizations.",
    overview:
      "A data-driven analytics dashboard built with Next.js, designed to present and manage business data through interactive tables, advanced filtering, reports, charts, and KPI visualizations. The application handled large and dynamic datasets, with a focus on making complex information easier to explore, filter, and understand by transforming static data views into dynamic, API-driven interfaces.",
    individualContributions: [
      "Worked on the Users and Reports modules.",
      "Contributed to KPI features and data visualization.",
      "Integrated APIs and transformed static data views into dynamic interfaces in collaboration with the team.",
      "Worked with complex filtering and data-heavy UI components.",
    ],
    teamContext:
      "Team project. Contributed frontend features, API integration, and data-heavy UI components in collaboration with the team; presented in a text-only format.",
    engineeringHighlights: [
      "Advanced filtering across data-heavy views",
      "Interactive charts & KPI visualizations",
      "Dynamic reports & API-driven rendering",
    ],
    featuredFunctionality: [
      "Advanced filtering across data-heavy views",
      "Interactive charts and KPI visualizations",
      "Dynamic reports and data presentation",
      "User data management",
      "API-driven data rendering",
    ],
    technologies: ["Next.js", "React", "JavaScript", "API Integration"],
    relatedCaseStudies: [],
    publicationStatus: "in-development",
    contentStatus: "confirmed",
    visibility: "public",
    showcaseAuthorized: true,
    textOnly: true,
    displayOrder: 30,
  },
  {
    ...webApplicationBase,
    id: "clinic-booking",
    slug: "clinic-booking",
    domain: "Healthcare & Scheduling",
    imageSource: "development-screenshot",
    fullPageImage: {
      src: "/projects/web-applications/clinic booking/cover.jpeg",
      alt: "Clinic Management System full-page preview",
      width: 1763,
      height: 3355,
    },
    title: "Clinic Management System",
    role: "Personal Project — Frontend Developer",
    shortDescription:
      "Ongoing personal clinic management application (React, Firebase, Firestore) with a patient portal and admin dashboard.",
    overview:
      "A clinic management application designed to streamline daily clinic operations through a patient portal and an admin dashboard. Built as an ongoing personal project (V1.0.0 core features in development).",
    individualContributions: [
      "Doctors Management: Manage doctor profiles and information.",
      "Schedules & Clinics: Configure doctors' working hours, clinic schedules, and appointment durations.",
      "Appointment Booking: Allow patients to browse available appointment times and book appointments.",
      "Patients Management: Manage patient records and information.",
      "Appointments Dashboard: View and manage appointments through a centralized dashboard.",
      "Dashboard Statistics: Display real data and key clinic statistics.",
      "Form Validation & UI States: Handle form validation, loading, empty, and error states.",
    ],
    teamContext:
      "Ongoing personal project currently in development; not yet completed, production-ready, or publicly deployed.",
    engineeringHighlights: [
      "Patient portal & admin dashboard",
      "Doctor schedules & appointment durations",
      "Centralized appointments & statistics",
      "Form validation, loading, empty & error states",
    ],
    featuredFunctionality: [
      "Doctors Management: Manage doctor profiles and information",
      "Schedules & Clinics: Configure doctors' working hours, clinic schedules, and appointment durations",
      "Appointment Booking: Browse available appointment times and book appointments",
      "Patients Management & Appointments Dashboard with real clinic statistics",
      "Form Validation & UI States: loading, empty, and error handling",
    ],
    technologies: ["React", "Firebase", "Firestore"],
    relatedCaseStudies: [],
    publicationStatus: "in-development",
    contentStatus: "confirmed",
    visibility: "public",
    showcaseAuthorized: true,
    displayOrder: 20,
  },
]
