import type { ProjectContent } from "@/lib/types/content";

export const projectOverrides: Record<string, Partial<ProjectContent>> = {
  "healthcare-patient-portal": {
    title: "Πλατφόρμα Patient Portal Υγειονομικής Περίθαλψης",
    excerpt:
      "Ασφαλές, HIPAA-aligned patient portal για προγραμματισμό ραντεβού, πρόσβαση σε ιατρικά αρχεία και ενσωμάτωση telehealth για περιφερειακό δίκτυο υγείας.",
    challenge:
      "Ένας περιφερειακός πάροχος υγείας χρειαζόταν να αντικαταστήσει κατακερματισμένα εργαλεία επικοινωνίας με ασθενείς με ενιαίο ψηφιακό portal. Τα υπάρχοντα συστήματα απαιτούσαν τηλεφωνικές κλήσεις για ραντεβού, δεν είχαν ασφαλή messaging και δεν προσέφεραν ενσωμάτωση telehealth. Το κλινικό προσωπικό αφιερώνε σημαντικό χρόνο σε διοικητικές εργασίες που θα μπορούσαν να self-serve.",
    approach:
      "Η Teraplus Solutions διεξήγαγε discovery workshops με κλινικά και διοικητικά stakeholders για χαρτογράφηση patient journeys και απαιτήσεων συμμόρφωσης. Σχεδιάσαμε responsive web portal με role-based access, κρυπτογραφημένο messaging, EHR integration μέσω HL7 FHIR APIs και telehealth module συνδεδεμένο με την video πλατφόρμα του παρόχου. Η ασφάλεια επικυρώθηκε με penetration testing και HIPAA control mapping πριν την εκκίνηση.",
    outcome:
      "Το portal μείωσε τις κλήσεις προγραμματισμού ραντεβού κατά 40%, ενεργοποίησε ασφαλή διαμοιρασμό εγγράφων για πάνω από 50.000 εγγεγραμμένους ασθενείς και παρείχε θεμέλιο για επέκταση telehealth υπηρεσιών. Τα satisfaction scores για ψηφιακές αλληλεπιδράσεις αυξήθηκαν μετρήσιμα στο πρώτο τρίμηνο μετά την εκκίνηση.",
  },
  "ecommerce-omnichannel-platform": {
    title: "Omnichannel Πλατφόρμα Ηλεκτρονικού Εμπορίου",
    excerpt:
      "Κλιμακώσιμη e-commerce πλατφόρμα που ενσωματώνει online storefront, διαχείριση αποθέματος και marketplace κανάλια για multi-brand retail λειτουργία.",
    challenge:
      "Μια αναπτυσσόμενη retail λειτουργία διαχειριζόταν ξεχωριστά συστήματα για online store, warehouse inventory και marketplace listings. Ο χειροκίνητος συγχρονισμός προκαλούσε overselling, ασυνέπειες τιμών και καθυστερημένη εκπλήρωση παραγγελιών σε peak περιόδους.",
    approach:
      "Σχεδιάσαμε κεντρική commerce πλατφόρμα με real-time inventory synchronization, ενοποιημένη διαχείριση καταλόγου και αυτοματοποιημένο order routing σε fulfillment centers. API integrations συνέδεσαν την πλατφόρμα με major marketplace κανάλια, payment processors και shipping carriers. Auto-scaling cloud υποδομή ρυθμίστηκε για εποχιακά traffic spikes.",
    outcome:
      "Η ακρίβεια αποθέματος βελτιώθηκε στο 99,5%, ο χρόνος επεξεργασίας παραγγελιών μειώθηκε 35% και η πλατφόρμα διαχειρίστηκε αύξηση traffic 300% στην peak season χωρίς υποβάθμιση απόδοσης. Ο ενοποιημένος κατάλογος μείωσε χειροκίνητες ενημερώσεις listings κατά 80%.",
  },
  "manufacturing-production-dashboard": {
    title: "Dashboard Παραγωγής Βιομηχανίας",
    excerpt:
      "Real-time production monitoring dashboard που συνδέει shop floor εξοπλισμό με enterprise planning συστήματα για βιομηχανικό κατασκευαστή.",
    challenge:
      "Ένας βιομηχανικός κατασκευαστής δεν είχε visibility στην απόδοση γραμμών παραγωγής σε τρεις εγκαταστάσεις. Δεδομένα από PLCs και χειροκίνητες αναφορές βάρδιας υπήρχαν σε silos, δυσκολεύοντας τον εντοπισμό bottlenecks, παρακολούθηση quality metrics και άμεση ανταπόκριση σε θέματα εξοπλισμού.",
    approach:
      "Η Teraplus Solutions ανέπτυξε IoT data collection layer που συγκέντρωνε machine telemetry από shop floor εξοπλισμό. Real-time dashboard οπτικοποίησε ρυθμούς παραγωγής, downtime events και quality indicators δίπλα σε ERP production orders. Alert rules ειδοποιούσαν supervisors για threshold breaches και historical analytics υποστήριξαν continuous improvement.",
    outcome:
      "Το μη προγραμματισμένο downtime μειώθηκε 22% εντός έξι μηνών μέσω ταχύτερου εντοπισμού θεμάτων. Οι production managers απέκτησαν shift-level visibility που προηγουμένως απαιτούσε χειροκίνητη σύνταξη αναφορών. Η παρακολούθηση quality defects βελτίωσε την ιχνηλασιμότητα σε batches και γραμμές παραγωγής.",
  },
  "logistics-fleet-tracking-system": {
    title: "Σύστημα Fleet Tracking & Dispatch",
    excerpt:
      "Mobile-enabled fleet management πλατφόρμα με real-time vehicle tracking, βελτιστοποίηση διαδρομών και proof-of-delivery για logistics λειτουργία.",
    challenge:
      "Μια logistics εταιρεία συντονίζε παραδόσεις με τηλεφωνικές κλήσεις και spreadsheets, με αναποτελεσματική δρομολόγηση, περιορισμένη visibility πελατών και διαφωνίες επιβεβαίωσης παράδοσης. Οι οδηγοί δεν είχαν τυποποιημένο mobile εργαλείο για navigation και status updates.",
    approach:
      "Αναπτύξαμε dispatch management web εφαρμογή με Android και iOS driver apps με GPS tracking, optimized route assignment, digital proof-of-delivery με photo capture και customer notification triggers. Customer tracking portal παρείχε estimated arrival times μέσω shareable links ενσωματωμένων με το CRM της εταιρείας.",
    outcome:
      "Οι μέσες παραδόσεις ανά οδηγό αυξήθηκαν 18%, οι κλήσεις πελατών για status αποστολών μειώθηκαν 50% και διαφωνίες proof-of-delivery επιλύονταν σε λεπτά με timestamped digital records.",
  },
  "fintech-payment-api": {
    title: "Πλατφόρμα Payment Processing API",
    excerpt:
      "Ασφαλές, PCI-compliant payment API που επιτρέπει σε fintech προϊόν επεξεργασία συναλλαγών, διαχείριση subscriptions και reconciliation reports.",
    challenge:
      "Ένα fintech startup χρειαζόταν να λανσάρει payment processing γρήγορα ενώ πληρούσε PCI DSS απαιτήσεις. Η in-house κατασκευή payment infrastructure θα καθυστερούσε το product launch μήνες και απαιτούσε εξειδικευμένη compliance expertise που δεν είχε η ομάδα.",
    approach:
      "Η Teraplus Solutions σχεδίασε payment API layer που abstracted πολλαπλούς payment gateway providers πίσω από unified interface. Η αρχιτεκτονική περιλάμβανε tokenization για card data, idempotent transaction handling, webhook delivery για status updates και automated reconciliation reporting. Security controls τεκμηριώθηκαν για PCI compliance assessment και load testing επικύρωσε throughput για projected volumes.",
    outcome:
      "Η πλατφόρμα επεξεργάστηκε τις πρώτες live συναλλαγές εντός 12 εβδομάδων από project kickoff. Τα transaction success rates ξεπέρασαν 98,5% και το unified API μείωσε integration effort για επόμενα features που απαιτούσαν payment capabilities.",
  },
  "education-learning-management-system": {
    title: "Learning Management System",
    excerpt:
      "Cloud-hosted learning management πλατφόρμα για παράδοση μαθημάτων, αξιολογήσεις και παρακολούθηση προόδου για εκπαιδευτικό ίδρυμα.",
    challenge:
      "Ένα εκπαιδευτικό ίδρυμα βασιζόταν σε email, file shares και legacy LMS χωρίς mobile support και σύγχρονα analytics. Οι εκπαιδευτές δυσκολεύονταν να παρακολουθούν πρόοδο φοιτητών και οι administrators δεν μπορούσαν να παράγουν accreditation reports αποτελεσματικά.",
    approach:
      "Κατασκευάσαμε multi-tenant LMS με course authoring tools, quiz και assignment modules, gradebook functionality και student progress dashboards. Η πλατφόρμα υποστήριξε SCORM import, video lecture hosting, discussion forums και automated accreditation report generation. Η accessibility επικυρώθηκε έναντι WCAG 2.1 AA standards.",
    outcome:
      "Τα course completion rates βελτιώθηκαν 15% μέσω καλύτερης visibility προόδου και mobile access. Ο χρόνος εκπαιδευτών σε διοικητικές εργασίες μειώθηκε σημαντικά και accreditation reporting που προηγουμένως έπαιρνε εβδομάδες παράγεται on demand.",
  },
  "enterprise-crm-integration": {
    title: "Enterprise CRM Integration Hub",
    excerpt:
      "System integration layer που συνδέει CRM, ERP, marketing automation και support πλατφόρμες για επαγγελματική υπηρεσία.",
    challenge:
      "Μια professional services εταιρεία λειτουργούσε αποσυνδεδεμένα CRM, ERP, email marketing και help desk συστήματα. Οι sales teams δεν είχαν visibility στην project delivery status, marketing campaigns δεν αξιοποιούσαν CRM segmentation και finance reconciliation απαιτούσε manual data exports.",
    approach:
      "Η Teraplus Solutions χαρτογράφησε data flows σε όλες τις τέσσερις πλατφόρμες και υλοποίησε integration hub με event-driven architecture. Bidirectional synchronization διατήρησε client records, project statuses, invoices και support tickets συνεπή. Automated workflows ενεργοποιούσαν marketing sequences από CRM pipeline changes και δημιουργούσαν support tickets από client portal submissions.",
    outcome:
      "Η διπλότυπη δεδομένων εξαλείφθηκε, ο sales-to-delivery handoff time μειώθηκε 60% και η marketing campaign targeting accuracy βελτιώθηκε μέσω unified client segmentation. Οι finance reconciliation cycles συντομεύτηκαν από ημέρες σε ώρες.",
  },
  "cloud-migration-modernization": {
    title: "Cloud Migration & Infrastructure Modernization",
    excerpt:
      "Φασική μετάβαση on-premises εφαρμογών και υποδομής σε cloud-native αρχιτεκτονική για οργανισμό ενεργειακού τομέα.",
    challenge:
      "Ένας ενεργειακός οργανισμός διατηρούσε κρίσιμες εφαρμογές σε γηράσκουσους on-premises servers με περιορισμένες disaster recovery δυνατότητες. Hardware refresh cycles ήταν δαπανηροί, scaling απαιτούσε μακροχρόνιες διαδικασίες προμηθειών και remote access για field teams ήταν αναξιόπιστο.",
    approach:
      "Αναπτύξαμε φασικό cloud migration roadmap με προτεραιοποίηση εφαρμογών κατά business criticality και migration complexity. Η υποδομή provisioned με infrastructure-as-code, CI/CD pipelines για automated deployments και hybrid connectivity model διατήρησε ασφαλείς συνδέσεις με remaining on-premises κατά τη μετάβαση. Monitoring, alerting και backup policies ρυθμίστηκαν σύμφωνα με operational requirements.",
    outcome:
      "Δεκατέσσερις εφαρμογές μεταφέρθηκαν σε cloud υποδομή εντός χρονοδιαγράμματος με μηδενικό unplanned downtime κατά cutover. Το κόστος υποδομής μειώθηκε 25% σε σχέση με προηγούμενο hardware refresh cycle και disaster recovery RTOs βελτιώθηκαν από ημέρες σε ώρες.",
  },
};
