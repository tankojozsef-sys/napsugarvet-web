import Link from "next/link"
import { Calendar, Clock, ChevronRight, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getAllBlogPosts } from "@/lib/mdx"
import { formatDate } from "@/lib/utils"

export async function BlogPreview() {
  const posts = getAllBlogPosts().slice(0, 3)

  if (posts.length === 0) return null

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-16">
          <div>
            <div className="inline-block bg-[#4A7C59]/10 text-[#4A7C59] px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Blog & Tanácsok
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1F2937]">
              Hasznos tippek kedvence egészségéért
            </h2>
          </div>
          <div className="hidden sm:block">
            <Button asChild variant="ghost">
              <Link href="/blog" className="flex items-center gap-2">
                Összes cikk
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                <h3 className="font-bold text-[#1F2937] mb-2 group-hover:text-[#F4A442] transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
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

        <div className="text-center mt-10 sm:hidden">
          <Button asChild variant="outline" size="lg">
            <Link href="/blog" className="flex items-center gap-2">
              Összes cikk
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
