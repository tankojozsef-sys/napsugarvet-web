import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Calendar, Clock, User, ChevronRight, ArrowLeft } from "lucide-react"
import { MDXRemote } from "next-mdx-remote/rsc"
import { getBlogPost, getBlogSlugs, getAllBlogPosts } from "@/lib/mdx"
import { Badge } from "@/components/ui/badge"
import { formatDate } from "@/lib/utils"
import { CTABanner } from "@/components/sections/CTABanner"
import { siteConfig } from "@/lib/data/settings"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = getBlogSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return { title: "Nem található" }
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.image ? [post.image] : [],
    },
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) notFound()

  const allPosts = getAllBlogPosts()
  const relatedPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 3)

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: {
      "@type": "Person",
      name: post.author,
    },
    datePublished: post.date,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    image: post.image,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Breadcrumb */}
      <div className="bg-[#F5EFE6] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-[#F4A442]">Főoldal</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/blog" className="hover:text-[#F4A442]">Blog</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-[#1F2937] font-medium line-clamp-1">{post.title}</span>
          </nav>
        </div>
      </div>

      {/* Article */}
      <article className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <header className="mb-10">
            <Badge variant="muted" className="mb-4">{post.category}</Badge>
            <h1 className="text-3xl lg:text-4xl font-bold text-[#1F2937] mb-6 leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-8">
              <span className="flex items-center gap-1">
                <User className="h-4 w-4" />
                {post.author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {formatDate(post.date)}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {post.readingTime}
              </span>
            </div>

            {post.image && (
              <div className="rounded-2xl overflow-hidden aspect-[16/9] mb-8">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </header>

          {/* Content */}
          <div className="prose prose-lg max-w-none prose-headings:text-[#1F2937] prose-headings:font-bold prose-p:text-gray-700 prose-p:leading-relaxed prose-a:text-[#F4A442] prose-a:no-underline hover:prose-a:underline prose-strong:text-[#1F2937] prose-li:text-gray-700 prose-ul:list-disc prose-ol:list-decimal">
            <MDXRemote source={post.content} />
          </div>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-[#E5D9CC]">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-[#F4A442] hover:text-[#E8902B] font-medium transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Vissza a bloghoz
            </Link>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-[#F5EFE6]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#1F2937] mb-8">További cikkek</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="group bg-white rounded-2xl border border-[#E5D9CC] overflow-hidden hover:shadow-lg transition-all"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={related.image || "https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=400&q=80"}
                      alt={related.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-[#1F2937] group-hover:text-[#F4A442] transition-colors leading-snug mb-2">
                      {related.title}
                    </h3>
                    <span className="text-xs text-gray-400">{formatDate(related.date)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABanner />
    </>
  )
}
