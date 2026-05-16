"use client"

import { useState, useEffect } from "react"
import { X, Cookie, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

const COOKIE_CONSENT_KEY = "napsugarvet_cookie_consent"

interface ConsentSettings {
  necessary: boolean
  analytics: boolean
  marketing: boolean
}

function pushConsentToGTM(settings: ConsentSettings) {
  if (typeof window === "undefined") return
  if (!window.dataLayer) window.dataLayer = []
  window.dataLayer.push({
    event: "consent_update",
    consent: {
      ad_storage: settings.marketing ? "granted" : "denied",
      analytics_storage: settings.analytics ? "granted" : "denied",
      functionality_storage: "granted",
      personalization_storage: settings.marketing ? "granted" : "denied",
      security_storage: "granted",
    },
  })
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [preferences, setPreferences] = useState<ConsentSettings>({
    necessary: true,
    analytics: false,
    marketing: false,
  })

  useEffect(() => {
    const saved = localStorage.getItem(COOKIE_CONSENT_KEY)
    if (!saved) {
      setVisible(true)
    }
  }, [])

  const acceptAll = () => {
    const consent: ConsentSettings = { necessary: true, analytics: true, marketing: true }
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(consent))
    pushConsentToGTM(consent)
    setVisible(false)
  }

  const acceptNecessary = () => {
    const consent: ConsentSettings = { necessary: true, analytics: false, marketing: false }
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(consent))
    pushConsentToGTM(consent)
    setVisible(false)
  }

  const savePreferences = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(preferences))
    pushConsentToGTM(preferences)
    setVisible(false)
    setSettingsOpen(false)
  }

  if (!visible) return null

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl border border-[#E5D9CC] p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#F4A442]/10 flex items-center justify-center shrink-0">
                <Cookie className="h-5 w-5 text-[#F4A442]" />
              </div>
              <div>
                <h3 className="font-bold text-[#1F2937] mb-1">Sütibeállítások</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Weboldalunk sütiket (cookie-kat) használ a jobb felhasználói élmény és a statisztikai elemzések érdekében.
                  A szükséges sütik nélkül az oldal nem működik megfelelően.{" "}
                  <a href="/adatvedelem" className="text-[#F4A442] hover:underline">
                    Adatvédelmi tájékoztató
                  </a>
                </p>
              </div>
            </div>
            <button
              onClick={acceptNecessary}
              className="text-gray-400 hover:text-gray-600 shrink-0"
              aria-label="Bezárás"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-wrap gap-3 mt-5">
            <Button onClick={acceptAll} size="sm">
              Mindent elfogadok
            </Button>
            <Button onClick={acceptNecessary} variant="outline" size="sm">
              Csak szükségesek
            </Button>
            <Button
              onClick={() => setSettingsOpen(true)}
              variant="ghost"
              size="sm"
              className="flex items-center gap-2"
            >
              <Settings className="h-4 w-4" />
              Beállítások
            </Button>
          </div>
        </div>
      </div>

      {/* Settings Modal */}
      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Sütibeállítások</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {/* Necessary */}
            <div className="flex items-center justify-between p-4 bg-[#F5EFE6] rounded-xl">
              <div>
                <div className="font-semibold text-[#1F2937]">Szükséges sütik</div>
                <div className="text-sm text-gray-500">Az oldal működéséhez elengedhetetlen</div>
              </div>
              <div className="w-10 h-6 bg-[#4A7C59] rounded-full flex items-center justify-end px-1 cursor-not-allowed opacity-60">
                <div className="w-4 h-4 bg-white rounded-full" />
              </div>
            </div>

            {/* Analytics */}
            <div className="flex items-center justify-between p-4 bg-[#FFFBF5] border border-[#E5D9CC] rounded-xl">
              <div>
                <div className="font-semibold text-[#1F2937]">Analitikai sütik</div>
                <div className="text-sm text-gray-500">Google Analytics, látogatottság mérés</div>
              </div>
              <button
                onClick={() => setPreferences((p) => ({ ...p, analytics: !p.analytics }))}
                className={`w-10 h-6 rounded-full flex items-center px-1 transition-colors ${preferences.analytics ? "bg-[#4A7C59] justify-end" : "bg-gray-300 justify-start"}`}
              >
                <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
              </button>
            </div>

            {/* Marketing */}
            <div className="flex items-center justify-between p-4 bg-[#FFFBF5] border border-[#E5D9CC] rounded-xl">
              <div>
                <div className="font-semibold text-[#1F2937]">Marketing sütik</div>
                <div className="text-sm text-gray-500">Személyre szabott hirdetések</div>
              </div>
              <button
                onClick={() => setPreferences((p) => ({ ...p, marketing: !p.marketing }))}
                className={`w-10 h-6 rounded-full flex items-center px-1 transition-colors ${preferences.marketing ? "bg-[#4A7C59] justify-end" : "bg-gray-300 justify-start"}`}
              >
                <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
              </button>
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <Button onClick={savePreferences} size="sm">
              Mentés
            </Button>
            <Button onClick={acceptAll} variant="outline" size="sm">
              Mindent elfogad
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
