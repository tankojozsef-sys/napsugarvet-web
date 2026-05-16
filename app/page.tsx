import { Hero } from "@/components/sections/Hero"
import { QuickInfoBar } from "@/components/sections/QuickInfoBar"
import { WhyUs } from "@/components/sections/WhyUs"
import { ServicesPreview } from "@/components/sections/ServicesPreview"
import { AboutPreview } from "@/components/sections/AboutPreview"
import { Testimonials } from "@/components/sections/Testimonials"
import { BlogPreview } from "@/components/sections/BlogPreview"
import { CTABanner } from "@/components/sections/CTABanner"
import { ContactSection } from "@/components/sections/ContactSection"
import { FAQ } from "@/components/sections/FAQ"
import { getHeroContent, getTestimonials, getFaqItems } from "@/lib/content"

export default async function Home() {
  const hero = getHeroContent()
  const testimonials = getTestimonials()
  const faqItems = getFaqItems()

  return (
    <>
      <Hero {...hero} />
      <QuickInfoBar />
      <WhyUs />
      <ServicesPreview />
      <AboutPreview />
      <Testimonials testimonials={testimonials} />
      <BlogPreview />
      <CTABanner />
      <ContactSection />
      <FAQ items={faqItems} />
    </>
  )
}
