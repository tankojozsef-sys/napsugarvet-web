import fs from "fs"
import path from "path"

const contentDir = path.join(process.cwd(), "content")

export function readJsonFile<T>(filename: string): T {
  const filePath = path.join(contentDir, filename)
  const raw = fs.readFileSync(filePath, "utf-8")
  return JSON.parse(raw) as T
}

export function writeJsonFile(filename: string, data: unknown): void {
  const filePath = path.join(contentDir, filename)
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8")
}

export interface Settings {
  siteName: string
  gtmId: string
  phone: string
  email: string
  address: string
  facebook: string
  mapEmbedUrl: string
  openingHours: Array<{ day: string; hours: string }>
}

export interface HeroContent {
  title: string
  subtitle: string
  ctaPrimary: string
  ctaSecondary: string
  trustBadges: string[]
}

export interface Testimonial {
  id: string
  name: string
  location: string
  text: string
  rating: number
  animal: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export function getSettings(): Settings {
  return readJsonFile<Settings>("settings.json")
}

export function getHeroContent(): HeroContent {
  return readJsonFile<HeroContent>("hero.json")
}

export function getTestimonials(): Testimonial[] {
  return readJsonFile<Testimonial[]>("testimonials.json")
}

export function getFaqItems(): FaqItem[] {
  return readJsonFile<FaqItem[]>("faq.json")
}
