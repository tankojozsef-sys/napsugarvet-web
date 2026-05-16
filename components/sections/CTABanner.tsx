import Link from "next/link"
import { Phone, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/data/settings"

export function CTABanner() {
  return (
    <section className="py-20 bg-gradient-to-r from-[#F4A442] to-[#E8902B] relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
          Kedvence egészsége nem várhat!
        </h2>
        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
          Hívjon most időpontért, vagy keressen fel minket személyesen Esztergomban. Sürgős esetben is számíthat ránk.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            size="lg"
            className="bg-white text-[#F4A442] hover:bg-[#FFFBF5] hover:text-[#E8902B] text-base"
          >
            <a href={`tel:${siteConfig.phoneRaw}`} className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              {siteConfig.phone}
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white/20 hover:border-white hover:text-white text-base"
          >
            <Link href="/kapcsolat" className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Időpontot foglalok
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
