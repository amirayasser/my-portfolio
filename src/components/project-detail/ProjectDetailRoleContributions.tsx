"use client"

import PencilHighlight from "@/components/PencilHighlight"
import SketchCard from "@/components/SketchCard"
import { type Project } from "@/content/types"

interface ProjectDetailRoleContributionsProps {
  project: Project
}

export default function ProjectDetailRoleContributions({
  project,
}: ProjectDetailRoleContributionsProps) {
  return (
    <section className="detail-contribution" aria-labelledby="role-title">
      <div className="detail-section-heading">
        <p className="eyebrow">02 · My contributions</p>
      </div>
      <h2 id="role-title" className="detail-section-title">
        What I <PencilHighlight color="lavender">built &amp; owned</PencilHighlight>
      </h2>
      <SketchCard accent="lavender" hover={false} className="contribution-card">
        {project.contributionSections && project.contributionSections.length > 0 ? (
          <div className="detail-contribution-groups">
            {project.contributionSections.map((group) => (
              <div key={group.title} className="detail-contribution-group">
                <h3 className="detail-contribution-group-title">{group.title}</h3>
                <ul className="detail-contribution-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : project.individualContributions.length > 0 ? (
          <ul className="detail-contribution-list">
            {project.individualContributions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          <p className="overview-body">Individual contributions are still being documented.</p>
        )}
        {project.teamContext ? (
          <div className="detail-team-context">
            <p className="eyebrow">Team context</p>
            {project.teamContext.split("\n\n").map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ) : null}
      </SketchCard>
    </section>
  )
}
