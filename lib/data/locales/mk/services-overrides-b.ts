import type { ServiceContent } from "@/lib/types/content";
import { defaultProcessMk } from "./process";

export const servicesOverridesMkB: Record<string, Partial<ServiceContent>> = {
  "it-consultancy": {
    title: "IT консултантски услуги",
    tagline: "Експертско водство за усогласување на технолошките инвестиции со деловните цели.",
    description: [
      "Технолошките одлуки носат долгорочни импликации за трошок, агилност и ризик. Нашите IT консултантски услуги обезbedуваat nezavisni, vendor-neutral совети за информирани одлуки за архитектура, добавувачи и модели на испорака.",
      "Спроведуваме технолошки проценки, развиваме IT стратегии, проценуваме build-versus-buy одлуки и поддржуваме набавни процеси со техничка due diligence.",
      "Без разлика дали брzo растете, консолидирате системи или се подготвувате за compliance revizii, нашите консултанти носат практично искуство низ индустрии и technology stacks.",
    ],
    benefits: [
      { title: "Vendor-neutral совети", description: "Препораки засновани на вашите барања, а не на vendor incentives или reseller договори." },
      { title: "Намалување на ризик", description: "Рано идентификување на технички долг, безbedностни празнини и ограничувања на skalabilnost." },
      { title: "Јасност на трошоците", description: "Транспарентна total cost of ownership анализа за предложените технолошки инвестиции." },
      { title: "Усогласување со раководството", description: "Јасна комуникација на технички концепти за информирано одлучување на раководството." },
    ],
    process: defaultProcessMk("IT консултантски услуги"),
  },

  "technology-advisory": {
    title: "Технолошки совети",
    tagline: "Напредно технолошко водство за стратешки одлучувачи.",
    description: [
      "Технолошките пејзажи брzo еволуираат. Нашите technology advisory услуги им помагаат на executives и product лидери да ги разберат emerging trends, да проценат нови platformи и да планираат инвестиции кои ја одржуваат конкурентската предност.",
      "Обезbedувame board-level briefings, technology radar проценки, innovation workshops и proof-of-concept развој за de-risking на истражување на нови можности.",
      "Advisory ангажманите се прилагодени на вашиот индустриски контекст, регулативна околина и организациска зрелост — delivering actionable insight наместо generички trend извештаи.",
    ],
    benefits: [
      { title: "Анализа на трендови", description: "Курирана проценка на релевантни технологии вклучувајќи AI, cloud и integration platformи." },
      { title: "Proof of Concept", description: "Брzi прототипи за валидација на изводливост пред целосна инвестиција." },
      { title: "Приоритизација на инвестиции", description: "Рамки за рангирање на иницијативи по стратешка вредност, ризик и ресурси." },
      { title: "Executive briefings", description: "Concise, business-focused презентации за раководство и board stakeholders." },
    ],
    process: defaultProcessMk("Технолошки совети"),
  },

  "business-automation": {
    title: "Деловна автоматизација",
    tagline: "Елиминирајте повторлива работа и ubrzajte gi operaciite so inteligentna avtomatizacija.",
    description: [
      "Rachnite procesi ja istrosuvaat produktivnosta, vnesuvaat greshki i ja ogranicuvaat skalabilnosta. Teraplus Solutions dizajnira i implementira reshenija za delovna avtomatizacija koi gi povrzuvaat sistemite, orkestriraat workflows i gi osloboduvaat timovite za visokovredna rabota.",
      "Avtomatizirame obrabotka na dokumenti, approval chains, sinhronizacija na podatoci, izvestuvanje i komunikacija so klienti — koristejki kombinacija od custom integracii, RPA i workflow engines.",
      "Sekoja avtomatizaciona inicijativa zapochнуva so mapiranje na procesite i ROI analiza za da se osigura deka investiciite se nasochuvaat kon mozhnostite so najgolem vlijanie.",
    ],
    benefits: [
      { title: "Namalен racен trud", description: "Avtomatizirani prefrlanja i vnesuvanje podatoci koi sneguvaat chasovi povtorliva rabota sekoja nedela." },
      { title: "Pomalku greshki", description: "Konsistentna, pravilo-bazirana obrabotka shto gi eliminira chelovechkite greshki vo rutinskite zadachi." },
      { title: "Pobrzi ciklusi", description: "Ubrzani odobruvanja, fakturiranje, onboarding i isporaka preku streamlinirani workflows." },
      { title: "Audit vidливост", description: "Celosni logovi na avtomatizirani akcii za compliance izvestuvanje i podobruvanje na procesite." },
    ],
    process: defaultProcessMk("Деловна автоматизација"),
  },

  "erp-solutions": {
    title: "ERP решенија",
    tagline: "Unificiran enterprise resource planning za finansii, operacii i supply chain.",
    description: [
      "ERP sistemite ja centraliziraat kriticnata delovna funkcionalnost — od accounting i inventar do proizvodstvo i human resources. Im pomagame na organizaciite da izberat, implementiraat, prilagodat i integriraat ERP platformi.",
      "Nashite ERP servisi pokrivaat analiza na baranjata, data migration, konfiguracija na moduli, obuka na korisnici i ongoing optimizacija za da se osigura deka sistemot ja poddrzhuva vashata operativna model.",
      "Bez razlika dali deploy-uvate nov ERP ili modernizirate legacy instalacija, go minimizirame narusuvanjeto pri maksimalno usvojuvanje niz oddelenijata.",
    ],
    benefits: [
      { title: "Unificirani podatoci", description: "Eden izvor na istina niz finansii, inventar, nabavka i operacii." },
      { title: "Standardizacija na procesite", description: "Konsistentni workflows i izvestuvanje niz oddelenija i delovni edinici." },
      { title: "Regulativna usoglasenost", description: "Vgradeni kontroli, audit trails i izvestuvanje za finansiski i industriski regulativi." },
      { title: "Spremен за integracija", description: "Vrski so CRM, e-commerce, warehouse i third-party sistemi preku API." },
    ],
    process: defaultProcessMk("ERP решенија"),
  },

  "crm-solutions": {
    title: "CRM решенија",
    tagline: "Platformi za odnosi so klienti koi ja potтикнуваат prodazhbata, servisot i zadrzhuvanjeto.",
    description: [
      "CRM sistemite se gradbata na prodazhni pipelines, marketing kampanii i support operacii. Teraplus Solutions implementira i prilagoduva CRM platformi usoglaseni so vashiot customer lifecycle.",
      "Konfigurirame lead management, opportunity tracking, customer segmentation, email avtomatizacija i service desk workflows — integrirani so postoechkite marketing, billing i komunikacioni alatki.",
      "Nashite CRM proekti ja naglasuvaat adopcijata na korisnicite preku intuitivna konfiguracija, role-based dashboardi i obuchni programi prilagodeni na prodazhni i support timovi.",
    ],
    benefits: [
      { title: "Vidливост na pipeline", description: "Dashboardi vo realno vreme so fazi na deal, prognozi i metriki za performansi na timot." },
      { title: "Avtomatiziran follow-up", description: "Triggered emails, dodeluvanje zadachi i potsetnici koi gi odrzhuvaat lead-ovite angazhirani." },
      { title: "360-stepen pogled na klientot", description: "Konsolidirana istorija na interakcii, kupuvanja i support tiketi vo eden profil." },
      { title: "Usoglasenost so marketing", description: "Integracija so email platformi, ad tracking i alatki za campaign analitika." },
    ],
    process: defaultProcessMk("CRM решенија"),
  },

  "ai-integration": {
    title: "AI интеграција",
    tagline: "Praktichna vestacka inteligencija vgradena vo vashite produkti i workflows.",
    description: [
      "Vestackata inteligencija ja transformira nachinot na koj organizaciite analiziraat podatoci, im serviraat na klientite i avtomatiziraat odluki. Integrirame AI mozhnosti — od large language models do predictive analytics — vo postoechki sistemi i novi produkti.",
      "Nashite AI integracioni servisi vkluchuvaat identifikacija na use cases, izbor na model, dizajn na data pipeline, API integracija, guardrails za responsible AI i monitoring za tachnost i drift.",
      "Se fokusirame na praktichni, production-ready AI implementacii koi donesuvaat merliva delovna vrednost namesto eksperimentalni prototipovi.",
    ],
    benefits: [
      { title: "Inteligentna avtomatizacija", description: "AI-powered obrabotka na dokumenti, klasifikacija i decision support za slozheni zadachi." },
      { title: "Podobreno korisnichko iskustvo", description: "Konverzacioni interfejsi, personalizirani preporaki i smart search mozhnosti." },
      { title: "Insights od podatoci", description: "Predictive modeli i analitika koi gi otkrivaat trendovite i anomalijite vo operativnite podatoci." },
      { title: "Responsible AI praktiki", description: "Guardrails, chelovechki nadzor i merki za transparentnost za bezbedno AI deploy-uvanje." },
    ],
    process: defaultProcessMk("AI интеграција"),
  },

  "api-development": {
    title: "API развој",
    tagline: "Robustni, dobro dokumentirani API koi gi povrzuvaat vashite sistemi i partneri.",
    description: [
      "API se connective tissue na modernite softverski ekosistemi. Dizajnirame i razvivame RESTful i GraphQL API koi omoguchuvaat bezbedna, efikasna razmena na podatoci megu aplikacii, partneri i uredi.",
      "Nashiot API razvoj vkluchuva autentifikacija, rate limiting, versioning strategii, celosna dokumentacija i developer portali za poddrshka na vnatreshni i nadvoreshni potrosuvachi.",
      "Modernizirame i legacy integracii so obvivanje na postoechkite sistemi vo chist API sloj — omoguchuvajkji postepena migracija bez destruktivni rewrites.",
    ],
    benefits: [
      { title: "Besprekorna integracija", description: "Standardizirani endpoints koi ja olesnuvaat vrskata megu vnatreshni i third-party sistemi." },
      { title: "Developer experience", description: "Jasna dokumentacija, SDK i sandbox okolini koi ja ubrzuvaat partner onboarding." },
      { title: "Bezbednost na prvо mesto", description: "OAuth 2.0, API keys, enkripcija i input validacija za zashtita na chuvstvitelna razmena na podatoci." },
      { title: "Performansi vo skala", description: "Caching, paginacija i efikасен query dizajn za visok throughput API potrosuvanje." },
    ],
    process: defaultProcessMk("API развој"),
  },

  "database-design": {
    title: "Дизајн на бази на податоци",
    tagline: "Pouzdana data arhitektura shto poddrzhuva performansi, integritet i rast.",
    description: [
      "Podatocite se eden od vashite najvredni resursi. Teraplus Solutions dizajnira database schemas, migration strategii i optimizacioni planovi za relational, document i hybrid data stores.",
      "Modelirame entiteti i vrski, definirame indexing strategii, implementirame backup i recovery proceduri i uspostavuvame data governance praktiki usoglaseni so compliance baranjata.",
      "Bez razlika dali gradime greenfield data sloevi ili refaktorirame legacy bazi, prioritizirame data integritet, query performansi i dolgorochno odrzhuvanje.",
    ],
    benefits: [
      { title: "Optimizirani performansi", description: "Efikasni schemas, indeksi i query planovi koi ja odrzhuvaat brzinata kako shto rastat obemot na podatocite." },
      { title: "Integritet na podatocite", description: "Constraints, validacioni pravila i transaction management za sprecuvanje korupcija i nekonsistentnost." },
      { title: "Ekspertiza za migracija", description: "Zero-downtime migration patеки od legacy bazi kon moderni platformi." },
      { title: "Spremен за compliance", description: "Enkripcija, access controls i retention politiki za regulativni baranja." },
    ],
    process: defaultProcessMk("Дизајн на бази на податоци"),
  },

  "ui-ux-design": {
    title: "UI/UX дизајн",
    tagline: "Human-centered dizajn shto go pravi slozheniot softver ednostaven za koristenje.",
    description: [
      "Odlichen softver zapochнуva so razbiranje na korisnicite. Nashiot UI/UX tim istrazhuva korisnichki potrebi, mapira journeys, kreira wireframes i prototipovi i isporachuva prefini vizuelni dizajni spremni za razvoj.",
      "Primenувame usability heuristics, pristapni standardi (WCAG) i design system principi za konsistentni, inkluzivni iskustva niz web i mobilni produkti.",
      "Design deliverables vkluchuvaat user personas, information architecture, interaktivni prototipovi i developer-ready specifikacii koi ja olesnuvaat handoff-ot kon inzhenerstvo.",
    ],
    benefits: [
      { title: "Voodeено od istrazhuvanje", description: "Design odluki zasnovani na intervjua, analitika i feedback od usability testiranje." },
      { title: "Pristapni interfejsi", description: "WCAG-usoglaseni dizajni koi gi serviraat korisnicite so site mozhnosti i assistive tehnologii." },
      { title: "Design sistemi", description: "Reusable component biblioteki koi obezbeduvaat konsistentnost i ja ubrzuvaat idnata razvojna rabota." },
      { title: "Brzo prototipiranje", description: "Interaktivni mockups za validacija so zainteresirani strani pred razvojna investicija." },
    ],
    process: defaultProcessMk("UI/UX дизајн"),
  },

  devops: {
    title: "DevOps",
    tagline: "Streamlinirani delivery pipelines koi isporachuvaat kod pobrzo i pouzdano.",
    description: [
      "DevOps praktikite ja premostuvaat razvojot i operaciite, omoguchuvajkji continuous integration, avtomatizirano testiranje i pouzdani deployments. Teraplus Solutions implementira DevOps pipelines prilagodeni na vashata timska struktura i release cadence.",
      "Konfigurirame CI/CD workflows, container orchestration, infrastructure monitoring i incident response proceduri koi go namaluvaat rizikot od deployment i ja ubrzuvaat isporakata na funkcii.",
      "Nashite DevOps angazhmani vkluchuvaat preporaki za kultura i procesi paralelno so implementacija na alatki — osiguruvajkji odржливи podobruvanja po pocetnoto postavuvanje.",
    ],
    benefits: [
      { title: "Pobrzi izdanija", description: "Avtomatizirani build, test i deploy pipelines koi gi skratuvaat release ciklusite od nedeli na chasovi." },
      { title: "Podobrena pouzdanost", description: "Avtomatizirano testiranje, rollback mozhnosti i blue-green deployments ja minimiziraat downtime." },
      { title: "Vidливост na infrastrukturata", description: "Monitoring, alerting i logging dashboardi za proaktivno otkrivanje problemi." },
      { title: "Efikasnost na timot", description: "Self-service okolini i standardizirani workflows koi go namaluvaat operativniot trud." },
    ],
    process: defaultProcessMk("DevOps"),
  },

  "managed-it-services": {
    title: "Managed IT услуги",
    tagline: "Proaktivno IT upravuvanje shto ja odrzhuva vashata tehnologija besprekorno.",
    description: [
      "Vnatreshnoto upravuvanje so IT infrastruktura bara specijalizirani veštini, dostapnost 24/7 i kontinuirana investicija. Nashite managed IT servisi obezbeduvaat celosен nadzor nad vashite sistemi, mrezhи i endpoints.",
      "Nudime proaktiven monitoring, patch management, verifikacija na backup, security azuriranja i help desk poddrshka pod predvidливи mesечni service agreements.",
      "Managed servisite go osloboduvaat vashiot vnatreshen tim da se fokusira na strateshki inicijativi, dodeka nie ja pokrivame sekојdnevnata operativna pouzdanost.",
    ],
    benefits: [
      { title: "Proaktiven monitoring", description: "24/7 proverki na zdravjeto na sistemot koi gi otkrivaat i reshavaat problemite pred da vlijaat na korisnicite." },
      { title: "Predvidлиvi troshoci", description: "Fiksna mesечna cena shto ja olesnuva budzhetiraneto vo sporedba so reaktivni break-fix modeli." },
      { title: "Odrzhuvanje na bezbednost", description: "Redovno patch-uvanje, antivirus azuriranja i remediacija na ranливosti po raspored." },
      { title: "Posvetена poddrshka", description: "Responsiven help desk so definirani SLA za odgovor i reshenie na incidenti." },
    ],
    process: defaultProcessMk("Managed IT услуги"),
  },

  "technical-support": {
    title: "Техничка поддршка",
    tagline: "Responsiven help desk i tehnicheska pomosh koga vashiot tim najmnogu vi treba.",
    description: [
      "Tehnoloshkite problemi ja narusuvaat produktivnosta i gi frustriraat korisnicite. Teraplus Solutions obezbeduva strukturirani tehnicheski support servisi so definirani response times, escalation paths i razvoj na knowledge base.",
      "Nashiot support tim ja pokriva incident triage, troubleshooting, remote assistance i koordinacija so vendori za hardverski i softverski problemi niz vashata organizacija.",
      "Gi dopolnuvame vnatreshnite IT timovi ili sluzhime kako celosno outsourced support funkcija, skalirajkji pokritie spored vashite rabotni chasovi i korisnichka baza.",
    ],
    benefits: [
      { title: "Definirani SLA", description: "Garantirani vremena za odgovor i reshenie spored tezhinata na problemot i delovnoto vlijanie." },
      { title: "Multi-channel poddrshka", description: "Pomosh preku email, telefon, chat i ticketing sistemi za udobnost na korisnicite." },
      { title: "Knowledge base", description: "Dokumentirani reshenija i self-service statii koi gi namaluvaat povtoruvachkite incidenti." },
      { title: "Upravuvanje so eskalacija", description: "Jasni patеки do senior inzheneri i vendor koordinacija za slozheni problemi." },
    ],
    process: defaultProcessMk("Техничка поддршка"),
  },

  "network-infrastructure": {
    title: "Мрежна инфраструктура",
    tagline: "Pouzdana, bezbedna mrezha dizajn za povrzeni moderni rabotni prostory.",
    description: [
      "Mrezhnata infrastruktura ja poddrzhuva sekoja digitalna interakcija vo vashata organizacija. Dizajnirame, implementirame i odrzhuvame wired i wireless mrezhи, VPN, firewalls i SD-WAN reshenija za kancelarii, data centri i remote workforce.",
      "Nashite network inzheneri sprovoduvaat site surveys, capacity planning, segmentation dizajn i performance optimizacija za da se osigura deka povekje go zadovoluva delovnite baranja.",
      "Od relokacija na kancelarii do multi-site ekspanzii, isporachuvame mrezhna infrastruktura shto e bezbedna, skalabilna i upravliva.",
    ],
    benefits: [
      { title: "Bezbedna segmentacija", description: "Mrezhni zoni koi gi izoliraat chuvstvitelnite sistemi i go ogranicuvaat lateral movement rizikot." },
      { title: "Visoka dostapnost", description: "Redundantni linkovi, failover konfiguracii i load balancing za neprekinata povekje." },
      { title: "Remote pristap", description: "VPN i zero-trust reshenija koi omoguchuvaat bezbedna rabota od sekoe mesto." },
      { title: "Optimizacija na performansi", description: "QoS politiki i bandwidth management za glas, video i kriticni aplikacii." },
    ],
    process: defaultProcessMk("Мрежна инфраструктура"),
  },

  "server-infrastructure": {
    title: "Серверска инфраструктура",
    tagline: "Enterprise-grade server okolini izgraденi za stabilnost i performansi.",
    description: [
      "Serverskata infrastruktura ostanuva kriticna za aplikacii, bazi, file servisi i virtualizacija. Teraplus Solutions dizajnira i upravuva so on-premises, hybrid i cloud-based server okolini.",
      "Ja pokrivame hardverskata specifikacija, operating system hardening, virtualization platformi, storage konfiguracija i disaster recovery planiranje.",
      "Nashite server infrastructure servisi osiguruvaat deka vashite workloads rabotat na pouzdani, pravilno dimenzionirani i dobro odrzhuvani temeli.",
    ],
    benefits: [
      { title: "Pravilno dimenzioniran hardver", description: "Capacity planning shto gi usoglasuva server resursite so vistinskite workload baranja." },
      { title: "Hardened konfiguracii", description: "Security baselines, patch rasporedi i access controls za server okolini." },
      { title: "Efikasnost na virtualizacija", description: "VMware, Hyper-V ili Proxmox deployments koi ja maksimiziraat iskoristuvanosta na hardverot." },
      { title: "Disaster recovery", description: "Backup, replikacija i recovery proceduri testirani po redovен raspored." },
    ],
    process: defaultProcessMk("Серверска инфраструктура"),
  },

  cybersecurity: {
    title: "Сајбер безbedност",
    tagline: "Celosna zashtita protiv evoluirachki digitalni zakani.",
    description: [
      "Cyber zakani prodolzhuvaat da rastat vo sofisticiranost i chестота. Teraplus Solutions isporachuva cybersecurity servisi koi pokrivaat risk assessment, security arhitektura, penetration testing i incident response planiranje.",
      "Implementirame layered odbrani vkluchuvajkji endpoint zashtita, network security, identity management, email filtering i security awareness obuka za vashata rabotna sila.",
      "Nashiot security pristap e usoglasen so prepoznatливi frameworks kako NIST i ISO 27001 — obezbeduvajkji strukturirani patеки za podobruvanje za organizacii na sekoe nivo na zrelost.",
    ],
    benefits: [
      { title: "Risk assessment", description: "Identifikacija i prioritizacija na ranливosti niz vashata tehnoloshka okolina." },
      { title: "Layered odbrana", description: "Povekje security kontroli koi gi zashtituvaat endpoints, mrezhи, aplikacii i podatoci." },
      { title: "Compliance poddrshka", description: "Security kontroli i dokumentacija usoglaseni so industriski regulativi i standardi." },
      { title: "Podgotvenost za incidenti", description: "Response planovi, tabletop vezbi i recovery proceduri za security nastani." },
    ],
    process: defaultProcessMk("Сајбер безbedност"),
  },

  "system-integration": {
    title: "Системска интеграција",
    tagline: "Povrzete gi razlichnite sistemi vo unificiran, efikасен tehnoloshki ekosistem.",
    description: [
      "Organizaciite akumuliraat softver od povekje vendori, akvizicii i oddeleniski nabavki. Sistemskata integracija gi eliminira data silosite so povrzuvanje aplikacii, bazi i servisi vo kohezivni workflows.",
      "Dizajnirame integration arhitekturi koristejki API, message queues, ETL pipelines i middleware platformi koi gi sinhroniziraat podatocite pouzdano niz vashiot technology stack.",
      "Integracionite proekti vkluchuvaat mapiranje na data flows, error recovery, monitoring na transaction health i dokumentiranje na zavisnosti za dolgorochno odrzhuvanje.",
    ],
    benefits: [
      { title: "Eliminirani data silos", description: "Konsistentni, sinhronizirani podatoci niz CRM, ERP, e-commerce i custom aplikacii." },
      { title: "Avtomatizirani workflows", description: "Event-driven integracii koi trigger-iraat akcii niz sistemi bez racna intervencija." },
      { title: "Namalena duplikacija", description: "Edni entry points za podatoci koi gi propagiraat azuriranjata do site povrzanи sistemi." },
      { title: "Integration monitoring", description: "Dashboardi i alerts za neuspeshni transakcii, latency i data quality problemi." },
    ],
    process: defaultProcessMk("Системска интеграција"),
  },

  "maintenance-support": {
    title: "Одржување и поддршка",
    tagline: "Odrzuvajte go vashiot softver i sistemi zdravi so ongoing grizha i azuriranja.",
    description: [
      "Softverot i infrastrukturata baraat kontinuirana pažnja po lansiranje. Nashite maintenance i support servisi obezbeduvaat bug fixes, security patches, performance optimizacija i feature enhancements po raspored.",
      "Uspostavuvame service level agreements, change management proceduri i release kalendari koi balansiraat stabilnost so potreba za ongoing podobruvanje.",
      "Bez razlika dali poddrzhuvame custom aplikacija, veb-stranica ili integrisana platforma, osiguruvame deka vashata tehnologija ostanuva bezbedna, kompatibilna i usoglasena so ochekuvanjata na korisnicite.",
    ],
    benefits: [
      { title: "Planirani azuriranja", description: "Redovni patch ciklusi za bezbednost, zavisnosti i platformska kompatibilnost." },
      { title: "Reshenie na bugovi", description: "Prioritizirani popravki na defekti so transparentno sledenje i komunikacija." },
      { title: "Performance tuning", description: "Ongoing optimizacija na queries, caching i iskoristuvanje resursi." },
      { title: "Enhancement roadmap", description: "Kolaborativno planiranje za inkrementalni dodavanja funkcii i podobruvanja." },
    ],
    process: defaultProcessMk("Одржување и поддршка"),
  },
};
