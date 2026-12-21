import Link from "next/link"
import DoodleDecoration from "@/components/DoodleDecoration"
import SketchDivider from "@/components/SketchDivider"
import { profile } from "@/content/profile"

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/engineering", label: "Engineering" },
  { href: "/lab", label: "Lab" },
  { href: "/#contact", label: "Contact" },
]

/** Compact framed footer: name, title, navigation, configured socials. */
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <SketchDivider className="site-footer__divider" />
      <div className="site-footer__inner section-inner">
        <div className="site-footer__identity">
          <Link className="footer-wordmark ql-focus-ring" href="/" aria-label="Amira Yasser, home">
            <span className="wordmark-monogram" aria-hidden="true">AY</span>
            <span>
              <strong>{profile.name}</strong>
              <em>{profile.title}</em>
            </span>
            <DoodleDecoration variant="sparkle" className="footer-doodle" size={18} />
          </Link>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <Link className="footer-nav__link ql-focus-ring" key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="site-footer__aside">
          {profile.contact.email ? (
            <a className="footer-email ql-focus-ring" href={`mailto:${profile.contact.email}`}>
              {profile.contact.email}
            </a>
          ) : null}
          {profile.contact.socials.length > 0 ? (
            <ul className="footer-socials">
              {profile.contact.socials.map((social) => (
                <li key={social.url}>
                  <a href={social.url} target="_blank" rel="noreferrer">{social.label}</a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
      <div className="site-footer__meta section-inner">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.title}
        </p>
        <p className="site-footer__credit">
          Handmade sketchbook styling · technology logos remain trademarks of their respective owners
        </p>
      </div>
    </footer>
  )
}
