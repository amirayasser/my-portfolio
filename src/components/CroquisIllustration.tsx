import { existsSync } from "node:fs"
import { join } from "node:path"
import Image from "next/image"
import PencilFrame from "@/components/PencilFrame"
import DoodleDecoration from "@/components/DoodleDecoration"

/**
 * Hero illustration slot.
 *
 * Renders `public/illustrations/croquis-frontend-engineer.webp` when a supplied
 * original artistic croquis asset exists. Otherwise shows an original,
 * lightweight hand-drawn technical sketch scaffold inside a pencil frame —
 * never an invented character — while keeping the slot replaceable with an
 * external WebP / PNG / SVG croquis drawing of a female frontend engineer.
 */
export default function CroquisIllustration() {
  const assetPath = join(process.cwd(), "public", "illustrations", "croquis-frontend-engineer.webp")
  const hasAsset = existsSync(assetPath)

  return (
    <PencilFrame className="croquis-frame" stroke="rgba(38, 35, 31, 0.45)">
      <div className="croquis-slot">
        {hasAsset ? (
          <Image
            className="croquis-image"
            src="/illustrations/croquis-frontend-engineer.webp"
            alt="Original artistic croquis sketch of a frontend engineer working at a laptop"
            width={1200}
            height={1100}
            sizes="(max-width: 760px) 90vw, 42vw"
            priority={false}
          />
        ) : (
          <svg
            className="croquis-sketch"
            viewBox="0 0 320 300"
            fill="none"
            role="img"
            aria-label="Hand-drawn sketch of a laptop with a browser layout and component diagram; slot for an original croquis illustration"
          >
            {/* desk + floor hatching */}
            <path d="M28 252 C 96 248, 214 250, 292 252" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M44 262 L58 262 M78 262 L92 262 M108 262 L122 262" stroke="currentColor" strokeWidth="0.7" opacity="0.4" />
            <path d="M242 262 L256 262 M272 262 L286 262" stroke="currentColor" strokeWidth="0.7" opacity="0.4" />

            {/* laptop screen */}
            <path d="M68 52 C 118 48, 186 49, 236 52 C 238 96, 238 142, 236 184 C 184 188, 122 188, 70 184 C 68 140, 68 96, 68 52 Z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M70 52 C 122 50, 184 50, 234 53 C 236 94, 235 140, 234 184 C 184 186, 124 186, 72 184" stroke="currentColor" strokeWidth="0.6" opacity="0.45" />
            {/* keyboard base */}
            <path d="M54 192 C 108 188, 196 188, 250 192 C 246 204, 242 214, 238 218 C 176 224, 124 224, 66 218 C 62 214, 58 204, 54 192 Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M108 216 L196 216" stroke="currentColor" strokeWidth="0.9" opacity="0.5" />

            {/* inside screen: tiny browser sketch */}
            <path d="M78 62 L226 62 M78 74 L226 74" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
            <circle cx="83" cy="56" r="1.4" stroke="currentColor" strokeWidth="0.8" />
            <path d="M78 78 L226 78 L226 168 L78 168 Z" stroke="currentColor" strokeWidth="0.8" opacity="0.55" />
            <path d="M78 78 L226 78 M96 78 L96 168" stroke="currentColor" strokeWidth="0.6" opacity="0.4" />
            {/* content blocks */}
            <path d="M84 88 L108 88 L108 104 L84 104 Z" stroke="currentColor" strokeWidth="0.7" opacity="0.55" />
            <path d="M112 88 L170 88 M112 94 L170 94 M112 100 L154 100" stroke="currentColor" strokeWidth="0.7" opacity="0.5" />
            <path d="M84 112 L140 112 L140 140 L84 140 Z M146 112 L170 112 M146 118 L170 118 M146 124 L162 124 M84 146 L120 146 M84 152 L158 152" stroke="currentColor" strokeWidth="0.7" opacity="0.5" />
            <path d="M178 88 L220 88 L220 104 L178 104 Z M178 112 L220 112 M178 118 L220 118" stroke="currentColor" strokeWidth="0.7" opacity="0.45" />

            {/* component diagram floating beside screen */}
            <path d="M248 76 L292 76 L292 96 L248 96 Z" stroke="currentColor" strokeWidth="0.9" opacity="0.65" />
            <path d="M248 116 L282 116 L282 132 L248 132 Z M292 116 L312 116 L312 132 L292 132 Z" stroke="currentColor" strokeWidth="0.8" opacity="0.55" />
            <path d="M270 96 L270 106 L258 106 L258 116 M270 106 L292 106 L292 116 M312 116 L312 106 L270 106" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
            <path d="M270 50 L270 76" stroke="currentColor" strokeWidth="0.9" opacity="0.5" />
            <path d="M262 44 L278 44 M265 50 L275 50" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />

            {/* hand-drawn arrow + code symbol annotations */}
            <path d="M30 96 C 44 92, 52 100, 58 108" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            <path d="M54 104 L58 109 L52 110" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
            <text x="14" y="86" fontSize="13" fill="currentColor" opacity="0.75">{`{ }`}</text>
            <text x="24" y="150" fontSize="11" fill="currentColor" opacity="0.55">UI</text>
            <text x="240" y="150" fontSize="11" fill="currentColor" opacity="0.55">API</text>
            <text x="22" y="118" fontSize="10" fill="currentColor" opacity="0.5">{`<>`}</text>

            {/* coffee */}
            <path d="M272 226 L288 226 L286 244 L274 244 Z M288 230 C 296 230, 296 240, 288 240" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
          </svg>
        )}

        {/* at most two small handwritten notes */}
        <span className="croquis-note croquis-note--top" aria-hidden="true">
          Think. Build. Refine.
        </span>
        <span className="croquis-note croquis-note--bottom" aria-hidden="true">
          More than just pixels.
        </span>
        <span className="croquis-sticker" aria-hidden="true">
          <DoodleDecoration variant="sparkle" size={22} />
        </span>
      </div>
    </PencilFrame>
  )
}
