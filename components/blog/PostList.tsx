import type { Post } from "@/lib/blog/types"
import { PostCard } from "./PostCard"

interface PostListProps {
  posts: Post[]
  emptyMessage?: string
}

/**
 * Grid layout for displaying list of blog posts
 * Shows message when no posts match filters
 */
export function PostList({ posts, emptyMessage = "No se encontraron publicaciones." }: PostListProps) {
  if (posts.length === 0) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-muted-foreground">{emptyMessage}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  )
}
