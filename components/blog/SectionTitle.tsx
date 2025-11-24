import type React from "react"
import { cn } from "@/lib/utils"

interface SectionTitleProps {
  children: React.ReactNode
  subtitle?: string
  className?: string
}

/**
 * Reusable section title component with optional subtitle
 */
export function SectionTitle({ children, subtitle, className }: SectionTitleProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <h2 className="text-3xl font-bold tracking-tight text-pretty md:text-4xl">{children}</h2>
      {subtitle && <p className="text-lg text-muted-foreground text-balance max-w-3xl">{subtitle}</p>}
    </div>
  )
}
