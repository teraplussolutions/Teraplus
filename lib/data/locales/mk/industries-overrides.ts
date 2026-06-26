import type { IndustryContent } from "@/lib/types/content";

export const industriesOverridesMk: Record<string, Partial<IndustryContent>> = {
  healthcare: {
    title: "Здравство и life sciences",
    description:
      "Teraplus Solutions gi poddrzhuva zdravstvenite ustanovi, kompanii za medicinski uredi i life sciences organizacii so bezbedni, usoglaseni tehnoloshki reshenija. Go razbiramе chuvstvitelnosta na pacientskite podatoci i regulativniot pejazh shto go regulira healthcare IT.",
    challenges: [
      "Zashtita na pacientski podatoci pri istovremen pristap na klinichki personal niz uredi i lokacii",
      "Integracija na elektronski zdravstveni karti so fakturiranje, zakazuvanje i laboratoriski sistemi",
      "Ispolnuvanje na HIPAA, GDPR i regionalni healthcare compliance baranja",
      "Modernizacija na legacy sistemi bez narusuvanje na kriticni nega workflows",
    ],
  },
  "financial-services": {
    title: "Finansiski servisi",
    description:
      "Bankite, osiguritelnite kompanii, fintech startupi i investicioni kompanii se oslanuvaat na tehnologija shto e bezbedna, revizibilna i dostapna 24/7. Isporachuvame fintech reshenija so rigorozni security kontroli i regulativna svest.",
    challenges: [
      "Odrzhuvanje integritet na transakcii i audit trails niz distribuirani sistemi",
      "Balansiranje brzina na innovacii so strogi regulativni i compliance obvrski",
      "Otkrivanje i sprecuvanje izmama vo realno vreme niz digitalni kanali",
      "Migracija od legacy core banking sistemi kon moderni cloud arhitekturi",
    ],
  },
  "retail-ecommerce": {
    title: "Maloprodazhba i e-commerce",
    description:
      "Trgovcite i e-commerce biznisite trebaat tehnologija shto obezbeduva besprekorno korisnichko iskustvo, upravuva so inventar vo realno vreme i skalira vo peak demand. Gradime omnichannel platformi koi gi povrzuvaat online i in-store operaciite.",
    challenges: [
      "Sprovetuvanje soobrakajni skokovi vo promocii i sezonski vrvovi bez downtime",
      "Sinhronizacija na inventar, ceni i narachki niz povekje prodazhni kanali",
      "Personalizacija na korisnichko iskustvo pri pochituvanje privacy preferencii",
      "Integracija so payment gateways, shipping providers i marketplace platformi",
    ],
  },
  manufacturing: {
    title: "Proizvodstvo i industrija",
    description:
      "Proizvodstvenite organizacii zavisat od tehnologija za optimizacija na proizvodstvo, upravuvanje so supply chain i odrzhuvanje kvalitetni standardi. Teraplus Solutions isporachuva industrijski softver, IoT integracii i ERP implementacii prilagodeni na fabrichki operacii.",
    challenges: [
      "Povrzuvanje opremata na proizvodna linija so enterprise planning i inventar sistemi",
      "Sledenje kvalitet na proizvodstvo i traceability niz slozheni supply chains",
      "Namaluvanje neplaniran downtime preku predictive maintenance mozhnosti",
      "Standardizacija procesi niz povekje proizvodni objekti i regioni",
    ],
  },
  logistics: {
    title: "Logistika i supply chain",
    description:
      "Logistichkite i supply chain kompanii baraat vidливost vo realno vreme, optimizacija ruti i besprekorna koordinacija megu magacini, prevoznici i klienti. Gradime tracking platformi, warehouse management alatki i integration sloevi za logistichki operacii.",
    challenges: [
      "End-to-end vidливost na ispratki niz povekje prevoznici i granici",
      "Optimizacija ruti i magacinski operacii za namaluvanje troshok i vreme na isporaka",
      "Integracija legacy warehouse sistemi so moderni transportation management platformi",
      "Upravuvanje so golem obem podatoci od GPS, RFID i IoT senzori",
    ],
  },
  education: {
    title: "Obrazovanie i e-learning",
    description:
      "Obrazovnite ustanovi i e-learning provajderi trebaat pristapni, angazhirachki platformi za isporaka sadrzhaj, ocenuvanje i upravuvanje so studenti. Razvivame learning management sistemi, virtualni uchebni prostory i administrativni alatki za obrazovniot sektor.",
    challenges: [
      "Isporaka pouzdani online uchebni iskustva za raznolika studentska populacija",
      "Upravuvanje upis, ocenuvanje i accreditation izvestuvanje niz oddelenija",
      "Osiguruvanje pristapna usoglasenost za studenti so razlichni potrebi",
      "Zashtita studentski podatoci vo sklad so FERPA i regionalni privacy zakoni",
    ],
  },
  "real-estate": {
    title: "Nedvizhnosti i gradеzhništvo",
    description:
      "Real estate firmi, property manageri i graditeli im koristat od tehnologija shto ja streamlinira ponudata, transakciite, project management i tenant servisi. Gradime property portali, CRM integracii i field management aplikacii.",
    challenges: [
      "Centralizacija property podatoci, dokumenti i komunikacija niz portfolii",
      "Koordinacija graditelni proekti so sub-contractori, dobavuvachi i inspektori",
      "Virtual tours i digitalni transakciski workflows za remote kupuvachi",
      "Integracija accounting, CRM i property management sistemi",
    ],
  },
  hospitality: {
    title: "Ugostitelstvo i patuvanja",
    description:
      "Hotelite, turistichkite agencii i hospitality grupite trebaat tehnologija shto go podobruva gostinskoto iskustvo, upravuva so rezervacii i gi optimizira operaciite. Teraplus Solutions isporachuva reservation platformi, guest aplikacii i back-office avtomatizacija za hospitality industrija.",
    challenges: [
      "Upravuvanje rezervacii i dostapnost niz online travel agencii i direktni kanali",
      "Personalizirano gostinsko iskustvo pred, za vreme i po prestojot",
      "Integracija property management sistemi so payment i loyalty platformi",
      "Poddrshka za multilingual, multi-currency operacii niz globalni lokacii",
    ],
  },
  "professional-services": {
    title: "Profesionalni servisi",
    description:
      "Pravni firmi, konsultantski kancelarii, accounting praktiki i agencii baraat tehnologija shto poddrzhuva client engagement, isporaka proekti i knowledge management. Gradime practice management alatki, client portali i workflow avtomatizacija.",
    challenges: [
      "Precizno sledenje billable time, project milestones i client deliverables",
      "Zashtita na doverlivi client dokumenti i komunikacija",
      "Avtomatizacija povtorlivi administrativni zadachi za maksimiziranje billable kapacitet",
      "Integracija document management so CRM i accounting sistemi",
    ],
  },
  government: {
    title: "Vlada i javен sektor",
    description:
      "Vladinite agencii i javniot sektor trebaat tehnologija shto e pristapna, bezbedna i transparentna. Isporachuvame citizen portali, case management sistemi i infrastructure modernizacija usoglasena so javni standardi.",
    challenges: [
      "Ispolnuvanje pristapni, bezbednosni i nabavni baranja za javni sistemi",
      "Modernizacija legacy vladini aplikacii pri odrzhuvanje kontinuitet na servisi",
      "Omoguchuvanje digital self-service za grajanite pri zashtita licheni podatoci",
      "Koordinacija tehnoloshki proekti niz oddelenija so razlichna tehnicheska zrelost",
    ],
  },
  energy: {
    title: "Energija i komunalni uslugi",
    description:
      "Proizvoditelite na energija, komunalnite kompanii i obnovlivi energija firmi zavisat od tehnologija za monitoring na imoti, customer billing i regulativno izvestuvanje. Gradime SCADA integracii, customer portali i data analytics platformi.",
    challenges: [
      "Monitoring distribuirani imoti i infrastruktura niz golemi geografski oblasti",
      "Obrabotka podatoci od brojila i fakturiranje za milioni klienti precizno",
      "Integracija obnovlivi izvori energija so postoechki grid management sistemi",
      "Ispolnuvanje environmental izvestuvanje i regulativni rokovi",
    ],
  },
  media: {
    title: "Media i zabava",
    description:
      "Media kompanii, streaming platformi i entertainment biznisi trebaat tehnologija shto isporachuva sadrzhaj vo skala, upravuva so prava i angazhira publika. Razvivame content management sistemi, streaming integracii i audience analytics platformi.",
    challenges: [
      "Isporaka visokokvalitetno streaming iskustvo globalna publika so niska latency",
      "Upravuvanje digital rights, licensing i content metadata niz platformi",
      "Monetizacija sadrzhaj preku pretplati, reklami i pay-per-view modeli",
      "Skaliranje infrastruktura za viral content skokovi i live nastani",
    ],
  },
  "non-profit": {
    title: "Neprofitni organizacii i NGOs",
    description:
      "Neprofitnite organizacii i NGOs trebaat cost-effective tehnologija shto ja zgolemuva nivnata misija, upravuva so donatori i koordinira volonteri. Teraplus Solutions isporachuva donor management platformi, program tracking alatki i volunteer coordination sistemi.",
    challenges: [
      "Maksimiziranje vlijanie so ogranichen tehnoloshki budzhet i vnatresni IT resursi",
      "Upravuvanje odnosi so donatori, kampanii i grant izvestuvanje baranja",
      "Koordinacija volonteri i terenski operacii niz povekje regioni",
      "Demonstriranje programski ishodi pred funders so transparentno izvestuvanje",
    ],
  },
};
