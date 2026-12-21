import Hero from "@/components/Hero"
import CroquisIllustration from "@/components/CroquisIllustration"
import TechStrip from "@/components/TechStrip"
import About from "@/components/About"
import Skills from "@/components/Skills"
import Experience from "@/components/Experience"
import EngineeringSpecializations from "@/components/EngineeringSpecializations"
import Projects from "@/components/Projects"
import EngineeringCaseStudies from "@/components/EngineeringCaseStudies"
import Contact from "@/components/Contact"
import SketchDivider from "@/components/SketchDivider"
import SiteFooter from "@/components/SiteFooter"

/**
 * Homepage structure:
 * Navigation (layout) · Hero · Technology strip · About · Skills · Experience ·
 * Engineering Specializations · Featured Projects · Engineering Case Studies ·
 * Contact · Footer
 */
export default function Home() {
  return (
    <div className="home-page">
      <Hero illustration={<CroquisIllustration />} />
      <TechStrip />
      <About />
      <SketchDivider className="section-divider" />
      <Skills />
      <SketchDivider className="section-divider" />
      <Experience />
      <SketchDivider className="section-divider" />
      <EngineeringSpecializations />
      <SketchDivider className="section-divider" />
      <Projects />
      <SketchDivider className="section-divider" />
      <EngineeringCaseStudies />
      <SketchDivider className="section-divider" />
      <Contact />
      <SiteFooter />
    </div>
  )
}
