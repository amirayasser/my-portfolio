interface SketchArrowProps {
  className?: string
  /** Rotation in degrees for directional variants */
  rotate?: number
}

/** Small original hand-drawn arrow; calm translation on hover. */
export default function SketchArrow({ className = "", rotate }: SketchArrowProps) {
  return (
    <svg
      className={`sketch-arrow${className ? ` ${className}` : ""}`}
      aria-hidden="true"
      viewBox="0 0 32 24"
      style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}
    >
      <path
        d="M3 12.5 C 9 11.4, 17 12.2, 27 11.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M21.5 5.5 C 24.5 7.6, 26.5 9.4, 27.6 11.5 C 26.4 14.2, 24.2 16.6, 21.5 19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 5.9 C 24.8 8, 26.4 9.6, 27.4 11.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  )
}
