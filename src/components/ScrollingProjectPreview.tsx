"use client"

import Image from "next/image"
import { useReducedMotion } from "framer-motion"
import { useCallback, useEffect, useRef, useState } from "react"
import type { Project } from "@/content/types"

interface ScrollingProjectPreviewProps {
  project: Project
  demoLabel?: string
}

export function calculatePreviewTravel(
  viewportHeight: number,
  contentHeight: number
): number {
  return Math.max(0, contentHeight - viewportHeight)
}

export default function ScrollingProjectPreview({
  project,
  demoLabel = "Sketch placeholder · no client screenshot",
}: ScrollingProjectPreviewProps) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const demoRef = useRef<HTMLDivElement>(null)
  const [travel, setTravel] = useState(0)
  const [hoverPreview, setHoverPreview] = useState(false)
  const reduceMotion = useReducedMotion()
  // Extension icons are not full-page screenshots; do not use them in the
  // scroll-preview viewport (where they would be clipped).
  const isExtensionIcon = project.imageSource === "extension-icon" && Boolean(project.coverImage)
  const image = isExtensionIcon
    ? undefined
    : (project.fullPageImage ??
      project.coverImage ??
      project.showcasePair?.desktop ??
      project.desktopImages?.[0])
  const hasFullPageImage = Boolean(project.fullPageImage)
  const figmaReference = project.imageSource === "figma-design-reference"

  const measureTravel = useCallback(() => {
    const viewport = viewportRef.current
    const renderedContent = imageRef.current ?? demoRef.current
    if (!viewport || !renderedContent) {
      setTravel(0)
      return
    }

    // Measure the rendered sizes after responsive image scaling. The final offset
    // is clamped to the exact difference, so the viewport never scrolls past it.
    const imageHeight = renderedContent.getBoundingClientRect().height
    const viewportHeight = viewport.getBoundingClientRect().height
    setTravel(calculatePreviewTravel(viewportHeight, imageHeight))
  }, [])

  useEffect(() => {
    measureTravel()
    const viewport = viewportRef.current
    const renderedImage = imageRef.current
    const demo = demoRef.current
    if (typeof ResizeObserver === "undefined" || !viewport || (!renderedImage && !demo)) return

    const observer = new ResizeObserver(measureTravel)
    observer.observe(viewport)
    if (renderedImage) observer.observe(renderedImage)
    if (demo) observer.observe(demo)
    return () => observer.disconnect()
  }, [measureTravel])

  const previewActive = hoverPreview
  const seconds = Math.min(10, Math.max(2.4, travel / 180))

  return (
    <div
      className={`scroll-preview${previewActive ? " is-previewing" : ""}`}
      data-has-full-page={hasFullPageImage}
      data-reduced-motion={reduceMotion ? "true" : "false"}
      style={{ "--preview-travel": `${travel}px`, "--preview-duration": `${seconds}s` } as React.CSSProperties}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHoverPreview(true)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setHoverPreview(false)
      }}
    >
      <div
        className="scroll-preview-viewport"
        ref={viewportRef}
        tabIndex={reduceMotion && travel > 4 ? 0 : -1}
        aria-label={
          reduceMotion && travel > 4
            ? `Scrollable preview for ${project.title}; reduced motion is enabled`
            : undefined
        }
      >
        {image ? (
          <Image
            ref={imageRef}
            className="scroll-preview-image"
            src={image.src}
            alt={image.alt}
            width={image.width ?? 1440}
            height={image.height ?? (hasFullPageImage ? 3600 : 960)}
            sizes="(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 560px"
            priority={false}
            loading="lazy"
            onLoad={measureTravel}
          />
        ) : isExtensionIcon && project.coverImage ? (
          <div className="scroll-preview-extension">
            <Image
              src={project.coverImage.src}
              alt={project.coverImage.alt}
              width={project.coverImage.width ?? 256}
              height={project.coverImage.height ?? 256}
              className="scroll-preview-extension__icon"
            />
            <span>{project.platform}</span>
          </div>
        ) : (
          <DemoLayout ref={demoRef} title={project.title} />
        )}
      </div>
      <div className="scroll-preview-caption" aria-live="polite">
        <span>
          {reduceMotion && travel > 4
            ? "Reduced motion · scroll the preview manually"
            : figmaReference
              ? "Figma design reference · not an implemented screenshot"
              : image
                ? getImageSourceLabel(project.imageSource, image.label)
                : demoLabel}
        </span>
      </div>
      {figmaReference && project.figmaUrl ? (
        <a className="scroll-preview-source" href={project.figmaUrl} target="_blank" rel="noreferrer">Open design reference</a>
      ) : null}
    </div>
  )
}

function DemoLayout({ title, ref }: { title: string; ref: React.Ref<HTMLDivElement> }) {
  return (
    <div className="preview-demo" ref={ref} aria-label="Intentional sketch-style placeholder, not a screenshot of this project">
      <div className="demo-topline"><span>SKETCHBOOK</span><span>PLACEHOLDER</span></div>
      {/* original hand-drawn page silhouette; not a fabricated client screenshot */}
      <div className="demo-sketch-head" aria-hidden="true">
        <span className="demo-sketch-brand">{title}</span>
        <span className="demo-sketch-note">screenshot pending</span>
      </div>
      <div className="demo-sketch-browser" aria-hidden="true">
        <span className="demo-sketch-browser__bar" />
        <span className="demo-sketch-line demo-sketch-line--wide" />
        <span className="demo-sketch-line demo-sketch-line--mid" />
        <span className="demo-sketch-line" />
        <div className="demo-sketch-grid">
          <span /><span /><span />
        </div>
        <span className="demo-sketch-line demo-sketch-line--mid" />
        <span className="demo-sketch-line" />
        <span className="demo-sketch-line demo-sketch-line--wide" />
      </div>
      <div className="demo-section"><span>01 — LAYOUT</span><strong>A page, sketched while it&apos;s built.</strong><p>An intentional placeholder created only to demonstrate scrolling previews. No client work is depicted.</p></div>
      <div className="demo-section"><span>02 — DETAILS</span><strong>Pencil first, pixels later.</strong><p>When an authorized full-page screenshot is added, it scrolls from top to bottom inside this frame.</p></div>
      <div className="demo-section demo-last"><span>03 — {title}</span><strong>Project screenshot pending.</strong><p>This sketch-style placeholder is not a screenshot of the project.</p></div>
      <div className="demo-footer"><span>SKETCH PLACEHOLDER</span><span>NOT CLIENT WORK</span></div>
    </div>
  )
}

function getImageSourceLabel(
  source: Project["imageSource"],
  mediaLabel?: string
): string {
  if (mediaLabel) return mediaLabel

  const labels: Record<Project["imageSource"], string> = {
    "development-screenshot": "Development screenshot",
    "production-screenshot": "Production screenshot",
    "archived-preview": "Archived preview",
    "figma-design-reference": "Figma design reference · not an implemented screenshot",
    "independent-recreation": "Independent recreation",
    "extension-icon": "Extension icon",
    placeholder: "Preview placeholder",
  }
  return labels[source]
}
