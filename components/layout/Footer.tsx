import Link from "next/link"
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

export async function Footer() {
  const settings = getSettings()

  return (
    <footer className="bg-[#1F2937] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#F4A442] flex items-center justify-center text-white font-bold text-lg">
                N
              </div>
              <div>
                <div className="font-bold text-lg leading-tight">Napsugár Vet</div>
                <div className="text-xs text-gray-400 leading-tight">Állatorvosi Rendelő</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Modern állatorvosi ellátás Esztergomban. Empátia, szakértelem és korszerű diagnosztika egy helyen.
            </p>
            <a
              href={siteConfig.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-[#F4A442] hover:text-[#E8902B] transition-colors text-sm"
            >
              <FacebookIcon className="h-4 w-4" />
              Facebook oldalunk
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-white mb-4">Navigáció</h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Főoldal" },
                { href: "/szolgaltatasok", label: "Szolgáltatások" },
                { href: "/rolunk", label: "Rólunk" },
                { href: "/blog", label: "Blog" },
                { href: "/kapcsolat", label: "Kapcsolat" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-[#F4A442] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#F4A442]" />
              Nyitvatartás
            </h3>
            <ul className="space-y-1">
              {settings.openingHours.map((item) => (
                <li key={item.day} className="flex justify-between text-sm">
                  <span className="text-gray-400">{item.day}</span>
                  <span className="text-gray-300 font-medium">{item.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">Elérhetőségek</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="flex items-start gap-2 text-gray-400 hover:text-[#F4A442] transition-colors text-sm"
                >
                  <Phone className="h-4 w-4 mt-0.5 shrink-0 text-[#F4A442]" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-2 text-gray-400 hover:text-[#F4A442] transition-colors text-sm"
                >
                  <Mail className="h-4 w-4 mt-0.5 shrink-0 text-[#F4A442]" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=2500+Esztergom+Hősök+tere+6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-gray-400 hover:text-[#F4A442] transition-colors text-sm"
                >
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[#F4A442]" />
                  {siteConfig.address}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Napsugár Vet Állatorvosi Rendelő. Minden jog fenntartva.
          </p>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/adatvedelem" className="text-gray-500 hover:text-[#F4A442] transition-colors">
              Adatvédelmi tájékoztató
            </Link>
            <Link href="/impresszum" className="text-gray-500 hover:text-[#F4A442] transition-colors">
              Impresszum
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
