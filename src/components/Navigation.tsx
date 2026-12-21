"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import DoodleDecoration from "@/components/DoodleDecoration"
import PencilFrame from "@/components/PencilFrame"
import { useReducedMotionPreference } from "@/hooks/useInView"

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/engineering", label: "Engineering" },
  { href: "/#contact", label: "Contact" },
]

/** Section ids watched for homepage scroll-spy active indication. */
const homeSections = ["intro", "about", "skills", "experience", "work", "specializations", "engineering", "contact"]

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("intro")
  const pathname = usePathname()
  const reduceMotion = useReducedMotionPreference()
  const toggleRef = useRef<HTMLButtonElement | null>(null)

  const isHome = pathname === "/"

  // scroll-spy on the homepage
  useEffect(() => {
    if (!isHome || typeof IntersectionObserver === "undefined") return
    const observed = homeSections
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node))
    if (observed.length === 0) return

    const visible = new Map<string, number>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio)
          else visible.delete(entry.target.id)
        }
        if (visible.size > 0) {
          const [top] = [...visible.entries()].sort((a, b) => b[1] - a[1])
          if (top) setActiveSection(top[0])
        }
      },
      { threshold: [0.15, 0.4, 0.75], rootMargin: "-25% 0px -45% 0px" }
    )
    observed.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [isHome, pathname])

  // Escape closes mobile menu
  useEffect(() => {
    if (!menuOpen) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [menuOpen])

  function isActive(link: (typeof links)[number]): boolean {
    const href = link.href
    if (href === "/") return isHome && activeSection === "intro"
    if (href === "/about") return pathname === "/about" || (isHome && activeSection === "about")
    if (href === "/projects") return pathname === "/projects" || pathname.startsWith("/projects/")
    if (href === "/engineering") {
      return pathname === "/engineering" || pathname.startsWith("/engineering/") || (isHome && activeSection === "engineering")
    }
    if (href === "/contact-page") return pathname === "/contact"
    if (href.startsWith("/#")) {
      const section = href.slice(2)
      if (section === "contact" && pathname === "/contact") return true
      return isHome && activeSection === section
    }
    return pathname === href
  }

  function handleAnchorClick(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
    setMenuOpen(false)
    if (!href.includes("#")) return
    const hashIndex = href.indexOf("#")
    const path = href.slice(0, hashIndex) || "/"
    const id = href.slice(hashIndex + 1)
    if (pathname === path || (pathname === "/" && path === "/")) {
      const target = document.getElementById(id)
      if (target) {
        event.preventDefault()
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" })
        window.history.replaceState(null, "", `#${id}`)
      }
    }
  }

  return (
    <header className="site-header">
      {/* Layered paper edge sitting behind the main frame */}
      <span className="site-header__paper-layer" aria-hidden="true" />
      <PencilFrame className="site-header__frame" stroke="rgba(38, 35, 31, 0.45)">
        <div className="site-header__row">
          <Link className="wordmark ql-focus-ring" href="/" aria-label="Amira Yasser, home" onClick={() => setMenuOpen(false)}>
            <span className="wordmark-monogram" aria-hidden="true">
              <span className="wordmark-monogram__bracket">&lt;</span>AY<span className="wordmark-monogram__bracket">/&gt;</span>
              <span className="wordmark-monogram__cursor" aria-hidden="true" />
            </span>
            <span className="wordmark-name">Amira Yasser<span className="wordmark-dot">.</span></span>
            <DoodleDecoration variant="sparkle" className="wordmark-doodle" size={16} />
          </Link>

          <nav id="primary-navigation" className={`site-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
            {links.map((link) => {
              const active = isActive(link)
              return (
                <Link
                  className={`nav-link ql-focus-ring${active ? " is-active" : ""}`}
                  key={link.href}
                  href={link.href}
                  onClick={(event) => handleAnchorClick(event, link.href)}
                  aria-current={active ? "page" : undefined}
                >
                  {active ? <span className="nav-link__pencil-highlight" aria-hidden="true" /> : null}
                  <span className="nav-link__label">{link.label}</span>
                  <svg
                    className={`nav-link__underline${active ? " nav-link__underline--active" : ""}`}
                    aria-hidden="true"
                    viewBox="0 0 48 12"
                    preserveAspectRatio="none"
                  >
                    <path d="M2 8 C 12 4, 26 10, 46 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M4 11 C 16 9, 30 12, 45 8" fill="none" stroke="currentColor" strokeWidth="0.7" strokeLinecap="round" opacity="0.5" />
                  </svg>
                </Link>
              )
            })}
          </nav>

          <button
            ref={toggleRef}
            className="mobile-menu-toggle ql-focus-ring"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
          </button>
        </div>
      </PencilFrame>
    </header>
  )
}
