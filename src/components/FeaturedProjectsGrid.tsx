"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import SketchArrow from "@/components/SketchArrow"
import PencilFrame from "@/components/PencilFrame"
import ProjectPreviewWindow from "@/components/ProjectPreviewWindow"
import { getProjectAccent, getProjectDomain, getProjectDomains, type Project } from "@/content/types"

interface FeaturedProjectsGridProps {
  featuredProjects: Project[]
  allProjects: Project[]
}

type DomainGroupId =
  | "all"
  | "fashion"
  | "sports"
  | "food"
  | "electronics"
  | "beauty"
  | "home"
  | "tech"

const DOMAIN_GROUPS: { id: DomainGroupId; label: string }[] = [
  { id: "all", label: "Featured" },
  { id: "fashion", label: "Fashion & Boutique" },
  { id: "sports", label: "Sports" },
  { id: "food", label: "Food & Coffee" },
  { id: "electronics", label: "Electronics" },
  { id: "beauty", label: "Beauty & Care" },
  { id: "home", label: "Home & Lifestyle" },
  { id: "tech", label: "Tech & Tools" },
]

function mapDomainLabelToGroup(rawDomain: string): Exclude<DomainGroupId, "all"> {
  const domain = rawDomain.toLowerCase()
  if (domain.includes("fashion") || domain.includes("abaya") || domain.includes("boutique")) return "fashion"
  if (domain.includes("sport")) return "sports"
  if (domain.includes("pet")) return "home"
  if (domain.includes("coffee") || domain.includes("food") || domain.includes("beverage")) return "food"
  if (domain.includes("electronic") || domain.includes("mobile")) return "electronics"
  if (domain.includes("beauty") || domain.includes("perfume") || domain.includes("pharmacy") || domain.includes("cosmetic")) return "beauty"
  if (
    domain.includes("home") ||
    domain.includes("cleaning") ||
    domain.includes("lighting") ||
    domain.includes("lifestyle") ||
    domain.includes("watch") ||
    domain.includes("retail") ||
    domain.includes("agriculture") ||
    domain.includes("marketplace")
  ) {
    return "home"
  }
  return "tech"
}

function getProjectDomainGroups(project: Project): Exclude<DomainGroupId, "all">[] {
  return Array.from(new Set(getProjectDomains(project).map(mapDomainLabelToGroup)))
}

export default function FeaturedProjectsGrid({
  featuredProjects,
  allProjects,
}: FeaturedProjectsGridProps) {
  const [activeDomain, setActiveDomain] = useState<DomainGroupId>("all")

  const filters = useMemo(() => {
    const counts = new Map<DomainGroupId, number>()
    counts.set("all", featuredProjects.length)
    for (const project of allProjects) {
      for (const group of getProjectDomainGroups(project)) {
        counts.set(group, (counts.get(group) ?? 0) + 1)
      }
    }
    return DOMAIN_GROUPS.filter((group) => (counts.get(group.id) ?? 0) > 0).map((group) => ({
      ...group,
      count: counts.get(group.id) ?? 0,
    }))
  }, [featuredProjects.length, allProjects])

  const visibleProjects = useMemo(() => {
    if (activeDomain === "all") return featuredProjects
    const filtered = allProjects.filter((project) =>
      getProjectDomainGroups(project).includes(activeDomain)
    )
    if (activeDomain === "tech") {
      return [...filtered].sort((a, b) => {
        if (a.id === "foldiva") return -1
        if (b.id === "foldiva") return 1
        return 0
      })
    }
    return filtered
  }, [activeDomain, featuredProjects, allProjects])

  return (
    <>
      <div className="gallery-filter-wrap">
        <div className="gallery-filters" role="group" aria-label="Filter projects by domain">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`gallery-filter${activeDomain === filter.id ? " is-active" : ""}`}
              aria-pressed={activeDomain === filter.id}
              onClick={() => setActiveDomain(filter.id)}
            >
              <span>{filter.label}</span>
              <span className="filter-count" aria-label={`${filter.count} projects`}>
                {filter.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="featured-projects">
        {visibleProjects.map((project, index) => (
          <PencilFrame as="article" className="project-feature-card" key={project.slug} stroke="rgba(38, 35, 31, 0.42)">
            <div
              className="project-feature-card__inner"
              style={{ "--card-accent": getProjectAccent(project) } as React.CSSProperties}
            >
              <div className="project-file-tab">
                <span className="project-file-tab__label">
                  {project.platform} · {getProjectDomain(project)}
                </span>
                <span className="project-file-tab__number">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="project-media">
                <ProjectPreviewWindow project={project} />
              </div>
              <div className="project-copy">
                <span className="project-symbol" aria-hidden="true">{"</>"}</span>
                <h3>
                  <Link className="ql-focus-ring" href={`/projects/${project.slug}`}>
                    {project.title}
                  </Link>
                </h3>
                <p className="project-description">{project.shortDescription}</p>
                <div className="project-contribution">
                  <span>MY CONTRIBUTION</span>
                  <p>{project.individualContributions[0] ?? "Team project; individual contributions are being documented."}</p>
                </div>
                <div className="project-meta">
                  <ul className="project-tech-labels" aria-label="Technologies">
                    {project.technologies.slice(0, 3).map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                  <Link className="view-details ql-focus-ring" href={`/projects/${project.slug}`}>
                    View Details <SketchArrow />
                  </Link>
                  {project.previewUrl ? (
                    <a className="view-details ql-focus-ring" href={project.previewUrl} target="_blank" rel="noreferrer">
                      {project.category === "developer-tools" ? "GitHub" : "Preview"} <SketchArrow />
                    </a>
                  ) : null}
                  {project.liveUrl ? (
                    <a className="view-details ql-focus-ring" href={project.liveUrl} target="_blank" rel="noreferrer">
                      {project.category === "developer-tools" ? "Marketplace" : "Live"} <SketchArrow />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </PencilFrame>
        ))}
      </div>
    </>
  )
}
