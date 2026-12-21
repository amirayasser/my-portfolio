import type { ReactNode } from "react"

interface PencilFrameProps {
  children: ReactNode
  className?: string
  /** Pencil stroke color; defaults to graphite */
  stroke?: string
  /** Slightly rotate the handmade frame for small stickers */
  tilt?: boolean
  as?: "div" | "article" | "section" | "figure" | "span"
  id?: string
  "aria-labelledby"?: string
}

/**
 * Hand-drawn pencil frame: original irregular double-stroke SVG rectangle,
 * stretched behind the content. Not an ordinary CSS border.
 */
export default function PencilFrame({
  children,
  className = "",
  stroke = "currentColor",
  tilt = false,
  as: Tag = "div",
  id,
  "aria-labelledby": ariaLabelledby,
}: PencilFrameProps) {
  return (
    <Tag
      className={`pencil-frame${tilt ? " pencil-frame--tilt" : ""}${className ? ` ${className}` : ""}`}
      id={id}
      aria-labelledby={ariaLabelledby}
    >
      <svg
        className="pencil-frame__border"
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d="M3.4 5.2 C 24 3.4, 58 3.9, 95.6 4.4 C 97.4 30, 96.6 62, 96.4 95.4 C 70 97.2, 36 96.4, 4.2 96.4 C 3.2 66, 3.6 32, 3.4 5.2 Z"
          fill="none"
          stroke={stroke}
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M4.8 7.6 C 26 5.4, 56 6.2, 93.8 6.4 C 95.2 32, 94.6 60, 94.4 93.2 C 66 94.8, 34 93.6, 6.2 94 C 5.2 64, 5.4 32, 4.8 7.6 Z"
          fill="none"
          stroke={stroke}
          strokeWidth="0.55"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          opacity="0.55"
        />
      </svg>
      <div className="pencil-frame__content">{children}</div>
    </Tag>
  )
}
