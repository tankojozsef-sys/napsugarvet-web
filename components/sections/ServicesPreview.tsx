import Link from "next/link"
import {
  Stethoscope, Syringe, Scissors, Activity, Scan,
  FlaskConical, Smile, Shield, Eye, Radio, Bug,
  HeartPulse, Heart, ChevronRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { services } from "@/lib/data/services"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Stethoscope,
  Syringe,
  Scissors,
  Activity,
  Scan,
  FlaskConical,
  Smile,
  Shield,
  Eye,
  Radio,
  Bug,
  HeartPulse,
  Heart,
}

const previewServices = services.slice(0, 6)

export function ServicesPreview() {
  return (
    <section className="py-20 bg-[#F5EFE6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-[#4A7C59]/10 text-[#4A7C59] px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Szolgáltatásaink
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1F2937] mb-4">
            Teljes körű állatorvosi ellátás
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            A megelőzéstől a komplex kezelésekig — mindent egy helyen, egy megbízható orvostól.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {previewServices.map((service) => {
            const Icon = iconMap[service.icon] || Stethoscope
            return (
              <Link
                key={service.id}
                href={`/szolgaltatasok/${service.slug}`}
                className="bg-white p-6 rounded-2xl border border-[#E5D9CC] hover:border-[#F4A442]/50 hover:shadow-lg transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#F4A442]/10 flex items-center justify-center shrink-0 group-hover:bg-[#F4A442]/20 transition-colors">
                    <Icon className="h-6 w-6 text-[#F4A442]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-[#1F2937] mb-2 group-hover:text-[#F4A442] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-300 group-hover:text-[#F4A442] shrink-0 transition-colors mt-0.5" />
                </div>
              </Link>
            )
          })}
        </div>

        <div className="text-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/szolgaltatasok" className="flex items-center gap-2">
              Összes szolgáltatás megtekintése
              <ChevronRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
