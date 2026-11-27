"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Calendar, MapPin, Mail, Facebook, Instagram, Sparkles, CheckCircle2, Globe } from "lucide-react"
import { Footer } from "@/components/boty/footer"
import { Header } from "@/components/boty/header"

const homeContent = {
  sk: {
    pillTitle: "3. Mini-Metamorfóza (Lučenec)",
    heroEyebrow: "Zuzana · Metamorphosis",
    heroTitle: "Miesto pre zmenu, ktorá začína vnútri.",
    heroSubtitle: "Nestarneš. Len na sebe nosíš nánosy minulosti, potlačených emócií a kŕč v tkanivách.",
    eventBadge: "Najbližší transformačný víkend",
    eventTitle: "3. Mini-Metamorfóza na Slovensku",
    eventSubtitle: "🦋 Návrat tela do bezpečia – uvoľnenie traumy & návrat moci k SEBE SAMÉMU 🦋",
    eventLocation: "Prameni Života pri Lučenci",
    letterQuote: "„Milá duša 🌿, prečo klasické krémy, kozmetika ani bežné cvičenie nestačia na to, aby si sa cítila skutočne krásna a uvoľnená, kým tvoj nervový systém necíti BEZPEČIE?“",
    letterP1: "Skutočná krása nevychádza zvonku. Vychádza zvnútra – z tvojho pokoja.",
    letterP2: "Žena má v sebe prirodzenú pokojnosť a láskyplnosť, no v kolotoči povinností a stresu na to často zabúdame. Naše telo sa prepne do režimu prežitia, trauma (či už malá alebo veľká) sa zapíše do našich buniek, fascií a nervového systému. Prestaneš sa cítiť vo vlastnom tele doma. A to je presne to, prečo sme tu.",
    letterP3Before: "Pozývam ťa na ",
    letterP3Strong: "3. Mini-Metamorfózu – Transformačný ženský víkend",
    letterP3After: ", ktorý sa uskutoční 20. 11. – 22. 11. 2026 v čarovnom prostredí Prameni Života pri Lučenci.",
    letterTheme: "🦋 Téma: Návrat tela do bezpečia – uvoľnenie traumy & návrat moci k SEBE SAMÉMU 🦋",
    letterP4: "Poď s nami na chvíľu vystúpiť z každodenného zhonu, nadýchnuť sa plnými dúškami a spomenúť si na svoj prirodzený stav bytia, ktorým je hlboký pokoj a bezpečie.",
    letterP5: "Príď presne taká, aká si. Nie je čo robiť, len sa uvoľniť do bezpečia a dovoliť si transformáciu.",
    letterSign: "Teším sa na teba, Zuzana 🤍",
    highlights: [
      "Kostrčovo-lonový dych dieťaťa & Smile Yoga",
      "Zvukový kúpeľ parasympatiku (Matej Jurenka)",
      "Fasciálny systém ako pamäť traumy & vrások",
      "Liečivý jaskynný kúpeľ v Sklených Tepliciach (Parenica)",
    ],
    cardLocation: "Prameni Života · Lučenec",
    cardTag: "Transformačný víkend",
    cardTitle: "3. Mini-Metamorfóza",
    cardCta: "Harmonogram",
    contactHeading: "Priamy kontakt a rezervácie",
    ctaPrimary: "Kompletný harmonogram & Rezervácia",
    ctaSecondary: "Všetky programy a e-shop",
    journalEyebrow: "Journal",
    journalTitle: "Zápisky o premene",
    journalLead: "Myšlienky, rituály a príbehy pre pomalší, pravdivejší spôsob života.",
    readArticle: "Čítať článok",
    aboutEyebrow: "O blogu",
    aboutQuote: "Metamorphosis nie je cieľ. Je to spôsob, akým sa učíme byť bližšie sami sebe.",
    articles: [
      { slug: "ritual-pomaly", category: "Rituál", title: "Ako začať deň v sile Tvorcu: Prečo má malý ranný rituál väčšiu silu než dokonalá rutina", excerpt: "Malý ranný rituál je vedomým pozvaním k sebe. Prehľad 7 krokov od večernej prípravy superfoodu cez Zlatý piest, ázijský podrep až po Oil Pulling a vedomý úsmev." },
      { slug: "sila-jednoduchosti", category: "Úvaha", title: "Sila jednoduchosti v každodenných rituáloch", excerpt: "Rozhodnutie o tom, čo z rutiny odobrať. O myšlienkach ako oblakoch, múdrosti Brucea Leeho a 90-sekundovom tajomstve emócií." },
      { slug: "metamorfoza", category: "Metamorphosis", title: "Zmena nezačína navonok", excerpt: "Poznámky o vnútornom pohybe, nových začiatkoch a priestore pre seba." },
      { slug: "co-je-metamorphosis", category: "Metamorphosis", title: "Metamorfóza: Tichý zázrak prirodzenej premeny", excerpt: "O tichom bezpečí kukly, znovuzrodení motýľa, návrate k sebe a 7-dňovom transformačnom pobyte na gréckom Peloponéze v hoteli White Donkey." },
      { slug: "zazrak-v-luxemburskych-zahradach", category: "Príbeh", title: "Zázrak v Luxemburských záhradách: Keď ťa chráni tvoja vlastná frekvencia", excerpt: "O zabudnutej luxusnej taške v srdci Paríža, trojhodinovom odstupe, hmatateľnom dôkaze vnútornej ochrany a srdci na oblohe." },
      { slug: "zazrak-na-mori", category: "Príbeh", title: "Zázrak na mori: Keď sa modlitba stáva frekvenciou a spevom", excerpt: "O trvalom rešpekte k prírode, speve Hallelujah na jednom paddleboarde so Simi a kŕdli divokých delfínov, ktorí nás v bezpečí odprevádzali k brehu." },
      { slug: "ranne-prebudenie-nastrojov", category: "Rituál", title: "Ranné prebudenie nástrojov: Spomeň si, kým naozaj si", excerpt: "O tom, ako hneď po prebudení usmerniť svoju pozornosť, uzavrieť zlatý stĺp, zastaviť príbehy mysle a vstať s vedomým úsmevom." },
      { slug: "navrat-k-sebe", category: "Úvaha", title: "Návrat k sebe: Otázky, ktoré menia vnímanie života", excerpt: "Zamyslenie nad tým, prečo sme sa odpojili od prirodzených zákonitostí tela, prečo hľadáme odpovede vonku a aký pokoj nastane, keď znova preberieme zodpovednosť za svoj vnútorný svet." },
    ],
  },
  de: {
    pillTitle: "3. Mini-Metamorphosis (Lučenec)",
    heroEyebrow: "Zuzana · Metamorphosis",
    heroTitle: "Ein Raum für Veränderung, die von innen beginnt.",
    heroSubtitle: "Du alterst nicht. Du trägst nur Ablagerungen der Vergangenheit, unterdrückte Emotionen und Verkrampfungen in den Geweben mit dir herum.",
    eventBadge: "Nächstes Transformations-Wochenende",
    eventTitle: "3. Mini-Metamorphosis in der Slowakei",
    eventSubtitle: "🦋 Rückkehr des Körpers in die Sicherheit – Traumalösung & Rückkehr zur eigenen KRAFT 🦋",
    eventLocation: "Prameni Života bei Lučenec",
    letterQuote: "„Liebe Seele 🌿, warum reichen herkömmliche Cremes, Kosmetik oder normales Training nicht aus, damit du dich wirklich schön und entspannt fühlst, solange dein Nervensystem keine SICHERHEIT spürt?“",
    letterP1: "Wahre Schönheit kommt nicht von außen. Sie kommt von innen – aus deiner Ruhe.",
    letterP2: "In jeder Frau liegt eine natürliche Ruhe und Liebe, doch im Alltag voller Pflichten und Stress vergessen wir das oft. Unser Körper schaltet in den Überlebensmodus, und Trauma schreibt sich in unsere Zellen, Faszien und unser Nervensystem ein. Du fühlst dich im eigenen Körper nicht mehr zu Hause. Genau deshalb sind wir hier.",
    letterP3Before: "Ich lade dich herzlich zur ",
    letterP3Strong: "3. Mini-Metamorphosis – Transformations-Wochenende für Frauen",
    letterP3After: " ein, die vom 20. 11. – 22. 11. 2026 in der zauberhaften Umgebung von Prameni Života bei Lučenec stattfindet.",
    letterTheme: "🦋 Thema: Rückkehr des Körpers in die Sicherheit – Traumalösung & Rückkehr zur eigenen KRAFT 🦋",
    letterP4: "Komm mit uns, um für einen Moment aus der täglichen Hektik auszusteigen, tief durchzuatmen und dich an deinen natürlichen Zustand des Seins zu erinnern – tiefe Ruhe und Sicherheit.",
    letterP5: "Komm genau so, wie du bist. Es gibt nichts zu tun, außer dich in die Sicherheit fallen zu lassen und deine Transformation zuzulassen.",
    letterSign: "Ich freue mich auf dich, Zuzana 🤍",
    highlights: [
      "Steißbein-Becken-Atmung des Kindes & Smile Yoga",
      "Klangbad für den Parasympathikus (Matej Jurenka)",
      "Fasziensystem als Speicher von Trauma & Falten",
      "Heilsames Höhlen-Thermalbad in Sklené Teplice (Parenica)",
    ],
    cardLocation: "Prameni Života · Lučenec",
    cardTag: "Transformations-Wochenende",
    cardTitle: "3. Mini-Metamorphosis",
    cardCta: "Programm",
    contactHeading: "Direkter Kontakt & Reservierung",
    ctaPrimary: "Vollständiges Programm & Reservierung",
    ctaSecondary: "Alle Programme & E-Shop",
    journalEyebrow: "Journal",
    journalTitle: "Notizen über die Wandlung",
    journalLead: "Gedanken, Rituale und Geschichten für ein langsameres, wahrhaftigeres Leben.",
    readArticle: "Artikel lesen",
    aboutEyebrow: "Über das Journal",
    aboutQuote: "Metamorphosis ist kein Ziel. Es ist die Art, wie wir lernen, uns selbst wieder näher zu sein.",
    articles: [
      { slug: "ritual-pomaly", category: "Ritual", title: "Wie du den Tag in der Kraft des Schöpfers beginnst: Warum ein kleines Morgenritual stärker ist als eine perfekte Routine", excerpt: "Ein kleines Morgenritual ist eine bewusste Einladung zu dir selbst. 7 Schritte von der abendlichen Vorbereitung über die Goldene Säule und tiefe Hocke bis zu Oil Pulling und bewusstem Lächeln." },
      { slug: "sila-jednoduchosti", category: "Gedanken", title: "Die Kraft der Einfachheit in täglichen Ritualen", excerpt: "Die Entscheidung, was wir aus der Routine weglassen können. Über Gedanken wie Wolken, die Weisheit von Bruce Lee und das 90-Sekunden-Geheimnis der Emotionen." },
      { slug: "metamorfoza", category: "Metamorphosis", title: "Veränderung beginnt nicht außen", excerpt: "Notizen über innere Bewegung, neue Anfänge und Raum für dich selbst." },
      { slug: "co-je-metamorphosis", category: "Metamorphosis", title: "Metamorphose: Das stille Wunder der natürlichen Verwandlung", excerpt: "Über die stille Geborgenheit des Kokons, die Neugeburt des Schmetterlings, die Rückkehr zu dir selbst und das 7-Tage-Retreat auf dem griechischen Peloponnes im Hotel White Donkey." },
      { slug: "zazrak-v-luxemburskych-zahradach", category: "Geschichte", title: "Das Wunder im Jardin du Luxembourg: Wenn dich deine eigene Frequenz schützt", excerpt: "Über eine vergessene Tasche im Herzen von Paris, drei Stunden Abstand, ein greifbares Zeichen inneren Schutzes und eine Herz-Wolke am Himmel." },
      { slug: "zazrak-na-mori", category: "Geschichte", title: "Das Wunder auf dem Meer: Wenn Gebet zu Frequenz und Gesang wird", excerpt: "Über tiefen Respekt vor der Natur, das Singen von Hallelujah auf einem Paddleboard mit Simi und eine Schule wilder Delfine, die uns sicher ans Ufer begleiteten." },
      { slug: "ranne-prebudenie-nastrojov", category: "Ritual", title: "Morgendliches Erwachen der Werkzeuge: Erinnere dich, wer du wirklich bist", excerpt: "Wie du direkt nach dem Aufwachen deine Aufmerksamkeit lenkst, die goldene Säule schließt, die Geschichten des Verstandes stoppst und mit einem bewussten Lächeln aufstehst." },
      { slug: "navrat-k-sebe", category: "Gedanken", title: "Rückkehr zu dir selbst: Fragen, die deine Wahrnehmung des Lebens verändern", excerpt: "Eine Reflexion darüber, warum wir den Kontakt zu den natürlichen Gesetzen unseres Körpers verloren haben und welche Ruhe entsteht, wenn wir wieder Verantwortung für unsere innere Welt übernehmen." },
    ],
  },
} as const

export default function HomePage() {
  const [lang, setLang] = useState<"sk" | "de">("sk")
  const t = homeContent[lang]

  return (
    <main>
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[92vh] sm:min-h-screen overflow-hidden bg-[#e3e1e2]">
        <Image src="/Fotky/480785660_624497300225070_1171894858753554870_n.jpg" alt="Portrét autorky" fill priority className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-transparent" />

        {/* Container: on mobile justify-between (badge at top under header), on desktop justify-end (original bottom placement) */}
        <div className="relative z-10 mx-auto flex flex-col justify-between lg:justify-end min-h-[92vh] sm:min-h-screen max-w-7xl px-6 pt-24 sm:pt-28 pb-12 sm:pb-16 lg:px-8 lg:pb-24">
          {/* Desktop Language Switcher (top-right below header) */}
          <div className="hidden lg:flex absolute top-28 right-8">
            <div className="flex items-center gap-1.5 p-1 rounded-full bg-white/80 border border-white/90 shadow-md backdrop-blur-md">
              <Globe className="w-3.5 h-3.5 ml-2 text-foreground/70" />
              <button
                type="button"
                onClick={() => setLang("sk")}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
                  lang === "sk"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                Slovenčina
              </button>
              <button
                type="button"
                onClick={() => setLang("de")}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
                  lang === "de"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                Deutsch
              </button>
            </div>
          </div>

          {/* Mobile Only: Top Floating Pill Badge & compact SK/DE switcher under header (leaves eyes completely clear on mobile) */}
          <div className="w-full flex flex-wrap items-center justify-between gap-2 lg:hidden">
            <Link
              href="/shop/mini-metamorphosis-slovensko"
              className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-white/95 shadow-md transition-all duration-300 max-w-full"
            >
              <span className="flex h-2 w-2 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-primary shrink-0">
                <Sparkles className="w-3 h-3" /> 20. – 22. 11. 2026
              </span>
              <span className="text-xs font-serif tracking-wide text-foreground font-medium truncate">
                {t.pillTitle}
              </span>
              <ArrowRight className="w-3 h-3 text-primary group-hover:translate-x-1 transition-transform shrink-0 ml-0.5" />
            </Link>

            <div className="flex items-center gap-1 p-0.5 rounded-full bg-white/85 border border-white/95 shadow-md backdrop-blur-md">
              <button
                type="button"
                onClick={() => setLang("sk")}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-full transition-all ${
                  lang === "sk"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                SK
              </button>
              <button
                type="button"
                onClick={() => setLang("de")}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-full transition-all ${
                  lang === "de"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                DE
              </button>
            </div>
          </div>

          {/* Bottom Content Area */}
          <div className="max-w-3xl">
            {/* Desktop Only: Original position of Pill Badge right above headline */}
            <div className="hidden lg:block mb-6">
              <Link
                href="/shop/mini-metamorphosis-slovensko"
                className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/85 hover:bg-white backdrop-blur-md border border-white/90 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <span className="flex h-2.5 w-2.5 relative shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                  <Sparkles className="w-3.5 h-3.5" /> 20. – 22. 11. 2026
                </span>
                <span className="inline-block w-1 h-1 rounded-full bg-foreground/30" />
                <span className="text-sm font-serif tracking-wide text-foreground font-medium">
                  {t.pillTitle}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-primary group-hover:translate-x-1 transition-transform shrink-0" />
              </Link>
            </div>

            <p className="mb-3 sm:mb-4 lg:mb-5 text-xs sm:text-sm uppercase tracking-[0.3em] text-black/75 font-medium">{t.heroEyebrow}</p>
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl leading-[1.08] text-black">{t.heroTitle}</h1>
            <p className="mt-4 sm:mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-black/80 font-normal">{t.heroSubtitle}</p>
          </div>
        </div>
      </section>

      {/* Featured Event Section: 3. Mini-Metamorfóza */}
      <section id="podujatie" className="relative px-6 py-20 lg:px-8 lg:py-28 bg-gradient-to-b from-card via-background to-card border-t border-b border-border/60">
        <div className="mx-auto max-w-7xl">
          {/* Section Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wider uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.eventBadge}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-foreground leading-[1.1]">
                {t.eventTitle}
              </h2>
              <p className="mt-3 text-lg sm:text-xl font-medium text-foreground/80 font-serif">
                {t.eventSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-card border border-border shadow-xs text-foreground font-medium">
                <Calendar className="w-4 h-4 text-primary" />
                20. 11. – 22. 11. 2026
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-card border border-border shadow-xs text-foreground font-medium">
                <MapPin className="w-4 h-4 text-primary" />
                {t.eventLocation}
              </span>
            </div>
          </div>

          {/* Grid: Poetic Letter & Retreat Card */}
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            {/* Left: Message from Zuzana */}
            <div className="space-y-6">
              <div className="p-6 sm:p-8 rounded-3xl bg-background/80 border border-border/80 shadow-xs backdrop-blur-xs space-y-4 text-muted-foreground leading-relaxed text-base sm:text-lg">
                <p className="font-serif text-lg sm:text-xl text-foreground font-medium italic">
                  {t.letterQuote}
                </p>
                <p>{t.letterP1}</p>
                <p>{t.letterP2}</p>
                <p>
                  {t.letterP3Before}
                  <strong className="text-foreground font-semibold">{t.letterP3Strong}</strong>
                  {t.letterP3After}
                </p>
                <p className="p-3.5 rounded-2xl bg-primary/10 border border-primary/20 text-foreground font-serif text-base italic">
                  {t.letterTheme}
                </p>
                <p>{t.letterP4}</p>
                <p className="font-medium text-foreground pt-1">{t.letterP5}</p>
                <p className="font-serif text-foreground font-medium italic text-right pt-2">
                  {t.letterSign}
                </p>
              </div>

              {/* Highlights List */}
              <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm text-foreground/85">
                {t.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 p-3 rounded-2xl bg-card border border-border/60">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Retreat Atmospheric Photo Card & Direct Contact Box */}
            <div className="space-y-6">
              {/* Image Preview Card */}
              <div className="relative aspect-4/3 sm:aspect-16/10 rounded-3xl overflow-hidden bg-muted shadow-lg border border-border/80 group">
                <Image
                  src="/Fotky/IMG_7721.JPG"
                  alt="3. Mini-Metamorfóza v Prameni Života"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute top-5 left-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-foreground text-xs font-semibold shadow-xs">
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                    {t.cardLocation}
                  </span>
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-white text-[11px] font-semibold uppercase tracking-wider">
                      {t.cardTag}
                    </span>
                    <p className="text-white font-serif text-lg sm:text-2xl mt-1 drop-shadow-md">
                      {t.cardTitle}
                    </p>
                    <p className="text-white/80 text-xs sm:text-sm mt-0.5">
                      20. 11. – 22. 11. 2026
                    </p>
                  </div>
                  <Link
                    href="/shop/mini-metamorphosis-slovensko"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-black hover:bg-white/90 transition-all shadow-md text-xs sm:text-sm font-medium hover:scale-105"
                  >
                    <span>{t.cardCta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Direct Contacts Card */}
              <div className="p-6 rounded-3xl bg-card border border-border/70 shadow-xs">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-3">
                  {t.contactHeading}
                </p>
                <div className="grid sm:grid-cols-3 gap-3">
                  <a
                    href="mailto:zuzanab@gmx.at?subject=Rezervacia%203.%20Mini-Metamorfoza%20Lucenec"
                    className="flex items-center gap-2.5 p-3 rounded-2xl bg-muted/60 hover:bg-primary/10 border border-border hover:border-primary/40 transition group"
                  >
                    <Mail className="w-4 h-4 text-primary shrink-0" />
                    <div className="overflow-hidden">
                      <p className="text-[10px] text-muted-foreground uppercase font-semibold">E-mail</p>
                      <p className="text-xs font-medium text-foreground truncate group-hover:text-primary transition-colors">
                        zuzanab@gmx.at
                      </p>
                    </div>
                  </a>

                  <a
                    href="https://www.facebook.com/people/Zuzana-Harvalik-Bujdakova/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 p-3 rounded-2xl bg-muted/60 hover:bg-primary/10 border border-border hover:border-primary/40 transition group"
                  >
                    <Facebook className="w-4 h-4 text-primary shrink-0" />
                    <div className="overflow-hidden">
                      <p className="text-[10px] text-muted-foreground uppercase font-semibold">Facebook</p>
                      <p className="text-xs font-medium text-foreground truncate group-hover:text-primary transition-colors">
                        Zuzana Harvalik
                      </p>
                    </div>
                  </a>

                  <a
                    href="https://www.instagram.com/meta_morphos_is/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 p-3 rounded-2xl bg-muted/60 hover:bg-primary/10 border border-border hover:border-primary/40 transition group"
                  >
                    <Instagram className="w-4 h-4 text-primary shrink-0" />
                    <div className="overflow-hidden">
                      <p className="text-[10px] text-muted-foreground uppercase font-semibold">Instagram</p>
                      <p className="text-xs font-medium text-foreground truncate group-hover:text-primary transition-colors">
                        @meta_morphos_is
                      </p>
                    </div>
                  </a>
                </div>

                <div className="mt-5 flex flex-col sm:flex-row items-center gap-3">
                  <Link
                    href="/shop/mini-metamorphosis-slovensko"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity shadow-xs"
                  >
                    <span>{t.ctaPrimary}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/shop"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 rounded-full bg-card border border-border text-foreground text-xs sm:text-sm font-medium hover:bg-muted transition-colors"
                  >
                    {t.ctaSecondary}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journal Section */}
      <section id="journal" className="bg-card px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.3em] text-primary">{t.journalEyebrow}</p>
              <h2 className="font-serif text-5xl text-foreground md:text-6xl">{t.journalTitle}</h2>
            </div>
            <p className="max-w-sm text-muted-foreground">{t.journalLead}</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {t.articles.map((article) => (
              <Link key={article.slug} href={`/journal/${article.slug}`} className="group">
                <article>
                  <p className="mb-3 text-xs uppercase tracking-[0.25em] text-primary">{article.category}</p>
                  <h3 className="font-serif text-2xl leading-tight text-foreground transition group-hover:text-primary">{article.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{article.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm text-foreground">{t.readArticle} <ArrowUpRight className="h-4 w-4" /></span>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_1.2fr] md:items-center">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">{t.aboutEyebrow}</p>
          <p className="font-serif text-4xl leading-tight text-foreground md:text-5xl">{t.aboutQuote}</p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
