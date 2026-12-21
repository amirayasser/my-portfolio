import { ArrowUpRight } from "lucide-react"
import { type Project } from "@/content/types"

interface ProjectDetailTechStackProps {
  project: Project
}

export default function ProjectDetailTechStack({
  project,
}: ProjectDetailTechStackProps) {
  return (
    <div className="detail-bottom-links">
      <div className="detail-tech">
        <span className="eyebrow">Technologies used</span>
        <p>{project.technologies.join(" · ")}</p>
      </div>
      <div className="detail-external">
        {project.previewUrl ? (
          <a href={project.previewUrl} target="_blank" rel="noreferrer">
            {project.category === "developer-tools" ? "GitHub" : "Preview"} <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        ) : null}
        {project.liveUrl ? (
          <a href={project.liveUrl} target="_blank" rel="noreferrer">
            {project.category === "developer-tools" ? "Marketplace" : "Live site"} <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        ) : null}
        {project.figmaUrl ? (
          <a href={project.figmaUrl} target="_blank" rel="noreferrer">
            Figma reference <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </div>
  )
}
