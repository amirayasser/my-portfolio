export interface Project {
  id: string
  title: string
  subtitle: string
  system: string
  overview: string
  contributions: string[]
  challenges: { title: string; solution: string }[]
  architecture: string[]
  techStack: string[]
  metrics: { label: string; value: string; description: string }[]
}

export const projects: Project[] = [
  {
    id: "zid-ecommerce",
    title: "Ecommerce Infrastructure",
    subtitle: "High-scale product catalog, variant configurator & checkout flow",
    system: "Neoxero &bull; Storefront Platform",
    overview:
      "Engineered high-performance ecommerce frontend modules handling product catalogs, dynamic SKU variants, cart reconciliation, and multi-facet filtering.",
    contributions: [
      "Dynamic Form Engine for product attributes driven by schema validation.",
      "SKU variant selector with lazy-loaded combinations supporting 10K+ products.",
      "Redux Toolkit slices for cart, wishlist, discounts, and session persistence.",
      "Multi-facet search & filter engine serialized to URL parameters.",
    ],
    challenges: [
      {
        title: "Variant Performance (10K+ SKUs)",
        solution: "Pre-computed SKU lookup tables with lazy-loaded selectors to avoid rendering bottlenecks.",
      },
      {
        title: "Cart Session Synchronization",
        solution: "Redux-localStorage versioned syncing + server reconciliation on checkout.",
      },
    ],
    architecture: [
      "Container / Presentational React separation",
      "Domain-sliced Redux Toolkit architecture",
      "Schema-driven dynamic form engine",
    ],
    techStack: ["React", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Webpack"],
    metrics: [
      { label: "Pages Adopted", value: "12+", description: "Production storefront pages" },
      { label: "Catalog Scale", value: "10K+", description: "SKU variant combinations" },
      { label: "Facet Filters", value: "8", description: "Multi-criteria search facets" },
    ],
  },
  {
    id: "kpi-dashboard",
    title: "Enterprise KPI Dashboard",
    subtitle: "Performance tracking platform with RBAC & 5-level org hierarchy",
    system: "Neoxero &bull; Analytics Platform",
    overview:
      "Built enterprise dashboard frontend modules for organizational performance tracking, role-based access control, and batch KPI assignments.",
    contributions: [
      "Custom recursive tree component for navigating 5-level org hierarchies.",
      "Modular RBAC system with role templates and granular permission flags.",
      "Analytics reporting pages with date range filtering and CSV/PDF exports.",
      "Integration of Ant Design library into unified company design system.",
    ],
    challenges: [
      {
        title: "Deep Org Tree Selection",
        solution: "Lazy-loaded tree nodes with indeterminate checkbox states and flat ID mapping.",
      },
      {
        title: "Granular Permission Enforcement",
        solution: "Centralized RBAC utility checking permissions at action & component level.",
      },
    ],
    architecture: [
      "Recursive tree UI with lazy data loading",
      "RBAC middleware & permission gating",
      "Redux Toolkit domain state normalization",
    ],
    techStack: ["React", "TypeScript", "Redux Toolkit", "Ant Design", "SCSS"],
    metrics: [
      { label: "Role Templates", value: "5+", description: "Admin, Manager, Viewer & Custom" },
      { label: "Permission Flags", value: "20+", description: "Action-level access controls" },
      { label: "Org Depth", value: "5 Levels", description: "Hierarchical company tree" },
    ],
  },
  {
    id: "ai-search",
    title: "AI Search & Assistant",
    subtitle: "Conversational AI workflow & real-time streaming interface",
    system: "Neoxero &bull; AI Workspace",
    overview:
      "Frontend interface for AI-powered assistant queries, real-time response streaming via SSE, and smart dashboard integrations.",
    contributions: [
      "Real-time streaming response handler using Server-Sent Events (SSE).",
      "Reusable query input, prompt history, and result visualizer components.",
      "Request cancellation handling via AbortController for mid-stream aborts.",
    ],
    challenges: [
      {
        title: "Non-blocking Streaming UI",
        solution: "Progressive buffer parser updating UI seamlessly without UI thread lag.",
      },
    ],
    architecture: [
      "Server-Sent Events (SSE) stream buffer",
      "AbortController request management",
      "Modular AI chat design tokens",
    ],
    techStack: ["React", "TypeScript", "Redux Toolkit", "Tailwind CSS"],
    metrics: [
      { label: "AI Components", value: "4+", description: "Extended design tokens" },
      { label: "Stream Latency", value: "<50ms", description: "Real-time token rendering" },
    ],
  },
]
