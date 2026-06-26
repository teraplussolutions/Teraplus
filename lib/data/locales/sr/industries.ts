import type { IndustryContent } from "@/lib/types/content";

export const industryOverrides: Record<string, Partial<IndustryContent>> = {
  healthcare: {
    title: "Zdravstvo i biotehnologija",
    description:
      "Teraplus Solutions podržava pružaoce zdravstvene usluge, kompanije medicinskih uređaja i organizacije biotehnologije sa sigurnim, usklađenim tehnološkim rešenjima. Razumemo osetljivost podataka pacijenata i regulatorni okvir koji reguliše zdravstveni IT.",
    challenges: [
      "Zaštita podataka pacijenata uz omogućavanje pristupa kliničkom osoblju na uređajima i lokacijama",
      "Integracija elektronskih zdravstvenih kartona sa sistemima naplate, zakazivanja i laboratorija",
      "Ispunjavanje HIPAA, GDPR i regionalnih zdravstvenih propisa",
      "Modernizacija legacy sistema bez prekida kritičnih kliničkih tokova rada",
    ],
  },
  "financial-services": {
    title: "Finansijske usluge",
    description:
      "Banke, osiguravajuća društva, fintech startupi i investicione kompanije oslanjaju se na tehnologiju koja je sigurna, proverljiva i dostupna non-stop. Isporučujemo fintech rešenja sa rigoroznim bezbednosnim kontrolama i regulatornom svesti.",
    challenges: [
      "Održavanje integriteta transakcija i audit tragova u distribuiranim sistemima",
      "Balansiranje brzine inovacija sa strogim regulatornim i compliance obavezama",
      "Detekcija i sprečavanje prevare u realnom vremenu na digitalnim kanalima",
      "Migracija sa legacy core banking sistema na moderne cloud arhitekture",
    ],
  },
  "retail-ecommerce": {
    title: "Maloprodaja i e-trgovina",
    description:
      "Maloprodajci i e-trgovci trebaju tehnologiju koja pruža besprekorna iskustva kupaca, upravlja zalihama u realnom vremenu i skalira tokom vršnih perioda. Gradimo omnichannel platforme koje povezuju online i prodavničke operacije.",
    challenges: [
      "Upravljanje skokovima saobraćaja tokom promocija i sezonskih vrhunaca bez zastoja",
      "Sinhronizacija zaliha, cena i porudžbina kroz više prodajnih kanala",
      "Personalizacija iskustava kupaca uz poštovanje preferencija privatnosti",
      "Integracija payment gateway-a, shipping provajdera i marketplace platformi",
    ],
  },
  manufacturing: {
    title: "Proizvodnja i industrija",
    description:
      "Proizvodne organizacije zavise od tehnologije za optimizaciju proizvodnje, upravljanje lancem snabdevanja i održavanje standarda kvaliteta. Teraplus Solutions isporučuje industrijski softver, IoT integracije i ERP implementacije prilagođene fabričkim operacijama.",
    challenges: [
      "Povezivanje opreme u proizvodnji sa enterprise planiranjem i sistemima zaliha",
      "Praćenje kvaliteta proizvodnje i traceability kroz složene lance snabdevanja",
      "Smanjenje neplaniranih zastoja kroz prediktivno održavanje",
      "Standardizacija procesa kroz više proizvodnih objekata i regiona",
    ],
  },
  logistics: {
    title: "Logistika i lanac snabdevanja",
    description:
      "Logističke i supply chain kompanije zahtevaju vidljivost u realnom vremenu, optimizaciju ruta i besprekornu koordinaciju između skladišta, prevoznika i kupaca. Gradimo tracking platforme, alate za upravljanje skladištima i integracione slojeve.",
    challenges: [
      "End-to-end vidljivost pošiljki kroz više prevoznika i granica",
      "Optimizacija ruta i skladišnih operacija za smanjenje troškova i vremena isporuke",
      "Integracija legacy skladišnih sistema sa modernim transportation management platformama",
      "Upravljanje velikim volumenom podataka sa GPS, RFID i IoT senzora",
    ],
  },
  education: {
    title: "Obrazovanje i e-učenje",
    description:
      "Obrazovne institucije i e-learning provajderi trebaju pristupačne, angažujuće platforme za isporuku sadržaja, procenu i upravljanje studentima. Razvijamo learning management sisteme, virtuelne učionice i administrativne alate.",
    challenges: [
      "Pouzdana online iskustva učenja za različite studentske populacije",
      "Upravljanje upisima, ocenjivanjem i akreditacionim izveštavanjem kroz departmane",
      "Obezbeđivanje accessibility compliance-a za studente sa različitim potrebama",
      "Zaštita studentskih podataka u skladu sa FERPA i regionalnim zakonima o privatnosti",
    ],
  },
  "real-estate": {
    title: "Nekretnine i građevinarstvo",
    description:
      "Nekretninske firme, property manageri i građevinske kompanije imaju koristi od tehnologije koja pojednostavljuje listinge, transakcije, project management i usluge stanara. Gradimo property portale, CRM integracije i field management aplikacije.",
    challenges: [
      "Centralizacija podataka o nekretninama, dokumenata i komunikacije kroz portfolije",
      "Koordinacija građevinskih projekata sa podizvođačima, dobavljačima i inspektorima",
      "Virtualne ture i digitalni tokovi transakcija za remote kupce",
      "Integracija računovodstva, CRM i property management sistema",
    ],
  },
  hospitality: {
    title: "Ugostiteljstvo i putovanja",
    description:
      "Hoteli, turističke agencije i hospitality grupe trebaju tehnologiju koja poboljšava iskustva gostiju, upravlja rezervacijama i optimizuje operacije. Teraplus Solutions isporučuje reservation platforme, guest aplikacije i back-office automatizaciju.",
    challenges: [
      "Upravljanje rezervacijama i dostupnošću kroz OTA i direktne kanale",
      "Personalizovana iskustva gostiju pre, tokom i posle boravka",
      "Integracija property management sistema sa payment i loyalty platformama",
      "Podrška višejezičnim, viševalutnim operacijama globalno",
    ],
  },
  "professional-services": {
    title: "Profesionalne usluge",
    description:
      "Advokatske firme, konsultantske kuće, računovodstvene kancelarije i agencije trebaju tehnologiju za angažman klijenata, isporuku projekata i knowledge management. Gradimo practice management alate, klijentske portale i workflow automatizaciju.",
    challenges: [
      "Tačno praćenje naplativog vremena, project milestone-a i klijentskih deliverable-a",
      "Obezbeđivanje poverljivih klijentskih dokumenata i komunikacija",
      "Automatizacija repetitivnih administrativnih zadataka za maksimalni naplativi kapacitet",
      "Integracija document management-a sa CRM i računovodstvenim sistemima",
    ],
  },
  government: {
    title: "Vlada i javni sektor",
    description:
      "Vladine agencije i javni sektor trebaju tehnologiju koja je pristupačna, sigurna i transparentna. Isporučujemo citizenske portale, case management sisteme i modernizaciju infrastrukture u skladu sa javnim standardima.",
    challenges: [
      "Ispunjavanje accessibility, bezbednosnih i nabavnih zahteva za javne sisteme",
      "Modernizacija legacy vladinih aplikacija uz održavanje kontinuiteta usluga",
      "Omogućavanje digitalnog self-service-a za građane uz zaštitu ličnih podataka",
      "Koordinacija tehnoloških projekata kroz departmane sa različitom tehničkom zrelosti",
    ],
  },
  energy: {
    title: "Energija i komunalne usluge",
    description:
      "Proizvođači energije, komunalne kompanije i obnovljiva energija zavise od tehnologije za monitoring asset-a, naplatu kupaca i regulatorno izveštavanje. Gradimo SCADA integracije, klijentske portale i data analytics platforme.",
    challenges: [
      "Monitoring distribuiranih asset-a i infrastrukture kroz velike geografske oblasti",
      "Obrada podataka sa brojila i naplata za milione kupaca sa tačnošću",
      "Integracija obnovljivih izvora sa postojećim grid management sistemima",
      "Ispunjavanje rokova za ekološko izveštavanje i regulatorni compliance",
    ],
  },
  media: {
    title: "Mediji i zabava",
    description:
      "Medijske kompanije, streaming platforme i entertainment biznisi trebaju tehnologiju za isporuku sadržaja u velikom obimu, upravljanje pravima i angažovanje publike. Razvijamo CMS, streaming integracije i audience analytics platforme.",
    challenges: [
      "Streaming visokog kvaliteta globalnoj publici sa niskom latencijom",
      "Upravljanje digitalnim pravima, licencama i content metadata kroz platforme",
      "Monetizacija kroz pretplate, oglašavanje i pay-per-view modele",
      "Skaliranje infrastrukture za viralne content spike-ove i live događaje",
    ],
  },
  "non-profit": {
    title: "Neprofitne organizacije i NVO",
    description:
      "Neprofitne organizacije i NVO trebaju cost-effective tehnologiju koja pojačava misiju, upravlja donorima i koordinira volontere. Teraplus Solutions isporučuje donor management platforme, program tracking alate i volunteer coordination sisteme.",
    challenges: [
      "Maksimiziranje uticaja sa ograničenim tehnološkim budžetima i IT resursima",
      "Upravljanje odnosima sa donorima, kampanjama i grant reporting zahtevima",
      "Koordinacija volontera i field operacija kroz više regiona",
      "Demonstracija ishoda programa finansijerima sa transparentnim izveštavanjem",
    ],
  },
};
