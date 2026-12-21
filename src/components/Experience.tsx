"use client"

import { profile } from "@/content/profile"
import { experiences } from "@/content/experience"
import { useInView } from "@/hooks/useInView"
import DoodleDecoration from "@/components/DoodleDecoration"
import ExperienceLadder from "@/components/ExperienceLadder"
import type { ExperienceEntry } from "@/content/types"

const conceptualMilestones: Record<string, string> = {
  spica: "Frontend Foundations",
  goserv: "Interactive Application Development",
  neoxero: "Production E-commerce Development",
}

// `experiences` is already newest-first (Neoxero, Go Serv, Spica): the readable
// list stays reverse-chronological.
const orderedExperiences: ExperienceEntry[] = experiences
export default function Experience() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.12, rootMargin: "0px 0px -5% 0px" })
  // The climb runs the other way: earliest role on the bottom rung, newest at the top.
  const climbOrder = [...orderedExperiences].reverse().map((entry) => entry.company)

  return (
    <section id="experience" className="home-experience" aria-labelledby="experience-title">
      <div className="section-inner">
        <div className="section-heading sketch-section-heading">
          <div>
            <p className="eyebrow">Professional experience</p>
            <h2 id="experience-title">My journey so far.</h2>
          </div>
          <p className="section-intro">
            Real employment history at the companies I&apos;ve worked at, sketched as a hand-drawn climbing
            ladder — a small croquis figure makes its way up as you scroll. Conceptual milestones mark areas
            of experience, not invented titles or dates.
          </p>
          <DoodleDecoration variant="leaf" className="section-doodle" size={28} />
        </div>

        <div className={`staircase staircase--graphite${inView ? " is-visible" : ""}`} ref={ref}>
          <ExperienceLadder milestones={climbOrder} />

          <ol className="staircase__steps">
            {orderedExperiences.map((entry, index) => (
              <li
                className="stair-step"
                key={entry.id}
                style={{ "--reveal-delay": `${index * 180}ms`, "--step-index": index } as React.CSSProperties}
              >
                <span className="stair-step__milestone">
                  {conceptualMilestones[entry.id] ?? `Milestone ${String(index + 1).padStart(2, "0")}`}
                </span>
                <article className={`stair-step__card${index === 0 ? " stair-step__card--current" : ""}`}>
                  <header className="stair-step__header">
                    <div className="stair-step__title">
                      <h3 className="stair-step__company">{entry.company}</h3>
                      <p className="stair-step__role">{entry.role}</p>
                    </div>
                    <p className="stair-step__period">
                      <span>{entry.period}</span>
                      <span>
                        {entry.type}
                        {entry.location ? ` · ${entry.location}` : ""}
                      </span>
                    </p>
                  </header>
                  <p className="stair-step__summary">{entry.summary}</p>

                  {entry.contributions.length > 0 ? (
                    <section className="stair-step__group" aria-label={`Key contributions at ${entry.company}`}>
                      <h4 className="stair-step__group-title">Key contributions</h4>
                      <ul className="stair-step__contributions">
                        {entry.contributions.map((contribution) => (
                          <li key={contribution}>{contribution}</li>
                        ))}
                      </ul>
                    </section>
                  ) : null}

                  <div className="stair-step__footer">
                    {entry.focusAreas?.length ? (
                      <div className="stair-step__group">
                        <h4 className="stair-step__group-title">Focus areas</h4>
                        <ul className="stair-step__chips">
                          {entry.focusAreas.map((area) => (
                            <li key={area}>{area}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                    {entry.skills.length > 0 ? (
                      <div className="stair-step__group">
                        <h4 className="stair-step__group-title">Stack</h4>
                        <ul className="stair-step__stack">
                          {entry.skills.slice(0, 8).map((skill) => (
                            <li key={skill}>{skill}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </article>
                <span className="stair-step__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              </li>
            ))}
          </ol>
        </div>

        <p className="staircase-recognition">
          <DoodleDecoration variant="sparkle" size={18} /> {profile.recognition}
        </p>
      </div>
    </section>
  )
}
