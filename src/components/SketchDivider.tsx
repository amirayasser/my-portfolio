"use client"

import { useInView } from "@/hooks/useInView"

interface SketchDividerProps {
  className?: string
  color?: string
}

/** Hand-drawn section divider with irregular double strokes, drawn on view. */
export default function SketchDivider({ className = "", color = "var(--ql-pencil)" }: SketchDividerProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.4 })

  return (
    <div ref={ref} className={`sketch-divider${inView ? " is-visible" : ""}${className ? ` ${className}` : ""}`} aria-hidden="true">
      <svg viewBox="0 0 600 24" preserveAspectRatio="none">
        <path
          className="sketch-divider__main"
          d="M4 12 C 84 8, 168 15, 262 11 S 448 8, 596 12"
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          className="sketch-divider__second"
          d="M8 17 C 96 19, 190 13, 292 17 S 468 19, 592 15"
          fill="none"
          stroke={color}
          strokeWidth="0.8"
          strokeLinecap="round"
          opacity="0.5"
        />
        {/* tiny pencil sparkles along the line */}
        <path d="M300 4 L300 8 M298 6 L302 6" stroke={color} strokeWidth="0.9" />
      </svg>
    </div>
  )
}
