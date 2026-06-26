import type { IndustryContent } from "@/lib/types/content";

export const industryOverrides: Record<string, Partial<IndustryContent>> = {
  healthcare: {
    title: "Gesundheitswesen und Life Sciences",
    description:
      "Teraplus Solutions unterstützt Gesundheitsdienstleister, Medizintechnikunternehmen und Life-Sciences-Organisationen mit sicheren, compliance-konformen Technologielösungen. Wir verstehen die Sensibilität von Patientendaten und die regulatorische Landschaft im Healthcare-IT-Bereich.",
    challenges: [
      "Patientendaten schützen und gleichzeitig klinischem Personal geräte- und standortübergreifenden Zugriff ermöglichen",
      "Elektronische Patientenakten mit Abrechnung, Terminplanung und Laborsystemen integrieren",
      "HIPAA, DSGVO und regionale Healthcare-Compliance-Anforderungen erfüllen",
      "Legacy-Systeme modernisieren, ohne kritische Versorgungs-Workflows zu stören",
    ],
  },
  "financial-services": {
    title: "Finanzdienstleistungen",
    description:
      "Banken, Versicherungen, Fintech-Startups und Investmentgesellschaften verlassen sich auf Technologie, die sicher, prüfbar und rund um die Uhr verfügbar ist. Wir liefern FinTech-Lösungen mit rigorosen Sicherheitskontrollen und regulatorischem Bewusstsein.",
    challenges: [
      "Transaktionsintegrität und Audit-Trails in verteilten Systemen aufrechterhalten",
      "Innovationsgeschwindigkeit mit strengen regulatorischen Pflichten in Einklang bringen",
      "Betrug in Echtzeit über digitale Kanäle erkennen und verhindern",
      "Von Legacy-Kernbankensystemen zu modernen Cloud-Architekturen migrieren",
    ],
  },
  "retail-ecommerce": {
    title: "Einzelhandel und E-Commerce",
    description:
      "Händler und E-Commerce-Unternehmen benötigen Technologie für nahtlose Kundenerlebnisse, Echtzeit-Inventarverwaltung und Skalierung bei Spitzennachfrage. Wir bauen Omnichannel-Plattformen, die Online- und Store-Operationen verbinden.",
    challenges: [
      "Traffic-Spitzen bei Aktionen und Saisons ohne Ausfallzeiten bewältigen",
      "Inventar, Preise und Bestellungen über mehrere Vertriebskanäle synchronisieren",
      "Kundenerlebnisse personalisieren und Datenschutzpräferenzen respektieren",
      "Zahlungsgateways, Versanddienstleister und Marktplatzplattformen integrieren",
    ],
  },
  manufacturing: {
    title: "Fertigung und Industrie",
    description:
      "Fertigungsunternehmen sind auf Technologie angewiesen, um Produktion zu optimieren, Lieferketten zu steuern und Qualitätsstandards einzuhalten. Teraplus Solutions liefert Industriesoftware, IoT-Integrationen und ERP-Implementierungen für Fabrikbetrieb.",
    challenges: [
      "Shopfloor-Ausrüstung mit Unternehmensplanungs- und Inventarsystemen verbinden",
      "Produktionsqualität und Rückverfolgbarkeit in komplexen Lieferketten verfolgen",
      "Ungeplante Ausfallzeiten durch vorausschauende Wartung reduzieren",
      "Prozesse über mehrere Produktionsstandorte und Regionen standardisieren",
    ],
  },
  logistics: {
    title: "Logistik und Lieferkette",
    description:
      "Logistik- und Supply-Chain-Unternehmen benötigen Echtzeit-Transparenz, Routenoptimierung und nahtlose Koordination zwischen Lagern, Spediteuren und Kunden. Wir bauen Tracking-Plattformen, Warehouse-Management-Tools und Integrationsschichten.",
    challenges: [
      "End-to-End-Sendungsverfolgung über mehrere Spediteure und Grenzen hinweg",
      "Routen und Lagerbetrieb optimieren, um Kosten und Lieferzeiten zu senken",
      "Legacy-Lagersysteme mit modernen Transportmanagement-Plattformen integrieren",
      "Hochvolumige Datenströme von GPS, RFID und IoT-Sensoren verwalten",
    ],
  },
  education: {
    title: "Bildung und E-Learning",
    description:
      "Bildungseinrichtungen und E-Learning-Anbieter benötigen zugängliche, ansprechende Plattformen für Content-Delivery, Prüfungen und Studierendenverwaltung. Wir entwickeln LMS, virtuelle Klassenzimmer und Verwaltungstools für den Bildungssektor.",
    challenges: [
      "Zuverlässige Online-Lernerfahrungen für diverse Studierendengruppen bereitstellen",
      "Einschreibung, Noten und Akkreditierungsberichte über Abteilungen hinweg verwalten",
      "Barrierefreiheit für Studierende mit unterschiedlichen Bedürfnissen sicherstellen",
      "Studierendendaten gemäß FERPA und regionalen Datenschutzgesetzen schützen",
    ],
  },
  "real-estate": {
    title: "Immobilien und Bau",
    description:
      "Immobilienfirmen, Property Manager und Bauunternehmen profitieren von Technologie, die Listings, Transaktionen, Projektmanagement und Mieterservices optimiert. Wir bauen Immobilienportale, CRM-Integrationen und Field-Management-Apps.",
    challenges: [
      "Immobiliendaten, Dokumente und Kommunikation über Portfolios zentralisieren",
      "Bauprojekte mit Subunternehmern, Lieferanten und Prüfern koordinieren",
      "Virtuelle Touren und digitale Transaktions-Workflows für Remote-Käufer anbieten",
      "Buchhaltung, CRM und Property-Management-Systeme integrieren",
    ],
  },
  hospitality: {
    title: "Gastgewerbe und Reisen",
    description:
      "Hotels, Reisebüros und Hospitality-Gruppen benötigen Technologie für Gästeerlebnisse, Buchungsmanagement und operative Optimierung. Teraplus Solutions liefert Reservierungsplattformen, Gäste-Apps und Backoffice-Automatisierung.",
    challenges: [
      "Buchungen und Verfügbarkeit über OTAs und Direktkanäle verwalten",
      "Personalisierte Gästeerlebnisse vor, während und nach dem Aufenthalt liefern",
      "PMS mit Zahlungs- und Loyalty-Plattformen integrieren",
      "Mehrsprachige, multiwährungsfähige Operationen weltweit unterstützen",
    ],
  },
  "professional-services": {
    title: "Professionelle Dienstleistungen",
    description:
      "Kanzleien, Beratungen, Steuerbüros und Agenturen benötigen Technologie für Kundenengagement, Projektdelivery und Wissensmanagement. Wir bauen Practice-Management-Tools, Kundenportale und Workflow-Automatisierung.",
    challenges: [
      "Abrechenbare Zeit, Projektmeilensteine und Kundenlieferungen präzise erfassen",
      "Vertrauliche Kundendokumente und Kommunikation schützen",
      "Repetitive Verwaltungsaufgaben automatisieren, um abrechenbare Kapazität zu maximieren",
      "Dokumentenmanagement mit CRM und Buchhaltungssystemen integrieren",
    ],
  },
  government: {
    title: "Regierung und öffentlicher Sektor",
    description:
      "Behörden und öffentliche Organisationen benötigen zugängliche, sichere und transparente Technologie. Wir liefern Bürgerportale, Fallmanagementsysteme und Infrastrukturmodernisierung nach Public-Sector-Standards.",
    challenges: [
      "Barrierefreiheit, Sicherheit und Beschaffungsanforderungen für öffentliche Systeme erfüllen",
      "Legacy-Regierungsanwendungen modernisieren bei gleichbleibender Servicekontinuität",
      "Digitale Selbstbedienung für Bürger ermöglichen und persönliche Daten schützen",
      "Technologieprojekte über Abteilungen mit unterschiedlicher technischer Reife koordinieren",
    ],
  },
  energy: {
    title: "Energie und Versorgung",
    description:
      "Energieerzeuger, Versorger und Erneuerbare-Energien-Unternehmen sind auf Technologie für Asset-Monitoring, Kundenabrechnung und regulatorisches Reporting angewiesen. Wir bauen SCADA-Integrationen, Kundenportale und Analytics-Plattformen.",
    challenges: [
      "Verteilte Assets und Infrastruktur über große geografische Gebiete überwachen",
      "Zählerdaten und Abrechnung für Millionen Kunden präzise verarbeiten",
      "Erneuerbare Energiequellen in bestehende Netzmanagementsysteme integrieren",
      "Umweltberichte und regulatorische Compliance-Fristen einhalten",
    ],
  },
  media: {
    title: "Medien und Unterhaltung",
    description:
      "Medienunternehmen, Streaming-Plattformen und Entertainment-Businesses benötigen Technologie für Content-Delivery im großen Maßstab, Rechteverwaltung und Publikumsbindung. Wir entwickeln CMS, Streaming-Integrationen und Audience-Analytics.",
    challenges: [
      "Hochwertiges Streaming für globale Zielgruppen mit geringer Latenz liefern",
      "Digital Rights, Lizenzen und Content-Metadaten plattformübergreifend verwalten",
      "Content über Abos, Werbung und Pay-per-View monetarisieren",
      "Infrastruktur für virale Spitzen und Live-Events skalieren",
    ],
  },
  "non-profit": {
    title: "Non-Profit und NGOs",
    description:
      "Non-Profit-Organisationen und NGOs benötigen kosteneffektive Technologie, die ihre Mission verstärkt, Spender verwaltet und Freiwillige koordiniert. Teraplus Solutions liefert Spendermanagement-Plattformen, Programmtracking und Freiwilligenkoordination.",
    challenges: [
      "Impact mit begrenzten Technologiebudgets und internen IT-Ressourcen maximieren",
      "Spenderbeziehungen, Kampagnen und Förderberichtspflichten verwalten",
      "Freiwillige und Feldoperationen über mehrere Regionen koordinieren",
      "Programmergebnisse gegenüber Geldgebern mit transparentem Reporting nachweisen",
    ],
  },
};
