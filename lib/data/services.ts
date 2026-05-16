export interface Service {
  id: string
  slug: string
  title: string
  shortDescription: string
  longDescription: string
  whenNeeded: string
  whatToExpect: string
  icon: string
  category: string
}

export const services: Service[] = [
  {
    id: "1",
    slug: "altalanos-vizsgalat",
    title: "Általános vizsgálat",
    shortDescription: "Átfogó egészségügyi ellenőrzés kedvence teljes körű felmérésével.",
    longDescription: "Az általános vizsgálat során Dr. Pálinkási Csaba alapos fizikális vizsgálatot végez, amely magában foglalja a szív- és tüdőhallgatást, a nyirokcsomók tapintását, a fogak és íny ellenőrzését, valamint az általános kondíció értékelését. A vizsgálat alapján szükség esetén további diagnosztikai vizsgálatokat javaslunk.",
    whenNeeded: "Évente legalább egyszer minden egészséges állatnak ajánlott. Idősebb (7 év feletti) állatoknál félévente javasolt.",
    whatToExpect: "A vizsgálat általában 20-30 percet vesz igénybe. Az orvos részletesen megbeszéli az eredményeket és a javaslatokat.",
    icon: "Stethoscope",
    category: "Általános",
  },
  {
    id: "2",
    slug: "vedooltas",
    title: "Védőoltás",
    shortDescription: "Kötelező és ajánlott védőoltások kutyáknak és macskáknak.",
    longDescription: "A védőoltások az állategészségügy egyik legalapvetőbb eszközei. Kutyáknál a veszettség elleni oltás törvényileg kötelező Magyarországon. Emellett ajánlottak a szopornyica, parvovírus, leptospirózis és egyéb betegségek elleni vakcinák. Macskáknál a macskahurut és -pestis elleni oltások fontosak.",
    whenNeeded: "Kölykök esetén 6-8 hetes kortól. Felnőtt állatoknál évente emlékeztető szükséges. Hozzuk magunkkal az előző oltási könyvet!",
    whatToExpect: "Gyors és szinte fájdalommentes beavatkozás. Oltási könyv kitöltése, következő időpont megbeszélése.",
    icon: "Syringe",
    category: "Megelőzés",
  },
  {
    id: "3",
    slug: "ivartalanitas",
    title: "Ivartalanítás",
    shortDescription: "Ivartalanítási műtétek kutyáknál és macskáknál, modern körülmények között.",
    longDescription: "Az ivartalanítás számos egészségügyi előnnyel jár: csökkenti a petefészek- és méhbetegségek kockázatát nőstényeknél, prostata-problémákat hímeknél, és megakadályozza a nem kívánt szaporulatot. A műtétet teljes narkózisban végezzük, a legkorszerűbb sebészeti technikákkal.",
    whenNeeded: "Macskáknál 4-6 hónapos kortól. Kutyáknál az orvos a fajta és méret alapján személyre szabott tanácsot ad.",
    whatToExpect: "Előkészítő vizsgálat, narkózis, műtét, megfigyelés ébredés után. A teljes folyamat általában napi ambulánsan végezhető.",
    icon: "Scissors",
    category: "Sebészet",
  },
  {
    id: "4",
    slug: "ultrahang-vizsgalat",
    title: "Ultrahang-vizsgálat",
    shortDescription: "Modern ultrahangos diagnosztika a belső szervek részletes vizsgálatához.",
    longDescription: "Az ultrahang-vizsgálat sugárterhelés nélküli, nem invazív diagnosztikai eljárás. Lehetővé teszi a has és mellkas belső szerveinek (máj, lép, vese, szív stb.) részletes vizsgálatát. Különösen hasznos vemhesség-megállapításra, daganatok és folyadékgyülemek kimutatására.",
    whenNeeded: "Amikor a fizikális vizsgálat alapján belső szervi eltérés gyanítható. Vemhesség ellenőrzésére. Évente ajánlott idős állatoknál.",
    whatToExpect: "A szőr borotválása a vizsgálandó területen, gél felvitele, 15-30 perces fájdalommentes vizsgálat.",
    icon: "Activity",
    category: "Diagnosztika",
  },
  {
    id: "5",
    slug: "rontgen-vizsgalat",
    title: "Röntgen-vizsgálat",
    shortDescription: "Digitális röntgenfelvételek csontok és mellkasi szervek vizsgálatához.",
    longDescription: "A modern digitális röntgentechnika lehetővé teszi a csontrendszer, az ízületek és a mellkasi szervek részletes vizsgálatát. Törések, csontbetegségek, tüdőelváltozások és szívnagyobbodás diagnosztizálásában nélkülözhetetlen eszköz.",
    whenNeeded: "Sántaság, sérülés, légzési nehézség, törés gyanúja esetén. Idős állatoknál szűrővizsgálatként.",
    whatToExpect: "Néhány perces vizsgálat. Nyugtalan állatoknál enyhe szedálás lehet szükséges. Az eredmények azonnal értékelhetők.",
    icon: "Scan",
    category: "Diagnosztika",
  },
  {
    id: "6",
    slug: "laborvizsgalat",
    title: "Laborvizsgálat",
    shortDescription: "Vérvizsgálat, vizeletvizsgálat és egyéb laboratóriumi tesztek.",
    longDescription: "A laboratóriumi vizsgálatok a belső szervek működéséről adnak részletes képet. Vérkép, biokémiai panel, pajzsmirigy-funkció, vizeletvizsgálat – mind hozzájárul a pontos diagnózishoz. Sürgős esetekben gyors (in-house) vizsgálatok is elvégezhetők.",
    whenNeeded: "Betegség gyanúja esetén, műtét előtt, idős állatoknál szűrőként, gyógyszeres kezelés monitorozásához.",
    whatToExpect: "Vénás vérvétel (általában a lábból). Az eredmények általában néhány órán belül rendelkezésre állnak.",
    icon: "FlaskConical",
    category: "Diagnosztika",
  },
  {
    id: "7",
    slug: "fogaszat",
    title: "Fogászat",
    shortDescription: "Fogtisztítás, fogkő-eltávolítás és fogászati kezelések állatoknak.",
    longDescription: "A fogbetegségek az egyik leggyakoribb egészségügyi problémák között szerepelnek kedvenceknél. Rendszeres fogkőeltávolítás, fogeltávolítás és fogászati vizsgálatok segítenek megelőzni a komoly fogíny- és fogbetegségeket, amelyek belső szervekre is kihatással lehetnek.",
    whenNeeded: "Ha rossz a lehelet, látható fogkő, vörös íny, fájdalmas evés tapasztalható. Évente szűrővizsgálat ajánlott.",
    whatToExpect: "Általában rövid narkózis szükséges a biztonságos kezeléshez. Fogkőeltávolítás ultrahangos eszközzel.",
    icon: "Smile",
    category: "Fogászat",
  },
  {
    id: "8",
    slug: "dermatologia",
    title: "Bőrgyógyászat",
    shortDescription: "Bőrbetegségek, allergiák és parazitás fertőzések diagnosztikája és kezelése.",
    longDescription: "A bőrproblémák rendkívül változatosak lehetnek: allergia, gombás fertőzés, bakteriális bőrgyulladás, atópia, kullancs- és bolhafertőzés. Alapos diagnosztika (kaparék, citológia) alapján célzott kezelési tervet dolgozunk ki.",
    whenNeeded: "Viszketés, hajhullás, bőrpír, kiütések, nyílt sebek, bőralatti csomók esetén.",
    whatToExpect: "Alapos bőrvizsgálat, esetleg mintavétel. A kezelési terv az okok feltárása után kerül összeállításra.",
    icon: "Shield",
    category: "Belgyógyászat",
  },
  {
    id: "9",
    slug: "szemeszet",
    title: "Szemészet",
    shortDescription: "Szembetegségek vizsgálata és kezelése modern szemészeti eszközökkel.",
    longDescription: "A szembetegségek korai felismerése megakadályozhatja a látás elvesztését. Kötőhártya-gyulladás, szürkehályog, zöld hályog, kornea-fekély – mindezek diagnosztikájában és kezelésében segítünk. Modern oftalmoszkóppal és réslámpa vizsgálattal dolgozunk.",
    whenNeeded: "Szem vörösség, folyás, homályos szemlencse, pislogás, fény-érzékenység esetén.",
    whatToExpect: "Szemnyomásmérés, szemfenék-vizsgálat, fluoreszceines tesztek. Általában fájdalommentes vizsgálat.",
    icon: "Eye",
    category: "Belgyógyászat",
  },
  {
    id: "10",
    slug: "chipmegjeloles",
    title: "Chip megjelölés",
    shortDescription: "Törvényi előírás alapján kötelező elektronikus jelölés kutyáknak.",
    longDescription: "Magyarországon a kutyák chip alapú azonosítása törvényi kötelezettség. Az ISO szabványú mikrochip az állatba fecskendezve tartalmazza az egyedi azonosítót. Az adatok rögzítése az országos adatbázisban megtörténik. Az elveszett állat így könnyebben visszakerülhet gazdájához.",
    whenNeeded: "Minden kutyánál kötelező. Kismacskáknál és egyéb kedvenceknél is ajánlott az elveszés megelőzésére.",
    whatToExpect: "Gyors, injekciós tű méretű beavatkozás. Általában a nyak tájékán végzik. Szinte fájdalommentes.",
    icon: "Radio",
    category: "Megelőzés",
  },
  {
    id: "11",
    slug: "parazitaellenes-kezelesek",
    title: "Parazitaellenes kezelések",
    shortDescription: "Bolha, kullancs, bélféreg elleni kezelések és megelőzés.",
    longDescription: "A paraziták komoly egészségi kockázatot jelentenek mind az állat, mind a gazda számára. Rendszeres féreghajtás, bolha- és kullancsirtó szerek alkalmazása nélkülözhetetlen. Az Esztergom környéki területeken különösen fontos a kullancsok elleni védelem a Lyme-kór és kullancs-encephalitis miatt.",
    whenNeeded: "Évente legalább 2-4 féregtelenítés ajánlott. Bolha/kullancs elleni szerek rendszeres alkalmazása.",
    whatToExpect: "Tabletták, spot-on készítmények vagy injekció formájában. Tanácsot adunk a megfelelő termék kiválasztásához.",
    icon: "Bug",
    category: "Megelőzés",
  },
  {
    id: "12",
    slug: "sebeszeti-beavatkozasok",
    title: "Sebészeti beavatkozások",
    shortDescription: "Általános sebészeti műtétek modern altatástechnikával.",
    longDescription: "Rendelőnkben elvégzünk általános sebészeti beavatkozásokat: daganateltávolítás, sebekápolás, törésstabilizáció, gyomor- és bélműtétek. Modern monitorozó eszközök és biztonságos altatószerek biztosítják a műtét közbeni biztonságot.",
    whenNeeded: "Sérülés, daganat, akut has-tünetek esetén. A szükséges beavatkozásról az orvos ad tájékoztatást.",
    whatToExpect: "Preoperatív vérvizsgálat, altatás, műtét, ébredés és utókezelés. A posztoperatív gondozásról részletes útmutatót adunk.",
    icon: "HeartPulse",
    category: "Sebészet",
  },
  {
    id: "13",
    slug: "geriatria",
    title: "Geriátriai ellátás",
    shortDescription: "Speciális ellátás idős kedvencek számára, fokozott odafigyeléssel.",
    longDescription: "Az idősödő állatok különleges figyelmet és rendszeres ellenőrzést igényelnek. Fájdalomcsillapítás, ízületi problémák kezelése, pajzsmirigy-betegségek, veseelégtelenség – ezek mind az idős állatok jellemző problémái. Személyre szabott gondozási tervet dolgozunk ki.",
    whenNeeded: "Kutyáknál 7-8 éves kortól, macskáknál 9-10 éves kortól félévente ajánlott ellenőrzés.",
    whatToExpect: "Átfogó vizsgálat, laborvizsgálatok, esetleg képalkotó diagnosztika. Az eredmények alapján életminőség-javító terv.",
    icon: "Heart",
    category: "Általános",
  },
  {
    id: "14",
    slug: "kardiologia",
    title: "Kardiológia",
    shortDescription: "Szívbetegségek diagnosztikája és kezelése ultrahang és EKG segítségével.",
    longDescription: "A szívbetegségek számos fajtánál gyakoriak, különösen kisebb kutyáknál (pl. cavalier king charles spániel, chihuahua). EKG-val és szív-ultrahangvizsgálattal pontosan megállapítható a szív állapota, és megfelelő gyógyszeres kezelés indítható.",
    whenNeeded: "Köhögés, gyors fáradás, ájulásszerű epizódok, hasi puffadás esetén. Kockázati fajtáknál szűrővizsgálatként.",
    whatToExpect: "EKG, szív-ultrahang, vérvizsgálat. A diagnózis alapján kezelési terv és rendszeres kontroll.",
    icon: "Heart",
    category: "Belgyógyászat",
  },
  {
    id: "15",
    slug: "hazhoz-meno-palliativ-ellatas",
    title: "Palliatív és végső ellátás",
    shortDescription: "Empatikus támogatás és fájdalomcsillapítás a nehéz pillanatokban.",
    longDescription: "Gyógyíthatatlan betegség esetén az állat és a gazda számára is a legjobb életminőséget igyekszünk biztosítani. Fájdalomcsillapítás, tüneti kezelés, és ha szükséges, eutanázia – humánus, empatikus körülmények között. Megértjük, hogy ez a legnehezebb időszak egy állattartó számára.",
    whenNeeded: "Gyógyíthatatlan betegség, krónikus fájdalom, életminőség romlása esetén.",
    whatToExpect: "Részletes konzultáció, a lehetőségek megbeszélése. Az állat kényelme és méltósága az első.",
    icon: "HandHeart",
    category: "Speciális",
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}

export function getServicesByCategory(category: string): Service[] {
  return services.filter((s) => s.category === category)
}

export function getCategories(): string[] {
  return [...new Set(services.map((s) => s.category))]
}
