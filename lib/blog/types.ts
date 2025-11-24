/**
 * Blog Post Types for RENO FMS
 *
 * These types define the structure of blog posts, FAQs, and LinkedIn content.
 * Backend team should ensure API responses match these type definitions.
 */

export type PostType = "article" | "faq" | "linkedin"

export interface Post {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  type: PostType
  tags: string[]
  publishedAt: string
  category?: string
  linkedinUrl?: string
  author?: {
    name: string
    avatar?: string
  }
  coverImage?: string
  readTime?: number
}

export interface FaqCategory {
  id: string
  name: string
  faqs: Post[]
}
