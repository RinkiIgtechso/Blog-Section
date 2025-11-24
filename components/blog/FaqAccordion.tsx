"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import type { Post } from "@/lib/blog/types"

interface FaqAccordionProps {
  faqs: Post[]
  categoryName: string
}

/**
 * Accordion component for displaying FAQ questions and answers
 * Grouped by category for better organization
 */
export function FaqAccordion({ faqs, categoryName }: FaqAccordionProps) {
  if (faqs.length === 0) return null

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-pretty">{categoryName}</h2>
      <Accordion type="single" collapsible className="w-full">
        {faqs.map((faq) => (
          <AccordionItem key={faq.id} value={faq.id}>
            <AccordionTrigger className="text-left text-pretty">{faq.title}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground prose prose-sm max-w-none">
              <div dangerouslySetInnerHTML={{ __html: faq.content }} />
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
