import type { Metadata } from "next"
import { notFound } from "next/navigation"
import SiteFooter from "@/components/SiteFooter"
import { getProjectBySlug, getPublicProjects } from "@/content/projects"
import { getEngineeringStoriesForProject } from "@/content"
import ProjectDetailHero, { resolveHeroVisuals } from "@/components/project-detail/ProjectDetailHero"
import ProjectDetailOverview from "@/components/project-detail/ProjectDetailOverview"
import ProjectDetailRoleContributions from "@/components/project-detail/ProjectDetailRoleContributions"
import ProjectDetailChallenges from "@/components/project-detail/ProjectDetailChallenges"
import ProjectDetailDecisions from "@/components/project-detail/ProjectDetailDecisions"
import ProjectDetailShowcase from "@/components/project-detail/ProjectDetailShowcase"
import ProjectDetailRelatedStories from "@/components/project-detail/ProjectDetailRelatedStories"
import ProjectDetailNav from "@/components/project-detail/ProjectDetailNav"
import ProjectDetailDisclaimer from "@/components/project-detail/ProjectDetailDisclaimer"

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getPublicProjects().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return { title: "Project | Amira Yasser" }
  return {
    title: `${project.title} | Amira Yasser`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} | Amira Yasser`,
      description: project.shortDescription,
      type: "website",
    },
  }
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()
  const publicProjects = getPublicProjects()
  const projectIndex = publicProjects.findIndex((item) => item.slug === slug)
  const previousProject =
    projectIndex > 0 ? publicProjects[projectIndex - 1] : undefined
  const nextProject =
    projectIndex >= 0 && projectIndex < publicProjects.length - 1
      ? publicProjects[projectIndex + 1]
      : undefined
  const relatedStories = getEngineeringStoriesForProject(slug)
  const sourceLabel = project.imageSource
  // §3.1: screenshots shown in the Hero device composition must not reappear in the gallery.
  const heroVisuals = resolveHeroVisuals(project)
  const heroMediaSrcs = [
    heroVisuals.desktop?.src,
    heroVisuals.mobile?.src,
    project.fullPageImage?.src,
  ].filter((src): src is string => Boolean(src))

  return (
    <div className="projects-page project-detail-page">
      <article className="projects-shell project-detail-shell">
        <ProjectDetailHero project={project} />
        <div className="detail-content">
          <ProjectDetailOverview project={project} />
          <ProjectDetailRoleContributions project={project} />
        </div>
        <ProjectDetailShowcase
          project={project}
          desktopImages={project.desktopImages ?? []}
          mobileImages={project.mobileImages ?? []}
          videos={project.videos ?? []}
          sourceLabel={sourceLabel}
          excludeMediaSrcs={heroMediaSrcs}
        />
        <ProjectDetailChallenges challenges={project.technicalChallenges ?? []} />
        <ProjectDetailDecisions decisions={project.engineeringDecisions ?? []} />
        <ProjectDetailRelatedStories stories={relatedStories} />
        <ProjectDetailNav previous={previousProject} next={nextProject} />
        <ProjectDetailDisclaimer category={project.category} />
        <SiteFooter />
      </article>
    </div>
  )
}
