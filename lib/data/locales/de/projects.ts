import type { ProjectContent } from "@/lib/types/content";

export const projectOverrides: Record<string, Partial<ProjectContent>> = {
  "healthcare-patient-portal": {
    title: "Healthcare-Patientenportal-Plattform",
    excerpt:
      "Ein sicheres, HIPAA-konformes Patientenportal mit Terminplanung, Zugriff auf medizinische Unterlagen und Telehealth-Integration für ein regionales Gesundheitsnetzwerk.",
    challenge:
      "Ein regionaler Gesundheitsdienstleister musste fragmentierte Patientenkommunikationstools durch ein einheitliches digitales Portal ersetzen. Bestehende Systeme erforderten Anrufe für Termine, boten keine sichere Nachrichtenübermittlung und keine Telehealth-Integration. Klinisches Personal verbrachte viel Zeit mit administrativen Aufgaben, die selbstbedient werden könnten.",
    approach:
      "Teraplus Solutions führte Discovery-Workshops mit klinischen und administrativen Stakeholdern durch, um Patientenjourneys und Compliance-Anforderungen zu kartieren. Wir entwarfen ein responsives Webportal mit rollenbasiertem Zugriff, verschlüsselter Nachrichtenübermittlung, EHR-Integration über HL7-FHIR-APIs und einem Telehealth-Modul an die Video-Plattform des Anbieters angebunden. Sicherheit wurde durch Penetrationstests und HIPAA-Control-Mapping vor dem Launch validiert.",
    outcome:
      "Das Portal reduzierte Terminanfrufe um 40 %, ermöglichte sicheren Dokumentenaustausch für über 50.000 registrierte Patienten und schuf die Grundlage für erweiterte Telehealth-Services. Patientenzufriedenheitswerte für digitale Interaktionen stiegen im ersten Quartal nach dem Launch messbar.",
  },
  "ecommerce-omnichannel-platform": {
    title: "Omnichannel-E-Commerce-Plattform",
    excerpt:
      "Eine skalierbare E-Commerce-Plattform mit Online-Shop, Bestandsverwaltung und Marketplace-Kanälen für ein Multi-Brand-Retail-Geschäft.",
    challenge:
      "Ein wachsendes Retail-Geschäft verwaltete separate Systeme für Online-Shop, Lagerbestand und Marketplace-Listings. Manuelle Synchronisation verursachte Überverkäufe, inkonsistente Preise und verzögerte Auftragsabwicklung in Spitzenzeiten.",
    approach:
      "Wir architektierten eine zentrale Commerce-Plattform mit Echtzeit-Bestandssynchronisation, einheitlichem Produktkatalog und automatischer Auftragsweiterleitung an Fulfillment-Center. API-Integrationen verbanden die Plattform mit großen Marketplaces, Zahlungsanbietern und Versanddienstleistern. Auto-scaling Cloud-Infrastruktur wurde für saisonale Traffic-Spitzen konfiguriert.",
    outcome:
      "Bestandsgenauigkeit verbesserte sich auf 99,5 %, Auftragsbearbeitungszeit sank um 35 %, und die Plattform bewältigte eine 300-prozentige Traffic-Steigerung in der Hochsaison ohne Performance-Einbußen. Der einheitliche Katalog reduzierte manuelle Listing-Updates über Kanäle um 80 %.",
  },
  "manufacturing-production-dashboard": {
    title: "Fertigungs-Produktions-Dashboard",
    excerpt:
      "Ein Echtzeit-Produktionsmonitoring-Dashboard, das Shopfloor-Ausrüstung mit Unternehmensplanungssystemen für einen Industriehersteller verbindet.",
    challenge:
      "Ein Industriehersteller fehlte Transparenz über Produktionslinienleistung an drei Standorten. Daten von SPS und manuellen Schichtberichten existierten in Silos, was Engpässe, Qualitätsmetriken und schnelle Reaktion auf Ausfälle erschwerte.",
    approach:
      "Teraplus Solutions implementierte eine IoT-Datensammelschicht, die Maschinentelemetrie vom Shopfloor aggregierte. Ein Echtzeit-Dashboard visualisierte Produktionsraten, Ausfallzeiten und Qualitätsindikatoren neben ERP-Produktionsaufträgen. Alert-Regeln benachrichtigten Vorgesetzte bei Schwellenüberschreitungen, historische Analytics unterstützten kontinuierliche Verbesserung.",
    outcome:
      "Ungeplante Ausfallzeiten sanken innerhalb von sechs Monaten um 22 % durch schnellere Erkennung. Produktionsmanager erhielten Schicht-Transparenz, die zuvor manuelle Berichtserstellung erforderte. Qualitätsdefekt-Tracking verbesserte Rückverfolgbarkeit über Chargen und Linien.",
  },
  "logistics-fleet-tracking-system": {
    title: "Flotten-Tracking- und Dispatch-System",
    excerpt:
      "Eine mobile Flottenmanagement-Plattform mit Echtzeit-Fahrzeugtracking, Routenoptimierung und Liefernachweis für einen Logistikbetrieb.",
    challenge:
      "Ein Logistikunternehmen koordinierte Lieferungen per Telefon und Tabellen, was ineffizientes Routing, begrenzte Kundentransparenz und Streit über Lieferbestätigungen verursachte. Fahrern fehlte ein standardisiertes Mobile-Tool für Navigation und Statusupdates.",
    approach:
      "Wir entwickelten eine Dispatch-Webanwendung mit Android- und iOS-Fahrer-Apps mit GPS-Tracking, optimierter Routenzuweisung, digitalem Liefernachweis mit Fotodokumentation und Kundenbenachrichtigungen. Ein Kunden-Tracking-Portal lieferte Ankunftszeitschätzungen über teilbare Links integriert mit dem bestehenden CRM.",
    outcome:
      "Durchschnittliche Lieferungen pro Fahrer stiegen um 18 %, Kundenanfragen zum Sendungsstatus sanken um 50 %, und Liefernachweis-Streitigkeiten wurden in Minuten mit zeitgestempelten digitalen Aufzeichnungen gelöst.",
  },
  "fintech-payment-api": {
    title: "Payment-Processing-API-Plattform",
    excerpt:
      "Eine sichere, PCI-konforme Payment-API, die ein FinTech-Produkt befähigt, Transaktionen zu verarbeiten, Abonnements zu verwalten und Abstimmungsberichte zu erzeugen.",
    challenge:
      "Ein FinTech-Startup musste schnell Zahlungsfähigkeiten starten und PCI-DSS erfüllen. Payment-Infrastruktur intern zu bauen würde den Launch um Monate verzögern und Compliance-Expertise erfordern, die dem Team fehlte.",
    approach:
      "Teraplus Solutions entwarf eine Payment-API-Schicht, die mehrere Payment-Gateways hinter einer einheitlichen Schnittstelle abstrahiert. Die Architektur umfasste Kartentokenisierung, idempotente Transaktionsverarbeitung, Webhook-Lieferung für Statusupdates und automatisierte Abstimmungsberichte. Sicherheitskontrollen wurden für PCI-Assessment dokumentiert, Lasttests validierten den Durchsatz für prognostizierte Volumina.",
    outcome:
      "Die Plattform verarbeitete erste Live-Transaktionen innerhalb von 12 Wochen nach Projektstart. Transaktionserfolgsraten übertrafen 98,5 %, und die einheitliche API reduzierte Integrationsaufwand für nachfolgende Payment-Features.",
  },
  "education-learning-management-system": {
    title: "Learning-Management-System",
    excerpt:
      "Eine cloud-gehostete LMS-Plattform für Kursbereitstellung, Prüfungen und Fortschrittsverfolgung für eine Bildungseinrichtung.",
    challenge:
      "Eine Bildungseinrichtung nutzte E-Mail, File-Shares und ein Legacy-LMS ohne Mobile-Support und moderne Analytics. Dozenten hatten Schwierigkeiten, Studierendenfortschritt zu verfolgen, und Administratoren konnten Akkreditierungsberichte nicht effizient erstellen.",
    approach:
      "Wir bauten ein Multi-Tenant-LMS mit Kursauthoring-Tools, Quiz- und Aufgabenmodulen, Notenbuch und Fortschritts-Dashboards. Die Plattform unterstützte SCORM-Import, Video-Hosting, Foren und automatisierte Akkreditierungsberichte. Barrierefreiheit wurde gegen WCAG 2.1 AA validiert.",
    outcome:
      "Kursabschlussraten verbesserten sich um 15 % durch bessere Fortschrittssichtbarkeit und Mobile-Zugang. Dozentenzeit für Verwaltung sank deutlich, und Akkreditierungsberichte, die zuvor Wochen dauerten, werden on demand generiert.",
  },
  "enterprise-crm-integration": {
    title: "Enterprise-CRM-Integrations-Hub",
    excerpt:
      "Eine Integrationsschicht, die CRM, ERP, Marketing-Automatisierung und Support-Plattformen für eine Professional-Services-Organisation verbindet.",
    challenge:
      "Eine Professional-Services-Firma betrieb getrennte CRM-, ERP-, E-Mail-Marketing- und Helpdesk-Systeme. Vertrieb fehlte Sicht auf Projektlieferstatus, Marketing konnte CRM-Segmentierung nicht nutzen, und Finance reconcilierte manuell zwischen Plattformen.",
    approach:
      "Teraplus Solutions kartierte Datenflüsse über alle vier Plattformen und implementierte einen Integrations-Hub mit Event-Driven-Architecture. Bidirektionale Synchronisation hielt Kundendaten, Projektstatus, Rechnungen und Support-Tickets konsistent. Automatisierte Workflows triggerten Marketing-Sequenzen basierend auf CRM-Pipeline-Änderungen und erstellten Tickets aus Kundenportal-Einreichungen.",
    outcome:
      "Datenduplikation wurde eliminiert, Sales-to-Delivery-Übergabezeit sank um 60 %, und Marketing-Kampagnen-Targeting verbesserte sich durch einheitliche Kundensegmentierung. Finance-Abstimmungszyklen verkürzten sich von Tagen auf Stunden.",
  },
  "cloud-migration-modernization": {
    title: "Cloud-Migration und Infrastrukturmodernisierung",
    excerpt:
      "Eine phasenweise Migration von On-Premises-Anwendungen und Infrastruktur zu einer Cloud-native-Architektur für eine Energieorganisation.",
    challenge:
      "Eine Energieorganisation betrieb kritische Anwendungen auf alternden On-Premises-Servern mit begrenzten Disaster-Recovery-Fähigkeiten. Hardware-Refresh-Zyklen waren kostspielig, Skalierung erforderte lange Beschaffungsprozesse, und Remote-Zugang für Feldteams war unzuverlässig.",
    approach:
      "Wir entwickelten eine phasenweise Cloud-Migrations-Roadmap mit Priorisierung nach Geschäftskritikalität und Migrationskomplexität. Infrastruktur wurde per Infrastructure-as-Code bereitgestellt, CI/CD-Pipelines etabliert, und ein Hybridmodell hielt sichere Verbindungen zu verbleibenden On-Premises-Systemen. Monitoring, Alerting und Backup-Richtlinien wurden nach operativen Anforderungen konfiguriert.",
    outcome:
      "Vierzehn Anwendungen wurden im geplanten Zeitrahmen ohne ungeplante Ausfallzeit beim Cutover migriert. Infrastrukturkosten sanken um 25 % gegenüber dem vorherigen Hardware-Refresh-Zyklus, und Disaster-Recovery-RTO verbesserten sich von Tagen auf Stunden.",
  },
};
