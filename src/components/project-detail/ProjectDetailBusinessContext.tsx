import { type Project } from "@/content/types"

interface ProjectDetailBusinessContextProps {
  project: Project
}

export default function ProjectDetailBusinessContext({
  project,
}: ProjectDetailBusinessContextProps) {
  if (!project.businessContext) return null

  return (
    <section className="detail-business-context" aria-labelledby="business-context-title">
      <div className="detail-section-heading">
        <p className="eyebrow">Business context</p>
        <span>02</span>
      </div>
      <h2 id="business-context-title" className="detail-section-title">
        Why it was needed
      </h2>
      <p className="detail-section-supporting">{project.businessContext}</p>
    </section>
  )
}
