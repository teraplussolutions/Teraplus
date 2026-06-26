import type { ServiceContent, ServiceProcessStep } from "@/lib/types/content";

const processFor = (serviceName: string): ServiceProcessStep[] => [
  {
    step: "Analyse und Anforderungen",
    description: `Wir beginnen mit strukturierten Workshops, um Ihre Geschäftsziele, Benutzeranforderungen und technischen Rahmenbedingungen für ${serviceName.toLowerCase()}.`,
  },
  { step: "Architektur und Planung", description: "Unser Team definiert die Lösungsarchitektur, den Lieferplan, Meilensteine und Erfolgskennzahlen im Einklang mit Ihren operativen Prioritäten." },
  { step: "Design und Entwicklung", description: "Wir arbeiten in agilen Sprints mit regelmäßigen Demos, transparenter Fortschrittsverfolgung und kontinuierlicher Qualitätssicherung während des gesamten Builds." },
  { step: "Tests und Bereitstellung", description: "Rigorose Tests, Sicherheitsvalidierung und schrittweise Bereitstellung sorgen für einen stabilen Start mit minimaler Störung Ihrer Abläufe." },
  { step: "Support und Optimierung", description: "Monitoring nach dem Launch, Performance-Tuning und laufender Support halten Ihre Lösung zuverlässig, sicher und an sich entwickelnde Anforderungen angepasst." },
];

export const serviceOverrides: Record<string, Partial<ServiceContent>> = {
  "custom-software-development": {
    title: "Individuelle Softwareentwicklung",
    tagline: "Maßgeschneiderte Anwendungen, die zu Ihren tatsächlichen Geschäftsabläufen passen.",
    description: [
      "Standardsoftware passt selten zu komplexen Workflows, regulatorischen Anforderungen oder Wettbewerbsvorteilen. Teraplus Solutions liefert individuelle Software, die speziell für Ihre Abläufe, Nutzer und Wachstumsstrategie entwickelt wird.",
      "Von internen Tools und kundenorientierten Plattformen bis zu unternehmenskritischen Systemen entwerfen und entwickeln wir Software, die sich sauber in Ihre bestehende Technologielandschaft einfügt und flexibel für zukünftige Veränderungen bleibt.",
      "Unser Ansatz betont wartbare Architektur, klare Dokumentation und messbare Geschäftsergebnisse — damit Ihre Investition lange nach dem Launch weiterhin Wert liefert.",
    ],
    benefits: [
      { title: "Für Ihren Workflow gebaut", description: "Software, die sich an Ihre Prozesse anpasst, statt Ihr Team an generische Produktgrenzen zu binden." },
      { title: "Skalierbare Architektur", description: "Modulare, gut dokumentierte Codebasen, die mit Nutzervolumen, Funktionsumfang und Integrationsanforderungen wachsen." },
      { title: "Schnellere Time-to-Value", description: "Agile Lieferung mit iterativen Releases ermöglicht frühe Feature-Validierung und schnelleren ROI." },
      { title: "Volle Eigentümerschaft", description: "Sie behalten die vollständige Kontrolle über geistiges Eigentum, Codebase und Deployment-Umgebung." },
    ],
    process: processFor("Individuelle Softwareentwicklung"),
  },

  "mobile-app-development": {
    title: "Mobile-App-Entwicklung",
    tagline: "Native Mobile-Erlebnisse, die Nutzer binden und Ergebnisse liefern.",
    description: [
      "Mobile Apps sind zu zentralen Touchpoints für Kunden, Außendienstteams und Partner geworden. Wir entwerfen und entwickeln Apps, die intuitiv, performant und auf Marke sowie Geschäftsziele ausgerichtet sind.",
      "Ob Consumer-Produkt, Enterprise-Mobility-Lösung oder Companion-App für eine bestehende Plattform — unser Team liefert End-to-End-Mobile-Entwicklung vom Konzept bis zum App-Store-Deployment.",
      "Wir fokussieren Usability, Offline-Resilienz, sichere Datenverarbeitung und Analytics-Integration, damit Ihre Mobile-Investition messbares Engagement und operative Effizienz unterstützt.",
    ],
    benefits: [
      { title: "Nutzerzentriertes Design", description: "Interfaces aus Research und Prototyping für maximale Adoption und Task-Completion-Raten." },
      { title: "Geräteübergreifende Konsistenz", description: "Kohärente Erlebnisse auf Phone und Tablet mit responsive Layouts und Plattformkonventionen." },
      { title: "Secure by Design", description: "Authentifizierung, Verschlüsselung und sichere API-Kommunikation ab dem ersten Sprint." },
      { title: "App-Store-ready", description: "Volle Unterstützung für Submission, Compliance-Review und laufendes Update-Management in major App Stores." },
    ],
    process: processFor("Mobile-App-Entwicklung"),
  },

  "android-development": {
    title: "Android-Entwicklung",
    tagline: "Robuste Android-Apps optimiert für die weltweit größte Mobile-Plattform.",
    description: [
      "Android treibt Milliarden Geräte weltweit an — essenziell für Organisationen mit breiter Reichweite über diverse Hardware und Märkte. Wir bauen Android-Apps, die zuverlässig über Geräteklassen und OS-Versionen hinweg funktionieren.",
      "Unsere Android-Spezialisten folgen Googles Material Design und passen Erlebnisse an Ihre Markenidentität und Nutzererwartungen an. Moderne Android-Architekturkomponenten sorgen für wartbaren, testbaren Code.",
      "Von MVPs bis Enterprise-Mobility-Lösungen liefern wir Android-Apps mit Push-Notifications, Offline-Sync, biometrischer Authentifizierung und nahtloser Backend-Integration.",
    ],
    benefits: [
      { title: "Breite Marktreichweite", description: "Erreichen Sie das größte globale Mobile-Publikum mit Apps für verschiedene Bildschirmgrößen und Gerätefähigkeiten." },
      { title: "Moderner Android-Stack", description: "Jetpack Compose, Kotlin Coroutines und aktuelle Architekturpatterns für responsive, wartbare Apps." },
      { title: "Performance-optimiert", description: "Effiziente Speichernutzung, schnelle Startzeiten und flüssige Animationen auch auf Mid-Range-Geräten." },
      { title: "Google-Play-Compliance", description: "Begleitung bei Play-Store-Richtlinien, Signing, gestaffelten Rollouts und Crash-Monitoring-Setup." },
    ],
    process: processFor("Android-Entwicklung"),
  },

  "ios-development": {
    title: "iOS-Entwicklung",
    tagline: "Polierte iPhone- und iPad-Apps, die Apples hohe Standards erfüllen.",
    description: [
      "iOS-Nutzer erwarten verfeinerte, sichere und nahtlose Mobile-Erlebnisse. Teraplus Solutions baut native iOS-Apps, die Apples Ökosystem voll nutzen und gleichzeitig die Zuverlässigkeit liefern, die Ihr Business verlangt.",
      "Wir entwickeln für iPhone, iPad und Apple Watch mit Swift und SwiftUI — native Feel, flüssige Performance und Integration mit Face ID, Apple Pay und Push-Notifications.",
      "Unser iOS-Team übernimmt den kompletten Lifecycle — von App-Store-Submission und TestFlight bis Analytics und Feature-Iteration nach dem Launch.",
    ],
    benefits: [
      { title: "Premium User Experience", description: "Native Interaktionen, Animationen und Accessibility-Features nach iOS-Designstandards." },
      { title: "Ökosystem-Integration", description: "Nahtlose Anbindung an HealthKit, CoreLocation, CloudKit und andere Apple-Frameworks bei Bedarf." },
      { title: "Rigorose Qualitätssicherung", description: "Tests über iOS-Versionen und Gerätemodelle für konsistentes Verhalten vor Release." },
      { title: "App-Store-Expertise", description: "Navigation durch Review-Richtlinien, Provisioning Profiles und Release-Management-Best-Practices." },
    ],
    process: processFor("iOS-Entwicklung"),
  },

  "cross-platform-development": {
    title: "Cross-Platform-Entwicklung",
    tagline: "Eine Codebase, mehrere Plattformen — ohne Qualitätskompromisse.",
    description: [
      "Cross-Platform-Entwicklung beschleunigt Delivery und senkt Wartungskosten durch geteilte Business-Logik und UI-Komponenten über iOS, Android und Web. Teraplus Solutions hilft bei Auswahl und Implementierung des passenden Frameworks.",
      "Wir bewerten Trade-offs zwischen nativer Performance, Entwicklungsgeschwindigkeit und langfristiger Wartbarkeit für React Native, Flutter oder hybride Ansätze passend zu Team und Roadmap.",
      "Cross-Platform-Projekte umfassen geteilte API-Layer, einheitliche CI/CD-Pipelines und plattformspezifische Verfeinerungen, wo natives Feel am wichtigsten ist.",
    ],
    benefits: [
      { title: "Beschleunigte Delivery", description: "Geteilte Codebase reduziert Duplikate und beschleunigt Time-to-Market über Mobile-Plattformen." },
      { title: "Konsistentes Branding", description: "Einheitliche Design Language und Feature-Parität über alle Zielplattformen." },
      { title: "Geringere Gesamtkosten", description: "Ein Team und eine Codebase für Updates, Bugfixes und Feature-Rollouts plattformübergreifend." },
      { title: "Flexible Architektur", description: "Native Module für performancekritische oder plattformspezifische Features verfügbar." },
    ],
    process: processFor("Cross-Platform-Entwicklung"),
  },

  "website-development": {
    title: "Website-Entwicklung",
    tagline: "Professionelle Websites, die Glaubwürdigkeit schaffen und Besucher konvertieren.",
    description: [
      "Ihre Website ist oft der erste Eindruck potenzieller Kunden, Partner und Talente. Wir bauen schnelle, barrierefreie und visuell überzeugende Websites, die Ihr Wertversprechen klar kommunizieren.",
      "Von Corporate Sites und Landing Pages bis contentreichen Portalen kombiniert unser Web-Team moderne Front-End-Engineering mit SEO-Best-Practices und responsive Design für jede Bildschirmgröße.",
      "Wir integrieren CMS, Analytics und Marketing-Tools, damit Ihr Team Inhalte selbstständig aktualisiert bei gleichbleibender Performance und Sicherheit.",
    ],
    benefits: [
      { title: "Mobile-First-Design", description: "Responsive Layouts mit exzellenten Erlebnissen auf Phone, Tablet und Desktop." },
      { title: "SEO-Fundament", description: "Semantisches Markup, optimierte Performance und strukturierte Daten für Suchsichtbarkeit." },
      { title: "Einfaches Content-Management", description: "CMS-Integration für effizientes Publizieren und Aktualisieren durch nicht-technische Teams." },
      { title: "Performance-fokussiert", description: "Optimierte Assets, Caching-Strategien und Core-Web-Vitals-Compliance für schnelle Ladezeiten." },
    ],
    process: processFor("Website-Entwicklung"),
  },

  "web-applications": {
    title: "Webanwendungen",
    tagline: "Leistungsstarke browserbasierte Software für komplexe Business-Workflows.",
    description: [
      "Moderne Webanwendungen rivalisieren Desktop-Software in Fähigkeiten bei universellem Zugriff über jeden Browser. Wir entwickeln reichhaltige, interaktive Web-Apps für Dashboards, Portale, SaaS-Produkte und interne Operations-Tools.",
      "Unser Team baut mit komponentengetriebenen Architekturen, Echtzeit-Datensync, rollenbasiertem Zugriff und skalierbaren Backend-Services für anspruchsvolle Business-Cases.",
      "Ob Legacy-Desktop-Software ersetzt oder neues Digitalprodukt gestartet — wir liefern sichere, performante und intuitive Webanwendungen für Daily Users.",
    ],
    benefits: [
      { title: "Universeller Zugriff", description: "Keine Installation nötig — Zugriff über jeden modernen Browser auf jedem Gerät." },
      { title: "Echtzeit-Kollaboration", description: "Live-Updates, geteilte Workspaces und Benachrichtigungssysteme synchronisieren Teams." },
      { title: "Rollenbasierte Sicherheit", description: "Granulare Berechtigungen und Audit-Trails schützen sensible Daten und erzwingen Compliance." },
      { title: "Continuous Deployment", description: "Cloud-native Delivery-Pipelines für häufige, risikoarme Updates ohne Nutzerstörung." },
    ],
    process: processFor("Webanwendungen"),
  },

  "saas-development": {
    title: "SaaS-Entwicklung",
    tagline: "Abonnementfähige Softwareplattformen, die mit Ihrer Kundenbasis skalieren.",
    description: [
      "Software as a Service erfordert Multi-Tenant-Architektur, Billing-Integration, Onboarding-Flows und operative Tooling ab Tag eins. Teraplus Solutions spezialisiert sich auf SaaS-Produkte bereit für kommerziellen Launch und nachhaltiges Wachstum.",
      "Wir architectieren Tenant-Isolation, Usage Metering, Subscription Management und Admin-Dashboards neben den Core-Features, von denen Ihre Kunden abhängen.",
      "Von MVP-Validierung bis Enterprise-Feature-Sets helfen wir SaaS-Gründern und etablierten Unternehmen, zuverlässige, monetarisierbare Plattformen zu launchen.",
    ],
    benefits: [
      { title: "Multi-Tenant-Architektur", description: "Sichere, isolierte Umgebungen pro Kunde mit effizienter Ressourcennutzung." },
      { title: "Billing-Integration", description: "Stripe, Paddle oder Custom-Billing mit Subscription-Tiers, Trials und Rechnungsstellung." },
      { title: "Onboarding & Retention", description: "Geführte Setup-Flows, In-App-Guidance und Analytics reduzieren Churn und beschleunigen Activation." },
      { title: "Operative Dashboards", description: "Admin-Tools für User Management, System Health Monitoring und Support-Workflows." },
    ],
    process: processFor("SaaS-Entwicklung"),
  },

  "cloud-solutions": {
    title: "Cloud-Lösungen",
    tagline: "Skalierbare, resiliente Cloud-Infrastruktur für Ihre Workloads.",
    description: [
      "Cloud Computing transformiert Deployment, Skalierung und Technologiemanagement. Wir entwerfen und implementieren Cloud-Lösungen auf AWS, Azure und Google Cloud mit Balance aus Performance, Kosten und operativer Einfachheit.",
      "Unsere Cloud-Services umfassen Migrationsplanung, Infrastructure as Code, Serverless-Architekturen und Managed-Services-Konfiguration zur Reduktion operativer Last.",
      "Wir helfen über Lift-and-Shift hinaus zu Cloud-native Designs mit Elasticity, globaler Reichweite und verbessertem Disaster Recovery.",
    ],
    benefits: [
      { title: "Elastische Skalierung", description: "Auto-Scaling-Infrastruktur passt sich Traffic-Spitzen ohne manuellen Eingriff an." },
      { title: "Kostenoptimierung", description: "Rechts dimensionierte Ressourcen, Reserved Instances und Monitoring kontrollieren Cloud-Ausgaben." },
      { title: "Hohe Verfügbarkeit", description: "Multi-Region-Deployments, Load Balancing und Failover-Strategien für Business Continuity." },
      { title: "Infrastructure as Code", description: "Reproduzierbare, versionierte Umgebungen für konsistente Staging-/Production-Parität." },
    ],
    process: processFor("Cloud-Lösungen"),
  },

  "digital-transformation": {
    title: "Digitale Transformation",
    tagline: "Operationen, Kultur und Technologie für eine digital-first Zukunft modernisieren.",
    description: [
      "Digitale Transformation geht über Technologieadoption hinaus — sie stellt neu, wie Ihre Organisation Kundenwert liefert und intern operiert. Teraplus Solutions arbeitet mit Führungsteams an Definition und Umsetzung von Transformations-Roadmaps.",
      "Wir bewerten Ist-Prozesse, identifizieren Automatisierungspotenziale, priorisieren Initiativen nach Impact und implementieren Plattformen und Workflows für nachhaltigen Wandel.",
      "Unser ganzheitlicher Ansatz richtet Menschen, Prozesse und Technologie aus, damit Transformationsinitiativen messbare Verbesserungen in Effizienz, Customer Experience und Wettbewerbsposition liefern.",
    ],
    benefits: [
      { title: "Strategische Roadmap", description: "Priorisierte Initiativen mit klaren Meilensteinen, Budgets und erwarteten Geschäftsergebnissen." },
      { title: "Prozessmodernisierung", description: "Beseitigung manueller Engpässe durch Automatisierung, Integration und neu designte Workflows." },
      { title: "Change Enablement", description: "Training, Dokumentation und Stakeholder-Kommunikation unterstützen organisatorische Adoption." },
      { title: "Messbarer ROI", description: "KPI-Frameworks und Reporting-Dashboards verfolgen Transformationsfortschritt über die Zeit." },
    ],
    process: processFor("Digitale Transformation"),
  },

  "it-consultancy": {
    title: "IT-Beratung",
    tagline: "Expertenführung zur Ausrichtung von Technologieinvestitionen auf Geschäftsziele.",
    description: [
      "Technologieentscheidungen haben langfristige Auswirkungen auf Kosten, Agilität und Risiko. Unsere IT-Beratung bietet unabhängige, herstellerneutrale Beratung für informierte Entscheidungen zu Architektur, Vendors und Delivery-Modellen.",
      "Wir führen Technologie-Assessments durch, entwickeln IT-Strategien, bewerten Build-vs-Buy und unterstützen Beschaffung mit technischer Due Diligence.",
      "Ob schnelles Skalieren, Systemkonsolidierung oder Compliance-Audits — unsere Berater bringen praktische Erfahrung über Branchen und Tech-Stacks hinweg.",
    ],
    benefits: [
      { title: "Herstellerneutrale Beratung", description: "Empfehlungen basierend auf Ihren Anforderungen, nicht Vendor-Anreizen oder Reseller-Deals." },
      { title: "Risikoreduktion", description: "Frühe Identifikation von Technical Debt, Security Gaps und Skalierungsgrenzen." },
      { title: "Kostentransparenz", description: "Transparente Total-Cost-of-Ownership-Analyse für vorgeschlagene Technologieinvestitionen." },
      { title: "Executive Alignment", description: "Klare Kommunikation technischer Konzepte für informierte Führungsentscheidungen." },
    ],
    process: processFor("IT-Beratung"),
  },

  "technology-advisory": {
    title: "Technology Advisory",
    tagline: "Zukunftsorientierte Technologieberatung für strategische Entscheidungsträger.",
    description: [
      "Technologielandschaften entwickeln sich schnell. Unsere Technology-Advisory-Services helfen Führungskräften und Product Leaders, Trends zu verstehen, neue Plattformen zu bewerten und Investitionen für Wettbewerbsvorteil zu planen.",
      "Wir bieten Board-Briefings, Technology-Radar-Assessments, Innovation-Workshops und Proof-of-Concept-Entwicklung zur Entrisikung neuer Capabilities.",
      "Advisory-Engagements sind auf Branchenkontext, regulatorisches Umfeld und organisatorische Reife zugeschnitten — mit actionable Insights statt generischer Trendberichte.",
    ],
    benefits: [
      { title: "Trendanalyse", description: "Kuratierte Bewertung relevanter Technologien inkl. KI, Cloud und Integrationsplattformen." },
      { title: "Proof of Concept", description: "Schnelle Prototypen validieren Machbarkeit vor Vollinvestition." },
      { title: "Investitionspriorisierung", description: "Frameworks ranken Initiativen nach strategischem Wert, Risiko und Ressourcenbedarf." },
      { title: "Executive Briefings", description: "Prägnante, business-fokussierte Präsentationen für Leadership und Board-Stakeholder." },
    ],
    process: processFor("Technology Advisory"),
  },

  "business-automation": {
    title: "Business Automation",
    tagline: "Repetitive Arbeit eliminieren und Operationen mit intelligenter Automatisierung beschleunigen.",
    description: [
      "Manuelle Prozesse drainieren Produktivität, erzeugen Fehler und limitieren Skalierung. Teraplus Solutions entwirft und implementiert Business-Automation-Lösungen, die Systeme verbinden, Workflows orchestrieren und Teams für hochwertige Arbeit freisetzen.",
      "Wir automatisieren Dokumentenverarbeitung, Approval-Chains, Datensynchronisation, Reporting und Kundenkommunikation mit Custom Integrations, RPA und Workflow Engines.",
      "Jede Automatisierungsinitiative beginnt mit Prozessmapping und ROI-Analyse für höchst-impactvolle Chancen.",
    ],
    benefits: [
      { title: "Reduzierter manueller Aufwand", description: "Automatisierte Übergaben und Dateneingabe sparen wöchentlich Stunden repetitiver Arbeit." },
      { title: "Weniger Fehler", description: "Konsistente, regelbasierte Verarbeitung eliminiert menschliche Fehler bei Routineaufgaben." },
      { title: "Schnellere Zykluszeiten", description: "Beschleunigte Approvals, Rechnungsstellung, Onboarding und Fulfillment durch optimierte Workflows." },
      { title: "Audit-Sichtbarkeit", description: "Vollständige Logs automatisierter Aktionen für Compliance-Reporting und Prozessverbesserung." },
    ],
    process: processFor("Business Automation"),
  },

  "erp-solutions": {
    title: "ERP-Lösungen",
    tagline: "Unified Enterprise Resource Planning für Finance, Operations und Supply Chain.",
    description: [
      "ERP-Systeme zentralisieren kritische Business-Funktionen — von Accounting und Inventory bis Manufacturing und HR. Wir helfen bei Auswahl, Implementierung, Anpassung und Integration von ERP-Plattformen.",
      "Unsere ERP-Services umfassen Requirements Analysis, Data Migration, Modulkonfiguration, User Training und laufende Optimierung für Ihr operatives Modell.",
      "Ob neues ERP oder Modernisierung einer Legacy-Installation — wir minimieren Störungen und maximieren Adoption über Abteilungen hinweg.",
    ],
    benefits: [
      { title: "Unified Data", description: "Single Source of Truth über Finance, Inventory, Procurement und Operations." },
      { title: "Prozessstandardisierung", description: "Konsistente Workflows und Reporting über Abteilungen und Business Units." },
      { title: "Regulatorische Compliance", description: "Eingebaute Controls, Audit Trails und Reporting für Finanz- und Branchenregulierung." },
      { title: "Integrationsbereit", description: "Anbindungen an CRM, E-Commerce, Warehouse und Drittsysteme via APIs." },
    ],
    process: processFor("ERP-Lösungen"),
  },

  "crm-solutions": {
    title: "CRM-Lösungen",
    tagline: "Customer-Relationship-Plattformen für Sales, Service und Retention.",
    description: [
      "CRM-Systeme sind das Rückgrat von Sales Pipelines, Marketing Campaigns und Support Operations. Teraplus Solutions implementiert und passt CRM-Plattformen an Ihren Customer Lifecycle an.",
      "Wir konfigurieren Lead Management, Opportunity Tracking, Kundensegmentierung, E-Mail-Automation und Service-Desk-Workflows — integriert mit bestehenden Marketing-, Billing- und Kommunikationstools.",
      "CRM-Projekte betonen User Adoption durch intuitive Konfiguration, rollenbasierte Dashboards und Trainingsprogramme für Sales- und Support-Teams.",
    ],
    benefits: [
      { title: "Pipeline-Sichtbarkeit", description: "Echtzeit-Dashboards mit Deal-Stages, Forecasts und Team-Performance-Metriken." },
      { title: "Automatisiertes Follow-up", description: "Getriggerte E-Mails, Task-Zuweisungen und Reminder halten Leads engaged." },
      { title: "360-Grad-Kundensicht", description: "Konsolidierte Historie von Interaktionen, Käufen und Support-Tickets in einem Profil." },
      { title: "Marketing-Alignment", description: "Integration mit E-Mail-Plattformen, Ad Tracking und Campaign-Analytics-Tools." },
    ],
    process: processFor("CRM-Lösungen"),
  },

  "ai-integration": {
    title: "KI-Integration",
    tagline: "Praktische KI in Ihre Produkte und Workflows eingebettet.",
    description: [
      "Künstliche Intelligenz transformiert Datenanalyse, Kundenservice und Entscheidungsautomatisierung. Wir integrieren KI-Capabilities — von LLMs bis Predictive Analytics — in bestehende Systeme und neue Produkte.",
      "Unsere KI-Integration umfasst Use-Case-Identifikation, Modellauswahl, Data-Pipeline-Design, API-Integration, Guardrails für Responsible AI und Monitoring auf Accuracy und Drift.",
      "Fokus auf produktionsreife KI-Implementierungen mit messbarem Business Value statt experimenteller Prototypen.",
    ],
    benefits: [
      { title: "Intelligente Automatisierung", description: "KI-gestützte Dokumentenverarbeitung, Klassifikation und Decision Support für komplexe Tasks." },
      { title: "Verbesserte Customer Experience", description: "Conversational Interfaces, personalisierte Empfehlungen und Smart Search." },
      { title: "Datengetriebene Insights", description: "Predictive Models und Analytics für Trends und Anomalien in operativen Daten." },
      { title: "Responsible AI Practices", description: "Guardrails, Human Oversight und Transparenzmaßnahmen für sicheres KI-Deployment." },
    ],
    process: processFor("KI-Integration"),
  },

  "api-development": {
    title: "API-Entwicklung",
    tagline: "Robuste, gut dokumentierte APIs verbinden Ihre Systeme und Partner.",
    description: [
      "APIs sind das Bindegewebe moderner Software-Ökosysteme. Wir entwerfen und entwickeln RESTful und GraphQL APIs für sicheren, effizienten Datenaustausch zwischen Apps, Partnern und Devices.",
      "API-Entwicklung umfasst Authentifizierung, Rate Limiting, Versioning-Strategien, umfassende Dokumentation und Developer Portals für interne und externe Consumer.",
      "Wir modernisieren Legacy-Integrationen durch saubere API-Layer um bestehende Systeme — für schrittweise Migration ohne disruptive Rewrites.",
    ],
    benefits: [
      { title: "Nahtlose Integration", description: "Standardisierte Endpoints vereinfachen Verbindungen zwischen internen und Drittsystemen." },
      { title: "Developer Experience", description: "Klare Dokumentation, SDKs und Sandbox-Umgebungen beschleunigen Partner-Onboarding." },
      { title: "Security First", description: "OAuth 2.0, API Keys, Verschlüsselung und Input Validation schützen sensible Datenaustausche." },
      { title: "Performance at Scale", description: "Caching, Pagination und effizientes Query Design für High-Throughput-API-Consumption." },
    ],
    process: processFor("API-Entwicklung"),
  },

  "database-design": {
    title: "Datenbankdesign",
    tagline: "Zuverlässige Datenarchitektur für Performance, Integrität und Wachstum.",
    description: [
      "Daten gehören zu Ihren wertvollsten Assets. Teraplus Solutions designt Schemas, Migrationsstrategien und Optimierungspläne für relationale, dokumentenbasierte und hybride Data Stores.",
      "Wir modellieren Entities und Beziehungen, definieren Indexing-Strategien, implementieren Backup/Recovery und etablieren Data Governance gemäß Compliance-Anforderungen.",
      "Ob Greenfield Data Layers oder Refactoring Legacy-Datenbanken — Integrität, Query Performance und langfristige Wartbarkeit stehen im Vordergrund.",
    ],
    benefits: [
      { title: "Optimierte Performance", description: "Effiziente Schemas, Indizes und Query Plans halten Speed bei wachsenden Datenvolumen." },
      { title: "Datenintegrität", description: "Constraints, Validierungsregeln und Transaction Management verhindern Korruption und Inkonsistenz." },
      { title: "Migrations-Expertise", description: "Zero-Downtime-Migrationspfade von Legacy-Datenbanken zu modernen Plattformen." },
      { title: "Compliance-ready", description: "Verschlüsselung, Access Controls und Retention Policies für regulatorische Anforderungen." },
    ],
    process: processFor("Datenbankdesign"),
  },

  "ui-ux-design": {
    title: "UI/UX-Design",
    tagline: "Human-centered Design macht komplexe Software einfach nutzbar.",
    description: [
      "Großartige Software beginnt mit Nutzerverständnis. Unser UI/UX-Team recherchiert Bedürfnisse, mappt Journeys, erstellt Wireframes und Prototypen und liefert polierte Visual Designs für die Entwicklung.",
      "Wir wenden Usability-Heuristiken, Accessibility-Standards (WCAG) und Design-System-Prinzipien für konsistente, inklusive Erlebnisse auf Web und Mobile an.",
      "Deliverables umfassen Personas, Information Architecture, interaktive Prototypen und developer-ready Specs für reibungslosen Engineering-Handoff.",
    ],
    benefits: [
      { title: "User-Research-driven", description: "Designentscheidungen basierend auf Interviews, Analytics und Usability-Testing-Feedback." },
      { title: "Barrierefreie Interfaces", description: "WCAG-konforme Designs für Nutzer aller Fähigkeiten und Assistive Technologies." },
      { title: "Design Systems", description: "Wiederverwendbare Component Libraries für Konsistenz und schnellere Future Development." },
      { title: "Rapid Prototyping", description: "Interaktive Mockups zur Stakeholder-Validierung vor Entwicklungsinvestition." },
    ],
    process: processFor("UI/UX-Design"),
  },

  "devops": {
    title: "DevOps",
    tagline: "Optimierte Delivery-Pipelines liefern Code schneller und zuverlässiger.",
    description: [
      "DevOps-Praktiken verbinden Development und Operations für Continuous Integration, automatisierte Tests und zuverlässige Deployments. Teraplus Solutions implementiert DevOps-Pipelines passend zu Teamstruktur und Release-Cadence.",
      "Wir konfigurieren CI/CD-Workflows, Container-Orchestrierung, Infrastruktur-Monitoring und Incident-Response — reduzieren Deployment-Risiko und beschleunigen Feature-Delivery.",
      "DevOps-Engagements umfassen Kultur- und Prozessempfehlungen neben Tooling — für nachhaltige Verbesserungen über initiales Setup hinaus.",
    ],
    benefits: [
      { title: "Schnellere Releases", description: "Automatisierte Build-, Test- und Deploy-Pipelines verkürzen Release-Zyklen von Wochen auf Stunden." },
      { title: "Verbesserte Zuverlässigkeit", description: "Automatisierte Tests, Rollback-Fähigkeiten und Blue-Green-Deployments minimieren Downtime." },
      { title: "Infrastruktur-Sichtbarkeit", description: "Monitoring-, Alerting- und Logging-Dashboards für proaktive Issue Detection." },
      { title: "Team-Effizienz", description: "Self-Service-Umgebungen und standardisierte Workflows reduzieren operativen Toil." },
    ],
    process: processFor("DevOps"),
  },

  "managed-it-services": {
    title: "Managed IT Services",
    tagline: "Proaktives IT-Management hält Ihre Technologie reibungslos am Laufen.",
    description: [
      "Internes IT-Infrastrukturmanagement erfordert Spezialkenntnisse, 24/7-Verfügbarkeit und kontinuierliche Investition. Unsere Managed IT Services bieten umfassende Aufsicht über Systeme, Netzwerke und Endpoints.",
      "Wir bieten proaktives Monitoring, Patch Management, Backup-Verifikation, Security Updates und Helpdesk-Support unter planbaren monatlichen Servicevereinbarungen.",
      "Managed Services entlasten Ihr internes Team für strategische Initiativen, während wir tägliche operative Zuverlässigkeit sichern.",
    ],
    benefits: [
      { title: "Proaktives Monitoring", description: "24/7 System Health Checks erkennen und lösen Issues vor Nutzerimpact." },
      { title: "Planbare Kosten", description: "Fixe Monatspreise vereinfachen Budgetierung vs. reaktive Break-Fix-Modelle." },
      { title: "Security Maintenance", description: "Regelmäßiges Patching, Antivirus-Updates und Vulnerability Remediation nach Plan." },
      { title: "Dedizierter Support", description: "Reaktiver Helpdesk mit definierten SLAs für Incident Response und Resolution." },
    ],
    process: processFor("Managed IT Services"),
  },

  "technical-support": {
    title: "Technischer Support",
    tagline: "Reaktiver Helpdesk und technische Assistenz, wenn Ihr Team sie am meisten braucht.",
    description: [
      "Technologieprobleme stören Produktivität und frustrieren Nutzer. Teraplus Solutions bietet strukturierten technischen Support mit definierten Response Times, Eskalationspfaden und Knowledge-Base-Entwicklung.",
      "Unser Support-Team übernimmt Incident Triage, Troubleshooting, Remote Assistance und Vendor-Koordination für Hardware- und Software-Issues.",
      "Wir ergänzen interne IT-Teams oder dienen als vollständig ausgelagerte Support-Funktion — skalierbar nach Betriebszeiten und Nutzerbasis.",
    ],
    benefits: [
      { title: "Definierte SLAs", description: "Garantierte Response- und Resolution-Zeiten nach Schweregrad und Business Impact." },
      { title: "Multi-Channel-Support", description: "Assistenz via E-Mail, Telefon, Chat und Ticketing für Nutzerkomfort." },
      { title: "Knowledge Base", description: "Dokumentierte Lösungen und Self-Service-Artikel reduzieren wiederkehrende Incidents." },
      { title: "Eskalationsmanagement", description: "Klare Pfade zu Senior Engineers und Vendor-Koordination für komplexe Probleme." },
    ],
    process: processFor("Technischer Support"),
  },

  "network-infrastructure": {
    title: "Netzwerkinfrastruktur",
    tagline: "Zuverlässiges, sicheres Netzwerkdesign für vernetzte moderne Arbeitsplätze.",
    description: [
      "Netzwerkinfrastruktur untermauert jede digitale Interaktion in Ihrer Organisation. Wir designen, implementieren und warten kabelgebundene und drahtlose Netzwerke, VPNs, Firewalls und SD-WAN für Büros, Rechenzentren und Remote Workforce.",
      "Netzwerkengineers führen Site Surveys, Capacity Planning, Segmentierungsdesign und Performance-Optimierung durch — Connectivity erfüllt Business-Anforderungen.",
      "Von Büroumzügen bis Multi-Site-Expansion liefern wir sichere, skalierbare und verwaltbare Netzwerkinfrastruktur.",
    ],
    benefits: [
      { title: "Sichere Segmentierung", description: "Netzwerkzonen isolieren sensible Systeme und limitieren laterale Bewegungsrisiken." },
      { title: "Hohe Verfügbarkeit", description: "Redundante Links, Failover-Konfigurationen und Load Balancing für unterbrechungsfreie Connectivity." },
      { title: "Remote Access", description: "VPN- und Zero-Trust-Lösungen ermöglichen sicheres Arbeiten von überall." },
      { title: "Performance-Optimierung", description: "QoS-Policies und Bandbreitenmanagement für Voice, Video und kritische Apps." },
    ],
    process: processFor("Netzwerkinfrastruktur"),
  },

  "server-infrastructure": {
    title: "Serverinfrastruktur",
    tagline: "Enterprise-grade Serverumgebungen für Stabilität und Performance.",
    description: [
      "Serverinfrastruktur bleibt kritisch für Apps, Datenbanken, File Services und Virtualisierung. Teraplus Solutions designt und verwaltet On-Premises-, Hybrid- und Cloud-Serverumgebungen.",
      "Wir übernehmen Hardware-Spezifikation, OS-Hardening, Virtualisierungsplattformen, Storage-Konfiguration und Disaster-Recovery-Planung.",
      "Serverinfrastruktur-Services stellen sicher, dass Workloads auf zuverlässigen, richtig dimensionierten und gut gewarteten Fundamenten laufen.",
    ],
    benefits: [
      { title: "Rechts dimensionierte Hardware", description: "Capacity Planning matched Server-Ressourcen an tatsächliche Workload-Anforderungen." },
      { title: "Gehärtete Konfigurationen", description: "Security Baselines, Patch-Schedules und Access Controls für Serverumgebungen." },
      { title: "Virtualisierungseffizienz", description: "VMware-, Hyper-V- oder Proxmox-Deployments maximieren Hardware-Auslastung." },
      { title: "Disaster Recovery", description: "Backup, Replication und Recovery-Procedures regelmäßig getestet." },
    ],
    process: processFor("Serverinfrastruktur"),
  },

  "cybersecurity": {
    title: "Cybersicherheit",
    tagline: "Umfassender Schutz gegen sich entwickelnde digitale Bedrohungen.",
    description: [
      "Cyber-Bedrohungen werden raffinierter und häufiger. Teraplus Solutions liefert Cybersicherheits-Services von Risk Assessment über Security Architecture und Penetration Testing bis Incident-Response-Planung.",
      "Wir implementieren Layered Defenses: Endpoint Protection, Network Security, Identity Management, E-Mail-Filtering und Security Awareness Training.",
      "Unser Security-Ansatz orientiert sich an NIST und ISO 27001 — strukturierte Verbesserungspfade für jede Reife-Stufe.",
    ],
    benefits: [
      { title: "Risk Assessment", description: "Identifikation und Priorisierung von Schwachstellen in Ihrer Technologieumgebung." },
      { title: "Layered Defense", description: "Mehrere Security Controls schützen Endpoints, Netzwerke, Apps und Daten." },
      { title: "Compliance Support", description: "Security Controls und Dokumentation aligned mit Branchenregulierung und Standards." },
      { title: "Incident Preparedness", description: "Response Plans, Tabletop Exercises und Recovery Procedures für Security Events." },
    ],
    process: processFor("Cybersicherheit"),
  },

  "system-integration": {
    title: "Systemintegration",
    tagline: "Disparate Systeme zu einem unified, effizienten Technologie-Ökosystem verbinden.",
    description: [
      "Organisationen sammeln Software von vielen Vendors, Akquisitionen und Abteilungskäufen. Systemintegration eliminiert Data Silos durch Verbindung von Apps, Datenbanken und Services zu kohärenten Workflows.",
      "Wir designen Integrationsarchitekturen mit APIs, Message Queues, ETL-Pipelines und Middleware für zuverlässige Datensynchronisation im Tech Stack.",
      "Integrationsprojekte umfassen Data-Flow-Mapping, Error Recovery, Transaction Health Monitoring und Dependency-Dokumentation für langfristige Wartbarkeit.",
    ],
    benefits: [
      { title: "Eliminierte Data Silos", description: "Konsistente, synchronisierte Daten über CRM, ERP, E-Commerce und Custom Apps." },
      { title: "Automatisierte Workflows", description: "Event-driven Integrationen triggern Aktionen systemübergreifend ohne manuellen Eingriff." },
      { title: "Reduzierte Duplikation", description: "Single Data Entry Points propagieren Updates an alle verbundenen Systeme." },
      { title: "Integrations-Monitoring", description: "Dashboards und Alerts für fehlgeschlagene Transaktionen, Latenz und Data-Quality-Issues." },
    ],
    process: processFor("Systemintegration"),
  },

  "maintenance-support": {
    title: "Wartung & Support",
    tagline: "Software und Systeme gesund halten mit laufender Pflege und Updates.",
    description: [
      "Software und Infrastruktur brauchen nach dem Launch kontinuierliche Aufmerksamkeit. Wartungs- und Support-Services liefern Bugfixes, Security Patches, Performance-Optimierung und Feature Enhancements planbar.",
      "Wir etablieren SLAs, Change-Management-Procedures und Release-Kalender — Balance zwischen Stabilität und laufender Verbesserung.",
      "Ob Custom App, Website oder integrierte Plattform — Ihre Technologie bleibt sicher, kompatibel und aligned mit Nutzererwartungen.",
    ],
    benefits: [
      { title: "Geplante Updates", description: "Regelmäßige Patch-Zyklen für Security, Dependencies und Plattform-Kompatibilität." },
      { title: "Bug Resolution", description: "Priorisierte Defect Fixes mit transparentem Tracking und Kommunikation." },
      { title: "Performance Tuning", description: "Laufende Optimierung von Queries, Caching und Ressourcennutzung." },
      { title: "Enhancement Roadmap", description: "Kollaborative Planung inkrementeller Feature-Ergänzungen und Verbesserungen." },
    ],
    process: processFor("Wartung & Support"),
  },
};
