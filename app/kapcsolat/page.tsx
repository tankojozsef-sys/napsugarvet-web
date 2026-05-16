import type { Metadata } from "next"
import { ContactSection } from "@/components/sections/ContactSection"
import { FAQ } from "@/components/sections/FAQ"
import { getFaqItems } from "@/lib/content"

export const metadata: Metadata = {
  title: "Kapcsolat",
  description:
    "Lépjen kapcsolatba a Napsugár Vet Állatorvosi Rendelővel. Cím: Esztergom, Hősök tere 6. Tel: +36 20 236 6197",
}

export default async function ContactPage() {
  const faqItems = getFaqItems()

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#FFFBF5] to-[#F5EFE6] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-block bg-[#4A7C59]/10 text-[#4A7C59] px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Kapcsolat
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-[#1F2937] mb-4">
              Keresse fel rendelőnket
            </h1>
            <p className="text-xl text-gray-600">
              Esztergom, Hősök tere 6. — Könnyű megközelíthetőség, parkolási lehetőség.
            </p>
          </div>
        </div>
      </section>

      <ContactSection />
      <FAQ items={faqItems} />
    </>
  )
}
