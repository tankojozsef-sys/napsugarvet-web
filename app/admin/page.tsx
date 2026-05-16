import Link from "next/link"
import {
  FileText, Settings, Newspaper, Phone, Layout, BarChart3,
  ChevronRight, Globe
} from "lucide-react"
import { getAllBlogPosts } from "@/lib/mdx"
import { getSettings } from "@/lib/content"
import { siteConfig } from "@/lib/data/settings"

export const metadata = { title: "Dashboard" }

const quickLinks = [
  { href: "/admin/tartalom", icon: Layout, label: "Tartalom szerkesztő", desc: "Hero, USP kártyák, vélemények, GYIK" },
  { href: "/admin/szolgaltatasok", icon: FileText, label: "Szolgáltatások", desc: "Szolgáltatások szerkesztése" },
  { href: "/admin/blog", icon: Newspaper, label: "Blog bejegyzések", desc: "Új cikk, szerkesztés, törlés" },
  { href: "/admin/kapcsolat", icon: Phone, label: "Kapcsolati adatok", desc: "Nyitvatartás, elérhetőségek" },
  { href: "/admin/beallitasok", icon: Settings, label: "Beállítások", desc: "GTM ID, közösségi linkek" },
]

export default async function AdminDashboard() {
  let blogCount = 0
  try {
    blogCount = getAllBlogPosts().length
  } catch { /* ignore */ }

  const settings = getSettings()

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Dashboard</h1>
        <p className="text-gray-500">Üdvözöljük a Napsugár Vet admin felületén.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="text-3xl font-bold text-[#F4A442]">{blogCount}</div>
          <div className="text-sm text-gray-500 mt-1">Blog bejegyzés</div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="text-3xl font-bold text-[#4A7C59]">15</div>
          <div className="text-sm text-gray-500 mt-1">Szolgáltatás</div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="text-3xl font-bold text-blue-600">3</div>
          <div className="text-sm text-gray-500 mt-1">Vélemény</div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="text-3xl font-bold text-purple-600">6</div>
          <div className="text-sm text-gray-500 mt-1">GYIK kérdés</div>
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Gyors műveletek</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="bg-white rounded-xl border border-gray-200 p-5 hover:border-[#F4A442] hover:shadow-md transition-all group flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-[#F4A442]/10 flex items-center justify-center shrink-0 group-hover:bg-[#F4A442]/20 transition-colors">
                <link.icon className="h-6 w-6 text-[#F4A442]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-900">{link.label}</div>
                <div className="text-sm text-gray-500 truncate">{link.desc}</div>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-300 group-hover:text-[#F4A442] shrink-0 transition-colors" />
            </Link>
          ))}
        </div>
      </div>

      {/* Site info */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Globe className="h-5 w-5 text-gray-400" />
          Webhely információk
        </h2>
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-500">Neve: </span>
            <span className="font-medium">{settings.siteName}</span>
          </div>
          <div>
            <span className="text-gray-500">GTM ID: </span>
            <span className="font-medium">{settings.gtmId}</span>
          </div>
          <div>
            <span className="text-gray-500">Telefon: </span>
            <span className="font-medium">{settings.phone}</span>
          </div>
          <div>
            <span className="text-gray-500">Email: </span>
            <span className="font-medium">{settings.email}</span>
          </div>
        </div>
        <a
          href={siteConfig.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 text-sm text-[#F4A442] hover:underline"
        >
          <Globe className="h-4 w-4" />
          Webhely megtekintése
        </a>
      </div>
    </div>
  )
}
