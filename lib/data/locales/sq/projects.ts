import type { ProjectContent } from "@/lib/types/content";

export const projectOverrides: Record<string, Partial<ProjectContent>> = {
  "healthcare-patient-portal": {
    title: "Platformë Portali Pacientësh Shëndetësor",
    excerpt:
      "Portal pacientësh i sigurt, i harmonizuar me HIPAA, për planifikimin e takimeve, aksesin në regjistra mjekësorë dhe integrimin telehealth për një rrjet shëndetësor rajonal.",
    challenge:
      "Një ofrues shëndetësor rajonal duhej të zëvendësonte mjetet e fragmentuara të komunikimit me pacientët me një portal dixhital të unifikuar. Sistemet ekzistuese kërkonin telefonata për takime, mungonin messaging i sigurt dhe nuk ofronin integrim telehealth. Stafi klinik harxhonte kohë të konsiderueshme në detyra administrative.",
    approach:
      "Teraplus Solutions zhvilloi workshop-e zbulimi me palët klinike dhe administrative për të hartuar udhëtimet e pacientëve dhe kërkesat e përputhshmërisë. Projektuan një portal web responsive me akses bazuar në role, messaging të enkriptuar, integrim EHR përmes HL7 FHIR APIs dhe modul telehealth të lidhur me platformën video të ofruesit. Siguria u validua përmes penetration testing dhe HIPAA control mapping para lansimit.",
    outcome:
      "Portali reduktoi telefonatat e planifikimit të takimeve me 40%, mundësoi ndarjen e sigurt të dokumenteve për mbi 50.000 pacientë të regjistruar dhe ofroi bazë për zgjerimin e shërbimeve telehealth. Rezultatet e kënaqësisë për ndërveprimet dixhitale u rritën në mënyrë të matshme brenda tremujorit të parë pas lansimit.",
  },
  "ecommerce-omnichannel-platform": {
    title: "Platformë Omnichannel E-Commerce",
    excerpt:
      "Platformë e-commerce e shkallëzueshme që integron dyqanin online, menaxhimin e inventarit dhe kanalet marketplace për operacion retail multi-brand.",
    challenge:
      "Një operacion retail në rritje menaxhonte sisteme të ndara për dyqanin online, inventarin e magazinës dhe listimet marketplace. Sinkronizimi manual shkaktonte overselling, çmime të papërshtatshme dhe përmbushje të vonuar porosish gjatë periudhave të vrullshme.",
    approach:
      "Arkitektuam një platformë commerce të centralizuar me sinkronizim inventari në kohë reale, menaxhim të unifikuar katalogu dhe routing automatik porosish në qendrat e fulfillment. Integrimet API lidhën platformën me kanale marketplace kryesore, procesorë pagese dhe transportues. Infrastruktura cloud auto-scaling u konfigurua për pikë trafiku sezonale.",
    outcome:
      "Saktësia e inventarit u përmirësua në 99,5%, koha e përpunimit të porosive u ul me 35%, dhe platforma trajtoi rritje trafiku 300% gjatë sezonit të vrullshëm pa degradim performancë. Katalogu i unifikuar reduktoi përditësimet manuale të listimeve me 80%.",
  },
  "manufacturing-production-dashboard": {
    title: "Dashboard Prodhimi Industrial",
    excerpt:
      "Dashboard monitorimi prodhimi në kohë reale që lidh pajisjet e shop floor me sistemet e planifikimit enterprise për një prodhues industrial.",
    challenge:
      "Një prodhues industrial nuk kishte visibility në performancën e linjave të prodhimit në tre objekte. Të dhënat nga PLC dhe raportet manuale të turnit ekzistonin në silos, duke e vështirësuar identifikimin e bottleneck-eve dhe përgjigjen ndaj problemeve të pajisjeve.",
    approach:
      "Teraplus Solutions vendosi një shtresë mbledhjeje të dhënash IoT që agregoi telemetrinë e makinave nga shop floor. Dashboard në kohë reale vizualizoi normat e prodhimit, ngjarjet downtime dhe treguesit e cilësisë së bashku me porositë ERP. Rregullat e alarmit njoftuan supervisorët për shkelje threshold dhe analitika historike mbështeti iniciativat e përmirësimit të vazhdueshëm.",
    outcome:
      "Downtime i paplanifikuar u ul me 22% brenda gjashtë muajve përmes zbulimit më të shpejtë të problemeve. Menaxherët e prodhimit fituan visibility në nivel turni. Gjurmimi i defekteve të cilësisë përmirësoi traceability në batch dhe linja prodhimi.",
  },
  "logistics-fleet-tracking-system": {
    title: "Sistem Fleet Tracking & Dispatch",
    excerpt:
      "Platformë menaxhimi flote me mobile për tracking automjetesh në kohë reale, optimizim rrugësh dhe proof-of-delivery për operacion logjistik.",
    challenge:
      "Një kompani logjistike koordinonte dorëzimet me telefonata dhe spreadsheets, duke rezultuar në routing joefikas, visibility të kufizuar të klientit dhe mosmarrëveshje mbi konfirmimin e dorëzimit. Shoferët nuk kishin mjet mobile standardizuar.",
    approach:
      "Zhvilluam aplikacion web dispatch management me aplikacione shofer Android dhe iOS me GPS tracking, caktim rrugësh të optimizuar, proof-of-delivery dixhital me kapje foto dhe njoftime klientësh. Portali tracking klientësh ofroi kohë arritjeje të vlerësuara përmes link-eve të ndarë të integruara me CRM.",
    outcome:
      "Dorëzimet mesatare për shofer u rritën 18%, telefonatat e klientëve për status u ulën 50%, dhe mosmarrëveshjet proof-of-delivery u zgjidhën brenda minutash me regjistra dixhitalë me timestamp.",
  },
  "fintech-payment-api": {
    title: "Platformë API Përpunimi Pagesash",
    excerpt:
      "API pagese i sigurt, PCI-compliant që mundëson produkt fintech të përpunojë transaksione, menaxhojë abonime dhe gjenerojë raporte reconciliation.",
    challenge:
      "Një startup fintech duhej të lansonte përpunimin e pagesave shpejt duke plotësuar kërkesat PCI DSS. Ndërtimi in-house i infrastrukturës së pagesave do të vononte lansimin me muaj dhe kërkonte ekspertizë compliance që ekipi nuk e kishte.",
    approach:
      "Teraplus Solutions projektoi një shtresë API pagese që abstrakton shumë gateway-e pagese pas një interface të unifikuar. Arkitektura përfshinte tokenizim për të dhënat e kartës, handling idempotent transaksionesh, webhook delivery dhe raportim automatik reconciliation. Kontrollet e sigurisë u dokumentuan për vlerësim PCI dhe load testing validoi throughput.",
    outcome:
      "Platforma përpunoi transaksionet e para live brenda 12 javëve nga kickoff. Shkallët e suksesit të transaksioneve tejkaluan 98,5% dhe API i unifikuar reduktoi përpjekjet e integrimit për features të ardhshme që kërkojnë pagesa.",
  },
  "education-learning-management-system": {
    title: "Sistem Menaxhimi Mësimor",
    excerpt:
      "Platformë LMS e hostuar në cloud për dorëzimin e kurseve, vlerësime dhe gjurmimin e progresit për një institucion arsimor.",
    challenge:
      "Një institucion arsimor mbështetej në email, file shares dhe LMS legacy pa mbështetje mobile dhe analitikë moderne. Instruktorët vështirësoheshin të gjurmonin progresin e studentëve dhe administratorët nuk mund të gjeneronin raporte akreditimi efikas.",
    approach:
      "Ndërtuam LMS multi-tenant me mjete krijimi kursesh, module quiz dhe detyrash, gradebook dhe dashboard progresi studentësh. Platforma mbështeti import SCORM, hosting video leksionesh, forume diskutimi dhe gjenerim automatik raportesh akreditimi. Aksesueshmëria u validua kundrejt WCAG 2.1 AA.",
    outcome:
      "Shkallët e përfundimit të kurseve u përmirësuan 15% përmes visibility më të mirë të progresit dhe aksesit mobile. Koha e instruktorëve për detyra administrative u ul ndjeshëm dhe raportimi i akreditimit që më parë zgjaste javë gjenerohet on demand.",
  },
  "enterprise-crm-integration": {
    title: "Hub Integrimi CRM Enterprise",
    excerpt:
      "Shtresë integrimi që lidh CRM, ERP, marketing automation dhe platforma support për organizatë shërbimesh profesionale.",
    challenge:
      "Një firmë shërbimesh profesionale operonte sisteme CRM, ERP, email marketing dhe help desk të shkëputur. Ekipet e shitjeve nuk kishin visibility në statusin e dorëzimit të projektit dhe marketing nuk mund të shfrytëzonte segmentimin CRM.",
    approach:
      "Teraplus Solutions hartoi data flows në të katër platformat dhe implementoi hub integrimi me arkitekturë event-driven. Sinkronizimi bidirectional mbajti regjistrat e klientëve, statuset e projekteve, faturat dhe ticket-et konsistente. Workflow automatik aktivizoi sekuenca marketing nga ndryshimet e pipeline CRM.",
    outcome:
      "Duplikimi i të dhënave u eliminua, koha e handoff sales-to-delivery u ul 60%, dhe saktësia e targeting marketing u përmirësua përmes segmentimit të unifikuar të klientëve. Ciklet e reconciliation financiar u shkurton nga ditë në orë.",
  },
  "cloud-migration-modernization": {
    title: "Migrim Cloud & Modernizim Infrastrukture",
    excerpt:
      "Migrim i fazuar i aplikacioneve on-premises dhe infrastrukturës në arkitekturë cloud-native për organizatë të sektorit të energjisë.",
    challenge:
      "Një organizatë e sektorit të energjisë mbante aplikacione kritike në serverë on-premises të vjetruar me kapacitete të kufizuara disaster recovery. Ciklet e refresh hardware ishin të shtrenjta dhe aksesi remote për ekipet fushore ishte i paqëndrueshëm.",
    approach:
      "Zhvilluam roadmap migrimi cloud të fazuar me prioritizim aplikacionesh sipas kritikalitetit. Infrastruktura u provision me infrastructure-as-code, CI/CD pipelines dhe model hybrid connectivity gjatë tranzicionit. Monitoring, alerting dhe backup policies u konfiguruan sipas kërkesave operacionale.",
    outcome:
      "Katërmbëdhjetë aplikacione u migruan në infrastrukturë cloud brenda afatit me zero downtime të paplanifikuar gjatë cutover. Kostot e infrastrukturës u ulën 25% krahasuar me ciklin e mëparshëm hardware refresh dhe RTO-t e disaster recovery u përmirësuan nga ditë në orë.",
  },
};
