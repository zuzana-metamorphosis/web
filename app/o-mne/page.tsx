"use client"

import { useState } from "react"
import Image from "next/image"
import { Globe } from "lucide-react"
import { Footer } from "@/components/boty/footer"
import { Header } from "@/components/boty/header"

const aboutContent = {
  sk: {
    eyebrow: "O mne",
    role: "Autorka EL metódy & Priekopníčka somatickej transformácie",
    lead: "Neurosomatický myofasciálny tréning, reverzibilita šedivenia a uvoľňovanie traumy (potlačených emócií) z tváre aj celého tela.",
    storyEyebrow: "Ako vznikla EL metóda",
    storyHeading: "O MNE",
    paragraphs: [
      "Dnes, vo svojich 48 rokoch, v sebe spájam viac ako 30 rokov nepretržitého výskumu, pozorovania a zberu poznatkov, ktoré sú mojím najväčším životným hobby a skutočným zmyslom bytia.",
      "Moje hlboké spojenie s prírodou sa začalo už v detstve. Ako malé dievča som najradšej trávila večery sama v záhrade na hojdačke, vnímala vône kvetov a stromov – dodnes viem podľa jedinej vône rozoznať marhuľu od jablone. S láskou som zbierala herbáre, študovala liečivú moc bylín a prirodzene vnímala svet okolo seba cez vysokú citlivosť.",
      "Skutočná škola života sa však otvorila v roku 1996, hneď dva týždne po maturite. Vo svojich 18 rokoch som predala svoj jediný majetok – bicykel – ako prvú investíciu na cestu do Rakúska. Plán bol jednoduchý: odísť len na jeden rok, zarobiť si na vysokú školu a vrátiť sa. Život ma však viedol inak. Prvé tri roky som strávila v Dolnom Rakúsku a ďalšie štyri roky vo Viedni.",
      "Týchto celých 7 rokov som žila v Rakúsku bez trvalého pobytu, bez pracovného povolenia a bez zdravotného poistenia. Aby som prežila, robila som akúkoľvek poctivú prácu – upratovala som, pracovala ako chyžná, pomocníčka v kuchyni, opatrovateľka, privyrábala si v záhradách, strážila deti a na diskotékach zbierala a umývala poháre. Táto náročná a pokorná skúsenosť, spolu s hraničnou situáciou bez poistenia, ma prinútila prebrať absolútnu, vedomú zodpovednosť za svoje zdravie aj život. Keďže som nemohla navštevovať lekárov, začala som sa do hĺbky vzdelávať v alternatívnej medicíne a hľadať odpovede tam, kde bežný systém končil.",
      "Prešla som liečiteľskými školami, študovala som diagnostiku z tváre, jazyka a očnej dúhovky (irisdiagnostiku), tradičnú čínsku medicínu aj učenia starovekej Atlantídy, Babylona a antického Grécka. Nahliadla som do najhlbších komôr liečiteľstva po celom svete – od peruánskych curanderas cez sibírske šamanky až po slovanské tradície. Od svojich 19 rokov žijem v súlade s mesačnými fázami a konšteláciami. Na všetko, čo mi bolo kedy predložené ako fakt, som sa pýtala s veľkým otáznikom a išla nekompromisne do podstaty.",
      "Zároveň už vyše 20 rokov pracujem ako dentálna hygienička vo Viedni. Vďaka tomu som prepojila klasickú medicínsku anatómiu s anatómiou energií východných kultúr. Svoju túžbu po porozumení ľudskému svetu a kultúram som naplnila aj ukončeným univerzitným štúdiom transkulturálnej komunikácie v troch cudzích rečiach vo Viedni. S hlbokou láskou k pohybu, komunikácii a dychu som v sebe niesla aj učenie jogy – 14. februára 2024, na začiatku čínskeho nového roka v znamení Dreveného Draka, som vo Viedni založila vlastnú Smile Jogu, integrovaný systém prepájajúci vedomý pohyb, dych a svalovú bdelosť.",
      "Moje najväčšie odpovede však neprišli z kníh, ale z dlhoročného, tichého pozorovania. Mojimi najväčšími učiteľmi sa stali deti. Boli pre mňa živým vzorom čistej ľudskej prirodzenosti. Roky som fascinovane sledovala ich dych, postavenie tela, slobodný pohyb bez kŕča, prirodzenú prácu jazyka a tvárovú mimiku, v ktorých nezostáva žiadny stres.",
      "Ibaže aj ja som sa na svojej ceste na čas stratila vo Viedni a v nárokoch hmotného sveta. Veľký zlom prišiel rozvodom môjho manželstva v roku 2020. Práve vtedy som začala vo Viedni pôsobiť ako sprievodkyňa pri umieraní. S plnou vnútornou istotou totiž viem a cítim, kým v skutočnosti sme – že telo, myseľ a emócie sú len našimi nástrojmi. Smrť sa stala mojou najlepšou priateľkou a učiteľkou. Dodáva mi odvahu žiť svoj vlastný život bez plnenia očakávaní druhých.",
      "Vstúpila som do obdobia vedomého celibátu, hlbokej očisty a práce s vlastnou energiou. V roku 2021 však prišiel ďalší životný šok – po 17 rokoch ma vyhodili z práce, pretože som odmietla podstúpiť COVID očkovanie. Zostala som verná svojej pravde a svojmu telu. Na 4 mesiace som odišla do Grécka, kde som sa stíšila a začala úplne nový život.",
      "Obdobie od roku 2020 sa stalo posvätnou cestou premeny – symbolickým prechodom cez 7 hlavných čakier a 7 endokrinných žliaz ľudského tela. V roku 2020 sa otvorila práca s panvovým dnom, dychom a jazykom. Skutočný osobný prielom však nastal 1. septembra 2025, keď som sa postavila pred zrkadlo a s plným vedomím uvidela, že moja tvár je doslova zmrazená.",
      "Začala som do najmenších detailov študovať fasciálny systém, autonómny nervový systém, prepojenie svalov, dychu a toku energie. Tak vznikla moja autorská EL metóda (Energetic Lifting). Nádherným výsledkom tohto tréningu bolo, že sa z mojej tváre aj celého tela kompletne uvoľnil dlhoročný kŕč – a po 9 mesiacoch mi po celej hlave začali opäť prirodzene rásť moje pôvodné tmavohnedé vlasy.",
      "Nikoho nechcem poučovať ani učiť. Mojím zámerom je navrátiť nás k tomu, čo sme kedysi všetci prirodzene žili – do vnútrotelového pokoja, hlbokej regenerácie v parasympatiku a k absolútnemu zdraviu tela aj duše. Všetko, čo odovzdávam, hovorím preto, že som to sama prežila, preskúmala a stelesnila vo vlastnom tele.",
    ],
    manifestoTitle: "Miesto pre zmenu, ktorá začína vnútri.",
    manifestoText: "Nestarneš. Len na sebe nosíš nánosy minulosti, potlačených emócií a kŕč v tkanivách.",
    methodEyebrow: "Čo je EL metóda",
    methodTitle: "Energetic Lifting",
    methodIntro:
      "EL metóda je neurosomatický myofasciálny systém. Spája vedomú prácu so 75 svalmi hlavy a tváre, polohu jazyka na podnebí, uvoľnenie skalpu (galea aponeurotica), aktiváciu bránice a hlboké panvovo-kostrčové dýchanie cez panvové dno (pubococcygeus – Pubo). Je to cesta navrátenia tela a tváre do ich prirodzeného stavu bytia.",
    pillars: [
      {
        title: "Uvoľnenie traumy z tváre",
        text: "Vrásky nie sú len znakom veku – sú to skutočné kŕče v našom fasciálnom systéme. Uvoľnením mikrokŕčov v svaloch a fasciách tváre sa vrásky prirodzene rozpúšťajú, mizne stresová maska aj dlhoročné napätie.",
      },
      {
        title: "Uvoľnenie traumy z panvy",
        text: "Ako hore, tak aj dole – panva a naša tvár sú prepojené nádoby a vzájomné zrkadlo. Dýchanie cez Pubo uvoľňuje spodné emočné centrum, čím sa oslobodzuje celá chrbtica, krk aj tvár.",
      },
      {
        title: "Kontrola nad autonómnym systémom",
        text: "Vedomou prácou preberáme kontrolu nad vlastným autonómnym nervovým systémom. Prechodom z permanentného kŕča do parasympatiku vstupuje telo do stavu bezpečia, kde sa spúšťa hlboká obnova tkanív.",
      },
      {
        title: "Reverzibilita šedivenia",
        text: "Obnovením mikrocirkulácie v oblasti skalpu a uvoľnením fascií sa navracia výživa k vlasovým cibuľkám, vďaka čomu opäť rastú vaše pôvodné tmavé vlasy.",
      },
      {
        title: "Energetický stĺp a motor bránice",
        text: "Prepojenie jazyka na podnebí a uvoľnenej panvy vytvára pevný energetický stĺp. Jeho motorom je aktívna bránica – vnútorný „zlatý padák“, ktorý pumpuje energiu, vyživuje orgány a drží prirodzený tónus celej tváre.",
      },
    ],
    offerEyebrow: "Ponuka",
    offers: [
      "E-book Bezpečie je nová krása",
      "Online kurzy EL metódy",
      "Víkendový Mini Metamorphosis (Slovensko)",
      "7-dňový Metamorphosis (Grécko)",
      "Smile Yoga (Viedeň)",
      "Osobné poradenstvo",
    ],
  },
  de: {
    eyebrow: "Über mich",
    role: "Begründerin der EL-Methode & Pionierin somatischer Transformation",
    lead: "Neurosomatisches myofasziales Training, Reversibilität des Ergrauens und das Lösen von Trauma (unterdrückten Emotionen) im Gesicht sowie im gesamten Körper.",
    storyEyebrow: "Wie die EL-Methode entstand",
    storyHeading: "ÜBER MICH",
    paragraphs: [
      "Heute, mit 48 Jahren, vereine ich in mir über 30 Jahre ununterbrochener Forschung, Beobachtung und Wissenssammlung, die mein größtes Lebenshobby und mein eigentlicher Lebenssinn sind.",
      "Meine tiefe Verbindung zur Natur begann bereits in der Kindheit. Als kleines Mädchen verbrachte ich die Abende am liebsten allein im Garten auf der Schaukel, nahm die Düfte von Blumen und Bäumen wahr – bis heute kann ich an einem einzigen Duft einen Aprikosenbaum von einem Apfelbaum unterscheiden. Mit Liebe legte ich Herbarien an, studierte die Heilkraft von Kräutern und nahm die Welt um mich herum ganz natürlich durch eine hohe Sensibilität wahr.",
      "Die wahre Schule des Lebens öffnete sich jedoch im Jahr 1996, gerade einmal zwei Wochen nach dem Abitur. Mit 18 Jahren verkaufte ich meinen einzigen Besitz – mein Fahrrad – als erste Investition für den Weg nach Österreich. Der Plan war einfach: nur für ein Jahr gehen, Geld für das Studium verdienen und zurückkehren. Doch das Leben führte mich anders. Die ersten drei Jahre verbrachte ich in Niederösterreich und die darauffolgenden vier Jahre in Wien.",
      "Diese gesamten sieben Jahre lebte ich in Österreich ohne Aufenthaltstitel, ohne Arbeitserlaubnis und ohne Krankenversicherung. Um zu überleben, machte ich jede ehrliche Arbeit – ich putzte, arbeitete als Zimmermädchen, Küchenhilfe, Pflegerin, jobbte in Gärten, passte auf Kinder auf und sammelte sowie spülte in Diskotheken Gläser. Diese anspruchsvolle und demütige Erfahrung zwang mich zusammen mit der Grenzsituation ohne Versicherung, die absolute, bewusste Verantwortung für meine Gesundheit und mein Leben zu übernehmen. Da ich keine Ärzte aufsuchen konnte, begann ich, mich tiefgehend in der Alternativmedizin weiterzubilden und dort nach Antworten zu suchen, wo das herkömmliche System an seine Grenzen stößt.",
      "Ich durchlief Heiler-Ausbildungen, studierte Gesichts-, Zungen- und Irisdiagnose, Traditionelle Chinesische Medizin sowie Lehren aus dem alten Atlantis, Babylon und dem antiken Griechenland. Ich blickte in die tiefsten Kammern der Heilkunst weltweit – von peruanischen Curanderas über sibirische Schamaninnen bis hin zu slawischen Traditionen. Seit meinem 19. Lebensjahr lebe ich im Einklang mit den Mondphasen und Konstellationen. Alles, was mir jemals als Fakt vorgelegt wurde, hinterfragte ich mit einem großen Fragezeichen und ging kompromisslos auf den Grund der Dinge.",
      "Zugleich arbeite ich bereits seit über 20 Jahren als Dentalhygienikerin in Wien. Dadurch verknüpfte ich die klassische medizinische Anatomie mit der Energieanatomie östlicher Kulturen. Meinen Wunsch, die menschliche Welt und Kulturen zu verstehen, erfüllte ich auch durch ein abgeschlossenes Universitätsstudium der transkulturellen Kommunikation in drei Fremdsprachen in Wien. Mit tiefer Liebe zu Bewegung, Kommunikation und Atem trug ich auch die Lehre des Yoga in mir – am 14. Februar 2024, zu Beginn des chinesischen Neujahrs im Zeichen des Holzdrachen, gründete ich in Wien mein eigenes Smile Yoga, ein integriertes System, das bewusste Bewegung, Atem und muskuläre Wachheit miteinander verbindet.",
      "Meine größten Antworten kamen jedoch nicht aus Büchern, sondern aus jahrelanger, stiller Beobachtung. Meine größten Lehrer wurden Kinder. Sie waren für mich ein lebendiges Vorbild reiner menschlicher Natürlichkeit. Jahrelang beobachtete ich fasziniert ihren Atem, ihre Körperhaltung, ihre freie Bewegung ohne Verkrampfung, die natürliche Zungenarbeit und ihre Gesichtsmimik, in der keinerlei Stress zurückbleibt.",
      "Doch auch ich verlor mich auf meinem Weg eine Zeit lang in Wien und in den Ansprüchen der materiellen Welt. Ein großer Wendepunkt kam mit der Scheidung meiner Ehe im Jahr 2020. Genau damals begann ich in Wien als Sterbebegleiterin zu wirken. Mit voller innerer Gewissheit weiß und fühle ich nämlich, wer wir in Wirklichkeit sind – dass Körper, Verstand und Emotionen nur unsere Werkzeuge sind. Der Tod wurde zu meiner besten Freundin und Lehrerin. Er gibt mir den Mut, mein eigenes Leben zu leben, ohne die Erwartungen anderer zu erfüllen.",
      "Ich trat in eine Zeit bewussten Zölibats, tiefer Reinigung und Arbeit mit der eigenen Energie ein. Im Jahr 2021 folgte jedoch ein weiterer Lebensschock – nach 17 Jahren wurde ich gekündigt, weil ich die COVID-Impfung ablehnte. Ich blieb meiner Wahrheit und meinem Körper treu. Für vier Monate ging ich nach Griechenland, wo ich zur Ruhe kam und ein völlig neues Leben begann.",
      "Die Zeit ab 2020 wurde zu einem heiligen Weg der Wandlung – einem symbolischen Durchschreiten der sieben Hauptchakren und sieben endokrinen Drüsen des menschlichen Körpers. 2020 öffnete sich die Arbeit mit Beckenboden, Atem und Zunge. Der eigentliche persönliche Durchbruch ereignete sich jedoch am 1. September 2025, als ich vor den Spiegel trat und mit vollem Bewusstsein sah, dass mein Gesicht buchstäblich eingefroren war.",
      "Ich begann, das Fasziennetzwerk, das autonome Nervensystem sowie das Zusammenspiel von Muskeln, Atem und Energiefluss bis ins kleinste Detail zu studieren. So entstand meine eigene EL-Methode (Energetic Lifting). Ein wunderbares Ergebnis dieses Trainings war, dass sich aus meinem Gesicht und meinem gesamten Körper eine jahrelange Verkrampfung komplett löste – und nach neun Monaten am ganzen Kopf wieder ganz natürlich meine ursprünglichen dunkelbraunen Haare zu wachsen begannen.",
      "Ich möchte niemanden belehren oder unterrichten. Meine Absicht ist es, uns dorthin zurückzuführen, was wir einst alle ganz natürlich lebten – in den inneren körperlichen Frieden, in tiefe Regeneration im Parasympathikus und zu absoluter Gesundheit von Körper und Seele. Alles, was ich weitergebe, sage ich, weil ich es selbst erlebt, erforscht und im eigenen Körper verkörpert habe.",
    ],
    manifestoTitle: "Ein Raum für Veränderung, die von innen beginnt.",
    manifestoText:
      "Du alterst nicht. Du trägst nur Ablagerungen der Vergangenheit, unterdrückte Emotionen und Verkrampfungen in den Geweben mit dir herum.",
    methodEyebrow: "Was ist die EL-Methode",
    methodTitle: "Energetic Lifting",
    methodIntro:
      "Die EL-Methode ist ein neurosomatisches myofasziales System. Sie verbindet die bewusste Arbeit mit 75 Muskeln an Kopf und Gesicht, die Zungenposition am Gaumen, das Lösen der Kopfhautfaszie (Galea aponeurotica), die Aktivierung des Zwerchfells und tiefe Steißbein-Becken-Atmung über den Beckenboden (Pubococcygeus – Pubo). Sie ist ein Weg, Körper und Gesicht in ihren natürlichen Zustand des Seins zurückzuführen.",
    pillars: [
      {
        title: "Traumalösung im Gesicht",
        text: "Falten sind nicht nur ein Zeichen des Alters – sie sind echte Verkrampfungen in unserem Fasziensystem. Durch das Lösen von Mikroverspannungen in Muskeln und Faszien des Gesichts glätten sich Falten auf natürliche Weise, und die Stressmaske sowie jahrelange Spannung verschwinden.",
      },
      {
        title: "Traumalösung im Becken",
        text: "Wie oben, so unten – Becken und Gesicht sind miteinander verbundene Gefäße und ein gegenseitiger Spiegel. Die Atmung über den Pubo löst das untere emotionale Zentrum und befreit die gesamte Wirbelsäule, den Nacken und das Gesicht.",
      },
      {
        title: "Kontrolle über das autonome Nervensystem",
        text: "Durch bewusste Praxis übernehmen wir die Führung über unser eigenes autonomes Nervensystem. Beim Wechsel aus der Daueranspannung in den Parasympathikus tritt der Körper in einen Zustand tiefer Sicherheit ein, in dem eine tiefgreifende Gewebeerneuerung beginnt.",
      },
      {
        title: "Reversibilität des Ergrauens",
        text: "Durch die Wiederherstellung der Mikrozirkulation in der Kopfhaut und das Lösen der Faszien kehrt die Nährstoffversorgung zu den Haarwurzeln zurück, sodass wieder die ursprünglichen dunklen Haare nachwachsen können.",
      },
      {
        title: "Energiesäule & Motor des Zwerchfells",
        text: "Die Verbindung von Zunge am Gaumen und entspanntem Becken bildet eine stabile Energiesäule. Ihr Motor ist das aktive Zwerchfell – ein innerer „goldener Fallschirm“, der Energie pumpt, Organe nährt und den natürlichen Tonus des gesamten Gesichts trägt.",
      },
    ],
    offerEyebrow: "Angebot",
    offers: [
      "E-Book: Sicherheit ist die neue Schönheit",
      "Online-Kurse der EL-Methode",
      "Mini Metamorphosis Wochenend-Retreat (Slowakei)",
      "7-Tage-Metamorphosis-Retreat (Griechenland)",
      "Smile Yoga (Wien)",
      "Persönliche Beratung & Diagnostik (1:1)",
    ],
  },
} as const

export default function AboutPage() {
  const [lang, setLang] = useState<"sk" | "de">("sk")
  const t = aboutContent[lang]

  return (
    <main>
      <Header />
      <section className="px-6 pb-24 pt-36 lg:px-8 lg:pb-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-center justify-end">
            <div className="flex items-center gap-1.5 rounded-full border border-border bg-card/80 p-1 shadow-xs backdrop-blur-xs">
              <Globe className="ml-2 h-3.5 w-3.5 text-muted-foreground" />
              <button
                type="button"
                onClick={() => setLang("sk")}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${lang === "sk"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                Slovenčina
              </button>
              <button
                type="button"
                onClick={() => setLang("de")}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${lang === "de"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                Deutsch
              </button>
            </div>
          </div>

          <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-20">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
              <Image
                src="/Fotky/480785660_624497300225070_1171894858753554870_n.jpg"
                alt="Portrét Zuzany Harvalik"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.3em] text-primary">{t.eyebrow}</p>
              <h1 className="font-serif text-5xl leading-tight text-foreground md:text-7xl">ZUZANA HARVALIK</h1>
              <p className="mt-6 text-xl leading-relaxed text-foreground">{t.role}</p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{t.lead}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-primary">{t.storyEyebrow}</p>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p className="font-medium tracking-wide text-foreground">{t.storyHeading}</p>
            {t.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <blockquote className="mt-10 rounded-2xl border border-primary/20 bg-primary/5 p-6 sm:p-8">
              <p className="font-serif text-2xl leading-snug text-foreground sm:text-3xl">{t.manifestoTitle}</p>
              <p className="mt-3 text-base leading-relaxed text-foreground/85 sm:text-lg">{t.manifestoText}</p>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-primary">{t.methodEyebrow}</p>
            <h2 className="font-serif text-4xl leading-tight text-foreground md:text-6xl">{t.methodTitle}</h2>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground">{t.methodIntro}</p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {t.pillars.map((pillar, idx) => (
              <article
                key={pillar.title}
                className={`border-t border-border pt-6 ${idx === 4 ? "md:col-span-2 lg:col-span-1" : ""}`}
              >
                <h3 className="font-serif text-2xl text-foreground">{pillar.title}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-primary">{t.offerEyebrow}</p>
          <h2 className="font-serif text-4xl text-foreground md:text-6xl">ZuzanaHarvalik.com</h2>
          <div className="mt-12 grid gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
            {t.offers.map((offer) => (
              <div key={offer} className="border-b border-border py-5 text-lg text-foreground">
                {offer}
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
