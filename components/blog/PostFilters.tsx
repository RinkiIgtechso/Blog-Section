"use client"

import { Button } from "@/components/ui/button"
import type { PostType } from "@/lib/blog/types"

interface PostFiltersProps {
  activeFilter: PostType | "all"
  onFilterChange: (filter: PostType | "all") => void
}

const filters = [
  { value: "all" as const, label: "Todos" },
  { value: "article" as const, label: "Artículos" },
  { value: "faq" as const, label: "Preguntas frecuentes" },
  { value: "linkedin" as const, label: "LinkedIn & redes" },
]

/**
 * Filter tabs for blog post types
 * Allows users to filter between articles, FAQs, and LinkedIn posts
 */
export function PostFilters({ activeFilter, onFilterChange }: PostFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => (
        <Button
          key={filter.value}
          variant={activeFilter === filter.value ? "default" : "outline"}
          onClick={() => onFilterChange(filter.value)}
          className={activeFilter === filter.value ? "bg-primary hover:bg-primary/90" : ""}
        >
          {filter.label}
        </Button>
      ))}
    </div>
  )
}
