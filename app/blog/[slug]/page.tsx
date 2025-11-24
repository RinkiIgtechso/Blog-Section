import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Calendar, Clock, TagIcon, ExternalLink } from "lucide-react"
import { BlogLayout } from "@/components/blog/BlogLayout"
import { Tag } from "@/components/blog/Tag"
import { Button } from "@/components/ui/button"
import { RelatedPosts } from "@/components/blog/RelatedPosts"
import { POSTS_MOCK, getRelatedPosts } from "@/lib/blog/mockData"

/**
 * Blog post detail page
 *
 * TODO: Replace mock data with API call
 * Example: const post = await fetch(`/api/blog/posts/${params.slug}`).then(r => r.json())
 */

interface PageProps {
  params: Promise<{ slug: string }>
}

// Generate static metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = POSTS_MOCK.find((p) => p.slug === slug)

  if (!post) {
    return {
      title: "Post no encontrado",
    }
  }

  return {
    title: `${post.title} - RENO FMS Blog`,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params

  // TODO: Replace with API call: GET /api/blog/posts/[slug]
  const post = POSTS_MOCK.find((p) => p.slug === slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = getRelatedPosts(post, 3)
  const isLinkedIn = post.type === "linkedin"
  const isFaq = post.type === "faq"

  return (
    <BlogLayout>
      <article className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mx-auto max-w-4xl">
            <div className="mb-6">
              <Link
                href="/blog"
                className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                ← Volver al blog
              </Link>
            </div>

            {/* Post Meta */}
            <div className="mb-6 space-y-4">
              <div className="flex items-center gap-3 flex-wrap">
                {post.category && (
                  <Tag variant="default" className="bg-primary text-primary-foreground">
                    {post.category}
                  </Tag>
                )}
                {isLinkedIn && <Tag className="bg-[#0077B5] text-white">Desde LinkedIn</Tag>}
                {isFaq && <Tag variant="secondary">FAQ</Tag>}
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-pretty md:text-5xl">{post.title}</h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                {post.author && (
                  <div className="flex items-center gap-2">
                    {post.author.avatar && (
                      <Image
                        src={post.author.avatar || "/placeholder.svg"}
                        alt={post.author.name}
                        width={32}
                        height={32}
                        className="rounded-full"
                      />
                    )}
                    <span>{post.author.name}</span>
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <time dateTime={post.publishedAt}>
                    {new Date(post.publishedAt).toLocaleDateString("es-MX", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </div>
                {post.readTime && (
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{post.readTime} min de lectura</span>
                  </div>
                )}
              </div>
            </div>

            {/* Cover Image */}
            {post.coverImage && !isFaq && (
              <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-lg">
                <Image
                  src={post.coverImage || "/placeholder.svg"}
                  alt={post.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            {/* LinkedIn CTA */}
            {isLinkedIn && post.linkedinUrl && (
              <div className="mb-8 rounded-lg bg-muted p-6 text-center">
                <p className="mb-4 text-muted-foreground">Este contenido fue originalmente publicado en LinkedIn</p>
                <Button asChild className="bg-[#0077B5] hover:bg-[#0077B5]/90">
                  <a href={post.linkedinUrl} target="_blank" rel="noopener noreferrer">
                    Ver publicación en LinkedIn
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            )}

            {/* Content */}
            <div className="prose prose-lg max-w-none text-balance">
              <div dangerouslySetInnerHTML={{ __html: post.content }} />
            </div>

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="mt-12 border-t pt-8">
                <div className="flex items-center gap-3 flex-wrap">
                  <TagIcon className="h-5 w-5 text-muted-foreground" />
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <Tag key={tag} variant="outline">
                        {tag}
                      </Tag>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="border-t bg-muted/20 py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-6xl">
              <RelatedPosts posts={relatedPosts} />
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-pretty">¿Listo para transformar tu gestión de flotillas?</h2>
          <p className="mb-8 text-lg text-primary-foreground/90 text-balance">
            Solicita una demo personalizada y descubre cómo RENO FMS puede optimizar tus operaciones.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/demo">Solicitar Demo</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              <Link href="/contact">Contactar Ventas</Link>
            </Button>
          </div>
        </div>
      </section>
    </BlogLayout>
  )
}
