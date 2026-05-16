import { Stethoscope, Heart, Clock, Award, MapPin, Users } from "lucide-react"

const features = [
  {
    icon: Stethoscope,
    title: "Modern diagnosztika",
    description: "Digitális röntgen, ultrahang, és in-house labor a pontos és gyors diagnózisért.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Heart,
    title: "Empatikus megközelítés",
    description: "Minden állat és gazda egyedi szükségleteit figyelembe vesszük. Nem csak kezeljük, értjük is Önöket.",
    color: "bg-red-50 text-red-500",
  },
  {
    icon: Clock,
    title: "Sürgősségi elérhetőség",
    description: "0-24-es telefonos elérhetőség a valóban sürgős esetekre. Mert a bajok nem várnak munkaóráig.",
    color: "bg-orange-50 text-orange-500",
  },
  {
    icon: Award,
    title: "Tapasztalt szakember",
    description: "Dr. Pálinkási Csaba hosszú évek tapasztalatával áll az Ön kedvence egészségének rendelkezésére.",
    color: "bg-yellow-50 text-yellow-600",
  },
  {
    icon: MapPin,
    title: "Könnyen megközelíthető",
    description: "Esztergom szívében, parkolási lehetőséggel. Egyszerű eljutás Dorogról, Nyergesújfaluról és a Dunakanyarból.",
    color: "bg-green-50 text-green-600",
  },
  {
    icon: Users,
    title: "Személyes kapcsolat",
    description: "Nem vagyunk névtelen lánc — ismerjük az Ön kedvencét és előzményeit. Személyre szabott ellátás minden alkalommal.",
    color: "bg-purple-50 text-purple-600",
  },
]

export function WhyUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-[#F4A442]/10 text-[#E8902B] px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Miért minket válasszon?
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1F2937] mb-4">
            Kedvence a legjobb kezekben
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            A Napsugár Vet Állatorvosi Rendelőben az Ön kedvence nemcsak kezelést kap — gondoskodást, figyelmet és a legkorszerűbb ellátást.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl border border-[#E5D9CC] hover:border-[#F4A442]/50 hover:shadow-lg transition-all group bg-[#FFFBF5]"
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <feature.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-[#1F2937] mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
