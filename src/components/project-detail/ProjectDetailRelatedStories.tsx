"use client"

import Link from "next/link"
import { ArrowUpRight, Layers } from "lucide-react"
import PencilHighlight from "@/components/PencilHighlight"
import { type EngineeringStory } from "@/content/types"

interface ProjectDetailRelatedStoriesProps {
  stories: EngineeringStory[]
}

const STORY_ACCENTS = [
  "var(--ql-mint)",
  "var(--ql-lavender)",
  "var(--ql-olive-soft)",
] as const

export default function ProjectDetailRelatedStories({
  stories,
}: ProjectDetailRelatedStoriesProps) {
  if (stories.length === 0) return null

  return (
    <section
      id="behind-interface"
      className="detail-related"
      aria-labelledby="behind-interface-title"
    >
      <div className="detail-related-blueprint">
        <div className="detail-related-header">
          <div>
            <p className="eyebrow detail-related-eyebrow">
              <Layers size={13} aria-hidden="true" />
              Related engineering case studies · {String(stories.length).padStart(2, "0")}
            </p>
            <h2 id="behind-interface-title" className="detail-section-title">
              Behind the <PencilHighlight color="lavender">interface</PencilHighlight>.
            </h2>
          </div>
          <p className="detail-related-subtitle">
            Under-the-hood architecture, constraints, and engineering trade-offs.
          </p>
        </div>

        <div className="detail-related-grid">
          {stories.map((story, index) => (
            <Link
              key={story.slug}
              href={`/engineering/${story.slug}`}
              className="detail-related-card ql-focus-ring"
              style={{
                "--story-accent": STORY_ACCENTS[index % STORY_ACCENTS.length],
              } as React.CSSProperties}
            >
              <span className="detail-related-card__tab">
                <span className="detail-related-card__num">
                  CASE {String(index + 1).padStart(2, "0")}
                </span>
                <span className="detail-related-card__cta">
                  Read <ArrowUpRight size={13} aria-hidden="true" />
                </span>
              </span>
              <span className="detail-related-card__body">
                <h3 className="detail-related-card__title">{story.title}</h3>
                <p className="detail-related-card__summary">{story.summary}</p>
                {story.technologies.length > 0 ? (
                  <ul className="project-tech-labels detail-related-card__tags" aria-label="Technologies">
                    {story.technologies.slice(0, 3).map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                ) : null}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
