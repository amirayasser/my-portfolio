import type { ExperienceEntry } from "./types"

export const experiences: ExperienceEntry[] = [
  {
    id: "neoxero",
    company: "Neoxero",
    role: "Frontend Engineer",
    location: "Hybrid",
    period: "Feb 2025 – Present",
    type: "Full-time",
    summary:
      "Frontend engineer on production Zid and Salla e-commerce themes, shared React packages, and an AI shopping assistant.",
    contributions: [
      "Built production storefront UI for Zid and Salla themes — cart, MiniCart, product configuration, search, navigation, and configurable layouts.",
      "Developed reusable React components and helpers in shared frontend packages used by both legacy Twig and modern Jinja storefronts.",
      "Integrated third-party SDKs, researching new platform features before bringing their behavior into React.",
      "Implemented API request adaptation and response normalization for legacy and modern storefront consumers, toward a shared compatible interface.",
      "Executed Twig → Jinja legacy migration tasks, taking on challenging themes early, then stabilized storefronts after migration.",
      "Investigated and fixed production issues across SDK, storefront, and build-pipeline layers, alongside customer-requested features and ongoing maintenance.",
      "Owned the Company Admin Dashboard end-to-end and built search-interceptor features for the AI Shopping Assistant storefront widget and Client Dashboard Support page.",
    ],
    focusAreas: [
      "Production e-commerce",
      "Reusable React components",
      "Shared frontend packages",
      "Third-party SDK integration",
      "API normalization",
      "Legacy migration",
      "Production debugging",
      "Cross-team collaboration",
    ],
    skills: [
      "React",
      "TypeScript",
      "JavaScript",
      "Zid SDK",
      "Salla",
      "Twig/Jinja",
      "TanStack Query",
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
      "Connected the React frontend with a Laravel backend and implemented WebSocket real-time notifications.",
      "Managed active project state and team assignment workflows.",
    ],
    focusAreas: ["Kanban UI", "Drag and drop", "Real-time updates", "Laravel API integration"],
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
      "Built an intuitive chat UI with streaming response visualization, prompt history, and markdown formatting.",
      "Integrated the frontend with AI streaming APIs and handled real-time message state.",
      "Crafted a responsive dark/light layout tailored for high engagement.",
    ],
    focusAreas: ["Conversational UI", "Streaming responses", "Responsive layout"],
    skills: [
      "React",
      "JavaScript",
      "AI Streaming UI",
      "Tailwind CSS",
      "REST APIs",
    ],
  },
]
