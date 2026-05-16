"use client"

import { useState, useEffect } from "react"
import { Save, RefreshCw, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeroContent {
  title: string
  subtitle: string
  ctaPrimary: string
  ctaSecondary: string
  trustBadges: string[]
}

interface FaqItem {
  id: string
  question: string
  answer: string
}

export default function ContentEditorPage() {
  const [hero, setHero] = useState<HeroContent>({
    title: "",
    subtitle: "",
    ctaPrimary: "",
    ctaSecondary: "",
    trustBadges: [],
  })
  const [faq, setFaq] = useState<FaqItem[]>([])
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState("")
  const [activeTab, setActiveTab] = useState<"hero" | "faq">("hero")

  useEffect(() => {
    fetchContent()
  }, [])

  const fetchContent = async () => {
    const [heroRes, faqRes] = await Promise.all([
      fetch("/api/admin/content?type=hero"),
      fetch("/api/admin/content?type=faq"),
    ])
    if (heroRes.ok) setHero(await heroRes.json())
    if (faqRes.ok) setFaq(await faqRes.json())
  }

  const saveHero = async () => {
    setSaving(true)
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "hero", data: hero }),
      })
      if (res.ok) showSuccess("Hero szekció mentve!")
    } finally {
      setSaving(false)
    }
  }

  const saveFaq = async () => {
    setSaving(true)
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "faq", data: faq }),
      })
      if (res.ok) showSuccess("GYIK mentve!")
    } finally {
      setSaving(false)
    }
  }

  const showSuccess = (msg: string) => {
    setSuccess(msg)
    setTimeout(() => setSuccess(""), 3000)
  }

  const addFaqItem = () => {
    setFaq([...faq, { id: Date.now().toString(), question: "", answer: "" }])
  }

  const removeFaqItem = (id: string) => {
    setFaq(faq.filter((f) => f.id !== id))
  }

  const updateBadge = (index: number, value: string) => {
    const newBadges = [...hero.trustBadges]
    newBadges[index] = value
    setHero({ ...hero, trustBadges: newBadges })
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm">
          {success}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200">
        {(["hero", "faq"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-all -mb-px ${
              activeTab === tab
                ? "border-[#F4A442] text-[#F4A442]"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab === "hero" ? "Hero szekció" : "GYIK"}
          </button>
        ))}
      </div>

      {/* Hero Editor */}
      {activeTab === "hero" && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
          <h2 className="text-lg font-semibold text-gray-900">Hero szekció</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Főcím</label>
            <textarea
              value={hero.title}
              onChange={(e) => setHero({ ...hero, title: e.target.value })}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50 focus:border-[#F4A442] resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Alcím</label>
            <textarea
              value={hero.subtitle}
              onChange={(e) => setHero({ ...hero, subtitle: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50 focus:border-[#F4A442] resize-none"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Elsődleges CTA szöveg</label>
              <input
                type="text"
                value={hero.ctaPrimary}
                onChange={(e) => setHero({ ...hero, ctaPrimary: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50 focus:border-[#F4A442]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Másodlagos CTA szöveg</label>
              <input
                type="text"
                value={hero.ctaSecondary}
                onChange={(e) => setHero({ ...hero, ctaSecondary: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50 focus:border-[#F4A442]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Bizalmi jelvények</label>
            <div className="space-y-2">
              {hero.trustBadges.map((badge, i) => (
                <input
                  key={i}
                  type="text"
                  value={badge}
                  onChange={(e) => updateBadge(i, e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50 focus:border-[#F4A442]"
                  placeholder={`Jelvény ${i + 1}`}
                />
              ))}
            </div>
          </div>

          <Button onClick={saveHero} disabled={saving} className="flex items-center gap-2">
            {saving ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Mentés
          </Button>
        </div>
      )}

      {/* FAQ Editor */}
      {activeTab === "faq" && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">GYIK szerkesztése</h2>
            <Button onClick={addFaqItem} variant="outline" size="sm" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Új kérdés
            </Button>
          </div>

          <div className="space-y-4">
            {faq.map((item, index) => (
              <div key={item.id} className="bg-gray-50 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                  <button
                    onClick={() => removeFaqItem(item.id)}
                    className="text-red-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Kérdés</label>
                  <input
                    type="text"
                    value={item.question}
                    onChange={(e) => {
                      const newFaq = [...faq]
                      newFaq[index] = { ...item, question: e.target.value }
                      setFaq(newFaq)
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50 focus:border-[#F4A442] bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Válasz</label>
                  <textarea
                    value={item.answer}
                    onChange={(e) => {
                      const newFaq = [...faq]
                      newFaq[index] = { ...item, answer: e.target.value }
                      setFaq(newFaq)
                    }}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4A442]/50 focus:border-[#F4A442] bg-white resize-none"
                  />
                </div>
              </div>
            ))}
          </div>

          <Button onClick={saveFaq} disabled={saving} className="flex items-center gap-2">
            {saving ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Mentés
          </Button>
        </div>
      )}
    </div>
  )
}
