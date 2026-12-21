import type { Metadata } from "next"
import Contact from "@/components/Contact"
import SiteFooter from "@/components/SiteFooter"

export const metadata: Metadata = {
  title: "Contact | Amira Yasser",
  description: "Contact Amira Yasser about frontend engineering opportunities and collaborative projects.",
}

/** Contact page using verified contact methods only. */
export default function ContactPage() {
  return (
    <div className="projects-page contact-page">
      <div className="projects-shell">
        <Contact />
      </div>
      <div className="projects-shell"><SiteFooter /></div>
    </div>
  )
}
