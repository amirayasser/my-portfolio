export interface LabExperiment {
  id: string
  title: string
  description: string
  status: "planned"
  relatedProduction?: string
}

/**
 * Engineering Playground foundation.
 * Future independently rebuilt demos; nothing here is presented as Amira's independent work yet.
 */
export const labExperiments: LabExperiment[] = [
  {
    id: "interactive-search-autocomplete",
    title: "Interactive search autocomplete",
    description: "Rebuild debounced suggestions, keyboard navigation, and result states from scratch.",
    status: "planned",
    relatedProduction: "Related production contribution documented under Promate / AI Shopping Assistant.",
  },
  {
    id: "dynamic-product-configurator",
    title: "Dynamic product configurator",
    description: "Explore conditional fields, variants, and dynamic price/image updates.",
    status: "planned",
    relatedProduction: "Related production contributions documented under shared product configuration.",
  },
  {
    id: "configurable-product-grid",
    title: "Configurable product grid",
    description: "Contained/fluid and grid/slider options, responsive reveals, and configuration.",
    status: "planned",
    relatedProduction: "Related production contributions documented under Arasco.",
  },
  {
    id: "category-mega-menu",
    title: "Category mega menu",
    description: "Recursive category flattening and keyboard-accessible navigation.",
    status: "planned",
    relatedProduction: "Related production contribution documented under Promate.",
  },
  {
    id: "interactive-reels-viewer",
    title: "Interactive reels viewer",
    description: "Full-screen responsive overlay, scroll lock, autoplay, and lazy loading.",
    status: "planned",
    relatedProduction: "Related production contribution documented under Warazan.",
  },
  {
    id: "animated-buttons",
    title: "Animated buttons",
    description: "Small pencil-style press effects and hover choreography.",
    status: "planned",
  },
  {
    id: "dual-handle-price-range-slider",
    title: "Dual-handle price range slider",
    description: "Accessible two-thumb range input with keyboard support.",
    status: "planned",
    relatedProduction: "Related production contribution documented under Rybal.",
  },
  {
    id: "state-synchronization",
    title: "State synchronization",
    description: "Compare external mutations, event-driven refresh, and shared state patterns.",
    status: "planned",
    relatedProduction: "Related production contributions documented under El Gaze3 / shared store.",
  },
  {
    id: "reusable-component-experiments",
    title: "Reusable component experiments",
    description: "Small independently rebuilt components with documented trade-offs.",
    status: "planned",
    relatedProduction: "Related production contributions documented in shared libraries.",
  },
]
