"use client"

import { useInView } from "@/hooks/useInView"

interface HandDrawnUnderlineProps {
  children: string
  className?: string
  color?: string
}

/** Irregular hand-drawn underline that draws itself when entering the viewport. */
export default function HandDrawnUnderline({
  children,
  className = "",
  color = "currentColor",
}: HandDrawnUnderlineProps) {
  const [ref, inView] = useInView<HTMLSpanElement>({ threshold: 0.5 })

  return (
    <span ref={ref} className={`hand-drawn-underline${inView ? " is-visible" : ""}${className ? ` ${className}` : ""}`}>
      <span className="hand-drawn-underline__text">{children}</span>
      <svg className="hand-drawn-underline__line" aria-hidden="true" viewBox="0 0 200 18" preserveAspectRatio="none">
        <path
          className="hand-drawn-underline__path"
          d="M3 11 C 34 6, 72 14, 110 9 S 178 6, 197 10"
          fill="none"
          stroke={color}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          className="hand-drawn-underline__path hand-drawn-underline__path--second"
          d="M6 15 C 42 17, 88 12, 132 15 S 180 15, 195 13"
          fill="none"
          stroke={color}
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.5"
        />
      </svg>
    </span>
  )
}
