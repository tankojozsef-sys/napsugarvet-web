import { MetadataRoute } from "next"
import { siteConfig } from "@/lib/data/settings"
import { services } from "@/lib/data/services"
import { getAllBlogPosts } from "@/lib/mdx"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/szolgaltatasok`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/rolunk`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/kapcsolat`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
  ]

  const servicePages: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${baseUrl}/szolgaltatasok/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }))

  let blogPages: MetadataRoute.Sitemap = []
  try {
    const posts = getAllBlogPosts()
    blogPages = posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly",
      priority: 0.6,
    }))
  } catch {
    // no blog posts yet
  }

  return [...staticPages, ...servicePages, ...blogPages]
}
