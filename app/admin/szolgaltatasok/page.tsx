import Link from "next/link"
import { services } from "@/lib/data/services"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Stethoscope } from "lucide-react"

export const metadata = { title: "Szolgáltatások" }

export default function AdminServicesPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Szolgáltatások</h1>
          <p className="text-sm text-gray-500 mt-1">A weboldal jelenleg statikus szolgáltatásokkal dolgozik.</p>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-800">
        A szolgáltatások szerkesztéséhez módosítsa a <code className="bg-yellow-100 px-1 rounded">lib/data/services.ts</code> fájlt, majd telepítse az oldalt újra.
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">#</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Szolgáltatás</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Kategória</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Slug</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Megtekintés</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {services.map((service, i) => (
                <tr key={service.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-gray-400">{i + 1}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Stethoscope className="h-4 w-4 text-[#F4A442] shrink-0" />
                      <span className="font-medium text-gray-900">{service.title}</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5 line-clamp-1">{service.shortDescription}</div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="muted" className="text-xs">{service.category}</Badge>
                  </td>
                  <td className="px-4 py-3 text-gray-500 font-mono text-xs">{service.slug}</td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/szolgaltatasok/${service.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[#F4A442] hover:text-[#E8902B] transition-colors"
                    >
                      <ExternalLink className="h-3 w-3" />
                      Oldal
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
