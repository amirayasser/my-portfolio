import type { ReactNode } from "react"
import PencilFrame from "@/components/PencilFrame"

interface SketchCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  accent?: "mint" | "olive" | "lavender" | "mauve" | "purple" | "paper"
}

const accentSurface: Record<NonNullable<SketchCardProps["accent"]>, string> = {
  mint: "var(--ql-mint)",
  olive: "var(--ql-olive-soft)",
  lavender: "var(--ql-lavender)",
  mauve: "var(--ql-mauve-soft)",
  purple: "var(--ql-purple-soft)",
  paper: "var(--ql-surface-raised)",
}

/** Pencil-framed card with subtle offset shadow and calm hover. */
export default function SketchCard({
  children,
  className = "",
  hover = true,
  accent = "paper",
}: SketchCardProps) {
  return (
    <PencilFrame
      className={`sketch-card${hover ? " sketch-card--hover" : ""}${className ? ` ${className}` : ""}`}
      stroke="rgba(38, 35, 31, 0.45)"
    >
      <div
        className="sketch-card__surface"
        style={{ "--sketch-card-surface": accentSurface[accent] } as React.CSSProperties}
      >
        {children}
      </div>
    </PencilFrame>
  )
}
