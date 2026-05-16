import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import type { FaqItem } from "@/lib/content"

interface FAQProps {
  items: FaqItem[]
}

export function FAQ({ items }: FAQProps) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }

  return (
    <section className="py-20 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block bg-[#F4A442]/10 text-[#E8902B] px-4 py-2 rounded-full text-sm font-semibold mb-4">
            GYIK
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1F2937] mb-4">
            Gyakran ismételt kérdések
          </h2>
          <p className="text-gray-600 text-lg">
            Ha nem találja a választ, hívjon minket bátran!
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-2">
          {items.map((item) => (
            <AccordionItem
              key={item.id}
              value={item.id}
              className="bg-[#FFFBF5] rounded-xl border border-[#E5D9CC] px-6 data-[state=open]:border-[#F4A442]/50"
            >
              <AccordionTrigger className="text-[#1F2937] font-semibold text-left">
                {item.question}
              </AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
