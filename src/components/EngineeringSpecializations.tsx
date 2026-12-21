"use client"

import { engineeringSpecializations } from "@/content/specializations"
import type { EngineeringSpecialization } from "@/content/specializations"
import { useInView } from "@/hooks/useInView"
import DoodleDecoration from "@/components/DoodleDecoration"

function SpecializationDiagram({ type }: { type: EngineeringSpecialization["diagram"] }) {
  return (
    <svg className="specialization-diagram" aria-hidden="true" viewBox="0 0 120 88" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
      {type === "components" ? (
        <>
          {/* responsive screen + nested components */}
          <path d="M10 12 L110 12 L110 62 L10 62 Z" />
          <path d="M10 24 L110 24 M38 24 L38 62" opacity="0.5" />
          <path d="M46 32 L66 32 L66 44 L46 44 Z M74 32 L102 32 M74 40 L96 40 M74 48 L100 48" opacity="0.65" />
          <path d="M46 52 L66 52 L66 58 L46 58 Z M74 52 L92 52 L92 58 L74 58 Z" opacity="0.5" />
          <path d="M30 72 L48 72 M60 72 L78 72 M90 72 L108 72" opacity="0.4" />
        </>
      ) : null}
      {type === "interaction" ? (
        <>
          {/* event sequence + animation frames */}
          <path d="M12 20 L34 20 L34 44 L12 44 Z" />
          <path d="M16 14 L38 14 L38 38" opacity="0.4" />
          <path d="M48 30 L68 30 M58 24 L68 30 L58 36" opacity="0.7" />
          <path d="M80 14 L108 14 L108 44 L80 44 Z" />
          <path d="M86 34 L98 34 M86 24 L98 24" opacity="0.5" />
          <path d="M14 58 C 34 52, 48 62, 66 56 S 96 54, 106 58" strokeDasharray="3 3" />
          <circle cx="24" cy="52" r="2.4" fill="currentColor" stroke="none" />
          <circle cx="60" cy="56" r="2.4" fill="currentColor" stroke="none" opacity="0.6" />
          <circle cx="96" cy="58" r="2.4" fill="currentColor" stroke="none" opacity="0.4" />
        </>
      ) : null}
      {type === "reuse" ? (
        <>
          {/* shared component reused across surfaces */}
          <path d="M10 10 L44 10 L44 30 L10 30 Z" />
          <path d="M76 10 L110 10 L110 30 L76 30 Z" />
          <path d="M10 58 L44 58 L44 78 L10 78 Z" />
          <path d="M76 58 L110 58 L110 78 L76 78 Z" />
          <path d="M44 20 L76 20 M27 30 L27 58 M93 30 L93 58 M44 68 L76 68" strokeDasharray="3 3" opacity="0.55" />
          <path d="M55 44 L65 44 L65 56 L55 56 Z L55 44" opacity="0.7" />
          <path d="M60 44 L60 38 M60 56 L60 62" opacity="0.5" />
        </>
      ) : null}
      {type === "integration" ? (
        <>
          {/* SDK boundary + debugging probe */}
          <path d="M10 18 L44 18 L44 62 L10 62 Z" />
          <path d="M76 18 L110 18 L110 62 L76 62 Z" />
          <path d="M10 34 L44 34 M76 34 L110 34" opacity="0.4" />
          <path d="M44 40 L76 40 M54 34 L66 34 L66 46 L54 46" opacity="0.7" />
          <path d="M54 34 L54 46" opacity="0.7" />
          <circle cx="60" cy="24" r="2.6" fill="currentColor" stroke="none" opacity="0.55" />
          <path d="M60 24 L60 30" opacity="0.5" />
          <path d="M22 24 L36 24 M22 30 L36 30 M82 24 L98 24 M82 30 L98 30" opacity="0.5" />
          <path d="M58 52 L62 52 M58 58 L62 58" opacity="0.5" />
        </>
      ) : null}
    </svg>
  )
}

/** What I do best — compact structured grid with pencil-style technical diagrams. */
export default function EngineeringSpecializations() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.15 })

  return (
    <section id="specializations" className="home-specializations" aria-labelledby="specializations-title">
      <div className="section-inner">
        <header className="section-heading sketch-section-heading">
          <div>
            <p className="eyebrow">Engineering specializations</p>
            <h2 id="specializations-title">What I do best.</h2>
          </div>
          <DoodleDecoration variant="scribble" className="section-doodle" size={30} />
        </header>

        <div className="specializations-grid" ref={ref}>
          {engineeringSpecializations.map((item, index) => (
            <article
              className={`specialization-card${inView ? " is-visible" : ""}`}
              key={item.id}
              style={{ "--reveal-delay": `${index * 90}ms` } as React.CSSProperties}
            >
              <SpecializationDiagram type={item.diagram} />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
