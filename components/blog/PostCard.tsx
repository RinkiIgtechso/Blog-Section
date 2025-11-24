import Link from "next/link"
import Image from "next/image"
import { Calendar, Clock, ExternalLink } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Post } from "@/lib/blog/types"
import { cn } from "@/lib/utils"

interface PostCardProps {
  post: Post
  className?: string
}

/**
 * Card component for displaying blog post preview
 * Shows different styles for articles, FAQs, and LinkedIn posts
 */
export function PostCard({ post, className }: PostCardProps) {
  const isLinkedIn = post.type === "linkedin"
  const isFaq = post.type === "faq"

  const typeLabels = {
    article: "Artículo",
    faq: "FAQ",
    linkedin: "Desde LinkedIn",
  }

  return (
    <Card className={cn("group overflow-hidden transition-all hover:shadow-lg", className)}>
      {post.coverImage && !isFaq && (
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={post.coverImage || "/placeholder.svg"}
            alt={post.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
        </div>
      )}

      <CardHeader>
        <div className="flex items-center gap-2 flex-wrap mb-2">
          <Badge
            variant={isLinkedIn ? "secondary" : "default"}
            className={cn(
              isLinkedIn && "bg-[#0077B5] text-white hover:bg-[#0077B5]/90",
              isFaq && "bg-accent text-accent-foreground",
            )}
          >
            {typeLabels[post.type]}
          </Badge>
          {post.category && <span className="text-xs text-muted-foreground">{post.category}</span>}
        </div>

        <CardTitle className="text-pretty line-clamp-2">
          <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
            {post.title}
          </Link>
        </CardTitle>

        <CardDescription className="line-clamp-3 text-balance">{post.excerpt}</CardDescription>
      </CardHeader>

      <CardContent>
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {post.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>

      <CardFooter className="flex items-center justify-between text-sm text-muted-foreground">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            <span>
              {new Date(post.publishedAt).toLocaleDateString("es-MX", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
          {post.readTime && (
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              <span>{post.readTime} min</span>
            </div>
          )}
        </div>
        {isLinkedIn && <ExternalLink className="h-4 w-4 text-primary" />}
      </CardFooter>
    </Card>
  )
}
