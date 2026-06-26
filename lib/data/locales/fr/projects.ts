import type { ProjectContent } from "@/lib/types/content";

export const projectOverrides: Record<string, Partial<ProjectContent>> = {
  "healthcare-patient-portal": {
    title: "Plateforme portail patient santé",
    excerpt:
      "Un portail patient sécurisé, aligné HIPAA, permettant la prise de rendez-vous, l'accès aux dossiers médicaux et l'intégration télésanté pour un réseau de santé régional.",
    challenge:
      "Un prestataire de santé régional devait remplacer des outils de communication patient fragmentés par un portail numérique unifié. Les systèmes existants obligeaient les patients à appeler pour les rendez-vous, ne proposaient pas de messagerie sécurisée et n'intégraient pas la télésanté. Le personnel clinique passait beaucoup de temps sur des tâches administratives automatisables.",
    approach:
      "Teraplus Solutions a mené des ateliers de découverte avec les parties prenantes cliniques et administratives pour cartographier les parcours patients et les exigences de conformité. Nous avons conçu un portail web responsive avec accès basé sur les rôles, messagerie chiffrée, intégration DME via APIs HL7 FHIR et un module télésanté connecté à la plateforme vidéo du prestataire. La sécurité a été validée par des tests d'intrusion et un mapping des contrôles HIPAA avant le lancement.",
    outcome:
      "Le portail a réduit de 40 % les appels de prise de rendez-vous, permis le partage sécurisé de documents pour plus de 50 000 patients inscrits et posé les bases d'une télésanté élargie. Les scores de satisfaction patient pour les interactions numériques ont augmenté de façon mesurable dès le premier trimestre après le lancement.",
  },
  "ecommerce-omnichannel-platform": {
    title: "Plateforme e-commerce omnicanale",
    excerpt:
      "Une plateforme e-commerce évolutive intégrant boutique en ligne, gestion des stocks et canaux marketplace pour une activité retail multi-marques.",
    challenge:
      "Une enseigne retail en croissance gérait des systèmes séparés pour sa boutique en ligne, l'inventaire entrepôt et les annonces marketplace. La synchronisation manuelle provoquait surventes, tarifs incohérents et retards de fulfillment lors des pics.",
    approach:
      "Nous avons architecturé une plateforme commerce centralisée avec synchronisation d'inventaire en temps réel, catalogue produit unifié et routage automatique des commandes vers les centres de fulfillment. Des intégrations API ont connecté la plateforme aux principaux marketplaces, processeurs de paiement et transporteurs. Une infrastructure cloud auto-scalable a été configurée pour les pics saisonniers.",
    outcome:
      "La précision d'inventaire est passée à 99,5 %, le temps de traitement des commandes a diminué de 35 %, et la plateforme a absorbé une hausse de trafic de 300 % en haute saison sans dégradation. Le catalogue unifié a réduit de 80 % les mises à jour manuelles entre canaux.",
  },
  "manufacturing-production-dashboard": {
    title: "Tableau de bord production industrielle",
    excerpt:
      "Un tableau de bord de suivi de production en temps réel connectant les équipements d'atelier aux systèmes de planification d'entreprise pour un fabricant industriel.",
    challenge:
      "Un fabricant industriel manquait de visibilité sur la performance des lignes de production sur trois sites. Les données des automates et des rapports de poste manuels existaient en silos, compliquant l'identification des goulots, le suivi qualité et la réponse aux pannes.",
    approach:
      "Teraplus Solutions a déployé une couche de collecte IoT agrégeant la télémétrie machine de l'atelier. Un tableau de bord temps réel visualisait cadences, arrêts et indicateurs qualité aux côtés des ordres de production ERP. Des règles d'alerte notifiaient les superviseurs des dépassements de seuil, et l'analytique historique soutenait l'amélioration continue.",
    outcome:
      "Les arrêts non planifiés ont diminué de 22 % en six mois grâce à une détection plus rapide. Les responsables production ont obtenu une visibilité par poste auparavant obtenue par compilation manuelle. Le suivi des défauts qualité a amélioré la traçabilité par lots et lignes.",
  },
  "logistics-fleet-tracking-system": {
    title: "Système de suivi et dispatch de flotte",
    excerpt:
      "Une plateforme de gestion de flotte mobile avec suivi véhicules en temps réel, optimisation des routes et preuve de livraison pour une opération logistique.",
    challenge:
      "Une entreprise logistique coordonnait les livraisons par téléphone et tableurs, entraînant un routage inefficace, une visibilité client limitée et des litiges sur la confirmation de livraison. Les chauffeurs manquaient d'un outil mobile standardisé pour navigation et mises à jour de statut.",
    approach:
      "Nous avons développé une application web de dispatch couplée à des apps chauffeur Android et iOS avec suivi GPS, assignation de routes optimisées, preuve de livraison numérique avec photo et notifications client. Un portail de suivi client fournissait des heures d'arrivée estimées via des liens partageables intégrés au CRM existant.",
    outcome:
      "Les livraisons moyennes par chauffeur ont augmenté de 18 %, les appels clients sur le statut d'expédition ont chuté de 50 %, et les litiges de preuve de livraison se résolvaient en minutes grâce à des enregistrements horodatés.",
  },
  "fintech-payment-api": {
    title: "Plateforme API de paiement",
    excerpt:
      "Une API de paiement sécurisée et conforme PCI permettant à un produit fintech de traiter transactions, gérer abonnements et générer rapports de réconciliation.",
    challenge:
      "Une fintech devait lancer rapidement des capacités de paiement tout en respectant PCI DSS. Construire l'infrastructure en interne retarderait le lancement de mois et exigerait une expertise conformité que l'équipe n'avait pas.",
    approach:
      "Teraplus Solutions a conçu une couche API de paiement abstrayant plusieurs gateways derrière une interface unifiée. L'architecture incluait tokenisation des cartes, gestion idempotente des transactions, webhooks de statut et rapports de réconciliation automatisés. Les contrôles de sécurité ont été documentés pour l'évaluation PCI, et des tests de charge ont validé le débit pour les volumes projetés.",
    outcome:
      "La plateforme a traité ses premières transactions live en 12 semaines. Le taux de succès des transactions a dépassé 98,5 %, et l'API unifiée a réduit l'effort d'intégration pour les fonctionnalités suivantes nécessitant des paiements.",
  },
  "education-learning-management-system": {
    title: "Système de gestion de l'apprentissage",
    excerpt:
      "Une plateforme LMS hébergée cloud pour la diffusion de cours, évaluations et suivi de progression pour un établissement éducatif.",
    challenge:
      "Un établissement s'appuyait sur e-mail, partages de fichiers et un LMS hérité sans support mobile ni analytique moderne. Les enseignants peinaient à suivre la progression, et les administrateurs ne généraient pas efficacement les rapports d'accréditation.",
    approach:
      "Nous avons construit un LMS multi-tenant avec outils de création de cours, modules quiz et devoirs, carnet de notes et tableaux de bord de progression. La plateforme supportait l'import SCORM, l'hébergement vidéo, forums et génération automatisée de rapports d'accréditation. L'accessibilité a été validée selon WCAG 2.1 AA.",
    outcome:
      "Les taux de complétion ont progressé de 15 % grâce à une meilleure visibilité et l'accès mobile. Le temps administratif des enseignants a nettement diminué, et les rapports d'accréditation auparavant préparés en semaines se génèrent à la demande.",
  },
  "enterprise-crm-integration": {
    title: "Hub d'intégration CRM entreprise",
    excerpt:
      "Une couche d'intégration connectant CRM, ERP, automatisation marketing et plateformes support pour une organisation de services professionnels.",
    challenge:
      "Un cabinet exploitait CRM, ERP, email marketing et help desk déconnectés. Les équipes commerciales manquaient de visibilité sur la livraison projet, le marketing ne pouvait pas exploiter la segmentation CRM, et la finance réconciliait manuellement entre plateformes.",
    approach:
      "Teraplus Solutions a cartographié les flux de données sur les quatre plateformes et implémenté un hub d'intégration en architecture événementielle. La synchronisation bidirectionnelle maintenait cohérents dossiers clients, statuts projet, factures et tickets support. Des workflows automatisés déclenchaient des séquences marketing selon le pipeline CRM et créaient des tickets depuis le portail client.",
    outcome:
      "La duplication de données a été éliminée, le délai de passation vente-livraison a diminué de 60 %, et le ciblage marketing s'est amélioré grâce à une segmentation client unifiée. Les cycles de réconciliation finance sont passés de jours à heures.",
  },
  "cloud-migration-modernization": {
    title: "Migration cloud et modernisation infrastructure",
    excerpt:
      "Une migration par phases d'applications et d'infrastructure on-premises vers une architecture cloud-native pour une organisation du secteur énergie.",
    challenge:
      "Une organisation énergétique maintenait des applications critiques sur des serveurs on-premises vieillissants avec une reprise après sinistre limitée. Les cycles de renouvellement matériel étaient coûteux, la montée en charge exigeait de longues procédures d'achat, et l'accès distant des équipes terrain était peu fiable.",
    approach:
      "Nous avons élaboré une feuille de route de migration cloud par phases priorisant les applications par criticité et complexité. L'infrastructure a été provisionnée en infrastructure-as-code, des pipelines CI/CD établis, et un modèle hybride a maintenu des liens sécurisés vers les systèmes on-premises restants. Monitoring, alertes et sauvegardes ont été configurés selon les exigences opérationnelles.",
    outcome:
      "Quatorze applications ont été migrées dans les délais prévus sans interruption non planifiée lors du basculement. Les coûts infrastructure ont diminué de 25 % par rapport au cycle de renouvellement matériel précédent, et les objectifs de reprise après sinistre sont passés de jours à heures.",
  },
};
