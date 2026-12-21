"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Expand, Monitor, Smartphone, X } from "lucide-react"
import {
  type Project,
  type ProjectGallerySection,
  type ProjectMedia,
} from "@/content/types"

interface PrintItem {
  key: string
  media: ProjectMedia
  kind: "desktop" | "mobile"
  tag: string
  title: string
  description?: string
  group: "featured" | "comparison" | "page" | "secondary"
}

interface LightboxEntry {
  media: ProjectMedia
  kind: "desktop" | "mobile"
  context?: string
}

interface ProjectGallerySectionsProps {
  project: Project
  sections: ProjectGallerySection[]
  sourceLabel: string
}

function inferKind(media: ProjectMedia): "desktop" | "mobile" {
  if (media.width && media.height && media.width <= 520) return "mobile"
  return "desktop"
}

function buildGalleryBuckets(sections: ProjectGallerySection[]) {
  const deskPrints: PrintItem[] = []
  const comparisonPrints: PrintItem[] = []

  for (const section of sections) {
    if (section.kind === "feature") {
      for (const item of section.items) {
        deskPrints.push({
          key: `feature:${section.title}:${item.media.src}`,
          media: item.media,
          kind: inferKind(item.media),
          tag: "Feature",
          title: item.title,
          description: item.description,
          group: "featured",
        })
      }
    } else if (section.kind === "comparison") {
      for (const state of section.states) {
        comparisonPrints.push({
          key: `comparison:${section.title}:${state.media.src}`,
          media: state.media,
          kind: inferKind(state.media),
          tag: state.stateLabel,
          title: state.stateLabel,
          description: state.description,
          group: "comparison",
        })
      }
    } else if (section.kind === "pages") {
      for (const media of section.items) {
        deskPrints.push({
          key: `pages:${section.title}:${media.src}`,
          media,
          kind: inferKind(media),
          tag: inferKind(media) === "mobile" ? "Mobile page" : "Page",
          title: media.label ?? section.title,
          group: "page",
        })
      }
    } else if (section.kind === "long-page") {
      deskPrints.push({
        key: `long-page:${section.title}:${section.media.src}`,
        media: section.media,
        kind: inferKind(section.media),
        tag: "Full page",
        title: section.media.label ?? section.title,
        description: section.description,
        group: "page",
      })
    } else if (section.kind === "secondary") {
      for (const media of section.items) {
        deskPrints.push({
          key: `secondary:${section.title}:${media.src}`,
          media,
          kind: inferKind(media),
          tag: inferKind(media) === "mobile" ? "Mobile" : "Screen",
          title: media.label ?? "Additional capture",
          group: "secondary",
        })
      }
    }
  }

  return { deskPrints, comparisonPrints }
}

export default function ProjectGallerySections({
  project,
  sections,
  sourceLabel,
}: ProjectGallerySectionsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const { deskPrints, comparisonPrints } = buildGalleryBuckets(sections)

  // Chunk all prints into scattered editorial desks of up to 5 prints each.
  const deskChunks: PrintItem[][] = []
  for (let i = 0; i < deskPrints.length; i += 5) {
    deskChunks.push(deskPrints.slice(i, i + 5))
  }

  const allOrdered = [...comparisonPrints, ...deskPrints]
  const indexMap = new Map<string, number>()
  const lightboxItems: LightboxEntry[] = allOrdered.map((item, idx) => {
    indexMap.set(item.key, idx)
    return { media: item.media, kind: item.kind, context: item.title }
  })
  const totalItems = lightboxItems.length

  const openLightbox = (key: string, trigger: HTMLElement) => {
    const idx = indexMap.get(key)
    if (idx === undefined) return
    triggerRef.current = trigger
    setOpenIndex(idx)
  }

  const closeLightbox = useCallback(() => {
    setOpenIndex((current) => (current === null ? current : null))
  }, [])

  const step = useCallback(
    (direction: 1 | -1) => {
      setOpenIndex((current) =>
        current === null ? current : (current + direction + totalItems) % totalItems
      )
    },
    [totalItems],
  )

  useEffect(() => {
    if (openIndex === null) return
    closeRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox()
      if (event.key === "ArrowRight") step(1)
      if (event.key === "ArrowLeft") step(-1)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = previousOverflow
      triggerRef.current?.focus()
    }
  }, [openIndex, closeLightbox, step])

  return (
    <>
      <div className="editorial-showcase">
        {comparisonPrints.length > 0 ? (
          <div className="editorial-comparison" aria-label="Interactive state comparison">
            <div className="editorial-subhead">
              <p className="eyebrow">State comparison</p>
              <span>Side-by-side states of the same screen</span>
            </div>
            <div className="editorial-comparison__pair">
              {comparisonPrints.map((item, idx) => (
                <button
                  key={item.key}
                  type="button"
                  className={`editorial-print editorial-print--compare-${idx % 2 === 0 ? "left" : "right"} ql-focus-ring`}
                  onClick={(event) => openLightbox(item.key, event.currentTarget)}
                  aria-haspopup="dialog"
                  aria-label={`View ${item.title}: ${item.media.alt}`}
                >
                  <span className={`editorial-print__frame ${item.kind === "mobile" ? "editorial-print__frame--portrait" : "editorial-print__frame--landscape"}`}>
                    <Image
                      src={item.media.src}
                      alt={item.media.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 760px) 90vw, 24rem"
                      className={item.kind === "mobile" ? "editorial-print__img editorial-print__img--contain" : "editorial-print__img"}
                    />
                    <span className="editorial-print__zoom" aria-hidden="true">
                      <Expand size={13} /> Inspect
                    </span>
                  </span>
                  <span className="editorial-print__meta">
                    <span className="editorial-print__tag">{item.tag}</span>
                    {item.description ? <span className="editorial-print__desc">{item.description}</span> : null}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {deskChunks.map((chunk, chunkIdx) => (
          <div key={chunkIdx} className="editorial-desk" data-count={chunk.length} aria-label="Curated project screenshots">
            {chunk.map((item, index) => {
              const roleClass = index === 0 ? "editorial-print--featured" : `editorial-print--support-${index}`
              const frameClass =
                item.kind === "mobile"
                  ? "editorial-print__frame--portrait"
                  : "editorial-print__frame--landscape"

              return (
                <button
                  key={item.key}
                  type="button"
                  className={`editorial-print ${roleClass} ql-focus-ring`}
                  onClick={(event) => openLightbox(item.key, event.currentTarget)}
                  aria-haspopup="dialog"
                  aria-label={`View screenshot: ${item.media.alt}`}
                >
                  <span className={`editorial-print__frame ${frameClass}`}>
                    <Image
                      src={item.media.src}
                      alt={item.media.alt}
                      fill
                      loading="lazy"
                      sizes={index === 0 ? "(max-width: 860px) 100vw, 34rem" : "(max-width: 860px) 85vw, 20rem"}
                      className="editorial-print__img"
                    />
                    <span className="editorial-print__zoom" aria-hidden="true">
                      <Expand size={13} /> Inspect
                    </span>
                  </span>
                  <span className="editorial-print__meta">
                    <span className="editorial-print__tag">{item.tag}</span>
                    <strong className="editorial-print__title">{item.title}</strong>
                    {item.description ? <span className="editorial-print__desc">{item.description}</span> : null}
                  </span>
                </button>
              )
            })}
          </div>
        ))}

      </div>

      {openIndex !== null && lightboxItems[openIndex] ? (
        <div className="showcase-lightbox" role="dialog" aria-modal="true" aria-label={`${project.title} gallery viewer`}>
          <button
            type="button"
            className="showcase-lightbox__backdrop ql-focus-ring"
            onClick={closeLightbox}
            aria-label="Close screenshot viewer"
          />
          <div className="showcase-lightbox__panel">
            <div className="showcase-lightbox__bar">
              <p className="showcase-lightbox__meta">
                <span>
                  {lightboxItems[openIndex].kind === "desktop" ? <Monitor size={13} aria-hidden="true" /> : <Smartphone size={13} aria-hidden="true" />}
                  {lightboxItems[openIndex].kind === "desktop" ? "Desktop" : "Mobile"}
                </span>
                {lightboxItems[openIndex].context ? <strong>{lightboxItems[openIndex].context}</strong> : null}
                <span className="showcase-lightbox__count" aria-live="polite">
                  {openIndex + 1} / {lightboxItems.length}
                </span>
              </p>
              <button
                ref={closeRef}
                type="button"
                className="showcase-lightbox__close ql-focus-ring"
                onClick={closeLightbox}
                aria-label="Close screenshot viewer"
              >
                <X size={17} aria-hidden="true" />
              </button>
            </div>
            <div className="showcase-lightbox__scroller">
              <Image
                key={lightboxItems[openIndex].media.src}
                src={lightboxItems[openIndex].media.src}
                alt={lightboxItems[openIndex].media.alt}
                width={lightboxItems[openIndex].media.width ?? (lightboxItems[openIndex].kind === "desktop" ? 1440 : 390)}
                height={lightboxItems[openIndex].media.height ?? (lightboxItems[openIndex].kind === "desktop" ? 960 : 844)}
                sizes="(max-width: 900px) 100vw, 62rem"
                className="showcase-lightbox__img"
              />
              <p className="showcase-lightbox__source">{lightboxItems[openIndex].media.label ?? sourceLabel} · {sourceLabel}</p>
              <p className="showcase-lightbox__hint">Scroll for the full page · ← → to browse · Esc to close</p>
            </div>
            {lightboxItems.length > 1 ? (
              <>
                <button
                  type="button"
                  className="showcase-lightbox__nav showcase-lightbox__nav--prev ql-focus-ring"
                  onClick={() => step(-1)}
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="showcase-lightbox__nav showcase-lightbox__nav--next ql-focus-ring"
                  onClick={() => step(1)}
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  )
}
