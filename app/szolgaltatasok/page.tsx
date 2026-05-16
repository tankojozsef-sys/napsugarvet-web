import type { Metadata } from "next"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { services, getCategories } from "@/lib/data/services"
import {
  Stethoscope, Syringe, Scissors, Activity, Scan,
  FlaskConical, Smile, Shield, Eye, Radio, Bug,
  HeartPulse, Heart
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { CTABanner } from "@/components/sections/CTABanner"

export const metadata: Metadata = {
  title: "Szolgáltatások",
  description:
    "Teljes körű állatorvosi szolgáltatások Esztergomban — általános vizsgálattól a sebészeti beavatkozásig. Dr. Pálinkási Csaba.",
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Stethoscope, Syringe, Scissors, Activity, Scan,
  FlaskConical, Smile, Shield, Eye, Radio, Bug,
  HeartPulse, Heart,
}

export default function ServicesPage() {
  const categories = getCategories()

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#FFFBF5] to-[#F5EFE6] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-block bg-[#4A7C59]/10 text-[#4A7C59] px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Szolgáltatásaink
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-[#1F2937] mb-6">
              Teljes körű ellátás kedvencének
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              A megelőzéstől a komplex kezelésekig — mindent egy helyen, tapasztalt kezekben. Ismerje meg rendelőnk teljes szolgáltatási palettáját.
            </p>
          </div>
        </div>
      </section>

      {/* Services by Category */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {categories.map((category) => {
            const categoryServices = services.filter((s) => s.category === category)
            return (
              <div key={category} className="mb-16 last:mb-0">
                <div className="flex items-center gap-3 mb-8">
                  <h2 className="text-2xl font-bold text-[#1F2937]">{category}</h2>
                  <div className="h-0.5 flex-1 bg-[#E5D9CC]" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryServices.map((service) => {
                    const Icon = iconMap[service.icon] || Stethoscope
                    return (
                      <Link
                        key={service.id}
                        href={`/szolgaltatasok/${service.slug}`}
                        className="group bg-[#FFFBF5] p-6 rounded-2xl border border-[#E5D9CC] hover:border-[#F4A442]/50 hover:shadow-lg transition-all"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl bg-[#F4A442]/10 flex items-center justify-center shrink-0 group-hover:bg-[#F4A442]/20 transition-colors">
                            <Icon className="h-6 w-6 text-[#F4A442]" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-[#1F2937] mb-2 group-hover:text-[#F4A442] transition-colors">
                              {service.title}
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-3">
                              {service.shortDescription}
                            </p>
                            <div className="flex items-center gap-1 text-sm text-[#F4A442] font-medium">
                              Részletek
                              <ChevronRight className="h-4 w-4" />
                            </div>
                          </div>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <CTABanner />
    </>
  )
}
