"use client"

import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { useMemo, useState } from "react"
import { getProjectAccent, PROJECT_CATEGORY_META, type Project, type ProjectFilterId } from "@/content/types"
import ProjectPreviewWindow from "@/components/ProjectPreviewWindow"
import { ECOMMERCE_STOREFRONT_DISCLAIMER } from "@/content/media"

interface ProjectGalleryProps {
  projects: Project[]
  filters: { id: ProjectFilterId; label: string; count: number }[]
}

function previewLabel(project: Project): string {
  if (project.category === "developer-tools") return "GitHub"
  return "Preview"
}

function liveLabel(project: Project): string {
  if (project.category === "developer-tools") return "Marketplace"
  return "Live site"
}

export default function ProjectGallery({ projects, filters }: ProjectGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>("all")
  const reduceMotion = useReducedMotion()
  const visibleProjects = useMemo(
    () => activeFilter === "all" ? projects : projects.filter((project) => project.category === activeFilter),
    [activeFilter, projects]
  )

  return (
    <>
      <div className="gallery-filter-wrap">
        <div className="gallery-filters" role="group" aria-label="Filter projects by category">
          {filters.map((filter) => (
            <button
              className={`gallery-filter${activeFilter === filter.id ? " is-active" : ""}`}
              type="button"
              aria-pressed={activeFilter === filter.id}
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
            >
              <span>{filter.label}</span><span className="filter-count" aria-label={`${filter.count} projects`}>{filter.count}</span>
            </button>
          ))}
        </div>
        {/* <p className="gallery-order">Curated order <span aria-hidden="true">↕</span></p> */}
      </div>

      <motion.div className="gallery-grid" layout>
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleProjects.map((project, index) => {
            const contribution = project.individualContributions[0]
            const isInDevelopment = project.publicationStatus === "in-development"
            return (
              <motion.article
                className={`gallery-card${project.textOnly ? " gallery-card--text-only" : ""}`}
                key={project.slug}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                style={{ "--card-accent": getProjectAccent(project) } as React.CSSProperties}
              >
                <div className="project-file-tab">
                  <span className="project-file-tab__label">{PROJECT_CATEGORY_META[project.category].label}</span>
                  <span className="project-file-tab__meta">
                    {isInDevelopment ? (
                      <span className="status-pill status-pill--dev">In Development</span>
                    ) : null}
                    <span className="project-file-tab__number">{String(index + 1).padStart(2, "0")}</span>
                  </span>
                </div>
                {project.textOnly ? null : <ProjectPreviewWindow project={project} />}
                <div className="gallery-card-content">
                  <span className="project-symbol" aria-hidden="true">{"</>"}</span>
                  <h2><Link className="project-title-link ql-focus-ring" href={`/projects/${project.slug}`}>{project.title}<ArrowUpRight size={17} aria-hidden="true" /></Link></h2>
                  <p className="gallery-description">{project.shortDescription}</p>
                  <div className="gallery-contribution"><span className="contribution-label">MY CONTRIBUTION</span><p>{contribution ?? "Team project; individual contributions are being documented."}</p></div>
                  <div className="gallery-card-footer">
                    <ul className="project-tech-labels" aria-label="Technologies">
                      {project.technologies.slice(0, 4).map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                    <div className="project-actions">
              {project.previewUrl ? <a href={project.previewUrl} target="_blank" rel="noreferrer">{previewLabel(project)} <ArrowUpRight size={13} aria-hidden="true" /></a> : null}
              {project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noreferrer">{liveLabel(project)} <ArrowUpRight size={13} aria-hidden="true" /></a> : null}
                      <Link href={`/projects/${project.slug}`}>Details <ArrowUpRight size={13} aria-hidden="true" /></Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </AnimatePresence>
      </motion.div>
      <p className="gallery-endnote">{ECOMMERCE_STOREFRONT_DISCLAIMER}</p>
      <p className="gallery-teamnote">A team environment shaped each of these projects. The detail pages describe individual contributions in context.</p>
    </>
  )
}
