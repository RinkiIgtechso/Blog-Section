"use client"

import { useState, useMemo } from "react"
import { BlogLayout } from "@/components/blog/BlogLayout"
import { SearchBar } from "@/components/blog/SearchBar"
import { PostFilters } from "@/components/blog/PostFilters"
import { PostList } from "@/components/blog/PostList"
import { SectionTitle } from "@/components/blog/SectionTitle"
import { POSTS_MOCK } from "@/lib/blog/mockData"
import type { PostType } from "@/lib/blog/types"

/**
 * Main blog listing page
 *
 * TODO: Replace POSTS_MOCK with API call
 * Example: const posts = await fetch('/api/blog/posts').then(r => r.json())
 */
export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState<PostType | "all">("all")

  // Filter and search logic (client-side)
  const filteredPosts = useMemo(() => {
    let filtered = POSTS_MOCK.filter((post) => post.type !== "faq")

    // Apply type filter
    if (activeFilter !== "all") {
      filtered = filtered.filter((post) => post.type === activeFilter)
    }

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(query) ||
          post.excerpt.toLowerCase().includes(query) ||
          post.tags.some((tag) => tag.toLowerCase().includes(query)),
      )
    }

    return filtered
  }, [searchQuery, activeFilter])

  return (
    <BlogLayout>
      {/* Hero Section */}
      <section className="bg-linear-to-b from-background to-muted/20 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center space-y-6">
            <div className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Blog & Recursos
            </div>
            <SectionTitle subtitle="Artículos, casos de uso, preguntas frecuentes y contenido sobre gestión de flotillas y leasing operativo.">
              Blog & Recursos Reno FMS
            </SectionTitle>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="border-b bg-background py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="w-full lg:w-96">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Buscar por título, descripción o tags..."
              />
            </div>
            <PostFilters activeFilter={activeFilter} onFilterChange={setActiveFilter} />
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <PostList
            posts={filteredPosts}
            emptyMessage="No se encontraron publicaciones que coincidan con tu búsqueda."
          />
        </div>
      </section>
    </BlogLayout>
  )
}
