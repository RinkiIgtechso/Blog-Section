import Link from "next/link"
import type { Post } from "@/lib/blog/types"
import { PostCard } from "./PostCard"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

interface RelatedPostsProps {
  posts: Post[]
  title?: string
}

/**
 * Component to display related articles based on tags
 * Shown at the bottom of blog post detail pages
 */
export function RelatedPosts({ posts, title = "Artículos relacionados" }: RelatedPostsProps) {
  if (posts.length === 0) return null

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-pretty">{title}</h2>
        <Button variant="ghost" asChild>
          <Link href="/blog" className="group">
            Ver todos
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  )
}
