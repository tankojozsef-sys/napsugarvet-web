import type { Metadata } from "next"
import Link from "next/link"
import { CheckCircle, Phone, MapPin, Award, Heart, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/data/settings"
import { CTABanner } from "@/components/sections/CTABanner"

export const metadata: Metadata = {
  title: "Rólunk",
  description:
    "Ismerje meg a Napsugár Vet Állatorvosi Rendelőt és Dr. Pálinkási Csabát — Esztergom megbízható állatorvosát.",
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#FFFBF5] to-[#F5EFE6] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-block bg-[#4A7C59]/10 text-[#4A7C59] px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Rólunk
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-[#1F2937] mb-6">
              A Napsugár Vet csapata
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Szenvedélyünk az állatok jólléte. Megismerjük Önt és kedvencét, és hosszú távú gondozási kapcsolatot építünk.
            </p>
          </div>
        </div>
      </section>

      {/* Doctor Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] max-w-md mx-auto">
                {/* TODO: ügyféltől bekérendő - Dr. Pálinkási Csaba portré fotója */}
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80"
                  alt="Dr. Pálinkási Csaba állatorvos"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-[#1F2937]">
                {siteConfig.doctor}
              </h2>
              <div className="inline-flex items-center gap-2 bg-[#F4A442]/10 text-[#E8902B] px-3 py-1 rounded-full text-sm font-semibold">
                <Award className="h-4 w-4" />
                Állatorvos — Esztergom
              </div>

              {/* TODO: ügyféltől bekérendő - dr. életrajza, képzettségek, különleges érdeklődési területek */}
              <p className="text-gray-600 leading-relaxed text-lg">
                Dr. Pálinkási Csaba elhivatott állatorvos, aki szívén viseli a rájára bízott állatok egészségét és jóllétét. Rendelője az Esztergom, Hősök tere 6. szám alatt fogadja a betegeket.
              </p>

              <p className="text-gray-600 leading-relaxed">
                {/* TODO: ügyféltől bekérendő */}
                Széleskörű tapasztalattal rendelkezik kutyák és macskák kezelésében, a hétköznapi egészségügyi gondozástól a komplex diagnosztikai esetekig. Különös figyelmet fordít a megelőzésre és a gazdák oktatására.
              </p>

              <ul className="space-y-3">
                {[
                  "Kisállat-gyógyászat (kutya, macska)",
                  "Sebészeti beavatkozások",
                  "Képalkotó diagnosztika",
                  "Megelőző egészségügyi ellátás",
                  "Geriátriai (idős állatok) gondozás",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#4A7C59] shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Clinic Section */}
      <section className="py-20 bg-[#F5EFE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-[#1F2937] mb-4">A rendelőről</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Modern felszereltség, barátságos légkör — a kedvenc és a gazda kényelme az első.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Heart,
                title: "Empatikus ellátás",
                desc: "Minden állat stresszmentes vizsgálatát tartjuk szem előtt. Türelmesek és kedvesek vagyunk minden pácienssel.",
                color: "bg-red-50 text-red-500",
              },
              {
                icon: Award,
                title: "Modern felszereltség",
                desc: "Digitális röntgen, ultrahang, in-house labor — a legkorszerűbb diagnosztikai eszközök a pontos diagnózisért.",
                color: "bg-yellow-50 text-yellow-600",
              },
              {
                icon: Users,
                title: "Személyes kapcsolat",
                desc: "Nemcsak kezeljük, ismerjük is az Ön kedvencét. Minden látogatás előzményeit gondosan nyilvántartjuk.",
                color: "bg-blue-50 text-blue-600",
              },
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-[#E5D9CC] text-center">
                <div className={`w-16 h-16 rounded-2xl ${item.color} flex items-center justify-center mx-auto mb-5`}>
                  <item.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-[#1F2937] mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Clinic photos - TODO: ügyféltől bekérendő - rendelő belső fotók */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&q=80",
              "https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=400&q=80",
              "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80",
              "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?w=400&q=80",
            ].map((src, i) => (
              <div key={i} className="rounded-xl overflow-hidden aspect-square">
                <img src={src} alt={`Rendelő fotó ${i + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          {/* TODO: ügyféltől bekérendő - valódi rendelő fotók */}
        </div>
      </section>

      {/* Area Served */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#1F2937] mb-4">
                Ellátási területünk
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Elsősorban Esztergomból és a Dunakanyar térségéből fogadjuk pácienseinket, de a környező településekről is szívesen látjuk az állatokat.
              </p>
              <div className="flex flex-wrap gap-2">
                {siteConfig.areaServed.map((area) => (
                  <span key={area} className="flex items-center gap-1 bg-[#F5EFE6] text-[#4A7C59] px-3 py-1 rounded-full text-sm font-medium">
                    <MapPin className="h-3 w-3" />
                    {area}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg">
                <a href={`tel:${siteConfig.phoneRaw}`} className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  {siteConfig.phone}
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/kapcsolat">Elérhetőségeink</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
