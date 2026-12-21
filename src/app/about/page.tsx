import type { Metadata } from "next"
import About from "@/components/About"
import SketchDivider from "@/components/SketchDivider"
import SiteFooter from "@/components/SiteFooter"
import { profile } from "@/content/profile"

export const metadata: Metadata = {
  title: "About | Amira Yasser",
  description:
    "Amira Yasser is a Frontend Engineer contributing to production e-commerce platforms, reusable React components, interactive interfaces, and data-driven applications.",
}

/** Factual biography; no invented personal details. */
export default function AboutPage() {
  return (
    <div className="projects-page about-page">
      <div className="projects-shell">
        <About />
        <SketchDivider />
        <section className="about-page__strengths" aria-labelledby="about-strengths-title">
          <h2 id="about-strengths-title">Working principles</h2>
          <ul>
            {profile.strengths.map((strength) => (
              <li key={strength}>{strength}</li>
            ))}
          </ul>
          <p className="about-page__recognition">{profile.recognition}</p>
        </section>
      </div>
      <div className="projects-shell"><SiteFooter /></div>
    </div>
  )
}
