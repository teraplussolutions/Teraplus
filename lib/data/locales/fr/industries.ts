import type { IndustryContent } from "@/lib/types/content";

export const industryOverrides: Record<string, Partial<IndustryContent>> = {
  healthcare: {
    title: "Santé et sciences de la vie",
    description:
      "Teraplus Solutions accompagne les prestataires de santé, les entreprises de dispositifs médicaux et les organisations des sciences de la vie avec des solutions technologiques sécurisées et conformes. Nous comprenons la sensibilité des données patients et le cadre réglementaire de l'informatique de santé.",
    challenges: [
      "Protéger les données patients tout en permettant l'accès du personnel clinique sur différents appareils et sites",
      "Intégrer les dossiers médicaux électroniques avec la facturation, la planification et les systèmes de laboratoire",
      "Respecter HIPAA, le RGPD et les exigences régionales de conformité en santé",
      "Moderniser les systèmes hérités sans perturber les workflows de soins critiques",
    ],
  },
  "financial-services": {
    title: "Services financiers",
    description:
      "Banques, compagnies d'assurance, fintechs et sociétés d'investissement s'appuient sur une technologie sécurisée, auditable et disponible en permanence. Nous livrons des solutions fintech avec des contrôles de sécurité rigoureux et une sensibilisation réglementaire.",
    challenges: [
      "Maintenir l'intégrité des transactions et les pistes d'audit sur des systèmes distribués",
      "Concilier vitesse d'innovation et obligations réglementaires strictes",
      "Détecter et prévenir la fraude en temps réel sur les canaux numériques",
      "Migrer des systèmes bancaires centraux hérités vers des architectures cloud modernes",
    ],
  },
  "retail-ecommerce": {
    title: "Commerce de détail et e-commerce",
    description:
      "Les détaillants et entreprises e-commerce ont besoin d'une technologie offrant des expériences client fluides, une gestion d'inventaire en temps réel et une montée en charge lors des pics de demande. Nous construisons des plateformes omnicanales reliant les opérations en ligne et en magasin.",
    challenges: [
      "Gérer les pics de trafic lors des promotions et saisons sans interruption",
      "Synchroniser inventaire, tarification et commandes sur plusieurs canaux de vente",
      "Personnaliser l'expérience client tout en respectant les préférences de confidentialité",
      "Intégrer passerelles de paiement, transporteurs et places de marché",
    ],
  },
  manufacturing: {
    title: "Industrie et manufacturing",
    description:
      "Les organisations industrielles dépendent de la technologie pour optimiser la production, gérer les chaînes d'approvisionnement et maintenir les standards qualité. Teraplus Solutions livre des logiciels industriels, des intégrations IoT et des déploiements ERP adaptés aux opérations d'usine.",
    challenges: [
      "Connecter les équipements d'atelier aux systèmes de planification et d'inventaire",
      "Suivre la qualité de production et la traçabilité sur des chaînes d'approvisionnement complexes",
      "Réduire les arrêts non planifiés grâce à la maintenance prédictive",
      "Standardiser les processus sur plusieurs sites et régions de production",
    ],
  },
  logistics: {
    title: "Logistique et chaîne d'approvisionnement",
    description:
      "Les entreprises logistiques exigent une visibilité en temps réel, l'optimisation des routes et une coordination fluide entre entrepôts, transporteurs et clients. Nous construisons des plateformes de suivi, des outils de gestion d'entrepôt et des couches d'intégration pour les opérations logistiques.",
    challenges: [
      "Fournir une visibilité bout en bout des expéditions sur plusieurs transporteurs et frontières",
      "Optimiser routes et opérations d'entrepôt pour réduire coûts et délais de livraison",
      "Intégrer les systèmes d'entrepôt hérités aux plateformes modernes de gestion du transport",
      "Gérer les flux de données à haut volume provenant du GPS, RFID et capteurs IoT",
    ],
  },
  education: {
    title: "Éducation et e-learning",
    description:
      "Les établissements et fournisseurs e-learning ont besoin de plateformes accessibles et engageantes pour la diffusion de contenu, l'évaluation et la gestion des étudiants. Nous développons des LMS, salles de classe virtuelles et outils administratifs pour le secteur éducatif.",
    challenges: [
      "Offrir des expériences d'apprentissage en ligne fiables pour des populations d'étudiants diverses",
      "Gérer inscriptions, notation et rapports d'accréditation entre départements",
      "Garantir la conformité en accessibilité pour les étudiants aux besoins variés",
      "Protéger les données étudiants conformément au FERPA et aux lois régionales sur la vie privée",
    ],
  },
  "real-estate": {
    title: "Immobilier et construction",
    description:
      "Agences immobilières, gestionnaires de biens et entreprises de construction bénéficient d'une technologie qui simplifie annonces, transactions, gestion de projet et services locataires. Nous construisons des portails immobiliers, intégrations CRM et applications de gestion de terrain.",
    challenges: [
      "Centraliser données, documents et communication immobiliers sur les portefeuilles",
      "Coordonner les projets de construction avec sous-traitants, fournisseurs et inspecteurs",
      "Proposer visites virtuelles et workflows de transaction numérique pour acheteurs distants",
      "Intégrer comptabilité, CRM et systèmes de gestion immobilière",
    ],
  },
  hospitality: {
    title: "Hôtellerie et voyage",
    description:
      "Hôtels, agences de voyage et groupes hôteliers ont besoin d'une technologie améliorant l'expérience client, gérant les réservations et optimisant les opérations. Teraplus Solutions livre des plateformes de réservation, applications client et automatisation back-office pour l'hôtellerie.",
    challenges: [
      "Gérer réservations et disponibilités sur OTA et canaux directs",
      "Offrir des expériences client personnalisées avant, pendant et après le séjour",
      "Intégrer PMS avec paiement et programmes de fidélité",
      "Supporter opérations multilingues et multidevises à l'international",
    ],
  },
  "professional-services": {
    title: "Services professionnels",
    description:
      "Cabinets d'avocats, consultancies, cabinets comptables et agences exigent une technologie pour l'engagement client, la livraison de projets et la gestion des connaissances. Nous construisons des outils de gestion de pratique, portails clients et automatisation de workflows.",
    challenges: [
      "Suivre précisément le temps facturable, les jalons et les livrables clients",
      "Sécuriser documents et communications clients confidentiels",
      "Automatiser les tâches administratives répétitives pour maximiser la capacité facturable",
      "Intégrer gestion documentaire avec CRM et systèmes comptables",
    ],
  },
  government: {
    title: "Secteur public et gouvernement",
    description:
      "Les agences publiques ont besoin d'une technologie accessible, sécurisée et transparente. Nous livrons des portails citoyens, systèmes de gestion de dossiers et modernisation d'infrastructure conformes aux standards du secteur public.",
    challenges: [
      "Respecter accessibilité, sécurité et exigences d'achat pour les systèmes publics",
      "Moderniser les applications gouvernementales héritées en maintenant la continuité de service",
      "Permettre l'auto-service numérique aux citoyens tout en protégeant les données personnelles",
      "Coordonner projets technologiques entre départements à maturité technique variable",
    ],
  },
  energy: {
    title: "Énergie et utilities",
    description:
      "Producteurs d'énergie, utilities et acteurs des énergies renouvelables dépendent de la technologie pour la surveillance des actifs, la facturation client et les rapports réglementaires. Nous construisons des intégrations SCADA, portails clients et plateformes d'analyse pour le secteur énergétique.",
    challenges: [
      "Surveiller actifs et infrastructures distribués sur de vastes zones géographiques",
      "Traiter données compteur et facturation pour des millions de clients avec précision",
      "Intégrer sources d'énergie renouvelable aux systèmes existants de gestion du réseau",
      "Respecter délais de reporting environnemental et conformité réglementaire",
    ],
  },
  media: {
    title: "Médias et divertissement",
    description:
      "Sociétés médias, plateformes de streaming et entreprises du divertissement ont besoin d'une technologie diffusant du contenu à grande échelle, gérant les droits et engageant les audiences. Nous développons CMS, intégrations streaming et plateformes d'analyse d'audience.",
    challenges: [
      "Offrir streaming de haute qualité à des audiences mondiales avec faible latence",
      "Gérer droits numériques, licences et métadonnées de contenu sur plateformes",
      "Monétiser via abonnements, publicité et modèles pay-per-view",
      "Mettre à l'échelle l'infrastructure pour pics viraux et événements live",
    ],
  },
  "non-profit": {
    title: "Organisations à but non lucratif et ONG",
    description:
      "Les ONG ont besoin d'une technologie rentable amplifiant leur mission, gérant les donateurs et coordonnant les bénévoles. Teraplus Solutions livre des plateformes de gestion des donateurs, outils de suivi de programmes et systèmes de coordination des bénévoles.",
    challenges: [
      "Maximiser l'impact avec des budgets technologiques et ressources IT internes limités",
      "Gérer relations donateurs, campagnes et exigences de reporting des subventions",
      "Coordonner bénévoles et opérations terrain sur plusieurs régions",
      "Démontrer les résultats des programmes aux financeurs avec un reporting transparent",
    ],
  },
};
