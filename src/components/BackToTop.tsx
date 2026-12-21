"use client"

import { useEffect, useState } from "react"
import { useReducedMotionPreference } from "@/hooks/useInView"

/** Small sketched back-to-top control. */
export default function BackToTop() {
  const [visible, setVisible] = useState(false)
  const reduceMotion = useReducedMotionPreference()

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 480)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      className="back-to-top ql-focus-ring"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })}
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* sketched frame + up arrow */}
        <path d="M5 5 C 12 4, 20 4.5, 27 5 C 28 12, 28 20, 27 27 C 20 28, 12 28, 5 27 C 4 20, 4 12, 5 5 Z" />
        <path d="M16 22 L16 10 M10.5 15.5 L16 10 L21.5 15.5" />
        <path d="M11 22.5 C 13.5 24, 18.5 24, 21 22.5" opacity="0.5" />
      </svg>
    </button>
  )
}
