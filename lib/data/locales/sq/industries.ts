import type { IndustryContent } from "@/lib/types/content";

export const industryOverrides: Record<string, Partial<IndustryContent>> = {
  healthcare: {
    title: "Shëndetësia & Shkencat e Jetës",
    description:
      "Teraplus Solutions mbështet ofruesit e kujdesit shëndetësor, kompanitë e pajisjeve mjekësore dhe organizatat e shkencave të jetës me zgjidhje teknologjike të sigurta dhe të përputhshme. Kuptojmë ndjeshmërinë e të dhënave të pacientëve dhe peizazhin rregullator që qeveris IT-në shëndetësore.",
    challenges: [
      "Mbrojtja e të dhënave të pacientëve ndërsa lejohet aksesi i stafit klinik në pajisje dhe lokacione",
      "Integrimi i regjistrave elektronikë shëndetësorë me sistemet e faturimit, planifikimit dhe laboratorit",
      "Përmbushja e kërkesave HIPAA, GDPR dhe rregullatore shëndetësore rajonale",
      "Modernizimi i sistemeve legacy pa ndërprerë rrjedhat kritike të kujdesit",
    ],
  },
  "financial-services": {
    title: "Shërbimet Financiare",
    description:
      "Bankat, kompanitë e sigurimeve, startup-et fintech dhe kompanitë e investimeve mbështeten në teknologji të sigurt, të auditueshme dhe të disponueshme 24/7. Dorëzojmë zgjidhje fintech me kontrolle rigoroze sigurie dhe ndërgjegjësim rregullator.",
    challenges: [
      "Ruajtja e integritetit të transaksioneve dhe audit trails në sisteme të shpërndara",
      "Balancimi i shpejtësisë së inovacionit me detyrimet strikte rregullatore dhe të përputhshmërisë",
      "Zbulimi dhe parandalimi i mashtrimit në kohë reale në kanale dixhitale",
      "Migrimi nga sistemet legacy core banking në arkitektura moderne cloud",
    ],
  },
  "retail-ecommerce": {
    title: "Retail & E-Commerce",
    description:
      "Retailerët dhe bizneset e-commerce kanë nevojë për teknologji që ofron përvoja të qetë për klientët, menaxhon inventarin në kohë reale dhe shkallëzohet gjatë kërkesës së lartë. Ndërtojmë platforma omnichannel që lidhin operacionet online dhe në dyqan.",
    challenges: [
      "Menaxhimi i pikave të trafikut gjatë promocioneve dhe sezoneve pa ndërprerje",
      "Sinkronizimi i inventarit, çmimeve dhe porosive në kanale të shumta shitjeje",
      "Personalizimi i përvojave të klientëve duke respektuar preferencat e privatësisë",
      "Integrimi i gateway-eve të pagesave, ofruesve të transportit dhe platformave marketplace",
    ],
  },
  manufacturing: {
    title: "Prodhimi & Industrial",
    description:
      "Organizatat prodhuese mbështeten në teknologji për të optimizuar prodhimin, menaxhuar zinxhirin e furnizimit dhe mbajtur standardet e cilësisë. Teraplus Solutions dorëzon softuer industrial, integrime IoT dhe implementime ERP të përshtatura për operacionet fabrikë.",
    challenges: [
      "Lidhja e pajisjeve të shop floor me sistemet e planifikimit enterprise dhe inventarit",
      "Gjurmimi i cilësisë së prodhimit dhe traceability në zinxhirë kompleks furnizimi",
      "Reduktimi i ndërprerjeve të paplanifikuara përmes mirëmbajtjes parashikuese",
      "Standardizimi i proceseve në objekte dhe rajone të shumta prodhimi",
    ],
  },
  logistics: {
    title: "Logjistika & Zinxhiri i Furnizimit",
    description:
      "Kompanitë e logjistikës dhe zinxhirit të furnizimit kërkojnë visibility në kohë reale, optimizim rrugësh dhe koordinim të qetë midis magazinave, transportuesve dhe klientëve. Ndërtojmë platforma tracking, mjete menaxhimi magazinash dhe shtresa integrimi.",
    challenges: [
      "Visibility end-to-end e dërgesave në transportues dhe kufij të shumtë",
      "Optimizimi i rrugëve dhe operacioneve të magazinës për të reduktuar kostot dhe kohët e dorëzimit",
      "Integrimi i sistemeve legacy të magazinës me platforma moderne menaxhimi transporti",
      "Menaxhimi i stream-eve të volumit të lartë të të dhënave nga GPS, RFID dhe sensorë IoT",
    ],
  },
  education: {
    title: "Edukimi & E-Learning",
    description:
      "Institucionet arsimore dhe ofruesit e e-learning kanë nevojë për platforma të aksesueshme dhe tërheqëse për dorëzimin e përmbajtjes, vlerësimin dhe menaxhimin e studentëve. Zhvillojmë sisteme menaxhimi mësimor, klasa virtuale dhe mjete administrative.",
    challenges: [
      "Dorëzimi i përvojave të besueshme online për popullata të ndryshme studentësh",
      "Menaxhimi i regjistrimit, notimit dhe raportimit të akreditimit në departamente",
      "Sigurimi i përputhshmërisë së aksesueshmërisë për studentë me nevoja të ndryshme",
      "Mbrojtja e të dhënave të studentëve sipas FERPA dhe ligjeve rajonale të privatësisë",
    ],
  },
  "real-estate": {
    title: "Pasuri të Paluajtshme & Ndërtim",
    description:
      "Firmat e pasurive të paluajtshme, menaxherët e pronave dhe kompanitë e ndërtimit përfitojnë nga teknologjia që thjeshton listimet, transaksionet, menaxhimin e projekteve dhe shërbimet e qiramarrësve. Ndërtojmë portale pronash, integrime CRM dhe aplikacione menaxhimi fushor.",
    challenges: [
      "Centralizimi i të dhënave, dokumenteve dhe komunikimit të pronave në portofol",
      "Koordinimi i projekteve ndërtimore me nënkontraktorë, furnizues dhe inspektorë",
      "Ture virtuale dhe rrjedha transaksionesh dixhitale për blerësit remote",
      "Integrimi i sistemeve të kontabilitetit, CRM dhe menaxhimit të pronave",
    ],
  },
  hospitality: {
    title: "Mikpritja & Udhëtimi",
    description:
      "Hotelet, agjencitë e udhëtimit dhe grupet e mikpritjes kanë nevojë për teknologji që përmirëson përvojat e mysafirëve, menaxhon rezervimet dhe optimizon operacionet. Teraplus Solutions dorëzon platforma rezervimi, aplikacione mysafirësh dhe automatizim back-office.",
    challenges: [
      "Menaxhimi i rezervimeve dhe disponueshmërisë në OTA dhe kanale direkte",
      "Përvoja të personalizuara mysafirësh para, gjatë dhe pas qëndrimit",
      "Integrimi i sistemeve menaxhimi pronash me platforma pagese dhe besnikërie",
      "Mbështetja e operacioneve shumëgjuhëshe dhe shumëmonedhore globalisht",
    ],
  },
  "professional-services": {
    title: "Shërbime Profesionale",
    description:
      "Firmat e avokatisë, konsulencës, kontabilitetit dhe agjencitë kërkojnë teknologji që mbështet angazhimin me klientët, dorëzimin e projekteve dhe menaxhimin e njohurive. Ndërtojmë mjete menaxhimi praktike, portale klientësh dhe automatizim workflow.",
    challenges: [
      "Gjurmimi i saktë i kohës së faturueshme, milestone-ve të projektit dhe dorëzimeve",
      "Sigurimi i dokumenteve dhe komunikimeve konfidenciale të klientëve",
      "Automatizimi i detyrave administrative të përsëritura për kapacitet maksimal të faturueshëm",
      "Integrimi i menaxhimit të dokumenteve me CRM dhe sisteme kontabiliteti",
    ],
  },
  government: {
    title: "Qeveria & Sektori Publik",
    description:
      "Agjencitë qeveritare dhe organizatat e sektorit publik kanë nevojë për teknologji të aksesueshme, të sigurt dhe transparente. Dorëzojmë portale qytetarësh, sisteme menaxhimi çështjesh dhe modernizim infrastrukture sipas standardeve publike.",
    challenges: [
      "Përmbushja e kërkesave të aksesueshmërisë, sigurisë dhe prokurimit për sisteme publike",
      "Modernizimi i aplikacioneve legacy qeveritare duke ruajtur vazhdimësinë e shërbimit",
      "Aktivizimi i self-service dixhital për qytetarët duke mbrojtur të dhënat personale",
      "Koordinimi i projekteve teknologjike në departamente me maturi teknike të ndryshme",
    ],
  },
  energy: {
    title: "Energjia & Shërbimet Publike",
    description:
      "Prodhuesit e energjisë, kompanitë e shërbimeve publike dhe ato të energjisë së rinovueshme mbështeten në teknologji për monitorimin e asset-eve, faturimin e klientëve dhe raportimin rregullator. Ndërtojmë integrime SCADA, portale klientësh dhe platforma analitike.",
    challenges: [
      "Monitorimi i asset-eve dhe infrastrukturës të shpërndara në zona të gjera gjeografike",
      "Përpunimi i të dhënave të matësit dhe faturimi për miliona klientë me saktësi",
      "Integrimi i burimeve të rinovueshme me sistemet ekzistuese menaxhimi grid",
      "Përmbushja e afateve të raportimit mjedisor dhe përputhshmërisë rregullatore",
    ],
  },
  media: {
    title: "Media & Argëtim",
    description:
      "Kompanitë media, platformat streaming dhe bizneset e argëtimit kanë nevojë për teknologji që dorëzon përmbajtje në shkallë, menaxhon të drejtat dhe angazhon audiencat. Zhvillojmë CMS, integrime streaming dhe platforma analitike audiencash.",
    challenges: [
      "Dorëzimi i streaming me cilësi të lartë për audienca globale me latency të ulët",
      "Menaxhimi i të drejtave dixhitale, licencave dhe metadata të përmbajtjes",
      "Monetizimi përmes abonimeve, reklamave dhe modeleve pay-per-view",
      "Shkallëzimi i infrastrukturës për pikë trafiku virale dhe evente live",
    ],
  },
  "non-profit": {
    title: "Jo-Fitimprurëse & OJQ",
    description:
      "Organizatat jo-fitimprurëse dhe OJQ-të kanë nevojë për teknologji cost-effective që amplifikon misionin, menaxhon donorët dhe koordinon vullnetarët. Teraplus Solutions dorëzon platforma menaxhimi donorësh, mjete gjurmimi programi dhe sisteme koordinimi vullnetarësh.",
    challenges: [
      "Maksimizimi i impaktit me buxhete të kufizuara teknologjike dhe burime IT",
      "Menaxhimi i marrëdhënieve me donorët, fushatave dhe kërkesave të raportimit grant",
      "Koordinimi i vullnetarëve dhe operacioneve fushore në rajone të shumta",
      "Demonstrimi i rezultateve të programit te financuesit me raportim transparent",
    ],
  },
};
