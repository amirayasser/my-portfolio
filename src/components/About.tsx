import PencilFrame from "@/components/PencilFrame"
import DoodleDecoration from "@/components/DoodleDecoration"
import SketchArrow from "@/components/SketchArrow"
import { profile } from "@/content/profile"

/** Homepage About — concise notebook-inspired introduction. */
export default function About() {
  return (
    <section id="about" className="home-about" aria-labelledby="about-title">
      <div className="section-inner home-about__inner">
        <PencilFrame className="about-notebook">
          <div className="about-notebook__inner">
            <span className="about-notebook__sticker" aria-hidden="true">
              <DoodleDecoration variant="sparkle" size={22} />
            </span>
            <p className="about-notebook__margin" aria-hidden="true">
              curiosity + care
            </p>
            <div className="about-notebook__checklist" aria-hidden="true">
              <p><span className="check" /> understand the requirement</p>
              <p><span className="check" /> build it carefully</p>
              <p><span className="check" /> refine together</p>
            </div>
            <span className="about-notebook__arrow" aria-hidden="true"><SketchArrow /></span>
          </div>
        </PencilFrame>

        <div className="about-copy">
          <p className="eyebrow">About</p>
          <h2 id="about-title">A little about me.</h2>
          <p className="about-summary">
            I&apos;m a Frontend Engineer who enjoys understanding how things work and turning complex requirements
            into practical, thoughtful solutions.
          </p>
          <p className="about-summary">
            Over the past two years, I&apos;ve contributed to production e-commerce platforms, reusable React
            packages, interactive interfaces, and data-driven applications.
          </p>
          <p className="about-summary">
            I enjoy the details behind an interface as much as its visual appearance, from building configurable
            components to integrating third-party platforms and debugging unexpected production issues.
          </p>
          <p className="about-summary">
            I value curiosity, collaboration, continuous learning, and finding solutions that make sense beyond
            the immediate task.
          </p>
          <p className="about-signoff" aria-hidden="true">{profile.name}</p>
        </div>
      </div>
    </section>
  )
}
