"use client"

import Link from "next/link"
import { Phone, ChevronRight, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/data/settings"

interface HeroProps {
  title: string
  subtitle: string
  ctaPrimary: string
  ctaSecondary: string
  trustBadges: string[]
}

export function Hero({ title, subtitle, ctaPrimary, ctaSecondary, trustBadges }: HeroProps) {
  return (
    <section className="relative bg-gradient-to-br from-[#FFFBF5] via-[#FFF3E0] to-[#F5EFE6] overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F4A442]/10 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#4A7C59]/10 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#F4A442]/10 text-[#E8902B] px-4 py-2 rounded-full text-sm font-semibold">
              <div className="w-2 h-2 bg-[#F4A442] rounded-full animate-pulse" />
              Esztergom vezető állatorvosi rendelője
            </div>

            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-[#1F2937] leading-tight">
              {title}
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              {subtitle}
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3">
              {trustBadges.map((badge, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 bg-white/80 backdrop-blur px-4 py-2 rounded-full border border-[#E5D9CC] text-sm font-medium text-[#1F2937] shadow-sm"
                >
                  <CheckCircle className="h-4 w-4 text-[#4A7C59]" />
                  {badge}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="text-base">
                <a href={`tel:${siteConfig.phoneRaw}`} className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  {ctaPrimary}
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base">
                <Link href="/szolgaltatasok" className="flex items-center gap-2">
                  {ctaSecondary}
                  <ChevronRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Image placeholder */}
          {/* TODO: ügyféltől bekérendő - rendelő fotó vagy Dr. Pálinkási portré */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=800&q=80"
                alt="Állatorvosi rendelő Esztergomban"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F2937]/30 to-transparent" />
            </div>

            {/* Floating stats card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 border border-[#E5D9CC]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#F4A442]/10 flex items-center justify-center">
                  <span className="text-2xl">🐾</span>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#1F2937]">100%</div>
                  <div className="text-xs text-gray-500">Facebook ajánlja</div>
                </div>
              </div>
            </div>

            {/* Second floating card */}
            <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 border border-[#E5D9CC]">
              <div className="text-center">
                <div className="text-lg font-bold text-[#4A7C59]">Esztergom</div>
                <div className="text-xs text-gray-500">&amp; környéke</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
