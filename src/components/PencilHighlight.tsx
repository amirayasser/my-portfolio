"use client"

import { useInView } from "@/hooks/useInView"

export type PencilHighlightColor = "mint" | "olive" | "lavender" | "mauve" | "purple"

const colors: Record<PencilHighlightColor, string> = {
  mint: "var(--ql-mint)",
  olive: "var(--ql-olive-soft)",
  lavender: "var(--ql-lavender)",
  mauve: "var(--ql-mauve-soft)",
  purple: "var(--ql-purple-soft)",
}

interface PencilHighlightProps {
  children: string
  color?: PencilHighlightColor
  className?: string
}

/**
 * Selected words highlighted with an irregular colored-pencil / marker stroke.
 * The stroke draws itself when scrolled into view; reduced-motion users see it drawn.
 */
export default function PencilHighlight({
  children,
  color = "mint",
  className = "",
}: PencilHighlightProps) {
  const [ref, inView] = useInView<HTMLSpanElement>({ threshold: 0.4 })

  return (
    <span
      ref={ref}
      className={`pencil-highlight pencil-highlight--${color}${inView ? " is-visible" : ""}${className ? ` ${className}` : ""}`}
      style={{ "--pencil-highlight-color": colors[color] } as React.CSSProperties}
    >
      <span className="pencil-highlight__text">{children}</span>
      <svg
        className="pencil-highlight__stroke"
        aria-hidden="true"
        viewBox="0 0 200 48"
        preserveAspectRatio="none"
      >
        <path
          className="pencil-highlight__stroke-main"
          d="M5 34 C 30 24, 66 40, 108 30 S 184 27, 196 32"
          fill="none"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="pencil-highlight__stroke-accent"
          d="M9 41 C 44 44, 94 38, 148 41 S 188 40, 194 38"
          fill="none"
          strokeWidth="3.4"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>
    </span>
  )
}
