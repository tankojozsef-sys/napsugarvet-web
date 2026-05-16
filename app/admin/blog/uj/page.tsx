"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Save, ArrowLeft, RefreshCw } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NewBlogPostPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    title: "",
    date: new Date().toISOString().split("T")[0],
    excerpt: "",
    category: "Egészség",
    author: "Dr. Pálinkási Csaba",
    readingTime: "5 perc",
    image: "",
    slug: "",
    content: "",
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  const handleTitleChange = (title: string) => {
    const slug = title
      .toLowerCase()
      .replace(/[áàäâ]/g, "a")
      .replace(/[éèëê]/g, "e")
      .replace(/[íìïî]/g, "i")
      .replace(/[óòöôő]/g, "o")
      .replace(/[úùüûű]/g, "u")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
    setForm({ ...form, title, slug })
  }

  const handleSave = async () => {
    if (!form.title || !form.slug || !form.content) {
      setError("Cím, slug és tartalom kötelező!")
      return
    }
    setSaving(true)
    setError("")
    try {
      const res = await fetch("/api/admin/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        router.push("/admin/blog")
      } else {
        setError("Hiba a mentés során.")
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/blog" className="text-gray-400 hover:text-gray-600">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-xl font-bold text-gray-900">Új blog bejegyzés</h1>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
          {error}
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Cím *</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50 focus:border-[#F4A442]"
                placeholder="Bejegyzés címe"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Slug *</label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50 focus:border-[#F4A442] font-mono text-sm"
                placeholder="cikk-slug-neve"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Összefoglaló</label>
              <textarea
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50 focus:border-[#F4A442] resize-none"
                placeholder="Rövid összefoglaló..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tartalom (Markdown) *</label>
              <textarea
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                rows={20}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50 focus:border-[#F4A442] font-mono text-sm resize-none"
                placeholder="## Bevezetés&#10;&#10;A cikk tartalma..."
              />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
            <h3 className="font-semibold text-gray-900">Metaadatok</h3>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Dátum</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Kategória</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50 text-sm"
              >
                {["Egészség", "Megelőzés", "Gondozás", "Táplálás", "Viselkedés"].map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Szerző</label>
              <input
                type="text"
                value={form.author}
                onChange={(e) => setForm({ ...form, author: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Olvasási idő</label>
              <input
                type="text"
                value={form.readingTime}
                onChange={(e) => setForm({ ...form, readingTime: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50 text-sm"
                placeholder="5 perc"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Kép URL</label>
              <input
                type="text"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50 text-sm"
                placeholder="https://..."
              />
            </div>
          </div>

          <Button
            onClick={handleSave}
            disabled={saving}
            className="w-full flex items-center gap-2"
          >
            {saving ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Bejegyzés mentése
          </Button>
        </div>
      </div>
    </div>
  )
}
