"use client"

import { useState, useEffect } from "react"
import { Save, RefreshCw, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface OpeningHour {
  day: string
  hours: string
}

interface Settings {
  siteName: string
  phone: string
  email: string
  address: string
  facebook: string
  mapEmbedUrl: string
  openingHours: OpeningHour[]
}

export default function AdminContactPage() {
  const [settings, setSettings] = useState<Settings>({
    siteName: "",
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
        setSuccess("Kapcsolati adatok mentve!")
        setTimeout(() => setSuccess(""), 3000)
      }
    } finally {
      setSaving(false)
    }
  }

  const updateHours = (index: number, field: "day" | "hours", value: string) => {
    const newHours = [...settings.openingHours]
    newHours[index] = { ...newHours[index], [field]: value }
    setSettings({ ...settings, openingHours: newHours })
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm">
          {success}
        </div>
      )}

      {/* Contact Details */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <h2 className="text-lg font-semibold text-gray-900">Elérhetőségek</h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Telefonszám</label>
            <input
              type="text"
              value={settings.phone}
              onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50"
              placeholder="+36 20 236 6197"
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

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Google Maps embed URL</label>
          <textarea
            value={settings.mapEmbedUrl}
            onChange={(e) => setSettings({ ...settings, mapEmbedUrl: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50 font-mono text-xs resize-none"
          />
        </div>
      </div>

      {/* Opening Hours */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">Nyitvatartás</h2>

        <div className="space-y-3">
          {settings.openingHours.map((item, index) => (
            <div key={index} className="grid grid-cols-5 gap-3 items-center">
              <input
                type="text"
                value={item.day}
                onChange={(e) => updateHours(index, "day", e.target.value)}
                className="col-span-2 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50 text-sm"
                placeholder="Hétfő"
              />
              <input
                type="text"
                value={item.hours}
                onChange={(e) => updateHours(index, "hours", e.target.value)}
                className="col-span-2 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50 text-sm"
                placeholder="08:00–18:00 vagy Zárva"
              />
              <button
                onClick={() => {
                  const newHours = settings.openingHours.filter((_, i) => i !== index)
                  setSettings({ ...settings, openingHours: newHours })
                }}
                className="text-red-400 hover:text-red-600 flex items-center justify-center"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={() =>
            setSettings({
              ...settings,
              openingHours: [...settings.openingHours, { day: "", hours: "" }],
            })
          }
          className="flex items-center gap-2 text-sm text-[#F4A442] hover:text-[#E8902B] transition-colors"
        >
          <Plus className="h-4 w-4" />
          Sor hozzáadása
        </button>
      </div>

      <Button onClick={handleSave} disabled={saving} className="flex items-center gap-2">
        {saving ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
        Mentés
      </Button>
    </div>
  )
}
