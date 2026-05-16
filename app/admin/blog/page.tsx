import Link from "next/link"
import { getAllBlogPosts } from "@/lib/mdx"
import { formatDate } from "@/lib/utils"
import { Plus, Calendar, Clock, ExternalLink, Edit } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DeleteBlogPost } from "./DeleteBlogPost"

export const metadata = { title: "Blog" }

export default function AdminBlogPage() {
  const posts = getAllBlogPosts()

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Blog bejegyzések</h1>
          <p className="text-sm text-gray-500 mt-1">{posts.length} bejegyzés összesen</p>
        </div>
        <Button asChild className="flex items-center gap-2">
          <Link href="/admin/blog/uj">
            <Plus className="h-4 w-4" />
            Új bejegyzés
          </Link>
        </Button>
      </div>

      {posts.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <div className="text-gray-400 text-xl mb-4">📝</div>
          <h3 className="font-semibold text-gray-900 mb-2">Még nincsenek bejegyzések</h3>
          <p className="text-gray-500 text-sm mb-6">Hozza létre az első blog bejegyzést!</p>
          <Button asChild>
            <Link href="/admin/blog/uj">
              <Plus className="h-4 w-4 mr-2" />
              Első bejegyzés létrehozása
            </Link>
          </Button>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="divide-y divide-gray-100">
            {posts.map((post) => (
              <div key={post.slug} className="p-5 hover:bg-gray-50 transition-colors flex items-start gap-4">
                {post.image && (
                  <div className="w-20 h-16 rounded-lg overflow-hidden shrink-0">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 leading-snug mb-1">{post.title}</h3>
                      <p className="text-sm text-gray-500 line-clamp-1">{post.excerpt}</p>
                      <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(post.date)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {post.readingTime}
                        </span>
                        <Badge variant="muted" className="text-xs py-0">{post.category}</Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-gray-400 hover:text-[#F4A442] transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                      <Link
                        href={`/admin/blog/${post.slug}`}
                        className="p-2 text-gray-400 hover:text-[#F4A442] transition-colors"
                      >
                        <Edit className="h-4 w-4" />
                      </Link>
                      <DeleteBlogPost slug={post.slug} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
