"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"
import DoodleDecoration from "@/components/DoodleDecoration"
import PencilHighlight from "@/components/PencilHighlight"
import SketchButton from "@/components/SketchButton"
import { profile } from "@/content/profile"

interface HeroProps {
  illustration?: ReactNode
}

export default function Hero({ illustration }: HeroProps) {
  const reduceMotion = useReducedMotion()
  const reveal = reduceMotion ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } }

  return (
    <section className="hero-section" id="intro" aria-labelledby="hero-title">
      <div className="hero-shell">
        <motion.div
          className="hero-copy"
          {...reveal}
          transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="hero-intro">
            <DoodleDecoration variant="sparkle" size={18} className="hero-intro__doodle" />
            Hey, I&apos;m Amira Yasser!
          </p>
          <h1 id="hero-title">
            I build cool things <PencilHighlight color="mint">for the web</PencilHighlight>.
          </h1>
          <p className="hero-identification">{profile.title}</p>
          <p className="hero-summary">
            React developer with 2+ years of experience building interactive interfaces, reusable components,
            and reliable frontend systems.
          </p>
          <div className="hero-actions">
            <SketchButton href="#work" variant="primary" arrow>
              See my work
            </SketchButton>
            {profile.contact.cvUrl ? (
              <SketchButton href={profile.contact.cvUrl} variant="outline">
                Download CV
              </SketchButton>
            ) : (
              <SketchButton href="#contact" variant="outline">
                Contact Me
              </SketchButton>
            )}
          </div>
          <p className="hero-handwritten" aria-hidden="true">sketch · build · ship</p>
        </motion.div>

        <motion.div
          className="hero-art"
          {...(reduceMotion ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 } })}
          transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          {illustration}
        </motion.div>
      </div>
      <Link className="hero-scroll-hint ql-focus-ring" href="#work" aria-label="Jump to featured projects">
        <span>keep scrolling</span>
      </Link>
    </section>
  )
}
