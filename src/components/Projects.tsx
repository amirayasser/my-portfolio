import PencilHighlight from "@/components/PencilHighlight"
import SketchButton from "@/components/SketchButton"
import FeaturedProjectsGrid from "@/components/FeaturedProjectsGrid"
import { getFeaturedProjects, getPublicProjects } from "@/content/projects"

export default function Projects() {
  const featuredProjects = getFeaturedProjects({ limit: 6 })
  const allProjects = getPublicProjects()

  return (
    <section className="section work-section" id="work" aria-labelledby="work-title">
      <div className="section-heading sketch-section-heading">
        <div>
          <p className="eyebrow">Featured projects</p>
          <h2 id="work-title">
            Things I&apos;ve <PencilHighlight color="mint">helped build</PencilHighlight>.
          </h2>
        </div>
        <p className="section-intro">
          A selection of production projects, interactive storefronts, and frontend systems I&apos;ve contributed
          to.
        </p>
      </div>

      <FeaturedProjectsGrid featuredProjects={featuredProjects} allProjects={allProjects} />

      <div className="work-more">
        <p>Contributions made within collaborative teams.</p>
        <SketchButton href="/projects" arrow>View All Projects</SketchButton>
      </div>
    </section>
  )
}
