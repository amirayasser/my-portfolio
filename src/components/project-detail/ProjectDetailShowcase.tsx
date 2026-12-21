import {
  type Project,
  type ProjectGallerySection,
  type ProjectMedia,
  type ProjectVideo,
} from "@/content/types"
import { getSourceLabel } from "./getSourceLabel"
import ProjectGallerySections from "./ProjectGallerySections"

interface ProjectDetailShowcaseProps {
  project: Project
  desktopImages: ProjectMedia[]
  mobileImages: ProjectMedia[]
  videos: ProjectVideo[]
  sourceLabel: string
  /**
   * Asset paths already shown in the Hero device composition (§3.1).
   * Matching media are excluded from the gallery by src identity, regardless
   * of which field or section references them. Assets stay in project data.
   */
  excludeMediaSrcs?: string[]
}

function excludeHeroMedia(
  sections: ProjectGallerySection[],
  excluded: ReadonlySet<string>,
): ProjectGallerySection[] {
  if (excluded.size === 0) return sections

  return sections.flatMap((section): ProjectGallerySection[] => {
    switch (section.kind) {
      case "feature": {
        const items = section.items.filter((item) => !excluded.has(item.media.src))
        return items.length > 0 ? [{ ...section, items }] : []
      }
      case "comparison": {
        const states = section.states.filter((state) => !excluded.has(state.media.src))
        return states.length > 0 ? [{ ...section, states }] : []
      }
      case "pages":
      case "secondary": {
        const items = section.items.filter((media) => !excluded.has(media.src))
        return items.length > 0 ? [{ ...section, items }] : []
      }
      case "long-page":
        return []
    }
  })
}

function collectSectionSrcs(sections: ProjectGallerySection[]): Set<string> {
  const srcs = new Set<string>()
  for (const section of sections) {
    if (section.kind === "feature") {
      section.items.forEach((item) => srcs.add(item.media.src))
    } else if (section.kind === "comparison") {
      section.states.forEach((state) => srcs.add(state.media.src))
    } else if (section.kind === "pages" || section.kind === "secondary") {
      section.items.forEach((media) => srcs.add(media.src))
    } else if (section.kind === "long-page") {
      srcs.add(section.media.src)
    }
  }
  return srcs
}

export default function ProjectDetailShowcase({
  project,
  desktopImages,
  mobileImages,
  videos,
  excludeMediaSrcs = [],
}: ProjectDetailShowcaseProps) {
  const excluded = new Set(excludeMediaSrcs)
  const structuredSections = excludeHeroMedia(project.gallerySections ?? [], excluded)
  const alreadyShown = collectSectionSrcs(structuredSections)

  const extraDesktop = desktopImages.filter(
    (media) => !excluded.has(media.src) && !alreadyShown.has(media.src),
  )
  const extraMobile = mobileImages.filter(
    (media) => !excluded.has(media.src) && !alreadyShown.has(media.src),
  )

  const sections: ProjectGallerySection[] = [...structuredSections]
  if (extraDesktop.length > 0) {
    sections.push({
      kind: "pages",
      title: "Desktop screens",
      items: extraDesktop,
    })
  }
  if (extraMobile.length > 0) {
    sections.push({
      kind: "pages",
      title: "Mobile screens",
      items: extraMobile,
    })
  }

  const hasGallery = sections.length > 0
  const resolvedSourceLabel = getSourceLabel(project.imageSource)

  return (
    <>
      {hasGallery && (
        <section className="detail-gallery" aria-label="Project gallery">
          <ProjectGallerySections
            project={project}
            sections={sections}
            sourceLabel={resolvedSourceLabel}
          />
        </section>
      )}
      {videos.length > 0 ? (
        <section className="detail-videos" aria-labelledby="videos-title">
          <div className="detail-section-heading">
            <p className="eyebrow">Video demonstrations</p>
            <span>{String(videos.length).padStart(2, "0")}</span>
          </div>
          <h2 id="videos-title" className="detail-section-title">
            Demo videos
          </h2>
          <div className="detail-video-grid">
            {videos.map((video) => (
              <figure key={video.src}>
                <video
                  controls
                  preload="metadata"
                  poster={video.poster}
                  aria-label={video.title ?? `${project.title} demonstration`}
                >
                  <source src={video.src} />
                </video>
                {(video.title || video.caption) ? (
                  <figcaption>
                    {video.title ? <strong>{video.title}</strong> : null}
                    {video.caption ? <span>{video.caption}</span> : null}
                  </figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        </section>
      ) : null}
    </>
  )
}
