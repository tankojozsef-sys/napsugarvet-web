import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronRight, Phone, Calendar, CheckCircle, Info, Stethoscope } from "lucide-react"
import { services, getServiceBySlug } from "@/lib/data/services"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/data/settings"
import { CTABanner } from "@/components/sections/CTABanner"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) return { title: "Nem található" }
  return {
    title: service.title,
    description: service.shortDescription,
  }
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) notFound()

  const otherServices = services.filter((s) => s.id !== service.id).slice(0, 4)

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-[#F5EFE6] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-[#F4A442]">Főoldal</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/szolgaltatasok" className="hover:text-[#F4A442]">Szolgáltatások</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-[#1F2937] font-medium">{service.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#FFFBF5] to-[#F5EFE6] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-block bg-[#F4A442]/10 text-[#E8902B] px-3 py-1 rounded-full text-xs font-semibold mb-4">
              {service.category}
            </div>
            <h1 className="text-3xl lg:text-5xl font-bold text-[#1F2937] mb-4">{service.title}</h1>
            <p className="text-xl text-gray-600 leading-relaxed">{service.shortDescription}</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-[#FFFBF5] rounded-2xl border border-[#E5D9CC] p-8">
                <h2 className="text-2xl font-bold text-[#1F2937] mb-4 flex items-center gap-2">
                  <Stethoscope className="h-6 w-6 text-[#F4A442]" />
                  Részletes leírás
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg">{service.longDescription}</p>
              </div>

              <div className="bg-[#FFFBF5] rounded-2xl border border-[#E5D9CC] p-8">
                <h2 className="text-2xl font-bold text-[#1F2937] mb-4 flex items-center gap-2">
                  <CheckCircle className="h-6 w-6 text-[#4A7C59]" />
                  Mikor szükséges?
                </h2>
                <p className="text-gray-700 leading-relaxed">{service.whenNeeded}</p>
              </div>

              <div className="bg-[#FFFBF5] rounded-2xl border border-[#E5D9CC] p-8">
                <h2 className="text-2xl font-bold text-[#1F2937] mb-4 flex items-center gap-2">
                  <Info className="h-6 w-6 text-blue-500" />
                  Mire számíthat?
                </h2>
                <p className="text-gray-700 leading-relaxed">{service.whatToExpect}</p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-[#F4A442] rounded-2xl p-8 text-white">
                <h3 className="text-xl font-bold mb-4">Időpont foglalás</h3>
                <p className="text-white/90 mb-6 text-sm leading-relaxed">
                  Hívjon minket és foglaljon időpontot, vagy kérdezzen a kezelésről!
                </p>
                <div className="space-y-3">
                  <Button asChild className="w-full bg-white text-[#F4A442] hover:bg-[#FFFBF5] hover:text-[#E8902B]">
                    <a href={`tel:${siteConfig.phoneRaw}`} className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      {siteConfig.phone}
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="w-full border-white text-white hover:bg-white/20 hover:border-white hover:text-white">
                    <Link href="/kapcsolat" className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Kapcsolatfelvétel
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Other services */}
              <div className="bg-[#FFFBF5] rounded-2xl border border-[#E5D9CC] p-6">
                <h3 className="font-bold text-[#1F2937] mb-4">Egyéb szolgáltatások</h3>
                <ul className="space-y-2">
                  {otherServices.map((s) => (
                    <li key={s.id}>
                      <Link
                        href={`/szolgaltatasok/${s.slug}`}
                        className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#F4A442] transition-colors py-1"
                      >
                        <ChevronRight className="h-3 w-3 shrink-0" />
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/szolgaltatasok"
                  className="block mt-4 text-sm text-[#F4A442] hover:underline font-medium"
                >
                  Összes szolgáltatás →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
