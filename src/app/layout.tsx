import type { Metadata } from "next"
import "./globals.css"
import Navigation from "@/components/Navigation"
import ScrollProgress from "@/components/ScrollProgress"
import BackToTop from "@/components/BackToTop"
import { profile } from "@/content/profile"

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.title}`,
  description:
    "Amira Yasser is a Frontend Engineer building interactive interfaces, reusable components, and reliable frontend systems — a personal sketchbook brought to life through code.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <ScrollProgress />
        <Navigation />
        <main>{children}</main>
        <BackToTop />
      </body>
    </html>
  )
}
