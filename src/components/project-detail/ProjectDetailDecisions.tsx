"use client"

import { GitBranch, Lightbulb, Scale } from "lucide-react"
import PencilHighlight from "@/components/PencilHighlight"
import { useInView } from "@/hooks/useInView"
import { type EngineeringDecision } from "@/content/types"

interface ProjectDetailDecisionsProps {
  decisions: EngineeringDecision[]
}

const ADR_ACCENTS = [
  "var(--ql-mint)",
  "var(--ql-lavender)",
  "var(--ql-olive-soft)",
  "var(--ql-mauve-soft)",
] as const

export default function ProjectDetailDecisions({
  decisions,
}: ProjectDetailDecisionsProps) {
  const [gridRef, inView] = useInView<HTMLDivElement>({ threshold: 0.1 })

  if (decisions.length === 0) return null

  return (
    <section className="detail-decisions" aria-labelledby="decisions-title">
      <div className="detail-section-heading">
        <p className="eyebrow">Engineering decisions &amp; solutions</p>
        <span>{String(decisions.length).padStart(2, "0")}</span>
      </div>
      <h2 id="decisions-title" className="detail-section-title">
        Choices and <PencilHighlight color="mint">trade-offs</PencilHighlight>
      </h2>
      <div
        ref={gridRef}
        className={`detail-decision-grid${inView ? " is-visible" : ""}`}
      >
        {decisions.map((item, index) => (
          <article
            key={item.title}
            className="detail-decision-card"
            style={{
              "--adr-accent": ADR_ACCENTS[index % ADR_ACCENTS.length],
              "--adr-delay": `${index * 90}ms`,
            } as React.CSSProperties}
          >
            <div className="detail-decision-card__head">
              <span className="detail-decision-card__badge">
                <GitBranch size={12} aria-hidden="true" />
                ADR {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{item.title}</h3>
            </div>

            <div className="detail-decision-card__choice">
              <span className="decision-label">Chosen approach</span>
              <p>{item.decision}</p>
            </div>

            {(item.rationale || item.tradeoff) ? (
              <div className="detail-decision-card__split">
                {item.rationale ? (
                  <div className="detail-decision-card__pane detail-decision-card__pane--why">
                    <span className="decision-label">
                      <Lightbulb size={12} aria-hidden="true" /> Reasoning
                    </span>
                    <p>{item.rationale}</p>
                  </div>
                ) : null}
                {item.tradeoff ? (
                  <div className="detail-decision-card__pane detail-decision-card__pane--tradeoff">
                    <span className="decision-label">
                      <Scale size={12} aria-hidden="true" /> Trade-off
                    </span>
                    <p>{item.tradeoff}</p>
                  </div>
                ) : null}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  )
}
