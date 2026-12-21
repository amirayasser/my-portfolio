import type { Metadata } from "next"
import Link from "next/link"
import SketchArrow from "@/components/SketchArrow"
import PencilHighlight from "@/components/PencilHighlight"
import SketchDivider from "@/components/SketchDivider"
import SiteFooter from "@/components/SiteFooter"
import { getPublicEngineeringStories } from "@/content/engineering-stories"

export const metadata: Metadata = {
  title: "Behind the interface — Engineering Case Studies | Amira Yasser",
  description:
    "Concise engineering case studies: context, problems, constraints, individual contributions, solution overviews, trade-offs, and related projects.",
}

/** Engineering case-study index. */
export default function EngineeringPage() {
  const stories = getPublicEngineeringStories()

  return (
    <div className="projects-page engineering-page">
      <div className="projects-shell">
        <header className="projects-intro">
          <p className="projects-kicker"><span>Engineering</span><span>{String(stories.length).padStart(2, "0")} case studies</span></p>
          <h1>
            <PencilHighlight color="mint">Behind the interface.</PencilHighlight>
          </h1>
          <p className="projects-lede">
            The interesting part isn&apos;t always what you see. Sometimes, it&apos;s the problem that had to be
            solved to make it work.
          </p>
        </header>

        <SketchDivider />

        <div className="case-study-list">
          {stories.map((story, index) => (
            <article className="case-study-row" key={story.slug}>
              <span className="case-study-row__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div className="case-study-row__body">
                <h2>
                  <Link className="ql-focus-ring" href={`/engineering/${story.slug}`}>{story.title}</Link>
                </h2>
                <p>{story.summary}</p>
                <p className="case-study-row__tech">{story.technologies.slice(0, 5).join(" · ")}</p>
              </div>
              <Link className="view-details ql-focus-ring" href={`/engineering/${story.slug}`}>
                Read <SketchArrow />
              </Link>
            </article>
          ))}
        </div>
      </div>
      <div className="projects-shell"><SiteFooter /></div>
    </div>
  )
}
