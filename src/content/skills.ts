import type { SkillGroup } from "./types"

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    skills: [
      "React",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "HTML",
      "CSS",
      "SCSS",
      "Tailwind CSS",
      "Responsive Design",
      "RTL",
      "Animation",
    ],
  },
  {
    id: "state-management-data",
    label: "State Management and Data",
    skills: ["Redux Toolkit", "TanStack Query", "REST API integration"],
  },
  {
    id: "browser-platform",
    label: "Browser and Platform Engineering",
    skills: [
      "Shadow DOM",
      "DOM Events",
      "Fetch API",
      "XMLHttpRequest",
      "IntersectionObserver",
      "LocalStorage",
      "SessionStorage",
      "Web Storage",
      "Debugging",
      "Compatibility",
      "Testing exposure",
    ],
  },
  {
    id: "architecture-tools",
    label: "Architecture and Tools",
    skills: [
      "Git",
      "Vite",
      "Storybook",
      "TanStack Start",
      "Web Components",
      "Twig",
      "Jinja",
    ],
  },
  {
    id: "platforms",
    label: "Platforms",
    skills: ["Zid", "Salla", "Zid SDK"],
  },
]

/** Core technologies shown in the compact homepage strip. */
export const coreTechnologies: string[] = [
  "React",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "Redux Toolkit",
  "Tailwind CSS",
  "TanStack Query",
]
