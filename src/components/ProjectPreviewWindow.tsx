import ScrollingProjectPreview from "@/components/ScrollingProjectPreview"
import type { Project } from "@/content/types"

/**
 * Small browser-window chrome around a project's scrolling preview. Purely
 * decorative framing — the preview (and its hover-scroll, keyboard, touch and
 * reduced-motion behavior) is rendered unchanged by ScrollingProjectPreview.
 * The path label is a file-path style tag, not a real URL.
 */
export default function ProjectPreviewWindow({ project }: { project: Project }) {
  return (
    <div className="project-window">
      <div className="project-window__chrome" aria-hidden="true">
        <span className="project-window__dots">
          <span />
          <span />
          <span />
        </span>
        <span className="project-window__path">~/projects/{project.slug}</span>
      </div>
      <ScrollingProjectPreview project={project} />
    </div>
  )
}
