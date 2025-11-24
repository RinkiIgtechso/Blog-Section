import type { Metadata } from "next"
import Link from "next/link"
import { BlogLayout } from "@/components/blog/BlogLayout"
import { SectionTitle } from "@/components/blog/SectionTitle"
import { FaqAccordion } from "@/components/blog/FaqAccordion"
import { Button } from "@/components/ui/button"
import { FAQ_CATEGORIES } from "@/lib/blog/mockData"
import { MessageCircle } from "lucide-react"

/**
 * FAQ page with categorized questions and answers
 *
 * TODO: Replace FAQ_CATEGORIES with API call
 * Example: const faqCategories = await fetch('/api/blog/faqs').then(r => r.json())
 */

export const metadata: Metadata = {
  title: "Preguntas Frecuentes - RENO FMS",
  description:
    "Encuentra respuestas a las preguntas más comunes sobre RENO FMS, implementación, precios, integraciones y soporte técnico.",
}

export default function FaqsPage() {
  return (
    <BlogLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-muted/20 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center space-y-6">
            <div className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Centro de Ayuda
            </div>
            <SectionTitle subtitle="Encuentra respuestas a las preguntas más comunes sobre RENO FMS, implementación, precios, integraciones y soporte técnico.">
              Preguntas Frecuentes
            </SectionTitle>
          </div>
        </div>
      </section>

      {/* FAQs by Category */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl space-y-12">
            {FAQ_CATEGORIES.map((category) => (
              <FaqAccordion key={category.id} faqs={category.faqs} categoryName={category.name} />
            ))}
          </div>
        </div>
      </section>

      {/* Help CTA */}
      <section className="border-t bg-muted/20 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center space-y-6">
            <MessageCircle className="mx-auto h-12 w-12 text-primary" />
            <h2 className="text-3xl font-bold text-pretty">¿No encontraste lo que buscabas?</h2>
            <p className="text-lg text-muted-foreground text-balance">
              Nuestro equipo de soporte está listo para ayudarte con cualquier pregunta sobre RENO FMS.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" asChild className="bg-primary hover:bg-primary/90">
                <Link href="/contact">Contactar Soporte</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/blog">Ver artículos del blog</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </BlogLayout>
  )
}
