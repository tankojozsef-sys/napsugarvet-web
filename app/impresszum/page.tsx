import type { Metadata } from "next"
import { siteConfig } from "@/lib/data/settings"

export const metadata: Metadata = {
  title: "Impresszum",
  description: "A Napsugár Vet Állatorvosi Rendelő jogi tájékoztatója.",
  robots: { index: false, follow: false },
}

export default function ImpressumPage() {
  return (
    <div className="bg-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl lg:text-4xl font-bold text-[#1F2937] mb-10">Impresszum</h1>
        {/* TODO: ügyféltől bekérendő - adószám, vállalkozás formája, nyilvántartási szám */}

        <div className="bg-[#FFFBF5] rounded-2xl border border-[#E5D9CC] p-8 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-[#1F2937] mb-2">Szolgáltató neve</h2>
            <p className="text-gray-700">{siteConfig.name}</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#1F2937] mb-2">Felelős vezető</h2>
            <p className="text-gray-700">{siteConfig.doctor}</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#1F2937] mb-2">Székhely</h2>
            <p className="text-gray-700">{siteConfig.address}</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#1F2937] mb-2">Telefonszám</h2>
            <a href={`tel:${siteConfig.phoneRaw}`} className="text-[#F4A442] hover:underline">
              {siteConfig.phone}
            </a>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#1F2937] mb-2">E-mail cím</h2>
            <a href={`mailto:${siteConfig.email}`} className="text-[#F4A442] hover:underline">
              {siteConfig.email}
            </a>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#1F2937] mb-2">Adószám</h2>
            <p className="text-gray-500 italic">TODO: bekérendő az ügyféltől</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#1F2937] mb-2">Nyilvántartási szám</h2>
            <p className="text-gray-500 italic">TODO: bekérendő az ügyféltől</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#1F2937] mb-2">Weboldal</h2>
            <a href={siteConfig.url} className="text-[#F4A442] hover:underline">
              {siteConfig.url}
            </a>
          </div>

          <div className="pt-4 border-t border-[#E5D9CC]">
            <h2 className="text-lg font-bold text-[#1F2937] mb-2">Tárhely-szolgáltató</h2>
            <p className="text-gray-500 italic">TODO: bekérendő az ügyféltől</p>
          </div>
        </div>
      </div>
    </div>
  )
}
