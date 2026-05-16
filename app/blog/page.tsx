import type { Metadata } from "next"
import Link from "next/link"
import { Calendar, Clock, ChevronRight } from "lucide-react"
import { getAllBlogPosts } from "@/lib/mdx"
import { Badge } from "@/components/ui/badge"
import { formatDate } from "@/lib/utils"
import { CTABanner } from "@/components/sections/CTABanner"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Hasznos cikkek, tippek és tanácsok kedvence egészségéről. Dr. Pálinkási Csaba állatorvosi blogja.",
}

export default function BlogPage() {
  const posts = getAllBlogPosts()

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#FFFBF5] to-[#F5EFE6] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-block bg-[#4A7C59]/10 text-[#4A7C59] px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Blog
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-[#1F2937] mb-6">
              Állategészségügyi tanácsok
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Hasznos cikkek és tippek kedvence egészségéért — Dr. Pálinkási Csaba toll-ából.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {posts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-xl">Hamarosan érkeznek cikkeink!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group bg-[#FFFBF5] rounded-2xl border border-[#E5D9CC] overflow-hidden hover:shadow-lg hover:border-[#F4A442]/50 transition-all"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={post.image || "https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=600&q=80"}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="muted">{post.category}</Badge>
                      <span className="flex items-center gap-1 text-xs text-gray-400">
                        <Clock className="h-3 w-3" />
                        {post.readingTime}
                      </span>
                    </div>
                    <h2 className="font-bold text-[#1F2937] text-lg mb-3 group-hover:text-[#F4A442] transition-colors leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(post.date)}
                      </span>
                      <span className="flex items-center gap-1 text-[#F4A442] font-medium">
                        Tovább olvasom
                        <ChevronRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTABanner />
    </>
  )
}
