type DoodleVariant = "star" | "sparkle" | "scribble" | "leaf" | "circle" | "squiggle" | "dot-cluster"

interface DoodleDecorationProps {
  variant?: DoodleVariant
  className?: string
  size?: number
}

/** Small handmade pencil stickers: stars, sparkles, scribbles. Decorative only. */
export default function DoodleDecoration({
  variant = "star",
  className = "",
  size = 24,
}: DoodleDecorationProps) {
  return (
    <svg
      className={`doodle doodle--${variant}${className ? ` ${className}` : ""}`}
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {variant === "star" ? (
        <>
          <path d="M16 4 C 15.4 9.4, 15.8 12.6, 16.4 15.4 C 19 15.6, 23 15.8, 27.4 15.2 C 23.4 16.4, 19.6 16.6, 16.8 16.8 C 17 19.6, 17.4 23.4, 17.6 27.6 C 16.4 23.4, 15.6 19.6, 15.4 16.8 C 12.4 16.6, 8.4 16.2, 4.4 16.6 C 8.4 15.2, 12.2 15.4, 15.4 15.2 C 15.6 12.4, 15.8 8.4, 16 4 Z" />
          <path d="M16.2 4.4 C 15.8 9, 16 12.4, 16.4 15.4 C 19.2 15.4, 22.8 15.6, 27 15.4 C 23.2 16.2, 19.6 16.4, 16.6 16.6 C 16.8 19.4, 17.2 23, 17.4 27.2 C 16.4 23.4, 15.8 19.6, 15.4 16.8 C 12.4 16.6, 8.6 16.4, 4.6 16.6 C 8.4 15.4, 12.2 15.4, 15.4 15.4 Z" opacity="0.5" />
        </>
      ) : null}
      {variant === "sparkle" ? (
        <>
          <path d="M16 5 C 15.6 11, 15.8 13.6, 16.2 15.4 C 18.4 15.8, 22.4 15.6, 27 15.8 C 22.4 16.4, 18.4 16.4, 16.4 16.6 C 16.6 19.4, 16.8 23.4, 16.6 27.4 C 15.8 23.4, 15.6 19.4, 15.4 16.6 C 12.4 16.4, 8.4 16.4, 5 16 C 8.6 15.4, 12.4 15.4, 15.4 15.4 C 15.6 13 15.8 10.4, 16 5 Z" />
          <path d="M25 4 L25 8 M23 6 L27 6" strokeWidth="1" />
          <path d="M7 24 L7 27 M5.5 25.5 L8.5 25.5" strokeWidth="1" />
        </>
      ) : null}
      {variant === "scribble" ? (
        <path d="M4 18 C 8 12, 12 24, 16 16 S 24 12, 28 18 M4 24 C 9 20, 13 28, 17 22 S 24 20, 28 24" />
      ) : null}
      {variant === "leaf" ? (
        <>
          <path d="M6 26 C 4 18, 10 8, 24 6 C 26 18, 20 26, 6 26 Z" />
          <path d="M9 23 C 13 18, 17 14, 22 9" />
        </>
      ) : null}
      {variant === "circle" ? (
        <>
          <path d="M16 5 C 24 4, 28 9, 27 16 C 26 24, 21 28,14 27 C 7 26, 4 21, 5 14 C 6 8, 10 5, 16 5 Z" />
          <path d="M17 5.5 C 24 5, 27.4 9, 26.4 16 C 25.4 23, 21 27.4, 14 26.4" opacity="0.5" />
        </>
      ) : null}
      {variant === "squiggle" ? <path d="M4 16 C 8 10, 12 22, 16 16 S 24 10, 28 16" /> : null}
      {variant === "dot-cluster" ? (
        <>
          <circle cx="9" cy="10" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
          <circle cx="23" cy="12" r="1.5" fill="currentColor" stroke="none" />
          <circle cx="12" cy="18" r="1" fill="currentColor" stroke="none" />
          <circle cx="20" cy="21" r="1.3" fill="currentColor" stroke="none" />
        </>
      ) : null}
    </svg>
  )
}
