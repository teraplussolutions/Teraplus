import type { ProjectContent } from "@/lib/types/content";

export const projectOverrides: Record<string, Partial<ProjectContent>> = {
  "healthcare-patient-portal": {
    title: "Platforma portala za pacijente u zdravstvu",
    excerpt:
      "Siguran portal za pacijente usklađen sa HIPAA-om za zakazivanje termina, pristup medicinskim zapisima i telehealth integraciju za regionalnu zdravstvenu mrežu.",
    challenge:
      "Regionalni zdravstveni pružalac trebao je da zameni fragmentirane alate komunikacije sa pacijentima jedinstvenim digitalnim portalom. Postojeći sistemi zahtevali su telefonske pozive za termine, nisu imali sigurno slanje poruka niti integraciju telehealth usluga. Kliničko osoblje trošilo je značajno vreme na administrativne zadatke.",
    approach:
      "Teraplus Solutions sproveo je discovery radionice sa kliničkim i administrativnim stakeholderima za mapiranje putanja pacijenata i compliance zahteva. Dizajnirali smo responzivni web portal sa role-based pristupom, enkriptovanim messaging-om, EHR integracijom preko HL7 FHIR API-ja i telehealth modulom povezanim sa video platformom pružaoca. Bezbednost je validirana penetration testiranjem i HIPAA mapiranjem pre pokretanja.",
    outcome:
      "Portal je smanjio pozive za zakazivanje termina za 40%, omogućio sigurno deljenje dokumenata za preko 50.000 registrovanih pacijenata i obezbedio osnovu za proširenje telehealth usluga. Rezultati zadovoljstva digitalnih interakcija merljivo su porasli u prvom kvartalu posle lansiranja.",
  },
  "ecommerce-omnichannel-platform": {
    title: "Omnichannel e-trgovinska platforma",
    excerpt:
      "Skalabilna e-trgovinska platforma koja integriše online prodavnicu, upravljanje zalihama i marketplace kanale za multi-brand retail operaciju.",
    challenge:
      "Rastuća retail operacija upravljala je odvojenim sistemima za online prodavnicu, skladišne zalihe i marketplace listinge. Ručna sinhronizacija uzrokovala je overselling, nekonzistentne cene i kašnjenje isporuke tokom vršnih perioda.",
    approach:
      "Arhitektovali smo centralizovanu commerce platformu sa real-time sinhronizacijom zaliha, unified product catalog management-om i automatizovanim order routing-om ka fulfillment centrima. API integracije povezale su platformu sa glavnim marketplace kanalima, payment procesorima i shipping prevoznicima. Auto-scaling cloud infrastruktura konfigurisana je za sezonske traffic spike-ove.",
    outcome:
      "Tačnost zaliha poboljšana je na 99,5%, vreme obrade porudžbina smanjeno je za 35%, a platforma je izdržala 300% rast saobraćaja tokom sezone bez degradacije performansi. Unified katalog smanjio je ručna ažuriranja listinga za 80%.",
  },
  "manufacturing-production-dashboard": {
    title: "Dashboard proizvodnje u industriji",
    excerpt:
      "Real-time dashboard praćenja proizvodnje koji povezuje shop floor opremu sa enterprise planning sistemima za industrijskog proizvođača.",
    challenge:
      "Industrijski proizvođač nije imao vidljivost performansi proizvodnih linija u tri objekta. Podaci sa PLC-ova i ručnih izveštaja smena postojali su u silosima, otežavajući identifikaciju uskih grla i brzo reagovanje na probleme opreme.",
    approach:
      "Teraplus Solutions implementirao je IoT data collection sloj koji agregira mašinsku telemetriju sa shop floor opreme. Real-time dashboard vizualizovao je stope proizvodnje, downtime događaje i quality indikatore uz ERP production orders. Alert pravila obaveštavala su supervizore o prekoračenjima praga, a historical analytics podržao continuous improvement.",
    outcome:
      "Neplanirani zastoji smanjeni su za 22% u roku od šest meseci kroz brže otkrivanje problema. Production manageri dobili su vidljivost na nivou smene. Praćenje quality defekata poboljšalo je traceability kroz batch-eve i linije.",
  },
  "logistics-fleet-tracking-system": {
    title: "Sistem praćenja flote i dispečinga",
    excerpt:
      "Mobile fleet management platforma sa real-time praćenjem vozila, optimizacijom ruta i proof-of-delivery za logističku operaciju.",
    challenge:
      "Logistička kompanija koordinirala je isporuke telefonskim pozivima i spreadsheet-ovima, što je rezultiralo neefikasnim rutiranjem, ograničenom vidljivošću kupaca i sporovima oko potvrde isporuke. Vozači nisu imali standardizovan mobile alat.",
    approach:
      "Razvili smo dispatch management web aplikaciju sa Android i iOS driver aplikacijama sa GPS tracking-om, optimizovanim dodeljivanjem ruta, digital proof-of-delivery sa photo capture-om i customer notification trigger-ima. Customer tracking portal pružao je estimated arrival times preko shareable linkova integrisanih sa CRM-om.",
    outcome:
      "Prosečne isporuke po vozaču porasle su za 18%, pozivi kupaca o statusu pošiljke pali su za 50%, a proof-of-delivery sporovi rešavani su u minutima koristeći digitalne zapise sa timestamp-om.",
  },
  "fintech-payment-api": {
    title: "Platforma API-ja za payment processing",
    excerpt:
      "Siguran, PCI-compliant payment API koji omogućava fintech proizvodu da procesira transakcije, upravlja pretplatama i generiše reconciliation izveštaje.",
    challenge:
      "Fintech startup trebao je brzo da pokrene payment processing uz ispunjavanje PCI DSS zahteva. In-house gradnja payment infrastrukture odložila bi lansiranje mesecima i zahtevala specijalizovanu compliance ekspertizu koju tim nije imao.",
    approach:
      "Teraplus Solutions dizajnirao je payment API sloj koji apstrahuje više payment gateway provajdera iza unified interfejsa. Arhitektura uključivala je tokenizaciju card podataka, idempotent transaction handling, webhook delivery i automated reconciliation reporting. Security kontrole dokumentovane su za PCI assessment, a load testing validirao throughput.",
    outcome:
      "Platforma procesirala je prve live transakcije u roku od 12 nedelja od kickoff-a. Transaction success rates premašili su 98,5%, a unified API smanjio je integration effort za naredne feature-e koji zahtevaju payment capabilities.",
  },
  "education-learning-management-system": {
    title: "Learning Management System",
    excerpt:
      "Cloud-hosted learning management platforma za isporuku kurseva, procene i praćenje napretka za obrazovnu instituciju.",
    challenge:
      "Obrazovna institucija oslanjala se na email, file share-ove i legacy LMS bez mobile podrške i moderne analitike. Instruktori su imali poteškoća sa praćenjem studentskog napretka, a administratori nisu efikasno generisali akreditacione izveštaje.",
    approach:
      "Izgradili smo multi-tenant LMS sa course authoring alatima, quiz i assignment modulima, gradebook funkcionalnošću i student progress dashboard-ima. Platforma podržava SCORM import, video lecture hosting, discussion forume i automated accreditation report generation. Accessibility validiran je prema WCAG 2.1 AA standardima.",
    outcome:
      "Course completion rates poboljšani su za 15% kroz bolju vidljivost napretka i mobile pristup. Vreme instruktora na administrativnim zadacima značajno je smanjeno, a akreditaciono izveštavanje koje je ranije trajalo nedeljama generiše se on demand.",
  },
  "enterprise-crm-integration": {
    title: "Enterprise CRM integration hub",
    excerpt:
      "System integration sloj koji povezuje CRM, ERP, marketing automation i support platforme za professional services organizaciju.",
    challenge:
      "Professional services firma operisala je odvojene CRM, ERP, email marketing i help desk sisteme. Sales timovi nisu imali vidljivost project delivery statusa, marketing kampanje nisu mogle da koriste CRM segmentaciju, a finance reconciliation zahtevao je manual data export.",
    approach:
      "Teraplus Solutions mapirao je data flows kroz sve četiri platforme i implementirao integration hub sa event-driven arhitekturom. Bidirectional sinhronizacija održavala je client records, project statuses, invoices i support tickets konzistentnim. Automated workflows pokretali su marketing sekvence na osnovu CRM pipeline promena.",
    outcome:
      "Duplikacija podataka eliminisana je, sales-to-delivery handoff time smanjen za 60%, a marketing campaign targeting accuracy poboljšana kroz unified client segmentaciju. Finance reconciliation ciklusi skraćeni su sa dana na sate.",
  },
  "cloud-migration-modernization": {
    title: "Cloud migracija i modernizacija infrastrukture",
    excerpt:
      "Fazna migracija on-premises aplikacija i infrastrukture na cloud-native arhitekturu za organizaciju u energetskom sektoru.",
    challenge:
      "Organizacija u energetskom sektoru održavala je kritične aplikacije na zastarelim on-premises serverima sa ograničenim disaster recovery kapacitetima. Hardware refresh ciklusi bili su skupi, a remote pristup field timovima nepouzdan.",
    approach:
      "Razvili smo fazni cloud migration roadmap sa prioritizacijom aplikacija po business criticality. Infrastruktura provision-ovana je infrastructure-as-code pristupom, CI/CD pipeline-ovi uspostavljeni, a hybrid connectivity model održavao sigurne veze sa preostalim on-premises sistemima tokom tranzicije.",
    outcome:
      "Četrnaest aplikacija migrirano je u cloud infrastrukturu u planiranom roku sa nula neplaniranog downtime-a tokom cutover-a. Infrastrukturni troškovi smanjeni su za 25% u odnosu na prethodni hardware refresh ciklus, a disaster recovery RTO poboljšan sa dana na sate.",
  },
};
