import Link from "next/link"
import { BlogLayout } from "@/components/blog/BlogLayout"
import { Button } from "@/components/ui/button"
import { FileQuestion } from "lucide-react"

/**
 * 404 page for blog posts that don't exist
 */
export default function NotFound() {
  return (
    <BlogLayout>
      <div className="container mx-auto px-4 py-24">
        <div className="mx-auto max-w-md text-center space-y-6">
          <FileQuestion className="mx-auto h-24 w-24 text-muted-foreground" />
          <h1 className="text-4xl font-bold">Publicación no encontrada</h1>
          <p className="text-lg text-muted-foreground text-balance">
            Lo sentimos, no pudimos encontrar la publicación que estás buscando.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button asChild>
              <Link href="/blog">Volver al blog</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/">Ir al inicio</Link>
            </Button>
          </div>
        </div>
      </div>
    </BlogLayout>
  )
}
