import TechIcon from "@/components/TechIcon"
import SketchDivider from "@/components/SketchDivider"
import { coreTechnologies } from "@/content/skills"

/** Compact horizontal technology strip with recognizable logos. */
export default function TechStrip() {
  return (
    <section className="tech-strip" aria-labelledby="tech-strip-title">
      <div className="section-inner tech-strip__inner">
        <h2 id="tech-strip-title" className="tech-strip__label">
          Built with everyday tools
        </h2>
        <ul className="tech-strip__list">
          {coreTechnologies.map((technology) => (
            <li className="tech-strip__item" key={technology}>
              <TechIcon name={technology} />
              <span>{technology}</span>
            </li>
          ))}
        </ul>
      </div>
      <SketchDivider className="tech-strip__divider" />
    </section>
  )
}
