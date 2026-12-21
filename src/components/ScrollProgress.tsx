"use client"

import { useEffect, useState } from "react"

/** Thin pencil-style scroll progress indicator. */
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    function update() {
      frame = 0
      const doc = document.documentElement
      const scrollTop = window.scrollY || doc.scrollTop
      const max = Math.max(1, doc.scrollHeight - window.innerHeight)
      setProgress(Math.min(1, Math.max(0, scrollTop / max)))
    }
    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="scroll-progress" aria-hidden="true">
      <svg viewBox="0 0 1000 8" preserveAspectRatio="none">
        <path d="M2 4 C 150 2, 320 6, 500 4 S 850 2, 998 4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <div className="scroll-progress__fill" style={{ transform: `scaleX(${progress})` }} />
    </div>
  )
}
