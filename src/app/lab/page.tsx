import type { Metadata } from "next"
import PencilHighlight from "@/components/PencilHighlight"
import SiteFooter from "@/components/SiteFooter"
import { labExperiments } from "@/content/lab"

export const metadata: Metadata = {
  title: "My little code lab | Amira Yasser",
  description:
    "An extensible space for future independently developed frontend experiments. Planned demos are clearly marked.",
}

/** Engineering Playground foundation; incomplete demonstrations hidden or clearly marked planned. */
export default function LabPage() {
  return (
    <div className="projects-page lab-page">
      <div className="projects-shell">
        <header className="projects-intro">
          <p className="projects-kicker"><span>Engineering playground</span><span>Foundation</span></p>
          <h1>My little <PencilHighlight color="mint">code lab</PencilHighlight>.</h1>
          <p className="projects-lede">
            A space for experimenting, rebuilding ideas, and exploring the details behind frontend engineering.
          </p>
        </header>

        <ul className="lab-list">
          {labExperiments.map((experiment) => (
            <li className="lab-item" key={experiment.id}>
              <div className="lab-item__heading">
                <h2>{experiment.title}</h2>
                <span className="lab-item__status">Planned</span>
              </div>
              <p>{experiment.description}</p>
              {experiment.relatedProduction ? <p className="lab-item__related">{experiment.relatedProduction}</p> : null}
            </li>
          ))}
        </ul>

        <p className="gallery-endnote">
          These are intended to become part of independent technical learning and implementation practice. No
          demonstrations are presented as independently implemented work, and no proprietary source code is
          copied. Production contributions are documented in project case studies.
        </p>
      </div>
      <div className="projects-shell"><SiteFooter /></div>
    </div>
  )
}
