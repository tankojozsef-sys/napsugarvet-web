import type { Metadata } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { StickyCallButton } from "@/components/StickyCallButton"
import { CookieBanner } from "@/components/CookieBanner"
import { siteConfig } from "@/lib/data/settings"

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
})

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "VeterinaryCare",
  name: "Napsugár Vet Állatorvosi Rendelő",
  "@id": "https://napsugarvet.hu",
  url: "https://napsugarvet.hu",
  telephone: siteConfig.phoneRaw,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Hősök tere 6",
    addressLocality: "Esztergom",
    postalCode: "2500",
    addressCountry: "HU",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: siteConfig.geo.latitude,
    longitude: siteConfig.geo.longitude,
  },
  founder: {
    "@type": "Person",
    name: siteConfig.doctor,
    jobTitle: "Állatorvos",
  },
  areaServed: siteConfig.areaServed,
  sameAs: [siteConfig.facebook],
}

export const metadata: Metadata = {
  title: {
    default: "Napsugár Vet Állatorvosi Rendelő — Esztergom",
    template: "%s | Napsugár Vet",
  },
  description:
    "Modern állatorvosi ellátás Esztergomban. Dr. Pálinkási Csaba — empátia, szakértelem és korszerű diagnosztika. Telefon: +36 20 236 6197",
  keywords: [
    "állatorvos Esztergom",
    "állatorvosi rendelő Esztergom",
    "Dr Pálinkási Csaba",
    "kutyaorvos Esztergom",
    "macskaorvos Esztergom",
    "állatorvos Dorog",
    "állatorvos Nyergesújfalu",
    "Dunakanyar állatorvos",
  ],
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    type: "website",
    locale: "hu_HU",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Napsugár Vet Állatorvosi Rendelő — Esztergom",
    description:
      "Modern állatorvosi ellátás Esztergomban. Dr. Pálinkási Csaba — empátia, szakértelem és korszerű diagnosztika.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Napsugár Vet Állatorvosi Rendelő",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Napsugár Vet Állatorvosi Rendelő — Esztergom",
    description: "Modern állatorvosi ellátás Esztergomban.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: siteConfig.url,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hu" className={`${plusJakarta.variable} h-full`}>
      <head>
        {/* GTM Script */}
        {GTM_ID && (
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
            }}
          />
        )}
        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans antialiased bg-[#FFFBF5]">
        {/* GTM noscript */}
        {GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyCallButton />
        <CookieBanner />
      </body>
    </html>
  )
}
