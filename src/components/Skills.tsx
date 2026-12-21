"use client"

import { useState } from "react"
import TechIcon from "@/components/TechIcon"
import DoodleDecoration from "@/components/DoodleDecoration"
import { skillGroups } from "@/content/skills"
import { useInView } from "@/hooks/useInView"

/** Decorative corner circuit traces — purely presentational SVG */
function BoardTraces({ corner }: { corner: "tl" | "tr" | "bl" | "br" }) {
  const transforms: Record<string, string> = {
    tl: "",
    tr: "translate(80 0) scale(-1 1)",
    bl: "translate(0 80) scale(1 -1)",
    br: "translate(80 80) scale(-1 -1)",
  }

  return (
    <svg
      width="80" height="80"
      viewBox="0 0 80 80"
      className={`board-trace board-trace--${corner}`}
      aria-hidden="true"
    >
      <g transform={transforms[corner]} stroke="rgba(38,35,31,.18)" fill="none" strokeLinecap="round">
        {/* Horizontal trace */}
        <line x1="4" y1="14" x2="38" y2="14" strokeWidth="1.2" />
        {/* Vertical trace */}
        <line x1="14" y1="4" x2="14" y2="38" strokeWidth="1.2" />
        {/* L-bend */}
        <path d="M 4 28 L 28 28 L 28 4" strokeWidth="1" />
        {/* Via (solder point) circles */}
        <circle cx="14" cy="14" r="3.5" strokeWidth="1.2" />
        <circle cx="14" cy="14" r="1.5" fill="rgba(38,35,31,.2)" strokeWidth="0" />
        <circle cx="28" cy="28" r="2.5" strokeWidth="1" />
        <circle cx="28" cy="28" r="1" fill="rgba(38,35,31,.15)" strokeWidth="0" />
        {/* Pin row marks */}
        {[0, 1, 2, 3].map((n) => (
          <rect key={n} x={4} y={44 + n * 8} width={6} height={4} rx="1" strokeWidth="1" />
        ))}
        {/* Short horizontal exit traces from pins */}
        {[0, 1, 2, 3].map((n) => (
          <line key={n} x1="10" y1={46 + n * 8} x2="20" y2={46 + n * 8} strokeWidth="0.8" />
        ))}
      </g>
    </svg>
  )
}

/** Category group color accent per group id */
const GROUP_ACCENTS: Record<string, string> = {
  "frontend": "var(--ql-mint)",
  "state-management-data": "var(--ql-lavender)",
  "browser-platform": "var(--ql-olive-soft)",
  "architecture-tools": "var(--ql-mauve-soft)",
  "platforms": "var(--ql-purple-soft)",
}

/** Individual skill chip styled as an IC module */
function BoardChip({
  skill,
  groupId,
  index,
  inView,
}: {
  skill: string
  groupId: string
  index: number
  inView: boolean
}) {
  const accent = GROUP_ACCENTS[groupId] ?? "var(--ql-mint)"
  return (
    <li
      className={`board-chip board-chip--${groupId}${inView ? " is-visible" : ""}`}
      style={{
        "--chip-accent": accent,
        "--chip-delay": `${index * 40}ms`,
      } as React.CSSProperties}
    >
      {/* IC corner notch */}
      <span className="board-chip__notch" aria-hidden="true" />
      {/* Logo well */}
      <span className="board-chip__icon-well" aria-hidden="true">
        <TechIcon name={skill} />
      </span>
      <span className="board-chip__label">{skill}</span>
      {/* Pin mark — decorative */}
      <span className="board-chip__pin" aria-hidden="true" />
    </li>
  )
}

/** Hand-drawn motherboard inspired skills section */
export default function Skills() {
  const [activeId, setActiveId] = useState(skillGroups[0].id)
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.08 })

  const activeGroup = skillGroups.find((g) => g.id === activeId) ?? skillGroups[0]

  return (
    <section id="skills" className="home-skills" aria-labelledby="skills-title">
      <div className="section-inner">
        <header className="section-heading sketch-section-heading">
          <div>
            <p className="eyebrow">Technical skills</p>
            <h2 id="skills-title">My engineering toolkit.</h2>
          </div>
          <p className="section-intro">
            Recognizable tools, honestly grouped. Professional exposure and contribution areas — not progress
            bars or invented proficiency.
          </p>
          <DoodleDecoration variant="star" className="section-doodle" size={26} />
        </header>

        {/* Category selector — PCB-style tabs */}
        <div className="board-tabs" role="tablist" aria-label="Skill categories">
          {skillGroups.map((group) => (
            <button
              key={group.id}
              role="tab"
              aria-selected={group.id === activeId}
              aria-controls="board-panel"
              className={`board-tab${group.id === activeId ? " is-active" : ""}`}
              onClick={() => setActiveId(group.id)}
            >
              {group.label}
            </button>
          ))}
        </div>

        {/* Board panel */}
        <div
          id="board-panel"
          className="board-panel"
          ref={ref}
          role="tabpanel"
          aria-label={activeGroup.label}
        >
          {/* Corner circuit trace decorations */}
          <BoardTraces corner="tl" />
          <BoardTraces corner="tr" />
          <BoardTraces corner="bl" />
          <BoardTraces corner="br" />

          {/* Active category label — IC designation */}
          <div className="board-designation" aria-hidden="true">
            <span className="board-designation__id">IC-{activeGroup.id.toUpperCase().slice(0, 4)}</span>
            <span className="board-designation__label">{activeGroup.label}</span>
          </div>

          {/* Chip grid */}
          <ul
            className="board-chips"
            aria-label={`${activeGroup.label} skills`}
          >
            {activeGroup.skills.map((skill, index) => (
              <BoardChip
                key={skill}
                skill={skill}
                groupId={activeGroup.id}
                index={index}
                inView={inView}
              />
            ))}
          </ul>

          {activeGroup.description && (
            <p className="board-group-note">{activeGroup.description}</p>
          )}
        </div>
      </div>
    </section>
  )
}
