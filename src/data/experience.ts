export interface TimelineMilestone {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  contributions: string[];
  skills: string[];
}

export const experiences: TimelineMilestone[] = [
  {
    id: "neoxero",
    company: "Neoxero",
    role: "Frontend Engineer",
    location: "Hybrid",
    period: "Feb 2025 – Present",
    type: "Full-time",
    summary:
      "Engineered production frontend architectures across large-scale ecommerce infrastructure, enterprise KPI dashboards, and shared monorepo packages.",
    contributions: [
      "Built dynamic form engine (schema-driven validation) & SKU variant configurator supporting 10K+ products.",
      "Developed enterprise RBAC & 5-level organizational tree hierarchy for KPI management.",
      "Architected modular Redux Toolkit slices and optimized performance via lazy loading and code splitting.",
    ],
    skills: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Next.js",
      "Ant Design",
      "Tailwind CSS",
    ],
  },
  {
    id: "goserv",
    company: "Go Serv",
    role: "Frontend Developer",
    location: "Mansoura",
    period: "Nov 2024 – Jan 2025",
    type: "Full-time On-site",
    summary:
      "Developed an internal Trello-clone task management web app for company team workflows with real-time updates.",
    contributions: [
      "Built interactive Kanban boards with drag-and-drop columns and task card modals.",
      "Connected React frontend with Laravel backend and implemented WebSocket real-time notifications.",
      "Managed active project state and team assignment workflows.",
    ],
    skills: [
      "React",
      "Laravel Backend API",
      "WebSockets",
      "State Management",
      "CSS",
    ],
  },
  {
    id: "spica",
    company: "Spica",
    role: "Frontend Developer",
    location: "6th of October (Remote)",
    period: "Feb 2024 – Mar 2024",
    type: "Remote",
    summary:
      "Developed a responsive ChatGPT-like conversational web interface providing affordable AI assistant capabilities.",
    contributions: [
      "Built intuitive chat UI with streaming response visualization, prompt history, and markdown formatting.",
      "Integrated frontend with AI streaming APIs and handled real-time message state.",
      "Crafted sleek dark/light mode responsive layout tailored for high engagement.",
    ],
    skills: [
      "React",
      "JavaScript",
      "AI Streaming UI",
      "Tailwind CSS",
      "REST APIs",
    ],
  },
];
