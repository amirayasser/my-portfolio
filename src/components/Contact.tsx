"use client"

import { useState } from "react"
import { Check, Copy, Mail } from "lucide-react"
import DoodleDecoration from "@/components/DoodleDecoration"
import PencilFrame from "@/components/PencilFrame"
import SketchButton from "@/components/SketchButton"
import { profile } from "@/content/profile"

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const email = profile.contact.email

  async function copyEmail() {
    if (!email) return
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setCopyError(false)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
      setCopyError(true)
    }
  }

  return (
    <section id="contact" className="home-contact" aria-labelledby="contact-title">
      <PencilFrame className="contact-panel" stroke="rgba(38, 35, 31, 0.45)">
        <div className="contact-panel__inner">
          <span className="contact-sticker" aria-hidden="true">
            <DoodleDecoration variant="star" size={24} />
          </span>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Let&apos;s build something meaningful.</h2>
          <p className="contact-supporting">
            I&apos;m interested in frontend engineering opportunities, collaborative projects, and challenging
            ideas worth exploring.
          </p>
          {email ? (
            <div className="contact-actions">
              <SketchButton href={`mailto:${email}`} arrow>
                <Mail size={16} aria-hidden="true" /> Send a message
              </SketchButton>
              <SketchButton variant="paper" onClick={copyEmail}>
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                {copied ? "Email copied" : "Copy email"}
              </SketchButton>
            </div>
          ) : null}
          {email ? <p className="contact-email-address">{email}</p> : null}
          {profile.availability ? (
            <p className="contact-availability"><span aria-hidden="true" />{profile.availability}</p>
          ) : null}
          {copyError ? (
            <p className="contact-copy-error" role="status">
              Copy unavailable here. Please use the email link.
            </p>
          ) : null}
          {profile.contact.socials.length > 0 ? (
            <ul className="contact-socials">
              {profile.contact.socials.map((social) => (
                <li key={social.url}>
                  <a className="contact-social-link ql-focus-ring" href={social.url} target="_blank" rel="noreferrer">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </PencilFrame>
    </section>
  )
}
