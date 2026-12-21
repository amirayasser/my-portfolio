import Image from "next/image"

interface TechIconProps {
  name: string
  className?: string
}

const iconFiles: Record<string, string> = {
  react: "react",
  "next.js": "nextjs",
  nextjs: "nextjs",
  javascript: "javascript",
  typescript: "typescript",
  html: "html",
  css: "css",
  scss: "scss",
  sass: "scss",
  "tailwind css": "tailwind",
  tailwind: "tailwind",
  "redux toolkit": "redux",
  redux: "redux",
  "tanstack query": "tanstack-query",
  "tanstack start": "tanstack-start",
  git: "git",
  vite: "vite",
  storybook: "storybook",
  jinja: "jinja",
  salla: "salla",
  "web components": "webcomponents",
}

const monograms: Record<string, string> = {
  "rest api integration": "API",
  "api integration": "API",
  "rest apis": "API",
  "shadow dom": "SD",
  "dom events": "DOM",
  "dom event": "DOM",
  dom: "DOM",
  "fetch api": "fetch",
  fetch: "fetch",
  xmlhttprequest: "XHR",
  xhr: "XHR",
  intersectionobserver: "IO",
  localstorage: "LS",
  sessionstorage: "SS",
  "web storage": "WS",
  twig: "twig",
  "twig/jinja": "twig",
  zid: "Zid",
  zidsdk: "Zid",
  "zid sdk": "Zid",
  scss3: "SCSS",
  responsive: "R",
  "responsive design": "R",
  rtl: "RTL",
  animation: "A",
  debugging: "dbg",
  compatibility: "C",
  testing: "T",
  "testing exposure": "T",
  typescript3: "TS",
}

function normalize(name: string): string {
  return name.trim().toLowerCase()
}

/** Recognizable technology mark; original letterform/pencil tile where no official logo asset is available. */
export default function TechIcon({ name, className = "" }: TechIconProps) {
  const key = normalize(name)
  const file = iconFiles[key]
  const classes = `tech-icon${className ? ` ${className}` : ""}`

  if (file) {
    return (
      <span className={classes} aria-hidden="true">
        <Image src={`/tech/${file}.svg`} alt="" width={24} height={24} loading="lazy" unoptimized />
      </span>
    )
  }

  const monogram = monograms[key] ?? name.slice(0, 3)
  return (
    <span className={`${classes} tech-icon--monogram`} aria-hidden="true">
      {monogram}
    </span>
  )
}
