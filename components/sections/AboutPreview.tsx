import Link from "next/link"
import { CheckCircle, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/data/settings"

const highlights = [
  "Több éves tapasztalat kis- és háziállatok kezelésében",
  "Folyamatos szakmai továbbképzések",
  "Korszerű felszereltség, modern diagnosztikai eszközök",
  "Elkötelezett a megelőző egészségügyi ellátás iránt",
]

export function AboutPreview() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] max-w-md mx-auto lg:mx-0">
              {/* TODO: ügyféltől bekérendő - Dr. Pálinkási Csaba portré fotója */}
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80"
                alt="Dr. Pálinkási Csaba állatorvos"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F2937]/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="text-xl font-bold">{siteConfig.doctor}</div>
                <div className="text-sm opacity-90">Állatorvos — Esztergom</div>
              </div>
            </div>

            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 w-full h-full max-w-md rounded-3xl border-4 border-[#F4A442]/30 lg:mx-0 mx-auto hidden lg:block" style={{ maxHeight: 'calc(75% + 8px)' }} />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <div className="inline-block bg-[#4A7C59]/10 text-[#4A7C59] px-4 py-2 rounded-full text-sm font-semibold">
              Rólunk
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1F2937]">
              Megbízható gondoskodás
              <br />
              <span className="text-[#F4A442]">Esztergomban és környékén</span>
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed">
              {/* TODO: ügyféltől bekérendő - személyes bemutatkozás szövege */}
              A Napsugár Vet Állatorvosi Rendelőben Dr. Pálinkási Csaba irányításával modern, empatikus ellátást nyújtunk kedvenceinek. Rendelőnk Esztergom szívében, a Hősök terén található, ahová Dorogról, Nyergesújfaluról és a Dunakanyar egész területéről rendszeresen érkeznek páciensek.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Hiszünk abban, hogy az állatorvoslás nem csupán kezelés — hanem bizalom, kapcsolat és hosszú távú gondoskodás. Minden látogatásnál törekszünk arra, hogy Ön és kedvence otthon érezze magát rendelőnkben.
            </p>

            <ul className="space-y-3">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-[#4A7C59] shrink-0 mt-0.5" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>

            <Button asChild size="lg">
              <Link href="/rolunk" className="flex items-center gap-2">
                Ismerje meg rendelőnket
                <ChevronRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
