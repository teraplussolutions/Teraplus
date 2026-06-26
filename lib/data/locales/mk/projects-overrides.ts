import type { ProjectContent } from "@/lib/types/content";

export const projectsOverridesMk: Record<string, Partial<ProjectContent>> = {
  "healthcare-patient-portal": {
    title: "Platforma za pacientski portal vo zdravstvo",
    excerpt:
      "Bezbeden, HIPAA-usoglasen pacientski portal so zakazuvanje termini, pristap do medicinski karti i telehealth integracija za regionalna zdravstvena mrezhа.",
    challenge:
      "Regionalen zdravstven provajder trebasehe da gi zameni fragmentiranite alatki za komunikacija so pacienti so unificiran digitalen portal. Postoechkite sistemi baraa od pacientite da povikuvaat za termini, nemaа bezbedno messaging i ne nudea integracija so telehealth servisi. Klinichkoto personal spendea znachajno vreme na administrativni zadachi koi mozhea da se self-served.",
    approach:
      "Teraplus Solutions sprovede discovery workshops so klinichki i administrativni stakeholders za mapiranje patient journeys i compliance baranja. Dizajniravme responsiven web portal so role-based pristap, enkriptirano messaging, EHR integracija preku HL7 FHIR API i telehealth modul povrzan so video platformata na provajderot. Bezbednosta beshe validirana preku penetration testing i HIPAA control mapping pred lansiranje.",
    outcome:
      "Portalot go namali brojot na povici za zakazuvanje termini za 40%, omoguchi bezbedno spodeluvanje dokumenti za nad 50.000 registrirani pacienti i obezbedi osnova za proshireni telehealth servisi. Pacientskite satisfaction scores za digitalni interakcii merливо se zgolemija vo prviot kvartal po lansiranje.",
  },
  "ecommerce-omnichannel-platform": {
    title: "Omnichannel e-commerce platforma",
    excerpt:
      "Skalabilna e-commerce platforma shto gi integrira online prodavnica, upravuvanje inventar i marketplace kanali za multi-brand retail operacija.",
    challenge:
      "Rastечkata retail operacija upravuvashe so oddelni sistemi za online prodavnica, magacinski inventar i third-party marketplace ponudi. Racna sinhronizacija predizvikuvashe overselling, nekonsistentni ceni i zgolemuvanje vreme na isporaka vo peak shopping periodi.",
    approach:
      "Arhitektiravme centralizirana commerce platforma so real-time sinhronizacija inventar, unificirano upravuvanje katalog i avtomatizirano rutiranje narachki kon fulfillment centri. API integracii ja povrzaa platformata so glavni marketplace kanali, payment processors i shipping carriers. Auto-scaling cloud infrastruktura beshe konfigurirana za sezonski soobrakajni skokovi.",
    outcome:
      "Tachnosta na inventarot se podobri na 99,5%, vremeto na obrabotka narachki se namali za 35%, a platformata ja izdrzha 300% zgolemuvanje soobrakaj vo peak sezona bez degradacija performansi. Unificiraniot katalog go namali racnoto azuriranje ponudi niz kanali za 80%.",
  },
  "manufacturing-production-dashboard": {
    title: "Dashboard za proizvodstvo",
    excerpt:
      "Dashboard za monitoring proizvodstvo vo realno vreme shto ja povrzuva opremata na proizvodna linija so enterprise planning sistemi za industrialen proizvoditel.",
    challenge:
      "Industrialen proizvoditel nemaше vidливost vo performansite na proizvodnite linii niz tri objekti. Podatocite od PLC i racni smenski izvestuvanja postoea vo silos, shto otezhnuva identifikacija tesak mesta, sledenje kvalitet metriki ili brz odgovor na problemi so oprema.",
    approach:
      "Teraplus Solutions deploy-na IoT data collection sloj shto ja agregira machine telemetry od proizvodna oprema. Dashboard vo realno vreme vizualizira proizvodni stапki, downtime nastani i kvalitet indikatori paralelno so ERP proizvodni narachki. Alert pravila gi izvestuvaat supervizorite za threshold breaches, a istoriska analitika poddrzhuva continuous improvement inicijativi.",
    outcome:
      "Neplaniraniot downtime se namali za 22% vo sest meseci preku pobrzo otkrivanje problemi. Proizvodnite menadzheri dobijaа smenska vidливost shto prethodno barashe racna kompilacija izvestuvanja. Sledenjeto kvalitet defekti ja podobri traceability niz batches i proizvodni linii.",
  },
  "logistics-fleet-tracking-system": {
    title: "Sistem za sledenje flota i dispecher",
    excerpt:
      "Fleet management platforma so mobilna poddrshka shto obezbeduva sledenje vozila vo realno vreme, optimizacija ruti i proof-of-delivery za logistichka operacija.",
    challenge:
      "Logistichka kompanija koordinirashe isporaki so telefonski povici i spreadsheets, shto rezultirashe so neefikasno rutiranje, ogranicena vidливost za klienti i sporovi okolu potvrda isporaka. Vozachite nemaа standardizirana mobilna alatka za navigacija i status azuriranja.",
    approach:
      "Razvivme dispatch management web aplikacija sparen so Android i iOS vozachki aplikacii so GPS tracking, optimizirano dodeluvanje ruti, digital proof-of-delivery so foto capture i customer notification triggers. Customer tracking portal obezbedi proceneto vreme na pristiganje preku shareable links integrirani so postoechkiot CRM na kompanijata.",
    outcome:
      "Prosecnite isporaki po vozach se zgolemiја za 18%, klientite povici za status ispratka opadnaa za 50%, a sporovi proof-of-delivery se reshiаa vo minuti koristejki timestamped digitalni zapisi.",
  },
  "fintech-payment-api": {
    title: "Platforma za payment processing API",
    excerpt:
      "Bezbeden, PCI-usoglasen payment API shto omoguchuva fintech produkt da procesira transakcii, upravuva pretplati i generira reconciliation izvestuvanja.",
    challenge:
      "Fintech startup trebase da lansira payment processing mozhnosti brzo pri ispolnuvanje PCI DSS baranja. Gradenje payment infrastruktura in-house ke go odlozese produkt lansiranje za meseci i barashe specijalizirana compliance ekspertiza shto timot ja nemaше.",
    approach:
      "Teraplus Solutions dizajnira payment API sloj shto apstrahira povekje payment gateway providers zad unificiran interfejs. Arhitekturata vkluchuvashe tokenizacija za card podatoci, idempotent transaction handling, webhook delivery za status azuriranja i avtomatizirano reconciliation izvestuvanje. Security kontrolite bea dokumentirani za PCI compliance assessment, a load testing ja validira throughput za proektirani obemi transakcii.",
    outcome:
      "Platformata procesira prvite live transakcii vo 12 nedeli od project kickoff. Success rate na transakcii nadmine 98,5%, a unificiraniot API go namali integracioniot trud za posledni produktni funkcii shto baraat payment mozhnosti.",
  },
  "education-learning-management-system": {
    title: "Learning Management System",
    excerpt:
      "Cloud-hosted learning management platforma shto poddrzhuva isporaka kurs, ocenuvanje i sledenje napredok za obrazovna ustanova.",
    challenge:
      "Obrazovna ustanova se oslanuvashe na kombinacija email, file shares i legacy LMS bez mobilna poddrshka i moderna analitika. Instruktorite imashe problemi so sledenje studentski napredok, a administratorite ne mozhea efikasno da generiraat accreditation izvestuvanja.",
    approach:
      "Izgradivme multi-tenant learning management sistem so course authoring alatki, quiz i assignment moduli, gradebook funkcionalnost i studentski progress dashboardi. Platformata poddrzhuva SCORM content import, video lecture hosting, discussion forums i avtomatizirano accreditation izvestuvanje. Pristapnosta beshe validirana spored WCAG 2.1 AA standardi.",
    outcome:
      "Stopata na zavrshuvanje kurs se podobri za 15% preku podobra vidливost napredok i mobilen pristap. Vremeto na instruktori za administrativni zadachi znachajno opadna, a accreditation izvestuvanje shto prethodno barashe nedeli se generirashe on demand.",
  },
  "enterprise-crm-integration": {
    title: "Enterprise CRM integration hub",
    excerpt:
      "Integration sloj shto gi povrzuva CRM, ERP, marketing avtomatizacija i support platformi za profesionalna servisna organizacija.",
    challenge:
      "Profesionalna servisna firma raboteshe so nepovrzani CRM, ERP, email marketing i help desk sistemi. Prodazhni timovi nemaа vidливost vo status isporaka proekti, marketing kampanii ne mozeea da koristat CRM segmentacija, a finance reconciliation barashe racni data exports megu platformi.",
    approach:
      "Teraplus Solutions mapira data flows niz site chetiri platformi i implementira integration hub koristejki event-driven arhitektura. Bidirectional sinhronizacija gi odrzhuvashe client records, project statuses, fakturi i support tiketi konsistentni. Avtomatizirani workflows trigger-iraа marketing sekvenci spored CRM pipeline promeni i kreiraа support tiketi od client portal podnesuvanja.",
    outcome:
      "Dupliranjeto podatoci niz sistemi beshe eliminirano, sales-to-delivery handoff vreme se namali za 60%, a tachnosta na marketing campaign targeting se podobri preku unificirana client segmentacija. Finance reconciliation ciklusi se skratiја od denovi na chasovi.",
  },
  "cloud-migration-modernization": {
    title: "Cloud migracija i modernizacija infrastruktura",
    excerpt:
      "Fazna migracija on-premises aplikacii i infrastruktura kon cloud-native arhitektura za organizacija vo energy sektor.",
    challenge:
      "Organizacija vo energy sektor odrzhuvashe kriticni aplikacii na zastareni on-premises serveri so ograniceni disaster recovery mozhnosti. Hardware refresh ciklusi bea skapi, skaliranje barashe dolg procurement proces, a remote pristap za terenski timovi beshe nepouzdan.",
    approach:
      "Razvivme fazna cloud migration roadmap shto gi prioritizira aplikaciite po delovna kriticnost i migraciona slozhenost. Infrastrukturata beshe provision-irana koristejki infrastructure-as-code, CI/CD pipelines bea uspostaveni za avtomatizirani deployments, a hybrid connectivity model odrzhuvashe bezbedni vrski do preostanati on-premises sistemi vo transition. Monitoring, alerting i backup politiki bea konfigurirani spored operativnite baranja na organizacijata.",
    outcome:
      "Chetrinaest aplikacii bea migrirani vo cloud infrastruktura vo planiraniot rok so nula neplaniran downtime vo cutover. Infrastrukturnite troshoci opadnaa za 25% vo sporedba so prethodniot hardware refresh ciklus, a disaster recovery RTO se podobri od denovi na chasovi.",
  },
};
