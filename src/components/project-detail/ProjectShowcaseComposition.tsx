"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  FoldVertical,
  Layers,
  Monitor,
  Package,
  Smartphone,
  Terminal,
  UnfoldVertical,
  X,
} from "lucide-react"
import {
  getProjectAccent,
  getProjectDomain,
  type Project,
  type ProjectMedia,
} from "@/content/types"

export interface ShowcaseLightboxItem {
  media: ProjectMedia
  kind: "desktop" | "mobile"
}

interface ProjectShowcaseCompositionProps {
  project: Project
  /** Primary desktop screenshot. When omitted, a truthful project-specific fallback renders. */
  desktop?: ProjectMedia
  /** Genuine mobile screenshot. When omitted, a companion info/feature card occupies the slot. */
  mobile?: ProjectMedia
  /** Additional screenshots shown as thumbnails under the composition. */
  extraImages?: ShowcaseLightboxItem[]
  sourceLabel: string
  headingLevel?: "h1" | "h3"
  priority?: boolean
}

/**
 * Shared Laptop + Phone/Companion + Info Card composition for project detail pages.
 * Renders verified desktop/mobile screenshots in device frames with lightbox inspection,
 * or truthful companion/sketchbook visuals when screenshots are absent or inapplicable.
 */
export default function ProjectShowcaseComposition({
  project,
  desktop,
  mobile,
  extraImages = [],
  sourceLabel,
  headingLevel = "h3",
  priority = false,
}: ProjectShowcaseCompositionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const laptopLightboxMedia = project.fullPageImage ?? desktop
  const items: ShowcaseLightboxItem[] = [
    ...(laptopLightboxMedia ? [{ media: laptopLightboxMedia, kind: "desktop" as const }] : []),
    ...(mobile ? [{ media: mobile, kind: "mobile" as const }] : []),
    ...extraImages,
  ]

  const openLightbox = (index: number, trigger: HTMLElement) => {
    triggerRef.current = trigger
    setOpenIndex(index)
  }

  const closeLightbox = useCallback(() => {
    setOpenIndex((current) => (current === null ? current : null))
  }, [])

  const step = useCallback(
    (direction: 1 | -1) => {
      setOpenIndex((current) =>
        current === null ? current : (current + direction + items.length) % items.length
      )
    },
    [items.length],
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

  const isExtension = project.imageSource === "extension-icon" || project.category === "developer-tools"
  const isLibrary = project.category === "shared-libraries"
  const TitleTag = headingLevel

  const liveLabel = project.category === "developer-tools" ? "Marketplace" : "View Live Site"
  const previewLabel =
    project.category === "developer-tools" && project.previewUrl?.includes("github.com")
      ? "GitHub"
      : "View Preview"

  const accent = getProjectAccent(project)
  const extensionOnlyStage = isExtension && !mobile

  return (
    <>
      {project.textOnly ? null : (
        <div
          className={`showcase-stage ${extensionOnlyStage ? "showcase-stage--extension" : "showcase-stage--pair"}`}
          style={{ "--card-accent": accent } as React.CSSProperties}
        >
        {extensionOnlyStage ? (
          desktop ? (
            <div className="extension-stage-window extension-stage-window--combo">
              <button
                type="button"
                className="extension-stage-window__banner-btn ql-focus-ring"
                onClick={(event) => openLightbox(0, event.currentTarget)}
                aria-haspopup="dialog"
                aria-label={`View banner: ${desktop.alt}`}
              >
                <Image
                  src={desktop.src}
                  alt={desktop.alt}
                  width={desktop.width ?? 1280}
                  height={desktop.height ?? 640}
                  priority={priority}
                  sizes="(max-width: 900px) 100vw, 44rem"
                  className="extension-stage-window__img"
                />
              </button>
              {project.coverImage ? (
                <div className="extension-stage-window__profile">
                  <Image
                    src={project.coverImage.src}
                    alt={project.coverImage.alt}
                    width={project.coverImage.width ?? 512}
                    height={project.coverImage.height ?? 512}
                    priority={priority}
                    className="extension-stage-window__cover"
                  />
                  <div className="extension-stage-window__meta">
                    <span className="eyebrow">{project.platform}</span>
                    <strong>{project.title}</strong>
                    <p>
                      {project.publicationStatus === "published"
                        ? "Published on Visual Studio Marketplace"
                        : project.publicationStatus}
                    </p>
                  </div>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="extension-stage-window">
              <ExtensionLaptopScreen project={project} priority={priority} />
            </div>
          )
        ) : (
          <>
            {desktop ? (
              <button
                type="button"
                className="device device--laptop ql-focus-ring"
                onClick={(event) => openLightbox(0, event.currentTarget)}
                aria-haspopup="dialog"
                aria-label={`View desktop screenshot: ${desktop.alt}`}
              >
                <span className="device__lid">
                  <span className="device__camera" aria-hidden="true" />
                  <span className="device__screen device__screen--laptop">
                    <Image
                      src={desktop.src}
                      alt=""
                      fill
                      priority={priority}
                      sizes="(max-width: 900px) 100vw, 42rem"
                      className="device__img"
                    />
                  </span>
                  <span className="device__view-hint" aria-hidden="true">
                    <Expand size={13} /> View full screenshot
                  </span>
                </span>
                <span className="device__base" aria-hidden="true" />
                <span className="device__caption">
                  <Monitor size={13} aria-hidden="true" /> Desktop{desktop.label ? <em>{desktop.label}</em> : null}
                </span>
              </button>
            ) : (
              <div className="device device--laptop device--static" aria-label={`${project.title} preview`}>
                <span className="device__lid">
                  <span className="device__camera" aria-hidden="true" />
                  <span className="device__screen device__screen--laptop">
                    {isExtension ? (
                      <ExtensionLaptopScreen project={project} priority={priority} />
                    ) : (
                      <SketchLaptopScreen project={project} isLibrary={isLibrary} />
                    )}
                  </span>
                </span>
                <span className="device__base" aria-hidden="true" />
                <span className="device__caption">
                  <Monitor size={13} aria-hidden="true" />{" "}
                  {isExtension ? "VS Code editor preview" : isLibrary ? "Package architecture" : "Desktop preview"}
                </span>
              </div>
            )}

            {mobile ? (
              <button
                type="button"
                className="device device--phone ql-focus-ring"
                onClick={(event) => openLightbox(desktop ? 1 : 0, event.currentTarget)}
                aria-haspopup="dialog"
                aria-label={`View mobile screenshot: ${mobile.alt}`}
              >
                <span className="device__phone-body">
                  <span className="device__island" aria-hidden="true" />
                  <span className="device__screen device__screen--phone">
                    <Image
                      src={mobile.src}
                      alt=""
                      fill
                      priority={priority}
                      sizes="(max-width: 900px) 55vw, 11rem"
                      className="device__img"
                    />
                  </span>
                  <span className="device__side-button device__side-button--power" aria-hidden="true" />
                  <span className="device__side-button device__side-button--volume" aria-hidden="true" />
                </span>
                <span className="device__caption">
                  <Smartphone size={13} aria-hidden="true" /> Mobile{mobile.label ? <em>{mobile.label}</em> : null}
                </span>
              </button>
            ) : (
              <CompanionPanel project={project} isExtension={isExtension} isLibrary={isLibrary} />
            )}
          </>
        )}

        <p className="showcase-stage__source">{sourceLabel}</p>
      </div>
      )}

      <aside
        className="showcase-info"
        style={{ "--card-accent": accent } as React.CSSProperties}
        aria-label={`${project.title} overview`}
      >
        <div className="showcase-info__eyebrow-row">
          <p className="eyebrow showcase-info__eyebrow">
            {project.platform} · {getProjectDomain(project)}
          </p>
          {project.publicationStatus === "in-development" ? (
            <span className="status-pill status-pill--dev">In Development</span>
          ) : null}
        </div>
        <TitleTag className="showcase-info__title">{project.title}</TitleTag>
        <p className="showcase-info__description">{project.shortDescription}</p>
        {project.role ? (
          <p className="showcase-info__role">
            <span>Role:</span> {project.role}
          </p>
        ) : null}
        {(project.showcaseTags?.length ?? 0) > 0 || project.technologies.length > 0 ? (
          <ul className="project-tech-labels showcase-info__tags" aria-label="Technologies">
            {(project.showcaseTags && project.showcaseTags.length > 0
              ? project.showcaseTags
              : project.technologies
            ).map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        ) : null}
        {project.liveUrl || project.previewUrl || project.figmaUrl ? (
          <div className="showcase-info__actions">
            {project.liveUrl ? (
              <a
                className="showcase-info__cta ql-focus-ring"
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
              >
                {liveLabel} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ) : null}
            {project.previewUrl ? (
              <a
                className="showcase-info__cta showcase-info__cta--secondary ql-focus-ring"
                href={project.previewUrl}
                target="_blank"
                rel="noreferrer"
              >
                {previewLabel} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ) : null}
            {project.figmaUrl ? (
              <a
                className="showcase-info__cta showcase-info__cta--secondary ql-focus-ring"
                href={project.figmaUrl}
                target="_blank"
                rel="noreferrer"
              >
                Figma Reference <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ) : null}
          </div>
        ) : null}
      </aside>

      {extraImages.length > 0 ? (
        <div className="showcase-extras">
          <p className="eyebrow showcase-extras__label">More screenshots</p>
          <ul className="showcase-extras__grid">
            {extraImages.map((item, extraIndex) => {
              const lightboxIndex = (desktop ? 1 : 0) + (mobile ? 1 : 0) + extraIndex
              return (
                <li key={item.media.src}>
                  <button
                    type="button"
                    className="showcase-thumb ql-focus-ring"
                    onClick={(event) => openLightbox(lightboxIndex, event.currentTarget)}
                    aria-haspopup="dialog"
                    aria-label={`View screenshot: ${item.media.alt}`}
                  >
                    <span className="showcase-thumb__img">
                      <Image
                        src={item.media.src}
                        alt=""
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 40vw, 10rem"
                        className="device__img"
                      />
                    </span>
                    <span className="showcase-thumb__label">{item.media.label ?? item.kind}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}

      {openIndex !== null && items[openIndex] ? (
        <div className="showcase-lightbox" role="dialog" aria-modal="true" aria-label={`${project.title} screenshot viewer`}>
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
                  {items[openIndex].kind === "desktop" ? <Monitor size={13} aria-hidden="true" /> : <Smartphone size={13} aria-hidden="true" />}
                  {items[openIndex].kind === "desktop" ? "Desktop" : "Mobile"}
                </span>
                {items[openIndex].media.label ? <strong>{items[openIndex].media.label}</strong> : null}
                <span className="showcase-lightbox__count" aria-live="polite">
                  {openIndex + 1} / {items.length}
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
                key={items[openIndex].media.src}
                src={items[openIndex].media.src}
                alt={items[openIndex].media.alt}
                width={items[openIndex].media.width ?? (items[openIndex].kind === "desktop" ? 1440 : 390)}
                height={items[openIndex].media.height ?? (items[openIndex].kind === "desktop" ? 960 : 844)}
                sizes="(max-width: 900px) 100vw, 62rem"
                className="showcase-lightbox__img"
              />
              <p className="showcase-lightbox__source">{items[openIndex].media.label ?? sourceLabel} · {sourceLabel}</p>
              <p className="showcase-lightbox__hint">Scroll for the full page · ← → to browse · Esc to close</p>
            </div>
            {items.length > 1 ? (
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

function ExtensionLaptopScreen({ project, priority }: { project: Project; priority: boolean }) {
  // Editor preview (not a photograph/screenshot): shows the extension's folded
  // state on a demo config. Real captures can replace this via showcasePair.desktop.
  const foldedLines = [
    { key: '"store":', value: "{ ... }" },
    { key: '"theme":', value: "{ ... }" },
    { key: '"pages":', value: "{ ... }" },
    { key: '"components":', value: "{ ... }" },
    { key: '"products":', value: "[ ... ]" },
  ]

  return (
    <div className="device-fallback device-fallback--extension" aria-label={`${project.title} editor preview`}>
      <div className="editor-preview__tabbar">
        <span className="editor-preview__tab">{project.slug}-showcase.json</span>
        <span className="editor-preview__toolbar" aria-hidden="true">
          <FoldVertical size={12} />
          <UnfoldVertical size={12} />
        </span>
      </div>
      <div className="editor-preview__code" aria-hidden="true">
        <span>{"{"}</span>
        {foldedLines.map((line) => (
          <span key={line.key} className="editor-preview__line">
            {"  "}
            <span className="editor-preview__json-key">{line.key}</span>{" "}
            <span className="editor-preview__json-value">{line.value}</span>,
          </span>
        ))}
        <span>{"}"}</span>
      </div>
      <div className="editor-preview__foot">
        {project.coverImage ? (
          <Image
            src={project.coverImage.src}
            alt={project.coverImage.alt}
            width={40}
            height={40}
            priority={priority}
            className="editor-preview__icon"
          />
        ) : null}
        <div>
          <strong>{project.title}</strong>
          <p>
            {project.platform} ·{" "}
            {project.publicationStatus === "published" ? "Published on the Marketplace" : project.publicationStatus}
          </p>
        </div>
        <span className="editor-preview__badge">Collapse Nested applied</span>
      </div>
    </div>
  )
}

function SketchLaptopScreen({ project, isLibrary }: { project: Project; isLibrary: boolean }) {
  const highlights = (project.engineeringHighlights.length > 0
    ? project.engineeringHighlights
    : project.individualContributions
  ).slice(0, 3)

  return (
    <div className="device-fallback device-fallback--sketch">
      <div className="device-fallback__topbar">
        <span>{isLibrary ? "PACKAGE ARCHITECTURE" : "SKETCHBOOK PLACEHOLDER"}</span>
        <span>{isLibrary ? "CODE LAYER" : "SCREENSHOT PENDING"}</span>
      </div>
      <div className="device-fallback__sketch-head">
        <strong>{project.title}</strong>
        <span>{project.platform}</span>
      </div>
      <div className="device-fallback__wireframe" aria-hidden="true">
        <span className="device-fallback__wire-bar" />
        <div className="device-fallback__wire-cols">
          <span />
          <span />
          <span />
        </div>
      </div>
      {highlights.length > 0 ? (
        <ul className="device-fallback__list">
          {highlights.map((item) => (
            <li key={item}>
              <Check size={12} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

function CompanionPanel({
  project,
  isExtension,
  isLibrary,
}: {
  project: Project
  isExtension: boolean
  isLibrary: boolean
}) {
  if (isExtension) {
    // No genuine mobile screenshot exists for a desktop IDE extension (and the
    // desktop screenshot must not be squeezed into a phone). Render a designed
    // companion inside a phone frame instead — clearly not a mobile app.
    const commands =
      project.showcaseTags && project.showcaseTags.length > 2
        ? project.showcaseTags.slice(2, 6)
        : (project.featuredFunctionality ?? []).slice(0, 4)

    return (
      <div className="device device--phone device--phone-companion" aria-label={`${project.title} companion overview`}>
        <span className="device__phone-body">
          <span className="device__island" aria-hidden="true" />
          <span className="device__screen device__screen--phone">
            <span className="phone-companion">
              {project.coverImage ? (
                <Image
                  src={project.coverImage.src}
                  alt=""
                  width={56}
                  height={56}
                  className="phone-companion__icon"
                />
              ) : null}
              <strong className="phone-companion__title">{project.title}</strong>
              <span className="phone-companion__platform">{project.platform}</span>
              <span className="phone-companion__rule" aria-hidden="true" />
              {commands.length > 0 ? (
                <ul className="phone-companion__list">
                  {commands.map((command) => (
                    <li key={command}>{command}</li>
                  ))}
                </ul>
              ) : null}
              <span className="phone-companion__foot">
                Desktop IDE tool
                <em>Not a mobile app</em>
              </span>
            </span>
          </span>
          <span className="device__side-button device__side-button--power" aria-hidden="true" />
          <span className="device__side-button device__side-button--volume" aria-hidden="true" />
        </span>
        <span className="device__caption">
          <Smartphone size={13} aria-hidden="true" /> Companion <em>overview only</em>
        </span>
      </div>
    )
  }
  const items = (
    isExtension && project.featuredFunctionality && project.featuredFunctionality.length > 0
      ? project.featuredFunctionality
      : project.engineeringHighlights.length > 0
        ? project.engineeringHighlights
        : project.individualContributions
  ).slice(0, 3)

  const captionLabel = isExtension ? "Capabilities" : isLibrary ? "Package scope" : "Highlights"
  const Icon = isExtension ? Terminal : isLibrary ? Package : Layers

  return (
    <div className="device device--companion" aria-label={`${project.title} ${captionLabel.toLowerCase()}`}>
      <span className="device__companion-card">
        <span className="device__companion-head">
          <Icon size={13} aria-hidden="true" />
          <span>{captionLabel}</span>
        </span>
        <span className="device__companion-platform">{project.platform}</span>
        {items.length > 0 ? (
          <ul className="device__companion-list">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
        <span className="device__companion-foot">
          {isExtension
            ? "Desktop IDE tool"
            : isLibrary
              ? "Shared code layer"
              : "No mobile capture"}
        </span>
      </span>
      <span className="device__caption">
        <Icon size={13} aria-hidden="true" /> {captionLabel}
      </span>
    </div>
  )
}
