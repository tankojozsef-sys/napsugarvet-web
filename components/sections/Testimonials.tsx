"use client"

import { Star, Quote } from "lucide-react"

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  )
}
import type { Testimonial } from "@/lib/content"

interface TestimonialsProps {
  testimonials: Testimonial[]
}

export function Testimonials({ testimonials }: TestimonialsProps) {
  return (
    <section className="py-20 bg-[#F5EFE6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-[#F4A442]/10 text-[#E8902B] px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Vélemények
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1F2937] mb-4">
            Mit mondanak ügyfeleink?
          </h2>
          {/* Facebook badge */}
          <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-md border border-[#E5D9CC] mt-4">
            <FacebookIcon className="h-5 w-5 text-blue-600" />
            <span className="font-bold text-[#1F2937]">100%</span>
            <span className="text-gray-600 text-sm">ajánlja a Facebook-on</span>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white p-8 rounded-2xl border border-[#E5D9CC] shadow-sm hover:shadow-lg transition-shadow relative"
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-[#F4A442]/20" />

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[#F4A442] text-[#F4A442]" />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed mb-6 italic">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F4A442]/20 flex items-center justify-center text-[#F4A442] font-bold">
                  {testimonial.name[0]}
                </div>
                <div>
                  <div className="font-bold text-[#1F2937]">{testimonial.name}</div>
                  <div className="text-xs text-gray-500">
                    {testimonial.location} · {testimonial.animal}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
