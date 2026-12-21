import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { type Project, type ProjectMedia } from "@/content/types"
import { getSourceLabel } from "./getSourceLabel"
import ProjectShowcaseComposition from "./ProjectShowcaseComposition"

interface ProjectDetailHeroProps {
  project: Project
}

export function resolveHeroVisuals(project: Project): {
  desktop?: ProjectMedia
  mobile?: ProjectMedia
} {
  const desktop =
    project.showcasePair?.desktop ??
    (project.imageSource !== "extension-icon" ? project.coverImage : undefined) ??
    project.desktopImages?.[0] ??
    project.fullPageImage

  const mobile = project.showcasePair?.mobile ?? project.mobileImages?.[0]

  return { desktop, mobile }
}

export default function ProjectDetailHero({ project }: ProjectDetailHeroProps) {
  const { desktop, mobile } = resolveHeroVisuals(project)

  return (
    <>
      <Link className="detail-back ql-focus-ring" href="/projects">
        <ArrowLeft size={15} aria-hidden="true" /> All projects
      </Link>
      <section className="detail-hero-showcase" aria-label={`${project.title} showcase`}>
        <div className={`showcase-composition${project.textOnly ? " showcase-composition--text-only" : ""}`}>
          <ProjectShowcaseComposition
            project={project}
            desktop={desktop}
            mobile={mobile}
            sourceLabel={getSourceLabel(project.imageSource)}
            headingLevel="h1"
            priority
          />
        </div>
      </section>
    </>
  )
}
