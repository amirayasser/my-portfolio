"use client"

import { useEffect, useId, useRef, useState } from "react"
import { useReducedMotionPreference } from "@/hooks/useInView"

interface ExperienceLadderProps {
  /** Milestone labels ordered from earliest (bottom) to most recent (top). */
  milestones: string[]
}

type Pt = [number, number]

/** Deterministic hand-drawn wobble, stable across server/client render. */
function jitter(index: number, amount = 1): number {
  return Math.sin(index * 2.31 + 0.7) * amount
}

function cubic(p0: number, p1: number, p2: number, p3: number, s: number): number {
  const u = 1 - s
  return u * u * u * p0 + 3 * u * u * s * p1 + 3 * u * s * s * p2 + s * s * s * p3
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

interface Geometry {
  w: number
  h: number
  s: number
  top: number
  bottom: number
  span: number
  leftCtrl: number[]
  ladderW: number
  taper: number
  rungCount: number
  spacing: number
}

function computeGeometry(w: number, h: number, withLabels: boolean): Geometry {
  const ladderW = clamp(w * (withLabels ? 0.32 : 0.5), 26, 56)
  const s = clamp(ladderW / 48, 0.55, 1.2)
  const top = 34 * s
  const bottom = h - 22
  const span = bottom - top
  const x0 = 4 + 8 * s
  const bow = 9 * s
  const room = w - ladderW - x0 - bow - (withLabels ? Math.min(84, w * 0.42) : 6)
  const lean = clamp(span * 0.22, 8, Math.max(8, room))
  const rungCount = Math.max(6, Math.floor(span / Math.max(18, 30 * s)))
  return {
    w, h, s, top, bottom, span, ladderW, taper: 0.16, rungCount,
    spacing: span / rungCount,
    // Bowed toward the lean, slightly asymmetric for an expressive cartoon curve.
    leftCtrl: [x0, x0 + lean / 3 + bow, x0 + (2 * lean) / 3 + bow * 0.6, x0 + lean],
  }
}

const leftX = (g: Geometry, t: number) => cubic(g.leftCtrl[0], g.leftCtrl[1], g.leftCtrl[2], g.leftCtrl[3], t)
const widthAt = (g: Geometry, t: number) => g.ladderW * (1 - g.taper * t)
const rightX = (g: Geometry, t: number) => leftX(g, t) + widthAt(g, t)
const yAt = (g: Geometry, t: number) => g.bottom - t * g.span

function railPath(g: Geometry, side: "left" | "right"): string {
  const pts = [0, 1, 2, 3].map((i) => {
    const t = i / 3
    const x = g.leftCtrl[i] + (side === "right" ? widthAt(g, t) : 0) + jitter(i + (side === "right" ? 5 : 0), 0.8)
    return `${x.toFixed(1)} ${yAt(g, t).toFixed(1)}`
  })
  return `M${pts[0]} C ${pts[1]}, ${pts[2]}, ${pts[3]}`
}

function figurePlacement(g: Geometry, progress: number) {
  const quarterSteps = Math.max(4, (g.rungCount - 3) * 4)
  const step = Math.round(clamp(progress, 0, 1) * quarterSteps)
  const footY = g.bottom - (step / 4 + 0.5) * g.spacing
  const hipY = footY - 18.5 * g.s
  const t = (g.bottom - hipY) / g.span
  const x = (leftX(g, t) + rightX(g, t)) / 2
  const dx = leftX(g, Math.min(1, t + 0.01)) - leftX(g, Math.max(0, t - 0.01))
  const angle = (Math.atan2(dx, g.span * 0.02) * 180) / Math.PI
  return { x, y: hipY, t, pose: step % 4, angle }
}

/* ---------- croquis climber: joint data for a four-pose climbing cycle ---------- */
interface Pose {
  armL: [Pt, Pt]
  armR: [Pt, Pt]
  legL: [Pt, Pt]
  legR: [Pt, Pt]
}
const SHOULDER_L: Pt = [-7, -22]
const SHOULDER_R: Pt = [7, -22]
const HIP_L: Pt = [-3.4, -1]
const HIP_R: Pt = [3.4, -1]

const reach: Pose = {
  armL: [[-12, -28.5], [-13.5, -38]],
  armR: [[12.5, -19], [14, -26.5]],
  legL: [[-5.5, 8.5], [-7, 18.5]],
  legR: [[9.5, 3], [8.5, 10]],
}
const pull: Pose = {
  armL: [[-12.5, -26], [-13.5, -34]],
  armR: [[12.5, -24], [13.8, -32]],
  legL: [[-6.5, 6.5], [-7.5, 14]],
  legR: [[7.5, 5.5], [8, 14]],
}
const mirror = (p: Pose): Pose => {
  const m = ([a, b]: [Pt, Pt]): [Pt, Pt] => [[-a[0], a[1]], [-b[0], b[1]]]
  return { armL: m(p.armR), armR: m(p.armL), legL: m(p.legR), legR: m(p.legL) }
}
const POSES: Pose[] = [reach, pull, mirror(reach), mirror(pull)]

/** Quadratic limb that passes through the joint (elbow / knee). */
function limb(start: Pt, [joint, end]: [Pt, Pt]): string {
  const cx = 2 * joint[0] - (start[0] + end[0]) / 2
  const cy = 2 * joint[1] - (start[1] + end[1]) / 2
  return `M${start[0]} ${start[1]} Q ${cx} ${cy}, ${end[0]} ${end[1]}`
}

function Legs({ pose, index }: { pose: Pose; index: number }) {
  return (
    <g data-pose-part={index}>
      {([[HIP_L, pose.legL], [HIP_R, pose.legR]] as [Pt, [Pt, Pt]][]).map(([hip, leg], i) => (
        <g key={i}>
          <path className="cf-outline cf-outline--leg" d={limb(hip, leg)} />
          <path className="cf-trouser" d={limb(hip, leg)} />
          <ellipse className="cf-shoe" cx={leg[1][0] + (leg[1][0] < 0 ? -1 : 1)} cy={leg[1][1] + 0.6} rx="2.6" ry="1.5" />
        </g>
      ))}
    </g>
  )
}

function Arms({ pose, index }: { pose: Pose; index: number }) {
  return (
    <g data-pose-part={index}>
      {([[SHOULDER_L, pose.armL], [SHOULDER_R, pose.armR]] as [Pt, [Pt, Pt]][]).map(([shoulder, arm], i) => (
        <g key={i}>
          <path className="cf-outline cf-outline--arm" d={limb(shoulder, arm)} />
          <path className="cf-skin" d={limb(shoulder, arm)} />
          <path className="cf-sleeve" d={`M${shoulder[0]} ${shoulder[1]} L ${(shoulder[0] + arm[0][0]) / 2} ${(shoulder[1] + arm[0][1]) / 2}`} />
          <circle className="cf-hand" cx={arm[1][0]} cy={arm[1][1]} r="1.7" />
        </g>
      ))}
    </g>
  )
}

/**
 * Illustrated, hand-drawn ladder in the spirit of an old Snakes and Ladders
 * board: bowed, leaning, outlined in graphite with pencil hatching and a
 * colored-pencil edge. It stays in view (sticky) while the experience list
 * scrolls, and a croquis climber works up it rung by rung — alternating hand
 * and foot holds with a small hop — from the earliest role at the bottom to
 * the most recent at the top. Passive scroll listening only.
 */
export default function ExperienceLadder({ milestones }: ExperienceLadderProps) {
  const boxRef = useRef<HTMLDivElement>(null)
  const figureRef = useRef<SVGGElement>(null)
  const labelsRef = useRef<SVGGElement>(null)
  const reduceMotion = useReducedMotionPreference()
  const hatchId = `ladder-hatch-${useId().replace(/[^a-zA-Z0-9]/g, "")}`
  const [size, setSize] = useState({ w: 176, h: 520, labels: true })

  useEffect(() => {
    const box = boxRef.current
    if (!box || typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (width > 0 && height > 0) setSize({ w: Math.round(width), h: Math.round(height), labels: width >= 120 })
    })
    observer.observe(box)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const box = boxRef.current
    const figure = figureRef.current
    if (!box || !figure) return
    const section = box.closest(".staircase") ?? box
    const geometry = computeGeometry(size.w, size.h, size.labels)

    function place(progress: number) {
      const { x, y, t, pose, angle } = figurePlacement(geometry, progress)
      figure!.style.transform = `translate(${x}px, ${y}px) rotate(${angle}deg) scale(${geometry.s})`
      figure!.dataset.pose = String(pose)
      labelsRef.current?.querySelectorAll<SVGGElement>(".ladder-milestone").forEach((label) => {
        label.classList.toggle("is-reached", t + 0.04 >= Number(label.dataset.t))
      })
    }

    if (reduceMotion) {
      place(1)
      return
    }

    let frame = 0
    function update() {
      frame = 0
      const rect = section.getBoundingClientRect()
      const vh = window.innerHeight
      place((vh * 0.35 - rect.top) / Math.max(1, rect.height - vh * 0.45))
    }
    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [reduceMotion, size])

  const g = computeGeometry(size.w, size.h, size.labels)
  const s = g.s
  const rails = [railPath(g, "left"), railPath(g, "right")]
  const milestoneTs = milestones.map((_, index) => (index + 0.5) / milestones.length)
  const start = figurePlacement(g, reduceMotion ? 1 : 0)
  const poleX = rightX(g, 1) - 1
  const poleTop = g.top - 28 * s

  return (
    <div className="staircase__ladder-col" aria-hidden="true">
      <div className="ladder-sticky" ref={boxRef}>
        <svg className="staircase__ladder" viewBox={`0 0 ${g.w} ${g.h}`} preserveAspectRatio="xMidYMid meet">
          <defs>
            <pattern id={hatchId} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
              <line x1="0" y1="0" x2="0" y2="4" stroke="rgba(38,35,31,.42)" strokeWidth="1" />
            </pattern>
          </defs>

          {/* ground scribble */}
          <path
            className="ladder-ground"
            d={`M${leftX(g, 0) - 12 * s} ${g.bottom + 4} q ${6 * s} -3 ${12 * s} 0 t ${12 * s} 0 t ${12 * s} 0 t ${12 * s} 0 t ${12 * s} 0 t ${12 * s} 0`}
          />

          {/* cast pencil shadow */}
          {rails.map((d, i) => (
            <path key={`shadow-${i}`} className="ladder-shadow" d={d} stroke={`url(#${hatchId})`} strokeWidth={7 * s} transform={`translate(${4 * s} ${3 * s})`} />
          ))}

          {/* rungs (behind the rails so the rails overlap their ends) */}
          {Array.from({ length: g.rungCount }, (_, index) => {
            const y = g.bottom - (index + 0.5) * g.spacing
            const t = (g.bottom - y) / g.span
            const left = leftX(g, t) + 1
            const right = rightX(g, t) - 1
            const tilt = jitter(index + 3, 1.8 * s)
            const d = `M${left} ${y + tilt} Q ${(left + right) / 2} ${y + 2 * s - tilt * 0.4}, ${right} ${y - tilt}`
            const isMilestone = milestoneTs.some((mt) => Math.abs(mt - t) < g.spacing / g.span / 2)
            return (
              <g
                className="ladder-rung-group"
                key={index}
                style={{ "--reveal-delay": `${(g.rungCount - index) * 30}ms` } as React.CSSProperties}
              >
                <path className="ladder-rung__outline" d={d} strokeWidth={5.4 * s} />
                <path className={`ladder-rung__fill${isMilestone ? " is-milestone" : ""}`} d={d} strokeWidth={3 * s} />
                <circle className="ladder-peg" cx={left + 2.6 * s} cy={y + tilt} r={1.3 * s} />
                <circle className="ladder-peg" cx={right - 2.6 * s} cy={y - tilt} r={1.3 * s} />
              </g>
            )
          })}

          {/* rails: graphite outline, paper core, pencil hatching, colored-pencil edge, sketch overstroke */}
          {rails.map((d, i) => (
            <g key={`rail-${i}`}>
              <path className="ladder-rail ladder-rail__outline" d={d} strokeWidth={7.4 * s} />
              <path className="ladder-rail__core" d={d} strokeWidth={4.6 * s} />
              <path className="ladder-rail__hatch" d={d} stroke={`url(#${hatchId})`} strokeWidth={4.6 * s} />
              <path className="ladder-rail__accent" d={d} strokeWidth={1.3 * s} transform={`translate(${-1.2 * s} 0)`} />
              <path className="ladder-rail ladder-rail__sketch" d={d} strokeWidth="0.7" transform={`translate(${2.2 * s} ${-2.5 * s})`} />
            </g>
          ))}

          {/* goal flag on top, board-game style */}
          <g className="ladder-flag-group">
            <path className="ladder-flag-pole" d={`M${poleX} ${g.top + 2} L ${poleX + 1} ${poleTop}`} strokeWidth={1.4 * s} />
            <path
              className="ladder-flag"
              d={`M${poleX + 1} ${poleTop} C ${poleX + 8 * s} ${poleTop + 1 * s}, ${poleX + 13 * s} ${poleTop + 3 * s}, ${poleX + 18 * s} ${poleTop + 5 * s} C ${poleX + 12 * s} ${poleTop + 7 * s}, ${poleX + 7 * s} ${poleTop + 9 * s}, ${poleX + 1} ${poleTop + 11 * s} Z`}
              strokeWidth={1.1 * s}
            />
          </g>

          {/* career milestones: earliest at the bottom, most recent at the top */}
          {size.labels ? (
            <g ref={labelsRef}>
              {milestones.map((label, index) => {
                const t = milestoneTs[index]
                const y = yAt(g, t)
                const rx = rightX(g, t) + 4 * s
                return (
                  <g className="ladder-milestone" data-t={t} key={label}>
                    <path className="ladder-milestone__tick" d={`M${rx + 3} ${y} C ${rx + 8} ${y - 3}, ${rx + 12} ${y + 2}, ${rx + 17} ${y - 1}`} />
                    <circle className="ladder-milestone__dot" cx={rx} cy={y} r="3.6" />
                    <text className="ladder-milestone__label" x={rx + 20} y={y + 5}>
                      {label}
                    </text>
                  </g>
                )
              })}
            </g>
          ) : null}

          {/* croquis climber, seen from behind */}
          <g
            ref={figureRef}
            className="climbing-figure"
            data-pose={start.pose}
            style={{ transform: `translate(${start.x}px, ${start.y}px) rotate(${start.angle}deg) scale(${s})` }}
          >
            {POSES.map((pose, i) => <Legs key={`legs-${i}`} pose={pose} index={i} />)}
            <path className="cf-neck" d="M-1.4 -24.6 L -1.2 -22.8 M1.4 -24.6 L 1.2 -22.8" />
            <path
              className="cf-shirt"
              d="M-7.5 -22.5 C -8.4 -16, -5.2 -10, -4.6 -5 L -5.2 -0.5 C -1.8 0.8, 1.8 0.8, 5.2 -0.5 L 4.6 -5 C 5.2 -10, 8.4 -16, 7.5 -22.5 C 3 -24.6, -3 -24.6, -7.5 -22.5 Z"
            />
            <path
              className="cf-shirt-hatch"
              fill={`url(#${hatchId})`}
              d="M-7.5 -22.5 C -8.4 -16, -5.2 -10, -4.6 -5 L -5.2 -0.5 C -1.8 0.8, 1.8 0.8, 5.2 -0.5 L 4.6 -5 C 5.2 -10, 8.4 -16, 7.5 -22.5 C 3 -24.6, -3 -24.6, -7.5 -22.5 Z"
            />
            <path className="cf-detail" d="M0.3 -22 C -0.4 -14, 0.6 -8, 0 -2 M-4.8 -4.6 C -1.6 -3.6, 1.6 -3.6, 4.8 -4.6" />
            {POSES.map((pose, i) => <Arms key={`arms-${i}`} pose={pose} index={i} />)}
            <ellipse className="cf-head" cx="0" cy="-29.6" rx="4.6" ry="5.3" />
            <path className="cf-ear" d="M-4.6 -30 c -1.5 0.3 -1.5 2.2 0 2.4 M4.6 -30 c 1.5 0.3 1.5 2.2 0 2.4" />
            <path
              className="cf-hair"
              d="M-4.9 -29.2 C -5.6 -35.6, 4.9 -36.6, 5.1 -29.8 C 4.4 -26.8, 2.2 -25.6, 0.2 -25.8 C -2.4 -25.6, -4.4 -26.6, -4.9 -29.2 Z"
            />
            <path className="cf-hair-strands" d="M-2.6 -33.6 C -1.8 -30.4, -2 -28.6, -1 -26.6 M1 -34.2 C 1.6 -31, 1.4 -29, 2.2 -27 M4.6 -33.2 c 1.4 -0.9 2.4 -0.4 3 0.6" />
          </g>
        </svg>
      </div>
    </div>
  )
}
