import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Layers,
  Scale,
  ShieldAlert,
} from "lucide-react"
import {
  getProjectAccent,
  getProjectDomain,
  type Project,
  type ProjectMedia,
} from "@/content/types"
import PencilHighlight from "@/components/PencilHighlight"
import SiteFooter from "@/components/SiteFooter"
import SketchDivider from "@/components/SketchDivider"
import {
  getAdjacentEngineeringStories,
  getEngineeringStoryBySlug,
  getProjectsForEngineeringStory,
  getPublicEngineeringStories,
} from "@/content"

interface EngineeringDetailPageProps {
  params: Promise<{ slug: string }>
}

function getProjectThumbnail(project: Project): ProjectMedia | undefined {
  return (
    project.showcasePair?.desktop ??
    (project.imageSource !== "extension-icon" ? project.coverImage : undefined) ??
    project.desktopImages?.[0] ??
    project.mobileImages?.[0] ??
    project.fullPageImage
  )
}

export function generateStaticParams() {
  return getPublicEngineeringStories().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: EngineeringDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const story = getEngineeringStoryBySlug(slug)
  if (!story) return { title: "Engineering case study | Amira Yasser" }
  return { title: `${story.title} | Amira Yasser`, description: story.summary }
}

export default async function EngineeringDetailPage({ params }: EngineeringDetailPageProps) {
  const { slug } = await params
  const story = getEngineeringStoryBySlug(slug)
  if (!story) notFound()

  const relatedProjects = getProjectsForEngineeringStory(story)
  const { previous, next } = getAdjacentEngineeringStories(slug)

  return (
    <div className="projects-page engineering-detail-page">
      <article className="projects-shell project-detail-shell">
        <Link className="detail-back ql-focus-ring" href="/engineering">
          <ArrowLeft size={15} aria-hidden="true" /> All case studies
        </Link>

        <header className="detail-header engineering-detail-header">
          <p className="eyebrow">Engineering case study</p>
          <h1>{story.title}</h1>
          <p className="engineering-detail-header__summary">{story.summary}</p>
          {story.technologies.length > 0 ? (
            <ul className="project-tech-labels engineering-detail-header__tags" aria-label="Technologies">
              {story.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          ) : null}
        </header>

        <div className="engineering-bento">
          <section className="engineering-card engineering-card--context">
            <p className="eyebrow engineering-card__label">
              <Compass size={13} aria-hidden="true" /> Context
            </p>
            <p className="engineering-card__body">{story.context}</p>
          </section>
          <section className="engineering-card engineering-card--problem">
            <p className="eyebrow engineering-card__label">
              <AlertTriangle size={13} aria-hidden="true" /> Problem
            </p>
            <p className="engineering-card__body">{story.problem}</p>
          </section>
        </div>

        <div className="engineering-bento">
          <section className="engineering-card engineering-card--contribution">
            <div className="detail-section-heading">
              <p className="eyebrow engineering-card__label">
                <CheckCircle2 size={13} aria-hidden="true" /> My contribution
              </p>
              <span>Individual</span>
            </div>
            <ul className="detail-bullets">
              {story.personalContribution.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>

          <section className="engineering-card engineering-card--constraints">
            <div className="detail-section-heading">
              <p className="eyebrow engineering-card__label">
                <ShieldAlert size={13} aria-hidden="true" /> Constraints
              </p>
              <span>{String(story.constraints.length).padStart(2, "0")}</span>
            </div>
            <ul className="detail-bullets">
              {story.constraints.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        </div>

        <section className="detail-featured">
          <div className="detail-section-heading">
            <p className="eyebrow">
              <Layers size={13} aria-hidden="true" /> Solution overview
            </p>
            <span>{String(story.implementationOverview.length).padStart(2, "0")} steps</span>
          </div>
          <h2 className="detail-section-title">
            How it was <PencilHighlight color="mint">built</PencilHighlight>
          </h2>
          <ol className="detail-feature-list">
            {story.implementationOverview.map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="detail-featured engineering-card--tradeoffs">
          <div className="detail-section-heading">
            <p className="eyebrow engineering-card__label">
              <Scale size={13} aria-hidden="true" /> Trade-offs
            </p>
            <span>{String(story.tradeoffs.length).padStart(2, "0")}</span>
          </div>
          <ul className="detail-bullets">
            {story.tradeoffs.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        {relatedProjects.length > 0 ? (
          <section className="detail-related">
            <div className="detail-section-heading">
              <p className="eyebrow">Related projects</p>
              <span>{String(relatedProjects.length).padStart(2, "0")}</span>
            </div>
            <div className="related-projects-grid">
              {relatedProjects.map((project) => {
                const thumb = getProjectThumbnail(project)
                const domain = getProjectDomain(project)
                return (
                  <Link
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    className="related-project-card ql-focus-ring"
                    style={{ "--story-accent": getProjectAccent(project) } as React.CSSProperties}
                  >
                    <span className="related-project-card__media">
                      {thumb ? (
                        <Image
                          src={thumb.src}
                          alt={thumb.alt}
                          fill
                          loading="lazy"
                          sizes="(max-width: 760px) 100vw, 18rem"
                          className="related-project-card__img"
                        />
                      ) : (
                        <span className="related-project-card__placeholder" aria-hidden="true">
                          {project.title.slice(0, 2).toUpperCase()}
                        </span>
                      )}
                    </span>
                    <span className="related-project-card__foot">
                      <span className="related-project-card__domain">{domain}</span>
                      <strong className="related-project-card__title">
                        <span>{project.title}</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </strong>
                    </span>
                  </Link>
                )
              })}
            </div>
          </section>
        ) : null}

        {(previous || next) ? (
          <nav className="detail-project-nav" aria-label="Previous and next case studies">
            {previous ? (
              <Link href={`/engineering/${previous.slug}`} className="detail-project-nav-link ql-focus-ring">
                <span><ArrowLeft size={15} aria-hidden="true" /> Previous</span>
                <strong>{previous.title}</strong>
              </Link>
            ) : <span />}
            {next ? (
              <Link href={`/engineering/${next.slug}`} className="detail-project-nav-link ql-focus-ring next">
                <span>Next</span>
                <strong>{next.title}</strong>
              </Link>
            ) : null}
          </nav>
        ) : null}
        <SketchDivider />
        <SiteFooter />
      </article>
    </div>
  )
}
