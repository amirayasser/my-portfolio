import Link from "next/link"
import type { MouseEventHandler, ReactNode } from "react"
import SketchArrow from "@/components/SketchArrow"

type SketchButtonVariant = "primary" | "outline" | "mint" | "olive" | "paper"
type SketchButtonSize = "sm" | "md"

interface SketchButtonProps {
  children: ReactNode
  href?: string
  onClick?: MouseEventHandler<HTMLButtonElement>
  type?: "button" | "submit"
  variant?: SketchButtonVariant
  size?: SketchButtonSize
  className?: string
  external?: boolean
  arrow?: boolean
  ariaLabel?: string
  ariaPressed?: boolean
  id?: string
}

/** Compact outlined/hand-drawn button with pencil frame, press effect, offset shadow. */
export default function SketchButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "outline",
  size = "md",
  className = "",
  external = false,
  arrow = false,
  ariaLabel,
  ariaPressed,
  id,
}: SketchButtonProps) {
  const classes = `sketch-button sketch-button--${variant} sketch-button--${size} ql-focus-ring${className ? ` ${className}` : ""}`

  const inner = (
    <>
      <svg
        className="sketch-button__frame"
        aria-hidden="true"
        viewBox="0 0 100 44"
        preserveAspectRatio="none"
      >
        <path
          d="M3.5 6 C 24 4, 58 4.5, 96 4.8 C 97.4 14, 97 32, 96.2 39.5 C 68 41.4, 32 41, 4 40.4 C 3.2 30, 3.2 15, 3.5 6 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M5 8.5 C 28 6.5, 56 7, 94 7 C 95 16, 94.4 30, 93.4 38 C 64 39.4, 32 38.6, 6 38.4 C 5.2 28, 5 17, 5 8.5 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.6"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          opacity="0.5"
        />
      </svg>
      <span className="sketch-button__label">{children}</span>
      {arrow ? <SketchArrow className="sketch-button__arrow" /> : null}
    </>
  )

  if (href) {
    if (external || href.startsWith("http") || href.startsWith("mailto:")) {
      return (
        <a
          className={classes}
          href={href}
          id={id}
          aria-label={ariaLabel}
          target={href.startsWith("mailto:") ? undefined : "_blank"}
          rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
        >
          {inner}
        </a>
      )
    }
    return (
      <Link className={classes} href={href} id={id} aria-label={ariaLabel}>
        {inner}
      </Link>
    )
  }

  return (
    <button
      className={classes}
      type={type}
      onClick={onClick}
      id={id}
      aria-label={ariaLabel}
      aria-pressed={ariaPressed}
    >
      {inner}
    </button>
  )
}
