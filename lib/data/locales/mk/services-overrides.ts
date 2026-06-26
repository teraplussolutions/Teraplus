import type { ServiceContent } from "@/lib/types/content";
import { defaultProcessMk } from "./process";

export const servicesOverridesMk: Record<string, Partial<ServiceContent>> = {
  "custom-software-development": {
    title: "Прилагоден развој на софтвер",
    tagline: "Прилагодени апликации изградени според начинот на кој навистина функционира вашиот бизнис.",
    description: [
      "Готов софтвер речиси никогаш не одговара на сложени работни процеси, регулативни барања или конкурентски предности. Teraplus Solutions испорачува прилагоден софтвер инженерски дизајниран специјално за вашите операции, корисници и стратегија за раст.",
      "Од внатрешни алатки и платформи насочени кон клиенти до критични enterprise системи, дизајнираме и градиме софтвер кој се интегрира чисто со вашата постоечка технолошка околина, а останува флексибилен за идни промени.",
      "Нашиот пристап кон развој го нагласува одржливата архитектура, јасната документација и мерливи деловни резултати — така што вашата инвестиција продолжува да донесува вредност и по лansiranje.",
    ],
    benefits: [
      { title: "Изграден за вашиот работен процес", description: "Сoftver oblikuvan okolu vashite procesi namesto da go prisiluvate timot da se prilagodi na ogranichenijata na generichki produkti." },
      { title: "Сkalabilna arhitektura", description: "Modularni, dobro dokumentirani codebases dizajnirani da rastat so obemot na korisnici, obhvatot na funkcii i baranjata za integracija." },
      { title: "Pobrzo vreme do vrednost", description: "Agile isporaka so iterativni izdanija vi omoguchuva da gi validirate funkcijite rano i da go ostvarite ROI porano." },
      { title: "Celosno sopstvenistvo", description: "Zadrzhuvate celosna kontrola vrz vashata intelektualna sopstvenost, code base-ot i okolinata za rasporeduvanje." },
    ],
    process: defaultProcessMk("Прилагоден развој на софтвер"),
  },

  "mobile-app-development": {
    title: "Развој на мобилни апликации",
    tagline: "Mobilni iskustva so kvalitet na native aplikacii koi angazhiraat korisnici i donesuvaat rezultati.",
    description: [
      "Mobilnite aplikacii stanaa primarni touchpoints za klienti, terenski timovi i partneri. Dizajnirame i razvivame mobilni aplikacii koi se intuitivni, performantni i usoglaseni so vashiot brend i delovni celi.",
      "Bez razlika dali vi treba produkt za potrosuvachite, enterprise mobilno reshenie ili pratechka aplikacija za postoechka platforma, nashiot tim obezbeduva end-to-end mobilen razvoj od koncept do objavuvanje vo app store.",
      "Se fokusirame na upotreblivost, offline odpornost, bezbedna obrabotka na podatoci i integracija na analitika — taka shto vashata mobilna investicija poddrzhuva merliva angazhiranost i operativna efikasnost.",
    ],
    benefits: [
      { title: "Dizajn orientiran kon korisnikot", description: "Interfejsi izraboteni preku istrazhuvanje i prototipiranje za maksimalno usvojuvanje i stopa na zavrshuvanje na zadachite." },
      { title: "Konsistentnost megu uredite", description: "Kohezivni iskustva na telefon i tablet so responsiven dizajn i platformski konvencii." },
      { title: "Bezbeden po dizajn", description: "Autentifikacija, enkripcija i bezbedna API komunikacija vgradeni od prviot sprint." },
      { title: "Spremen za app store", description: "Celosna poddrshka za podnesuvanje, revizija na usoglasenost i upravuvanje so azuriranja na glavnite app store prodavnici." },
    ],
    process: defaultProcessMk("Развој на мобилни апликации"),
  },

  "android-development": {
    title: "Android развој",
    tagline: "Robustni Android aplikacii optimizirani za najgolemata mobilna platforma vo svetot.",
    description: [
      "Android gi pokriva miliardite uredi niz svetot, shto go pravi neophoden za organizacii koi trebaat shiroka doseg niz razlichен hardver i pazari. Gradime Android aplikacii koi performiraat pouzdano na site nivoa na uredи i verzii na OS.",
      "Nashite Android specijalisti gi sledat Google Material Design nasokite, a istovremeno gi prilagoduvaat iskustvata na vashiot brend i ochekuvanjata na korisnicite. Koristime moderni Android arhitekturni komponenti za odrzhiv, testabilen kod.",
      "Od MVP do enterprise mobilni reshenija, isporachuvame Android aplikacii so push izvestuvanja, offline sinhronizacija, biometricheska autentifikacija i besprekorna backend integracija.",
    ],
    benefits: [
      { title: "Shirok pazarен doseg", description: "Pristapete do najgolemata globalna mobilna publika so aplikacii optimizirani za razlichni golemini na ekrani i mozhnosti na uredite." },
      { title: "Moderен Android stack", description: "Jetpack Compose, Kotlin coroutines i aktuelni arhitekturni obrasci za responsivni, odrzhivi aplikacii." },
      { title: "Optimizirani performansi", description: "Efikasna upotreba na memorija, brzo startuvanje i fluidni animacii duri i na uredi od sredna klasa." },
      { title: "Google Play usoglasenost", description: "Vodstvo niz politikite na Play Store, potpisuvanje, fazni rollouts i postavuvanje na crash monitoring." },
    ],
    process: defaultProcessMk("Android развој"),
  },

  "ios-development": {
    title: "iOS развој",
    tagline: "Izdelani iPhone i iPad aplikacii koi gi ispolnuvaat strogiot Apple standard.",
    description: [
      "iOS korisnicite ochekuvaat prefini, bezbedni i besprekorni mobilni iskustva. Teraplus Solutions gradи native iOS aplikacii koi gi iskoristuvaat celite mozhnosti na Apple ekosistemot, a istovremeno ja isporachuvaat pouzdanosta shto vashiot biznis ja bara.",
      "Razvivame za iPhone, iPad i Apple Watch koristejki Swift i SwiftUI, obezbeduvajkji deka aplikacijata izgleda native, performira fluidno i se integrira so platformski servisi kako Face ID, Apple Pay i push izvestuvanja.",
      "Nashiot iOS tim ja pokriva celata zivotna faza — od App Store podnesuvanje i TestFlight beta distribucija do post-launch analitika i iteracija na funkcii.",
    ],
    benefits: [
      { title: "Premium korisnichko iskustvo", description: "Native interakcii, animacii i pristapni funkcii usoglaseni so iOS dizajn standardite." },
      { title: "Integracija so ekosistemot", description: "Besprekorna vrska so HealthKit, CoreLocation, CloudKit i drugi Apple frameworks koga e potrebno." },
      { title: "Rigorozna kontrola na kvalitetot", description: "Testiranje na iOS verzii i modeli na uredi za konsistentno odnesuvanje pred objavuvanje." },
      { title: "Ekspertiza za App Store", description: "Navigacija niz review nasokite, provisioning profili i najdobri praktiki za upravuvanje so izdanija." },
    ],
    process: defaultProcessMk("iOS развој"),
  },

  "cross-platform-development": {
    title: "Cross-platform развој",
    tagline: "Edna code base, povekje platformi — bez kompromis vo kvalitetot.",
    description: [
      "Cross-platform razvojot omoguchuva pobrza isporaka i poniski troshoci za odrzhuvanje so spodeluvanje na delovnata logika i UI komponenti megu iOS, Android i web. Teraplus Solutions vi pomaga da go izberete i implementirate praviot framework za vashite produktni baranja.",
      "Gi procenuvame kompromisite megu native performansi, brzina na razvoj i dolgorochno odrzhuvanje za da preporachime React Native, Flutter ili hibridni pristapi koi odgovaraat na vashiot tim i roadmap.",
      "Nashite cross-platform proekti vkluchuvaat spodeleni API sloevi, unificirani CI/CD pipelines i platformski refinements kade native dozhivuvanjeto e najvazhno.",
    ],
    benefits: [
      { title: "Ubrzana isporaka", description: "Spodelenata code base go namaluva dupliraniot trud i ja zabrzuva time-to-market na mobilnite platformi." },
      { title: "Konsistenten brending", description: "Unificiran dizajn jazik i parity na funkcii odrzhuvani na site target platformi." },
      { title: "Ponizok vkupen troshok", description: "Eden tim i edna code base za azuriranja, popravki na bugovi i rollout na funkcii na site platformi." },
      { title: "Fleksibilna arhitektura", description: "Integracija na native moduli dostapna za performansno-kritichni ili platformski specifichni funkcii." },
    ],
    process: defaultProcessMk("Cross-platform развој"),
  },

  "website-development": {
    title: "Развој на веб-страници",
    tagline: "Profesionalni veb-stranici koi ja izgraduvaat kredibilnosta i go konvertiraat posetitelite.",
    description: [
      "Vashata veb-stranica cesto e prviot vpechatok shto potencijalnite klienti, partneri i talenti go imaat od vashata organizacija. Gradime brzi, pristapni i vizuelno privlechni veb-stranici koi jasno ja komuniciraat vashata vrednosna ponuda.",
      "Od korporativni sajtovi i landing stranici do bogati so sadrzhaj portali, nashiot web development tim ja kombinira modernata front-end inzhenerija so SEO najdobri praktiki i responsiven dizajn za sekoja golemina na ekran.",
      "Gi integrirame content management sistemi, analitika i marketing alatki — taka shto vashiot tim mozhe samostojno da azurira sadrzhaj, a da gi odrzhuva performansite i standardite za bezbednost.",
    ],
    benefits: [
      { title: "Mobile-first dizajn", description: "Responsiven layout koi obezbeduva odlichno iskustvo na telefoni, tableti i desktop uredi." },
      { title: "SEO osnova", description: "Semantichka markup, optimizirani performansi i strukturirani podatoci za poddrshka na vidливост vo prebaruvachite." },
      { title: "Lesno upravuvanje so sadrzhaj", description: "CMS integracija shto im omoguchuva na netehnichkite timovi efikasno da objavuvaat i azuriraat sadrzhaj." },
      { title: "Fokus na performansi", description: "Optimizirani resursi, caching strategii i usoglasenost so Core Web Vitals za brzo vreme na vcituvanje." },
    ],
    process: defaultProcessMk("Развој на веб-страници"),
  },

  "web-applications": {
    title: "Веб-апликации",
    tagline: "Moshni softver vo prebaruvach za slozheni delovni rabotni procesi.",
    description: [
      "Modernite veb-aplikacii se izramneti so desktop softverot vo mozhnostite, a istovremeno nudat univerzalen pristap preku sekoj prebaruvach. Razvivame bogati, interaktivni veb-aplikacii za dashboardi, portali, SaaS produkti i vnatreshni operativni alatki.",
      "Nashiot tim gradи so component-driven arhitekturi, sinhronizacija na podatoci vo realno vreme, role-based access control i skalabilni backend servisi za zahtevni delovni sluchai.",
      "Bez razlika dali go zamenувате legacy desktop softver ili lansирате nov digitalen produkt, isporachuvame veb-aplikacii koi se bezbedni, performantni i intuitivni za sekојdnevni korisnici.",
    ],
    benefits: [
      { title: "Univerzalen pristap", description: "Nema potreba od instalacija — korisnicite pristapuvaat do aplikacijata od sekoj moderен prebaruvach na sekoj ured." },
      { title: "Sorabotka vo realno vreme", description: "Live azuriranja, spodeleni rabotni prostory i sistemi za izvestuvanje koi gi sinhroniziraat timovite." },
      { title: "Bezbednost po uloga", description: "Granularni dozvoli i audit trails za zashtita na chuvstvitelni podatoci i usoglasenost." },
      { title: "Kontinuiranо rasporeduvanje", description: "Cloud-native delivery pipelines za chестi, niskorizichni azuriranja bez narusuvanje na korisnicite." },
    ],
    process: defaultProcessMk("Веб-апликации"),
  },

  "saas-development": {
    title: "SaaS развој",
    tagline: "Softverski platformi spremni za pretplata, izgraденi da rastat so vashata korisnichka baza.",
    description: [
      "Software as a Service bara multi-tenant arhitektura, billing integracija, onboarding flows i operativni alatki od prviot den. Teraplus Solutions e specijaliziran za gradenje SaaS produkti spremni za komercijalno lansiranje i odржлив rast.",
      "Arhitektirame tenant izolacija, merenje na upotreba, upravuvanje so pretplati i admin dashboardi paralelno so osnovnite produktni funkcii od koi zavisat vashite klienti.",
      "Od MVP validacija do enterprise nivo na funkcii, vi pomagame da lansирате pouzdani, monetizirlivi platformi.",
    ],
    benefits: [
      { title: "Multi-tenant arhitektura", description: "Bezbedni, izolirani okolini za sekoj klient so efikasno iskoristuvanje na resursite." },
      { title: "Billing integracija", description: "Stripe, Paddle ili prilagodeni billing workflows so nivoa na pretplata, probni periodi i fakturiranje." },
      { title: "Onboarding i zadrzhuvanje", description: "Vodeni setup flows, vo-ap vodstvo i analitika za namaluvanje na churn i ubrzuvanje na aktivacija." },
      { title: "Operativni dashboardi", description: "Admin alatki za upravuvanje so korisnici, monitoring na zdravjeto na sistemot i support workflows." },
    ],
    process: defaultProcessMk("SaaS развој"),
  },

  "cloud-solutions": {
    title: "Cloud решенија",
    tagline: "Skalabilna, otporna cloud infrastruktura prilagodena na vashite workloads.",
    description: [
      "Cloud computing ja transformira nachinot na koj organizaciite rasporeduvaat, skaliraat i upravuvaat so tehnologija. Dizajnirame i implementirame cloud reshenija na AWS, Azure i Google Cloud koi balansiraat performansi, troshok i operativna ednostavnost.",
      "Nashite cloud servisi vkluchuvaat planiranje na migracija, infrastructure as code, serverless arhitekturi i konfiguracija na managed servisi za namaluvanje na operativniot overhead.",
      "Vi pomagame da odite ponadel od lift-and-shift migraciite kon cloud-native dizajni koi otkluchuvaat elastichnost, globalen doseg i podobrena disaster recovery.",
    ],
    benefits: [
      { title: "Elastichna skalabilnost", description: "Auto-scaling infrastruktura shto se prilagoduva na skokovi vo soobrakajot bez racna intervencija." },
      { title: "Optimizacija na troshoci", description: "Pravilno dimenzionirani resursi, rezervirani instanci i monitoring za kontrola na cloud trosokot." },
      { title: "Visoka dostapnost", description: "Multi-region deployments, load balancing i failover strategii za delovna kontinuitet." },
      { title: "Infrastructure as Code", description: "Povtorlivi, verzionirani okolini za konsistentna staging i production parity." },
    ],
    process: defaultProcessMk("Cloud решенија"),
  },

  "digital-transformation": {
    title: "Digitalna transformacija",
    tagline: "Modernizirajte gi operaciite, kulturata i tehnologijata za digitalno-prvата idnina.",
    description: [
      "Digitalnata transformacija odи ponadel od usvojuvanje na tehnologija — ja reimaginira nachinot na koj vashata organizacija ja isporachuva vrednosta do klientite i funkcionira vnatreshno. Teraplus Solutions partnerira so rakovodni timovi za definiranje i izvrshuvanje na transformacioni roadmaps.",
      "Ja procenuvame momentalnata sostojba na procesite, identifikuvame mozhnosti za avtomatizacija, gi prioritizirame inicijativite po vlijanie i gi implementirame platformite i workflows koi omoguchuvaat odржлива promena.",
      "Nashiot holistichki pristap gi usoglasuva lujdite, procesite i tehnologijata — taka shto transformacionite inicijativi donesuvaat merlivi podobruvanja vo efikasnost, korisnichko iskustvo i konkurentska pozicija.",
    ],
    benefits: [
      { title: "Strategisko roadmap planiranje", description: "Prioritizirani inicijativi so jasni premini, budzheti i ochekuvani delovni ishodi." },
      { title: "Modernizacija na procesite", description: "Eliminacija na racni tesak mesta preku avtomatizacija, integracija i redizajnirani workflows." },
      { title: "Omoguchuvanje na promenata", description: "Obuka, dokumentacija i komunikacija so zainteresirani strani za poddrshka na organizaciono usvojuvanje." },
      { title: "Merliv ROI", description: "KPI ramki i reporting dashboardi za sledenje na napredokot na transformacijata vo vreme." },
    ],
    process: defaultProcessMk("Digitalna transformacija"),
  },
};
