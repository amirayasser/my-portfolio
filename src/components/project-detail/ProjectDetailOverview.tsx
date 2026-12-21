"use client"

import { ArrowUpRight, Store } from "lucide-react"
import PencilHighlight from "@/components/PencilHighlight"
import SketchCard from "@/components/SketchCard"
import { formatPublicationStatus, type Project } from "@/content/types"

interface ProjectDetailOverviewProps {
  project: Project
}

export default function ProjectDetailOverview({
  project,
}: ProjectDetailOverviewProps) {
  return (
    <section className="detail-overview" aria-labelledby="overview-title">
      <div className="detail-section-heading">
        <p className="eyebrow">01 · Project overview</p>
      </div>
      <h2 id="overview-title" className="detail-section-title">
        About <PencilHighlight color="mint">this project</PencilHighlight>
      </h2>
      <SketchCard accent="paper" hover={false} className="overview-card">
        <p className="overview-body">{project.overview}</p>
        {project.businessContext ? (
          <p className="overview-context">{project.businessContext}</p>
        ) : null}
        {project.clientStores && project.clientStores.length > 0 ? (
          <div className="overview-client-stores">
            <p className="eyebrow overview-client-stores__label">
              <Store size={12} aria-hidden="true" /> Live stores using this theme
            </p>
            <div className="overview-client-stores__list">
              {project.clientStores.map((store) => (
                <a
                  key={store.url}
                  href={store.url}
                  target="_blank"
                  rel="noreferrer"
                  className="overview-client-store-pill ql-focus-ring"
                >
                  <span>{store.name}</span>
                  {store.domain ? <em>{store.domain}</em> : null}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </SketchCard>
      {project.publicationStatus && project.publicationStatus !== "unknown" ? (
        <p className="detail-status">
          <span className="status-label">Status</span>{" "}
          <span className="status-value">
            <PencilHighlight color="mint">
              {formatPublicationStatus(project.publicationStatus)}
            </PencilHighlight>
          </span>
        </p>
      ) : null}
    </section>
  )
}
