"use client"

import { useState, useEffect } from "react"
import { Save, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Settings {
  siteName: string
  gtmId: string
  phone: string
  email: string
  address: string
  facebook: string
  mapEmbedUrl: string
  openingHours: Array<{ day: string; hours: string }>
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Settings>({
    siteName: "",
    gtmId: "",
    phone: "",
    email: "",
    address: "",
    facebook: "",
    mapEmbedUrl: "",
    openingHours: [],
  })
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState("")

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then(setSettings)
      .catch(() => {})
  }, [])

  const handleSave = async () => {
    setSaving(true)
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      })
      if (res.ok) {
        setSuccess("Beállítások mentve!")
        setTimeout(() => setSuccess(""), 3000)
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm">
          {success}
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <h2 className="text-lg font-semibold text-gray-900">Általános beállítások</h2>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Webhely neve</label>
          <input
            type="text"
            value={settings.siteName}
            onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Google Tag Manager ID
          </label>
          <input
            type="text"
            value={settings.gtmId}
            onChange={(e) => setSettings({ ...settings, gtmId: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50 font-mono"
            placeholder="GTM-XXXXXXX"
          />
          <p className="text-xs text-gray-500 mt-1">
            A Google Tag Manager konténer azonosítója (GTM-XXXXXX formátum)
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Telefonszám</label>
          <input
            type="text"
            value={settings.phone}
            onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email cím</label>
          <input
            type="email"
            value={settings.email}
            onChange={(e) => setSettings({ ...settings, email: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Cím</label>
          <input
            type="text"
            value={settings.address}
            onChange={(e) => setSettings({ ...settings, address: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Facebook URL</label>
          <input
            type="url"
            value={settings.facebook}
            onChange={(e) => setSettings({ ...settings, facebook: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50"
          />
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-800">
        <strong>Megjegyzés:</strong> A beállítások a <code className="bg-yellow-100 px-1 rounded">content/settings.json</code> fájlban tárolódnak.
        A GTM ID módosítása csak az .env.local fájlban aktiválja az éles trackingot.
      </div>

      <Button onClick={handleSave} disabled={saving} className="flex items-center gap-2">
        {saving ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
        Beállítások mentése
      </Button>
    </div>
  )
}
