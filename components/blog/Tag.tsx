import type React from "react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface TagProps {
  children: React.ReactNode
  variant?: "default" | "secondary" | "outline"
  className?: string
}

/**
 * Simple tag/badge component for displaying post tags
 */
export function Tag({ children, variant = "secondary", className }: TagProps) {
  return (
    <Badge variant={variant} className={cn("text-xs", className)}>
      {children}
    </Badge>
  )
}
