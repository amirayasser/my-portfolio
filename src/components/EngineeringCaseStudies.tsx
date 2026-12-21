"use client"

import Link from "next/link"
import { useRef, useEffect, useState } from "react"
import SketchArrow from "@/components/SketchArrow"
import PencilHighlight from "@/components/PencilHighlight"
import { getFeaturedEngineeringStories } from "@/content/engineering-stories"
import { useInView } from "@/hooks/useInView"
import type { EngineeringStory } from "@/content/types"

/** Pencil-sketched browser window frame wrapping demo content */
function ShowcaseWindow({
  children,
  label = "demo",
  note,
}: {
  children: React.ReactNode
  label?: string
  note?: string
}) {
  return (
    <div className="showcase-window">
      <div className="showcase-window__chrome" aria-hidden="true">
        <div className="showcase-window__dots">
          <span /><span /><span />
        </div>
        <span className="showcase-window__url">{label}</span>
        {note && <span className="showcase-window__note">{note}</span>}
      </div>
      <div className="showcase-window__body">{children}</div>
    </div>
  )
}

/** Conceptual diagram: AI search intercepting a native storefront input */
function SearchInterceptorSVG({ visible }: { visible: boolean }) {
  return (
    <svg
      viewBox="0 0 320 196"
      xmlns="http://www.w3.org/2000/svg"
      className={`showcase-svg${visible ? " is-active" : ""}`}
      aria-hidden="true"
    >
      {/* Page background */}
      <rect width="320" height="196" fill="#fffdf8" />
      {/* Ruled lines */}
      {[26, 44, 62].map((y) => (
        <line key={y} x1="10" y1={y} x2="310" y2={y} stroke="rgba(38,35,31,.045)" strokeWidth="1" />
      ))}

      {/* Native search input */}
      <rect x="10" y="10" width="300" height="34" rx="5" fill="white" stroke="rgba(38,35,31,.35)" strokeWidth="1.3" />
      {/* Search icon */}
      <circle cx="30" cy="27" r="7" fill="none" stroke="rgba(38,35,31,.4)" strokeWidth="1.5" />
      <line x1="35" y1="32" x2="40" y2="37" stroke="rgba(38,35,31,.4)" strokeWidth="1.5" strokeLinecap="round" />
      {/* Placeholder text */}
      <text x="50" y="31" fontSize="11" fill="rgba(38,35,31,.4)" fontFamily="system-ui, sans-serif">Search products…</text>
      {/* Blinking cursor */}
      <rect x="143" y="20" width="1.5" height="14" fill="rgba(38,35,31,.55)" className="svg-cursor" />

      {/* Autocomplete overlay — animated in */}
      <g className="svg-autocomplete">
        <rect x="10" y="46" width="300" height="142" rx="6" fill="white" stroke="rgba(38,35,31,.22)" strokeWidth="1" />
        {/* AI active badge */}
        <rect x="12" y="48" width="296" height="22" rx="4" fill="#bfe3d0" opacity="0.55" />
        <text x="24" y="62" fontSize="9" fontWeight="700" fill="#3a5540" fontFamily="system-ui, sans-serif">✦ AI Search active</text>
        <text x="234" y="62" fontSize="8" fill="#4a6b52" fontFamily="system-ui, sans-serif">debounced</text>
        {/* Divider */}
        <line x1="12" y1="72" x2="308" y2="72" stroke="rgba(38,35,31,.1)" strokeWidth="1" />
        {/* Result rows */}
        {[
          { y: 92, text: "Running shoes", bold: true },
          { y: 114, text: "Nike Air Max 2024", bold: false },
          { y: 136, text: "Sports sandals", bold: false },
          { y: 158, text: "Lightweight trainers", bold: false },
        ].map(({ y, text, bold }, i) => (
          <g key={i} className={`svg-result svg-result--${i}`}>
            <text
              x="24" y={y}
              fontSize={bold ? 11 : 10}
              fontWeight={bold ? "600" : "400"}
              fill="#26231f"
              fontFamily="system-ui, sans-serif"
            >
              {text}
            </text>
            <line x1="12" y1={y + 8} x2="308" y2={y + 8} stroke="rgba(38,35,31,.07)" strokeWidth="1" />
          </g>
        ))}
        {/* Configurable CTA */}
        <rect x="230" y="80" width="76" height="20" rx="4" fill="#bfe3d0" />
        <text x="268" y="93" fontSize="8" textAnchor="middle" fill="#3a5540" fontWeight="700" fontFamily="system-ui, sans-serif">Open AI Search</text>
      </g>

      {/* Annotation: interception point */}
      <path
        d="M 155 44 C 165 44, 220 30, 230 25"
        stroke="#7b6ba8" strokeWidth="1.1" fill="none" strokeLinecap="round"
        strokeDasharray="3 2" className="svg-annotation-line"
      />
      <text x="232" y="23" fontSize="8" fill="#7b6ba8" fontFamily="cursive, system-ui">intercepted ↑</text>
    </svg>
  )
}

/** Conceptual diagram: external cart mutation + Redux refresh */
function CartSyncSVG({ visible }: { visible: boolean }) {
  return (
    <svg
      viewBox="0 0 320 196"
      xmlns="http://www.w3.org/2000/svg"
      className={`showcase-svg${visible ? " is-active" : ""}`}
      aria-hidden="true"
    >
      <rect width="320" height="196" fill="#fffdf8" />

      {/* ── Left column: External script ── */}
      <rect x="10" y="14" width="128" height="80" rx="6" fill="white" stroke="rgba(38,35,31,.3)" strokeWidth="1.2" />
      <rect x="10" y="14" width="128" height="20" rx="6" fill="#ece4d2" />
      <rect x="10" y="30" width="128" height="4" rx="0" fill="#ece4d2" />
      <text x="22" y="28" fontSize="8.5" fontWeight="700" fill="rgba(38,35,31,.6)" fontFamily="system-ui, sans-serif">External SDK</text>
      <text x="20" y="54" fontSize="9" fill="#26231f" fontFamily="ui-monospace, monospace">cart.addItem(id)</text>
      <text x="20" y="70" fontSize="8.5" fill="rgba(38,35,31,.5)" fontFamily="ui-monospace, monospace">XHR POST /cart</text>
      {/* stale badge */}
      <rect x="20" y="78" width="52" height="13" rx="6" fill="#f0e4ea" />
      <text x="46" y="88" fontSize="7.5" textAnchor="middle" fill="#7a5c6f" fontWeight="600" fontFamily="system-ui, sans-serif">stale state</text>

      {/* ── Left column: React cart (stale) ── */}
      <rect x="10" y="108" width="128" height="52" rx="6" fill="white" stroke="rgba(38,35,31,.2)" strokeWidth="1" />
      <text x="22" y="126" fontSize="8.5" fontWeight="700" fill="rgba(38,35,31,.5)" fontFamily="system-ui, sans-serif">React Cart (before)</text>
      <text x="22" y="146" fontSize="12" fill="#26231f" fontFamily="system-ui, sans-serif">qty: 2 · $45.00</text>

      {/* ── Sync mechanism (center) ── */}
      {/* Fetch/XHR wrapper arrow */}
      <g className="svg-sync-group">
        <path d="M 142 54 L 178 54" stroke="#4a6b52" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeDasharray="80" strokeDashoffset="80" className="svg-trace-h" />
        <polygon points="175,50 182,54 175,58" fill="#4a6b52" className="svg-trace-arrow" />
        <text x="155" y="47" fontSize="8" textAnchor="middle" fill="#4a6b52" fontFamily="cursive, system-ui" className="svg-sync-label">sync →</text>
        {/* Vertical dispatch line */}
        <path d="M 180 94 L 180 108 L 192 108" stroke="#4a6b52" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeDasharray="30" strokeDashoffset="30" className="svg-trace-v" />
        <text x="168" y="104" fontSize="7.5" fill="#4a6b52" fontFamily="cursive, system-ui">dispatch</text>
      </g>

      {/* ── Right column: Redux store ── */}
      <rect x="182" y="14" width="128" height="80" rx="6" fill="white" stroke="rgba(38,35,31,.3)" strokeWidth="1.2" className="svg-after-panel" />
      <rect x="182" y="14" width="128" height="20" rx="6" fill="#ece4d2" className="svg-after-panel" />
      <rect x="182" y="30" width="128" height="4" rx="0" fill="#ece4d2" className="svg-after-panel" />
      <text x="194" y="28" fontSize="8.5" fontWeight="700" fill="rgba(38,35,31,.6)" fontFamily="system-ui, sans-serif" className="svg-after-text">Redux Store</text>
      <text x="192" y="54" fontSize="9" fill="#26231f" fontFamily="ui-monospace, monospace" className="svg-after-text">dispatch(refresh)</text>
      <text x="192" y="70" fontSize="8.5" fill="rgba(38,35,31,.5)" fontFamily="ui-monospace, monospace" className="svg-after-text">GET /cart</text>
      {/* fresh badge */}
      <rect x="192" y="78" width="52" height="13" rx="6" fill="#bfe3d0" className="svg-after-panel" />
      <text x="218" y="88" fontSize="7.5" textAnchor="middle" fill="#3a5540" fontWeight="600" fontFamily="system-ui, sans-serif" className="svg-after-text">refreshed</text>

      {/* ── Right column: React cart (synced) ── */}
      <rect x="182" y="108" width="128" height="52" rx="6" fill="white" stroke="rgba(38,35,31,.2)" strokeWidth="1" className="svg-after-panel" />
      <text x="194" y="126" fontSize="8.5" fontWeight="700" fill="rgba(38,35,31,.5)" fontFamily="system-ui, sans-serif" className="svg-after-text">React Cart (after)</text>
      <text x="194" y="146" fontSize="12" fontWeight="700" fill="#4a6b52" fontFamily="system-ui, sans-serif" className="svg-after-text">qty: 3 · $67.50</text>

      {/* Guards note */}
      <text x="140" y="176" fontSize="8" textAnchor="middle" fill="rgba(38,35,31,.4)" fontFamily="cursive, system-ui">singleton guards prevent recursion</text>
    </svg>
  )
}

/** Conceptual diagram: variant selection with conditional fields */
function ProductConfigSVG({ visible }: { visible: boolean }) {
  return (
    <svg
      viewBox="0 0 320 196"
      xmlns="http://www.w3.org/2000/svg"
      className={`showcase-svg${visible ? " is-active" : ""}`}
      aria-hidden="true"
    >
      <rect width="320" height="196" fill="#fffdf8" />

      {/* Product image placeholder */}
      <rect x="10" y="10" width="88" height="88" rx="6" fill="#ece4d2" stroke="rgba(38,35,31,.18)" strokeWidth="1" />
      <rect x="22" y="28" width="64" height="40" rx="3" fill="rgba(38,35,31,.07)" />
      <text x="54" y="80" fontSize="8" textAnchor="middle" fill="rgba(38,35,31,.35)" fontFamily="system-ui, sans-serif">product image</text>

      {/* Title + price */}
      <text x="112" y="28" fontSize="13" fontWeight="700" fill="#26231f" fontFamily="system-ui, sans-serif">Running Shoes</text>
      <text x="112" y="46" fontSize="14" fontWeight="700" fill="#4a6b52" fontFamily="system-ui, sans-serif" className="svg-price">SAR 149.00</text>

      {/* Color swatches */}
      <text x="112" y="66" fontSize="8" fontWeight="600" fill="rgba(38,35,31,.5)" fontFamily="system-ui, sans-serif" letterSpacing="0.08em">COLOR</text>
      {[
        { cx: 122, fill: "#4a6b52", selected: false },
        { cx: 146, fill: "#7b6ba8", selected: true },
        { cx: 170, fill: "#b08a9e", selected: false },
        { cx: 194, fill: "#c9a66b", selected: false },
      ].map(({ cx, fill, selected }, i) => (
        <g key={i}>
          <circle cx={cx} cy={82} r={9} fill={fill} />
          {selected && (
            <circle cx={cx} cy={82} r={13} fill="none" stroke="rgba(38,35,31,.5)" strokeWidth="1.5" />
          )}
        </g>
      ))}

      {/* Size buttons */}
      <text x="112" y="108" fontSize="8" fontWeight="600" fill="rgba(38,35,31,.5)" fontFamily="system-ui, sans-serif" letterSpacing="0.08em">SIZE</text>
      {["S", "M", "L", "XL"].map((size, i) => (
        <g key={i}>
          <rect x={112 + i * 32} y={114} width={26} height={20} rx="4"
            fill={i === 1 ? "#bfe3d0" : "white"}
            stroke={i === 1 ? "#4a6b52" : "rgba(38,35,31,.22)"}
            strokeWidth={i === 1 ? "1.5" : "1"}
          />
          <text x={125 + i * 32} y={128} fontSize="9" textAnchor="middle" fill="#26231f"
            fontWeight={i === 1 ? "700" : "400"}
            fontFamily="system-ui, sans-serif"
          >
            {size}
          </text>
        </g>
      ))}

      {/* Stock indicator */}
      <rect x="10" y="112" width="88" height="22" rx="5" fill="white" stroke="rgba(38,35,31,.18)" strokeWidth="1" />
      <circle cx="22" cy="123" r="4" fill="#bfe3d0" />
      <text x="32" y="127" fontSize="8.5" fill="#26231f" fontFamily="system-ui, sans-serif">8 available</text>

      {/* Conditional field */}
      <g className="svg-conditional-field">
        <rect x="10" y="148" width="300" height="38" rx="5" fill="white" stroke="rgba(38,35,31,.18)" strokeWidth="1" />
        <text x="22" y="162" fontSize="8" fontWeight="600" fill="rgba(38,35,31,.5)" fontFamily="system-ui, sans-serif" letterSpacing="0.08em">ENGRAVE MESSAGE (optional)</text>
        <text x="22" y="178" fontSize="9" fill="rgba(38,35,31,.3)" fontFamily="system-ui, sans-serif">Type your message here…</text>
      </g>

      {/* Annotation */}
      <path
        d="M 290 148 C 305 148, 310 128, 300 120"
        stroke="#7b6ba8" strokeWidth="1" fill="none" strokeDasharray="3 2" strokeLinecap="round"
        className="svg-annotation-line"
      />
      <text x="285" y="145" fontSize="7.5" fill="#7b6ba8" fontFamily="cursive, system-ui">conditional</text>
    </svg>
  )
}

/** Conceptual diagram: animated product cards, nav, and gallery interactions */
function AdvancedUISVG({ visible }: { visible: boolean }) {
  return (
    <svg
      viewBox="0 0 320 196"
      xmlns="http://www.w3.org/2000/svg"
      className={`showcase-svg${visible ? " is-active" : ""}`}
      aria-hidden="true"
    >
      <rect width="320" height="196" fill="#fffdf8" />

      {/* Product cards */}
      {[0, 1, 2].map((i) => {
        const x = 10 + i * 100
        const hovered = i === 1
        const y = hovered ? 6 : 10
        return (
          <g key={i} className={hovered ? "svg-card-hover" : ""}>
            {/* shadow for hovered */}
            {hovered && (
              <rect x={x + 3} y={y + 4} width={92} height={120} rx="6" fill="rgba(38,35,31,.1)" />
            )}
            <rect
              x={x} y={y} width={92} height={120} rx="6"
              fill="white"
              stroke={hovered ? "#4a6b52" : "rgba(38,35,31,.2)"}
              strokeWidth={hovered ? "1.5" : "1"}
            />
            {/* Image area */}
            <rect x={x + 6} y={y + 6} width={80} height={58} rx="4" fill="#ece4d2" />
            {/* Text lines */}
            <rect x={x + 8} y={y + 72} width={58} height={8} rx="2" fill="rgba(38,35,31,.12)" />
            <rect x={x + 8} y={y + 84} width={40} height={7} rx="2" fill="rgba(38,35,31,.07)" />
            {/* Price */}
            <text x={x + 8} y={y + 108} fontSize="11" fontWeight="700" fill={hovered ? "#4a6b52" : "#26231f"} fontFamily="system-ui, sans-serif">
              $99
            </text>
            {/* Add to cart btn */}
            <rect x={x + 6} y={y + 112} width={80} height={12} rx="4" fill={hovered ? "#bfe3d0" : "#ece4d2"} />
          </g>
        )
      })}

      {/* Hover annotation — small label above middle card */}
      <text x="156" y="18" fontSize="7.5" textAnchor="middle" fill="#7b6ba8" fontFamily="cursive, system-ui" className="svg-annotation-line">hover lift ↑</text>

      {/* Nav bar */}
      <rect x="10" y="142" width="300" height="30" rx="4" fill="white" stroke="rgba(38,35,31,.2)" strokeWidth="1" />
      <text x="22" y="161" fontSize="9" fill="#26231f" fontFamily="system-ui, sans-serif">Home</text>
      <text x="66" y="161" fontSize="9" fontWeight="700" fill="#4a6b52" fontFamily="system-ui, sans-serif">Products ▾</text>
      <text x="124" y="161" fontSize="9" fill="#26231f" fontFamily="system-ui, sans-serif">About</text>
      <text x="168" y="161" fontSize="9" fill="#26231f" fontFamily="system-ui, sans-serif">Contact</text>
      {/* Mega menu strip */}
      <rect x="62" y="174" width="150" height="12" rx="2" fill="#ece4d2" stroke="rgba(38,35,31,.12)" strokeWidth="0.8" />
      <text x="68" y="183" fontSize="6.5" fill="rgba(38,35,31,.5)" fontFamily="system-ui, sans-serif">Category · Sub · flattened recursively</text>

      {/* Pagination dots */}
      {[0, 1, 2, 3].map((n) => (
        <circle key={n} cx={260 + n * 14} cy={157} r={5}
          fill={n === 1 ? "#bfe3d0" : "white"}
          stroke={n === 1 ? "#4a6b52" : "rgba(38,35,31,.2)"}
          strokeWidth="1"
        />
      ))}
      <text x="262" y="184" fontSize="7.5" fill="#7b6ba8" fontFamily="cursive, system-ui" transform="rotate(-2,262,184)">custom pagination</text>
    </svg>
  )
}

function getDemoContent(slug: string, visible: boolean) {
  switch (slug) {
    case "third-party-search-interception":
      return <SearchInterceptorSVG visible={visible} />
    case "external-cart-synchronization":
      return <CartSyncSVG visible={visible} />
    case "dynamic-product-configuration":
      return <ProductConfigSVG visible={visible} />
    case "advanced-ui-engineering":
      return <AdvancedUISVG visible={visible} />
    default:
      return (
        <div className="showcase-demo-pending">
          <span>Demo in progress</span>
        </div>
      )
  }
}

/** One alternating showcase row */
function ShowcaseRow({
  story,
  index,
}: {
  story: EngineeringStory
  index: number
}) {
  const flipped = index % 2 === 1
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.12 })

  return (
    <article
      ref={ref}
      className={`showcase-row${flipped ? " showcase-row--flip" : ""}${inView ? " is-visible" : ""}`}
      aria-labelledby={`showcase-${story.slug}`}
      style={{ "--showcase-delay": `${index * 60}ms` } as React.CSSProperties}
    >
      {/* Demo side */}
      <div className="showcase-demo">
        <ShowcaseWindow
          label={`${story.slug}.demo`}
          note="conceptual diagram"
        >
          {getDemoContent(story.slug, inView)}
        </ShowcaseWindow>
      </div>

      {/* Explanation side */}
      <div className="showcase-explanation">
        <span className="showcase-num" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>

        <h3 id={`showcase-${story.slug}`}>
          <Link className="ql-focus-ring showcase-title-link" href={`/engineering/${story.slug}`}>
            {story.title}
          </Link>
        </h3>

        <div className="showcase-fields">
          <div className="showcase-field">
            <span className="showcase-field__label">Challenge</span>
            <p>{story.problem}</p>
          </div>
          <div className="showcase-field">
            <span className="showcase-field__label">My contribution</span>
            <ul className="showcase-contributions">
              {story.personalContribution.slice(0, 3).map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="showcase-tech">
          {story.technologies.join(" · ")}
        </div>

        <Link className="view-details ql-focus-ring" href={`/engineering/${story.slug}`}>
          Full case study <SketchArrow />
        </Link>
      </div>
    </article>
  )
}

/** Editorial engineering showcase on the homepage — alternating two-column compositions */
export default function EngineeringCaseStudies() {
  const featured = getFeaturedEngineeringStories({ limit: 4 })

  return (
    <section id="engineering" className="home-engineering" aria-labelledby="engineering-title">
      <div className="section-inner">
        <div className="section-heading sketch-section-heading">
          <div>
            <p className="eyebrow">Engineering case studies</p>
            <h2 id="engineering-title">
              <PencilHighlight color="lavender">Behind the interface.</PencilHighlight>
            </h2>
          </div>
          <p className="section-intro">
            The interesting part isn&apos;t always what you see. Sometimes it&apos;s the problem
            that had to be solved to make it work.
          </p>
        </div>

        <div className="engineering-showcase">
          {featured.map((story, index) => (
            <ShowcaseRow key={story.slug} story={story} index={index} />
          ))}
        </div>

        <div className="work-more">
          <p>Context, constraints, trade-offs, and contributions — with team vs. individual work made explicit.</p>
          <Link className="text-link ql-focus-ring" href="/engineering">
            All engineering case studies <SketchArrow />
          </Link>
        </div>
      </div>
    </section>
  )
}
