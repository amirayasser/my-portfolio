import type { Metadata } from "next"
import { Caveat, Outfit } from "next/font/google"
import "./globals.css"
import Navigation from "@/components/Navigation"
import ScrollProgress from "@/components/ScrollProgress"
import BackToTop from "@/components/BackToTop"
import { profile } from "@/content/profile"

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
})

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "600"],
})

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
    <html lang="en" className={`${outfit.variable} ${caveat.variable}`}>
      <body suppressHydrationWarning>
        <ScrollProgress />
        <Navigation />
        <main>{children}</main>
        <BackToTop />
      </body>
    </html>
  )
}
