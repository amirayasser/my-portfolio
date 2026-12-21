import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { type Project } from "@/content/types"

interface ProjectDetailNavProps {
  previous?: Project
  next?: Project
}

export default function ProjectDetailNav({
  previous,
  next,
}: ProjectDetailNavProps) {
  if (!previous && !next) return null

  return (
    <nav className="detail-project-nav" aria-label="Previous and next projects">
      {previous ? (
        <Link href={`/projects/${previous.slug}`} className="detail-project-nav-link ql-focus-ring">
          <span><ArrowLeft size={15} aria-hidden="true" /> Previous project</span>
          <strong>{previous.title}</strong>
        </Link>
      ) : <span />}
      {next ? (
        <Link href={`/projects/${next.slug}`} className="detail-project-nav-link ql-focus-ring next">
          <span>Next project <ArrowRight size={15} aria-hidden="true" /></span>
          <strong>{next.title}</strong>
        </Link>
      ) : null}
    </nav>
  )
}
