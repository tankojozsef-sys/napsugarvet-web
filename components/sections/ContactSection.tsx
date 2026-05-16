import { Phone, Mail, MapPin, Clock } from "lucide-react"

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  )
}
import { siteConfig } from "@/lib/data/settings"
import { getSettings } from "@/lib/content"

export async function ContactSection() {
  const settings = getSettings()

  return (
    <section className="py-20 bg-[#FFFBF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-[#4A7C59]/10 text-[#4A7C59] px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Kapcsolat
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1F2937] mb-4">
            Keresse fel rendelőnket
          </h2>
          <p className="text-gray-600 text-lg">
            Esztergom szívében várjuk Önt és kedvencét!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-[#E5D9CC] p-8 space-y-6">
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="flex items-start gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F4A442]/10 flex items-center justify-center shrink-0 group-hover:bg-[#F4A442]/20 transition-colors">
                  <Phone className="h-6 w-6 text-[#F4A442]" />
                </div>
                <div>
                  <div className="font-semibold text-[#1F2937] group-hover:text-[#F4A442] transition-colors">
                    {siteConfig.phone}
                  </div>
                  <div className="text-sm text-gray-500">0-24 sürgősségi elérhetőség</div>
                </div>
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-start gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#4A7C59]/10 flex items-center justify-center shrink-0 group-hover:bg-[#4A7C59]/20 transition-colors">
                  <Mail className="h-6 w-6 text-[#4A7C59]" />
                </div>
                <div>
                  <div className="font-semibold text-[#1F2937] group-hover:text-[#4A7C59] transition-colors">
                    {siteConfig.email}
                  </div>
                  <div className="text-sm text-gray-500">Email elérhetőség</div>
                </div>
              </a>

              <a
                href="https://maps.google.com/?q=2500+Esztergom+Hősök+tere+6"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-blue-100 transition-colors">
                  <MapPin className="h-6 w-6 text-blue-500" />
                </div>
                <div>
                  <div className="font-semibold text-[#1F2937] group-hover:text-blue-500 transition-colors">
                    {siteConfig.address}
                  </div>
                  <div className="text-sm text-gray-500">Térkép megnyitása →</div>
                </div>
              </a>

              <a
                href={siteConfig.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                  <FacebookIcon className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <div className="font-semibold text-[#1F2937] group-hover:text-blue-600 transition-colors">
                    Facebook oldal
                  </div>
                  <div className="text-sm text-gray-500">Kövessen minket</div>
                </div>
              </a>
            </div>

            {/* Opening Hours */}
            <div className="bg-white rounded-2xl border border-[#E5D9CC] p-8">
              <h3 className="font-bold text-[#1F2937] mb-6 flex items-center gap-2">
                <Clock className="h-5 w-5 text-[#F4A442]" />
                Nyitvatartás
              </h3>
              <div className="space-y-2">
                {settings.openingHours.map((item) => (
                  <div
                    key={item.day}
                    className="flex justify-between items-center py-2 border-b border-[#F5EFE6] last:border-0"
                  >
                    <span className="text-gray-600 font-medium">{item.day}</span>
                    <span className={`font-semibold ${item.hours === "Zárva" ? "text-gray-400" : "text-[#1F2937]"}`}>
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>
              {/* TODO: ügyféltől bekérendő - pontos nyitvatartás */}
            </div>
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden border border-[#E5D9CC] shadow-lg h-[500px] lg:h-auto">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2696.2388456791!2d18.7385751!3d47.7847342!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476a4e5a8ecde991%3A0xf3c8bea9fa3fff0e!2sEsztergom%2C+H%C5%91s%C3%B6k+tere+6%2C+2500!5e0!3m2!1shu!2shu!4v1621000000000!5m2!1shu!2shu"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "500px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Napsugár Vet helyszíne"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
