export interface SkillGroup {
  label: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend",
    skills: ["React", "Next.js", "Redux Toolkit", "TypeScript", "JavaScript (ES6+)"],
  },
  {
    label: "Styling",
    skills: ["Tailwind CSS", "SCSS", "Ant Design", "CSS Modules"],
  },
  {
    label: "Architecture",
    skills: ["Provider Pattern", "Web Components", "Modular Redux Slices", "Reusable Component Systems"],
  },
  {
    label: "Performance",
    skills: ["Lazy Loading", "Dynamic Imports", "Memoization", "Code Splitting"],
  },
  {
    label: "Tooling",
    skills: ["Git", "Webpack", "Vite", "npm workspaces"],
  },
]
