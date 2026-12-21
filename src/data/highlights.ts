export interface EngineeringHighlight {
  title: string
  problem: string
  solution: string
  impact: string
  tags: string[]
}

export const engineeringHighlights: EngineeringHighlight[] = [
  {
    title: "Dynamic Form Engine (Product Fields)",
    problem: "Hardcoding configurable product attributes across hundreds of categories was unsustainable.",
    solution: "Designed a schema-driven form engine managing declarative field types, conditional validation, and visibility.",
    impact: "Reduced code needed for new field types from ~200 lines to a ~20-line schema.",
    tags: ["Schema-Driven", "Dynamic UI", "Validation"],
  },
  {
    title: "RBAC & Granular Access Control",
    problem: "Enterprise clients required varied permission levels across dashboards, reports, and team management.",
    solution: "Built a centralized permission utility checking action flags and conditionally rendering gated UI elements.",
    impact: "Unified access control across 20+ permission flags with zero visual noise.",
    tags: ["RBAC", "Access Control", "Enterprise"],
  },
  {
    title: "File Upload with Validation + AbortController",
    problem: "Large file uploads needed real-time progress feedback, size/MIME validation, and cancellation.",
    solution: "Implemented Fetch API with AbortController for instant cancellation and client-side validation.",
    impact: "Blocked ~90% of invalid files client-side and prevented wasted server bandwidth.",
    tags: ["AbortController", "Validation", "UX"],
  },
  {
    title: "Recursive Tree Selection UI",
    problem: "Assigning KPIs across 5-level company hierarchies with hundreds of nodes caused UI lag.",
    solution: "Engineered recursive tree component with lazy-loaded children and indeterminate checkbox states.",
    impact: "Smooth navigation across 200+ organizational nodes without performance drops.",
    tags: ["Recursive Tree", "Lazy Loading", "Hierarchy"],
  },
]
