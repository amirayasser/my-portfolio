import type { Metadata } from "next"
import ProjectGallery from "@/components/ProjectGallery"
import PencilHighlight from "@/components/PencilHighlight"
import SiteFooter from "@/components/SiteFooter"
import { getProjectFiltersWithCounts, getPublicProjects } from "@/content/projects"

export const metadata: Metadata = {
  title: "Selected Projects | Amira Yasser",
  description: "A selection of frontend projects and team contributions by Amira Yasser.",
}

export default function ProjectsPage() {
  const projects = getPublicProjects()
  return (
    <div className="projects-page">
      <div className="projects-shell">
        <header className="projects-intro">
          <p className="projects-kicker"><span>Complete projects gallery</span><span>{String(projects.length).padStart(2, "0")} projects</span></p>
          <h1>Things I&apos;ve <PencilHighlight color="mint">helped build</PencilHighlight>.</h1>
          <p className="projects-lede">A selection of production projects, interactive storefronts, shared tools, and legacy products. Each project is a team effort; this index highlights what I contributed.</p>
        </header>
        <ProjectGallery projects={projects} filters={getProjectFiltersWithCounts()} />
      </div>
      <div className="projects-shell"><SiteFooter /></div>
    </div>
  )
}
