import type { Metadata } from "next"
import { siteConfig } from "@/lib/data/settings"

export const metadata: Metadata = {
  title: "Adatvédelmi tájékoztató",
  description: "A Napsugár Vet Állatorvosi Rendelő adatvédelmi tájékoztatója.",
  robots: { index: false, follow: false },
}

export default function PrivacyPage() {
  return (
    <div className="bg-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl lg:text-4xl font-bold text-[#1F2937] mb-2">
          Adatvédelmi tájékoztató
        </h1>
        <p className="text-gray-500 mb-10">Utolsó frissítés: 2026. január 1.</p>
        {/* TODO: ügyféltől bekérendő - teljes adatvédelmi szabályzat */}

        <div className="prose prose-lg max-w-none prose-headings:text-[#1F2937] prose-p:text-gray-700 prose-li:text-gray-700">
          <h2>1. Adatkezelő</h2>
          <p>
            <strong>{siteConfig.name}</strong><br />
            Cím: {siteConfig.address}<br />
            Telefon: {siteConfig.phone}<br />
            E-mail: {siteConfig.email}<br />
            {/* TODO: ügyféltől bekérendő - adószám, vállalkozás formája */}
          </p>

          <h2>2. Az adatkezelés célja</h2>
          <p>
            Weboldalunk a következő célokból kezel személyes adatokat:
          </p>
          <ul>
            <li>Kapcsolatfelvételre küldött üzenetek kezelése</li>
            <li>Weboldalunk látogatottságának mérése (Google Analytics)</li>
            <li>A weboldal technikai működtetése (süti-k)</li>
          </ul>

          <h2>3. Kezelt adatok köre</h2>
          <p>
            Kapcsolatfelvétel esetén: név, telefonszám, e-mail cím, üzenet tartalma.<br />
            Technikai adatok: IP-cím, böngésző típusa, látogatás időpontja.
          </p>

          <h2>4. Az adatkezelés jogalapja</h2>
          <p>
            Az adatkezelés az érintett hozzájárulásán (GDPR 6. cikk (1) a) pont), illetve az
            adatkezelő jogos érdekén (6. cikk (1) f) pont) alapul.
          </p>

          <h2>5. Adatmegőrzési idő</h2>
          <p>
            Kapcsolatfelvételi adatokat a cél megvalósulásától számított 1 évig tároljuk,
            kivéve, ha jogszabály hosszabb megőrzést ír elő.
          </p>

          <h2>6. Sütik (cookie-k)</h2>
          <p>
            Weboldalunk sütiket használ a jobb felhasználói élmény és a látogatottság mérése érdekében.
            A sütikről részletes információ a sütibanner beállítások menüpontjában érhető el.
          </p>
          <p>
            A szükséges sütik az oldal működéséhez elengedhetetlenek. Az analitikai sütik (Google Analytics)
            csak az Ön kifejezett hozzájárulásával kerülnek elhelyezésre.
          </p>

          <h2>7. Az érintett jogai</h2>
          <ul>
            <li>Hozzáférés joga: kérheti az Önről tárolt adatok másolatát</li>
            <li>Helyesbítés joga: kérheti a pontatlan adatok kijavítását</li>
            <li>Törlés joga: kérheti adatai törlését</li>
            <li>Korlátozás joga: kérheti az adatkezelés korlátozását</li>
            <li>Tiltakozás joga: tiltakozhat az adatkezelés ellen</li>
          </ul>
          <p>
            Jogai gyakorlásához lépjen kapcsolatba velünk a {siteConfig.email} e-mail címen.
          </p>

          <h2>8. Panasz benyújtása</h2>
          <p>
            Ha úgy véli, adatait jogszabálysértő módon kezeljük, panaszt nyújthat be a Nemzeti
            Adatvédelmi és Információszabadság Hatósághoz (NAIH):<br />
            Cím: 1055 Budapest, Falk Miksa utca 9-11.<br />
            Honlap: <a href="https://www.naih.hu" target="_blank" rel="noopener noreferrer">www.naih.hu</a>
          </p>
        </div>
      </div>
    </div>
  )
}
