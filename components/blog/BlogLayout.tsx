import type React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"

interface BlogLayoutProps {
  children: React.ReactNode
}

/**
 * Main layout wrapper for blog pages
 * Includes navbar and footer consistent with main RENO FMS site
 */
export function BlogLayout({ children }: BlogLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
