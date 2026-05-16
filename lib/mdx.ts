import fs from "fs"
import path from "path"
import matter from "gray-matter"

const blogDir = path.join(process.cwd(), "content/blog")

export interface BlogPost {
  slug: string
  title: string
  date: string
  excerpt: string
  category: string
  author: string
  readingTime: string
  image: string
  content: string
}

export interface BlogPostMeta extends Omit<BlogPost, "content"> {}

export function getBlogSlugs(): string[] {
  if (!fs.existsSync(blogDir)) return []
  return fs
    .readdirSync(blogDir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(".mdx", ""))
}

export function getBlogPost(slug: string): BlogPost | null {
  try {
    const filePath = path.join(blogDir, `${slug}.mdx`)
    const raw = fs.readFileSync(filePath, "utf-8")
    const { data, content } = matter(raw)
    return {
      slug,
      title: data.title || "",
      date: data.date || "",
      excerpt: data.excerpt || "",
      category: data.category || "",
      author: data.author || "",
      readingTime: data.readingTime || "",
      image: data.image || "",
      content,
    }
  } catch {
    return null
  }
}

export function getAllBlogPosts(): BlogPostMeta[] {
  const slugs = getBlogSlugs()
  const posts = slugs
    .map((slug) => {
      const post = getBlogPost(slug)
      if (!post) return null
      const { content: _, ...meta } = post
      return meta
    })
    .filter(Boolean) as BlogPostMeta[]

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
}

export function writeBlogPost(slug: string, frontmatter: Record<string, string>, content: string): void {
  const fmLines = Object.entries(frontmatter)
    .map(([k, v]) => `${k}: "${v}"`)
    .join("\n")
  const raw = `---\n${fmLines}\n---\n\n${content}`
  fs.writeFileSync(path.join(blogDir, `${slug}.mdx`), raw, "utf-8")
}

export function deleteBlogPost(slug: string): void {
  const filePath = path.join(blogDir, `${slug}.mdx`)
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath)
  }
}
