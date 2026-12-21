export interface EngineeringSpecialization {
  id: string
  title: string
  description: string
  diagram: "components" | "interaction" | "reuse" | "integration"
}

export const engineeringSpecializations: EngineeringSpecialization[] = [
  {
    id: "frontend-engineering",
    title: "Frontend Engineering",
    description:
      "Building responsive React applications and reliable user-facing functionality.",
    diagram: "components",
  },
  {
    id: "advanced-ui-engineering",
    title: "Advanced UI Engineering",
    description:
      "Implementing interactive interfaces, thoughtful animations, and complex visual components.",
    diagram: "interaction",
  },
  {
    id: "reusable-component-systems",
    title: "Reusable Component Systems",
    description:
      "Developing configurable components and shared frontend functionality across multiple projects.",
    diagram: "reuse",
  },
  {
    id: "platform-integration-debugging",
    title: "Platform Integration & Debugging",
    description:
      "Investigating production issues, integrating third-party SDKs, and supporting legacy and modern architectures.",
    diagram: "integration",
  },
]
