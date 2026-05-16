import { MapPin, Clock, Phone } from "lucide-react"
import { siteConfig } from "@/lib/data/settings"
import { getSettings } from "@/lib/content"

export async function QuickInfoBar() {
  const settings = getSettings()
  const todayHours = settings.openingHours[0]

  return (
    <section className="bg-[#1F2937] text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Address */}
          <a
            href="https://maps.google.com/?q=2500+Esztergom+Hősök+tere+6"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-[#F4A442]/20 flex items-center justify-center shrink-0 group-hover:bg-[#F4A442]/30 transition-colors">
              <MapPin className="h-6 w-6 text-[#F4A442]" />
            </div>
            <div>
              <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Cím</div>
              <div className="font-semibold text-white group-hover:text-[#F4A442] transition-colors">
                {siteConfig.address}
              </div>
              <div className="text-xs text-gray-400">Esztergom, Hősök tere</div>
            </div>
          </a>

          {/* Opening Hours */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#F4A442]/20 flex items-center justify-center shrink-0">
              <Clock className="h-6 w-6 text-[#F4A442]" />
            </div>
            <div>
              <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Nyitvatartás</div>
              <div className="font-semibold text-white">H–P: {settings.openingHours[0]?.hours}</div>
              <div className="text-xs text-gray-400">Szombat–Vasárnap: Zárva</div>
            </div>
          </div>

          {/* Emergency Phone */}
          <a
            href={`tel:${siteConfig.phoneRaw}`}
            className="flex items-start gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-[#F4A442]/20 flex items-center justify-center shrink-0 group-hover:bg-[#F4A442]/30 transition-colors">
              <Phone className="h-6 w-6 text-[#F4A442]" />
            </div>
            <div>
              <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Telefonszám</div>
              <div className="font-semibold text-white group-hover:text-[#F4A442] transition-colors">
                {siteConfig.phone}
              </div>
              <div className="text-xs text-gray-400">0-24 sürgősségi elérhetőség</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
