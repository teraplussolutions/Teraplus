import type { ServiceContent, ServiceProcessStep } from "@/lib/types/content";

const processFor = (serviceName: string): ServiceProcessStep[] => [
  {
    step: "Découverte et exigences",
    description: `Nous commençons par des ateliers structurés pour comprendre vos objectifs métier, les besoins des utilisateurs et les contraintes techniques pour ${serviceName.toLowerCase()}.`,
  },
  { step: "Architecture et planification", description: "Notre équipe définit l'architecture de la solution, la feuille de route, les jalons et les indicateurs de succès alignés sur vos priorités opérationnelles." },
  { step: "Conception et développement", description: "Nous exécutons en sprints agiles avec des démonstrations régulières, un suivi transparent de l'avancement et une assurance qualité continue tout au long du développement." },
  { step: "Tests et déploiement", description: "Des tests rigoureux, une validation de sécurité et un déploiement par étapes garantissent un lancement stable avec un impact minimal sur vos opérations." },
  { step: "Support et optimisation", description: "La surveillance post-lancement, l'optimisation des performances et le support continu maintiennent votre solution fiable, sécurisée et adaptée à l'évolution de vos besoins." },
];

export const serviceOverrides: Record<string, Partial<ServiceContent>> = {
  "custom-software-development": {
    title: "Développement logiciel sur mesure",
    tagline: "Des applications adaptées à la façon dont votre entreprise fonctionne réellement.",
    description: [
      "Les logiciels standard répondent rarement aux workflows complexes, aux exigences réglementaires ou aux différenciateurs concurrentiels. Teraplus Solutions livre des logiciels sur mesure conçus spécifiquement pour vos opérations, vos utilisateurs et votre stratégie de croissance.",
      "Des outils internes et plateformes client aux systèmes d'entreprise critiques, nous concevons et développons des logiciels qui s'intègrent proprement à votre environnement technologique existant tout en restant flexibles face aux changements futurs.",
      "Notre approche privilégie une architecture maintenable, une documentation claire et des résultats métier mesurables — pour que votre investissement continue de créer de la valeur longtemps après le lancement.",
    ],
    benefits: [
      { title: "Conçu pour votre workflow", description: "Un logiciel adapté à vos processus plutôt que d'obliger votre équipe à s'adapter aux limites d'un produit générique." },
      { title: "Architecture évolutive", description: "Des bases de code modulaires et bien documentées, conçues pour évoluer avec le volume d'utilisateurs, la portée fonctionnelle et les besoins d'intégration." },
      { title: "Délai de valeur accéléré", description: "Une livraison agile avec des versions itératives vous permet de valider les fonctionnalités tôt et de réaliser le ROI plus rapidement." },
      { title: "Propriété complète", description: "Vous conservez le contrôle total de votre propriété intellectuelle, de votre code source et de votre environnement de déploiement." },
    ],
    process: processFor("Développement logiciel sur mesure"),
  },

  "mobile-app-development": {
    title: "Développement d'applications mobiles",
    tagline: "Des expériences mobiles de qualité native qui engagent les utilisateurs et génèrent des résultats.",
    description: [
      "Les applications mobiles sont devenues des points de contact essentiels pour clients, équipes terrain et partenaires. Nous concevons et développons des apps intuitives, performantes et alignées sur votre marque et vos objectifs métier.",
      "Que vous ayez besoin d'un produit grand public, d'une solution de mobilité d'entreprise ou d'une app compagnon pour une plateforme existante, notre équipe assure le développement mobile de bout en bout, du concept au déploiement sur les stores.",
      "Nous privilégions l'utilisabilité, la résilience hors ligne, la gestion sécurisée des données et l'intégration analytique pour que votre investissement mobile soutienne un engagement mesurable et l'efficacité opérationnelle.",
    ],
    benefits: [
      { title: "Design centré utilisateur", description: "Des interfaces conçues par la recherche et le prototypage pour maximiser l'adoption et les taux de complétion des tâches." },
      { title: "Cohérence multi-appareils", description: "Des expériences cohérentes sur téléphone et tablette avec mises en page responsives et conventions de plateforme." },
      { title: "Sécurisé dès la conception", description: "Authentification, chiffrement et communication API sécurisée intégrés dès le premier sprint." },
      { title: "Prêt pour les app stores", description: "Accompagnement complet pour la soumission, la revue de conformité et la gestion des mises à jour sur les principaux stores." },
    ],
    process: processFor("Développement d'applications mobiles"),
  },

  "android-development": {
    title: "Développement Android",
    tagline: "Des applications Android robustes optimisées pour la plus grande plateforme mobile au monde.",
    description: [
      "Android équipe des milliards d'appareils dans le monde, ce qui le rend essentiel pour les organisations visant une large portée sur des matériels et marchés divers. Nous construisons des applications Android fiables sur tous les niveaux d'appareils et versions d'OS.",
      "Nos spécialistes Android suivent les Material Design Guidelines de Google tout en adaptant l'expérience à votre identité de marque et aux attentes utilisateurs. Nous exploitons les composants d'architecture Android modernes pour un code maintenable et testable.",
      "Des MVP aux solutions de mobilité d'entreprise, nous livrons des apps Android avec notifications push, synchronisation hors ligne, authentification biométrique et intégration backend fluide.",
    ],
    benefits: [
      { title: "Large portée marché", description: "Accédez à la plus grande audience mobile mondiale avec des apps optimisées pour tailles d'écran et capacités d'appareils variées." },
      { title: "Stack Android moderne", description: "Jetpack Compose, coroutines Kotlin et patterns d'architecture actuels pour des apps réactives et maintenables." },
      { title: "Performance optimisée", description: "Utilisation mémoire efficace, démarrage rapide et animations fluides même sur appareils milieu de gamme." },
      { title: "Conformité Google Play", description: "Accompagnement sur les politiques Play Store, signature, déploiements progressifs et configuration du monitoring de crash." },
    ],
    process: processFor("Développement Android"),
  },

  "ios-development": {
    title: "Développement iOS",
    tagline: "Des applications iPhone et iPad soignées répondant aux standards exigeants d'Apple.",
    description: [
      "Les utilisateurs iOS attendent des expériences mobiles raffinées, sécurisées et fluides. Teraplus Solutions construit des applications iOS natives exploitant les capacités de l'écosystème Apple tout en offrant la fiabilité exigée par votre entreprise.",
      "Nous développons pour iPhone, iPad et Apple Watch avec Swift et SwiftUI, garantissant une app native, performante et intégrée aux services Apple tels que Face ID, Apple Pay et notifications push.",
      "Notre équipe iOS gère le cycle complet — de la soumission App Store et distribution TestFlight à l'analytique post-lancement et l'itération fonctionnelle.",
    ],
    benefits: [
      { title: "Expérience utilisateur premium", description: "Interactions natives, animations et fonctionnalités d'accessibilité alignées sur les standards de design iOS." },
      { title: "Intégration écosystème", description: "Connexion fluide avec HealthKit, CoreLocation, CloudKit et autres frameworks Apple si nécessaire." },
      { title: "Assurance qualité rigoureuse", description: "Tests sur versions iOS et modèles d'appareils pour garantir un comportement cohérent avant la release." },
      { title: "Expertise App Store", description: "Maîtrise des guidelines de revue, profils de provisioning et bonnes pratiques de gestion des releases." },
    ],
    process: processFor("Développement iOS"),
  },

  "cross-platform-development": {
    title: "Développement multiplateforme",
    tagline: "Une base de code, plusieurs plateformes — sans compromis sur la qualité.",
    description: [
      "Le développement multiplateforme accélère la livraison et réduit les coûts de maintenance en partageant logique métier et composants UI entre iOS, Android et web. Teraplus Solutions vous aide à choisir et implémenter le bon framework selon vos besoins produit.",
      "Nous évaluons les compromis entre performance native, vélocité de développement et maintenabilité long terme pour recommander React Native, Flutter ou approches hybrides adaptées à votre équipe et roadmap.",
      "Nos projets multiplateformes incluent couches API partagées, pipelines CI/CD unifiés et raffinements spécifiques à chaque plateforme là où le ressenti natif compte le plus.",
    ],
    benefits: [
      { title: "Livraison accélérée", description: "Une base de code partagée réduit les efforts dupliqués et accélère le time-to-market sur les plateformes mobiles." },
      { title: "Image de marque cohérente", description: "Langage de design unifié et parité fonctionnelle maintenus sur toutes les plateformes cibles." },
      { title: "Coût total réduit", description: "Une seule équipe et base de code pour mises à jour, corrections et déploiements fonctionnels multi-plateformes." },
      { title: "Architecture flexible", description: "Intégration de modules natifs disponible pour les fonctionnalités critiques en performance ou spécifiques à une plateforme." },
    ],
    process: processFor("Développement multiplateforme"),
  },

  "website-development": {
    title: "Développement de sites web",
    tagline: "Des sites professionnels qui établissent la crédibilité et convertissent les visiteurs.",
    description: [
      "Votre site web est souvent la première impression que clients potentiels, partenaires et talents ont de votre organisation. Nous construisons des sites rapides, accessibles et visuellement convaincants qui communiquent clairement votre proposition de valeur.",
      "Des sites corporate et landing pages aux portails riches en contenu, notre équipe web combine ingénierie front-end moderne, bonnes pratiques SEO et design responsive pour chaque taille d'écran.",
      "Nous intégrons CMS, analytique et outils marketing pour que votre équipe mette à jour le contenu de façon autonome tout en maintenant performance et sécurité.",
    ],
    benefits: [
      { title: "Design mobile-first", description: "Des mises en page responsives offrant d'excellentes expériences sur téléphones, tablettes et ordinateurs." },
      { title: "Fondation SEO", description: "Balisage sémantique, performance optimisée et données structurées pour soutenir la visibilité search." },
      { title: "Gestion de contenu simplifiée", description: "Intégration CMS permettant aux équipes non techniques de publier et mettre à jour le contenu efficacement." },
      { title: "Performance prioritaire", description: "Assets optimisés, stratégies de cache et conformité Core Web Vitals pour des temps de chargement rapides." },
    ],
    process: processFor("Développement de sites web"),
  },

  "web-applications": {
    title: "Applications web",
    tagline: "Des logiciels puissants dans le navigateur pour des workflows métier complexes.",
    description: [
      "Les applications web modernes rivalisent avec les logiciels desktop en capacité tout en offrant un accès universel via tout navigateur. Nous développons des apps web riches et interactives pour tableaux de bord, portails, produits SaaS et outils opérationnels internes.",
      "Notre équipe construit avec des architectures orientées composants, synchronisation de données en temps réel, contrôle d'accès par rôles et services backend évolutifs pour des cas d'usage métier exigeants.",
      "Que vous remplaciez un logiciel desktop hérité ou lanciez un nouveau produit digital, nous livrons des applications web sécurisées, performantes et intuitives pour les utilisateurs quotidiens.",
    ],
    benefits: [
      { title: "Accès universel", description: "Aucune installation requise — les utilisateurs accèdent à l'application depuis tout navigateur moderne sur tout appareil." },
      { title: "Collaboration en temps réel", description: "Mises à jour live, espaces de travail partagés et systèmes de notification qui synchronisent les équipes." },
      { title: "Sécurité par rôles", description: "Permissions granulaires et pistes d'audit pour protéger les données sensibles et appliquer la conformité." },
      { title: "Déploiement continu", description: "Pipelines cloud-native pour des mises à jour fréquentes et à faible risque sans perturbation utilisateur." },
    ],
    process: processFor("Applications web"),
  },

  "saas-development": {
    title: "Développement SaaS",
    tagline: "Des plateformes logicielles prêtes pour l'abonnement, conçues pour évoluer avec votre base clients.",
    description: [
      "Le Software as a Service exige dès le premier jour une architecture multi-tenant, l'intégration de la facturation, des parcours d'onboarding et des outils opérationnels. Teraplus Solutions se spécialise dans la construction de produits SaaS prêts pour un lancement commercial et une croissance durable.",
      "Nous architecturons l'isolation des tenants, la mesure d'usage, la gestion des abonnements et les tableaux de bord admin aux côtés des fonctionnalités cœur dont vos clients dépendent.",
      "De la validation MVP aux jeux de fonctionnalités enterprise, nous aidons fondateurs SaaS et entreprises établies à lancer des plateformes fiables et monétisables.",
    ],
    benefits: [
      { title: "Architecture multi-tenant", description: "Environnements sécurisés et isolés pour chaque client avec utilisation efficace des ressources." },
      { title: "Intégration facturation", description: "Stripe, Paddle ou workflows de facturation custom avec paliers d'abonnement, essais et facturation." },
      { title: "Onboarding et rétention", description: "Parcours de configuration guidés, assistance in-app et analytique pour réduire le churn et accélérer l'activation." },
      { title: "Tableaux de bord opérationnels", description: "Outils admin pour gestion utilisateurs, monitoring santé système et workflows support." },
    ],
    process: processFor("Développement SaaS"),
  },

  "cloud-solutions": {
    title: "Solutions cloud",
    tagline: "Une infrastructure cloud évolutive et résiliente adaptée à vos charges de travail.",
    description: [
      "Le cloud computing transforme la façon dont les organisations déploient, scalent et gèrent la technologie. Nous concevons et implémentons des solutions cloud sur AWS, Azure et Google Cloud équilibrant performance, coût et simplicité opérationnelle.",
      "Nos services cloud couvrent la planification de migration, l'infrastructure as code, les architectures serverless et la configuration de services managés pour réduire la charge opérationnelle.",
      "Nous vous aidons à dépasser les migrations lift-and-shift vers des designs cloud-native qui libèrent élasticité, portée globale et reprise après sinistre améliorée.",
    ],
    benefits: [
      { title: "Scalabilité élastique", description: "Infrastructure auto-scalable s'adaptant aux pics de trafic sans intervention manuelle." },
      { title: "Optimisation des coûts", description: "Ressources dimensionnées, instances réservées et monitoring pour maîtriser les dépenses cloud." },
      { title: "Haute disponibilité", description: "Déploiements multi-régions, load balancing et stratégies de failover pour la continuité métier." },
      { title: "Infrastructure as Code", description: "Environnements reproductibles et versionnés pour une parité staging/production cohérente." },
    ],
    process: processFor("Solutions cloud"),
  },

  "digital-transformation": {
    title: "Transformation numérique",
    tagline: "Moderniser opérations, culture et technologie pour un avenir digital-first.",
    description: [
      "La transformation numérique va au-delà de l'adoption technologique — elle réimagine comment votre organisation crée de la valeur pour ses clients et fonctionne en interne. Teraplus Solutions accompagne les directions dans la définition et l'exécution de feuilles de route de transformation.",
      "Nous évaluons les processus actuels, identifions les opportunités d'automatisation, priorisons les initiatives par impact et implémentons les plateformes et workflows permettant un changement durable.",
      "Notre approche holistique aligne personnes, processus et technologie pour que les initiatives de transformation apportent des améliorations mesurables en efficacité, expérience client et positionnement concurrentiel.",
    ],
    benefits: [
      { title: "Feuille de route stratégique", description: "Initiatives priorisées avec jalons clairs, budgets et résultats métier attendus." },
      { title: "Modernisation des processus", description: "Élimination des goulots manuels par automatisation, intégration et workflows repensés." },
      { title: "Accompagnement au changement", description: "Formation, documentation et communication stakeholders pour soutenir l'adoption organisationnelle." },
      { title: "ROI mesurable", description: "Cadres KPI et tableaux de bord pour suivre la progression de la transformation dans le temps." },
    ],
    process: processFor("Transformation numérique"),
  },

  "it-consultancy": {
    title: "Conseil informatique",
    tagline: "Un accompagnement expert pour aligner les investissements technologiques sur vos objectifs métier.",
    description: [
      "Les décisions technologiques ont des implications long terme sur coût, agilité et risque. Nos services de conseil IT fournissent des conseils indépendants et neutres vis-à-vis des éditeurs pour des choix éclairés sur architecture, fournisseurs et modèles de delivery.",
      "Nous réalisons des assessments technologiques, développons des stratégies IT, évaluons build vs buy et accompagnons les processus d'achat avec une due diligence technique.",
      "Que vous scaliez rapidement, consolidiez des systèmes ou prépariez des audits de conformité, nos consultants apportent une expérience pratique multi-secteurs et multi-stacks.",
    ],
    benefits: [
      { title: "Conseil neutre", description: "Recommandations basées sur vos exigences, pas sur des incitations éditeurs ou accords revendeurs." },
      { title: "Réduction des risques", description: "Identification précoce de la dette technique, lacunes de sécurité et limites de scalabilité." },
      { title: "Clarté des coûts", description: "Analyse transparente du coût total de possession pour les investissements technologiques proposés." },
      { title: "Alignement direction", description: "Communication claire des concepts techniques pour des décisions éclairées de la direction." },
    ],
    process: processFor("Conseil informatique"),
  },

  "technology-advisory": {
    title: "Conseil technologique",
    tagline: "Un accompagnement technologique prospective pour les décideurs stratégiques.",
    description: [
      "Les paysages technologiques évoluent rapidement. Nos services de conseil technologique aident dirigeants et responsables produit à comprendre les tendances émergentes, évaluer de nouvelles plateformes et planifier des investissements maintenant l'avantage concurrentiel.",
      "Nous proposons des briefings direction, assessments technology radar, ateliers innovation et développement de proof-of-concept pour dé-risquer l'exploration de nouvelles capacités.",
      "Les missions conseil sont adaptées à votre contexte sectoriel, environnement réglementaire et maturité organisationnelle — livrant des insights actionnables plutôt que des rapports de tendances génériques.",
    ],
    benefits: [
      { title: "Analyse des tendances", description: "Évaluation ciblée des technologies pertinentes incluant IA, cloud et plateformes d'intégration." },
      { title: "Proof of concept", description: "Prototypes rapides pour valider la faisabilité avant un investissement à grande échelle." },
      { title: "Priorisation des investissements", description: "Cadres pour classer les initiatives par valeur stratégique, risque et ressources requises." },
      { title: "Briefings direction", description: "Présentations concises et orientées métier pour la direction et les instances de gouvernance." },
    ],
    process: processFor("Conseil technologique"),
  },

  "business-automation": {
    title: "Automatisation métier",
    tagline: "Éliminer le travail répétitif et accélérer les opérations par une automatisation intelligente.",
    description: [
      "Les processus manuels drainent la productivité, introduisent des erreurs et limitent la scalabilité. Teraplus Solutions conçoit et implémente des solutions d'automatisation connectant systèmes, orchestrant workflows et libérant les équipes pour un travail à haute valeur.",
      "Nous automatisons le traitement documentaire, les chaînes d'approbation, la synchronisation de données, le reporting et les communications client via intégrations custom, RPA et moteurs de workflow.",
      "Chaque initiative d'automatisation commence par une cartographie des processus et une analyse ROI pour cibler les opportunités à plus fort impact.",
    ],
    benefits: [
      { title: "Effort manuel réduit", description: "Transferts automatisés et saisie de données économisant des heures de travail répétitif chaque semaine." },
      { title: "Moins d'erreurs", description: "Traitement cohérent basé sur des règles éliminant les erreurs humaines sur les tâches routinières." },
      { title: "Cycles plus rapides", description: "Approbations, facturation, onboarding et fulfillment accélérés par des workflows rationalisés." },
      { title: "Visibilité audit", description: "Journaux complets des actions automatisées pour reporting conformité et amélioration processus." },
    ],
    process: processFor("Automatisation métier"),
  },

  "erp-solutions": {
    title: "Solutions ERP",
    tagline: "Une planification des ressources d'entreprise unifiée pour finance, opérations et supply chain.",
    description: [
      "Les systèmes ERP centralisent les fonctions métier critiques — de la comptabilité et inventaire à la production et RH. Nous aidons les organisations à sélectionner, implémenter, personnaliser et intégrer des plateformes ERP.",
      "Nos services ERP couvrent l'analyse des exigences, la migration de données, la configuration des modules, la formation utilisateurs et l'optimisation continue pour que le système supporte votre modèle opérationnel.",
      "Que vous déployiez un nouvel ERP ou modernisiez une installation héritée, nous minimisons les perturbations tout en maximisant l'adoption inter-départements.",
    ],
    benefits: [
      { title: "Données unifiées", description: "Source unique de vérité pour finance, inventaire, achats et opérations." },
      { title: "Standardisation processus", description: "Workflows et reporting cohérents entre départements et entités métier." },
      { title: "Conformité réglementaire", description: "Contrôles intégrés, pistes d'audit et reporting pour réglementations financières et sectorielles." },
      { title: "Prêt pour l'intégration", description: "Connexions CRM, e-commerce, entrepôt et systèmes tiers via APIs." },
    ],
    process: processFor("Solutions ERP"),
  },

  "crm-solutions": {
    title: "Solutions CRM",
    tagline: "Des plateformes relation client qui stimulent ventes, service et rétention.",
    description: [
      "Les CRM sont l'épine dorsale des pipelines commerciaux, campagnes marketing et opérations support. Teraplus Solutions implémente et personnalise des plateformes CRM alignées sur votre cycle de vie client.",
      "Nous configurons gestion des leads, suivi des opportunités, segmentation client, automatisation email et workflows service desk — intégrés à vos outils marketing, facturation et communication existants.",
      "Nos projets CRM mettent l'accent sur l'adoption utilisateur via une configuration intuitive, des tableaux de bord par rôle et des programmes de formation adaptés aux équipes commerciales et support.",
    ],
    benefits: [
      { title: "Visibilité pipeline", description: "Tableaux de bord temps réel montrant étapes des deals, prévisions et métriques de performance équipe." },
      { title: "Suivi automatisé", description: "Emails déclenchés, assignations de tâches et rappels maintenant l'engagement des leads." },
      { title: "Vue client 360°", description: "Historique consolidé des interactions, achats et tickets support dans un profil unique." },
      { title: "Alignement marketing", description: "Intégration avec plateformes email, suivi publicitaire et outils d'analytique campagnes." },
    ],
    process: processFor("Solutions CRM"),
  },

  "ai-integration": {
    title: "Intégration IA",
    tagline: "Une intelligence artificielle pragmatique intégrée à vos produits et workflows.",
    description: [
      "L'intelligence artificielle transforme la façon dont les organisations analysent les données, servent les clients et automatisent les décisions. Nous intégrons des capacités IA — des grands modèles de langage à l'analytique prédictive — dans systèmes existants et nouveaux produits.",
      "Nos services incluent l'identification de cas d'usage, la sélection de modèles, la conception de pipelines de données, l'intégration API, des garde-fous pour une IA responsable et le monitoring de précision et dérive.",
      "Nous nous concentrons sur des implémentations IA prêtes pour la production qui apportent une valeur métier mesurable plutôt que des prototypes expérimentaux.",
    ],
    benefits: [
      { title: "Automatisation intelligente", description: "Traitement documentaire, classification et aide à la décision alimentés par IA pour tâches complexes." },
      { title: "Expérience client enrichie", description: "Interfaces conversationnelles, recommandations personnalisées et recherche intelligente." },
      { title: "Insights data-driven", description: "Modèles prédictifs et analytique révélant tendances et anomalies dans les données opérationnelles." },
      { title: "Pratiques IA responsables", description: "Garde-fous, supervision humaine et mesures de transparence pour un déploiement IA sûr." },
    ],
    process: processFor("Intégration IA"),
  },

  "api-development": {
    title: "Développement d'API",
    tagline: "Des APIs robustes et bien documentées connectant vos systèmes et partenaires.",
    description: [
      "Les APIs sont le tissu connecteur des écosystèmes logiciels modernes. Nous concevons et développons des APIs RESTful et GraphQL permettant un échange de données sécurisé et efficace entre applications, partenaires et appareils.",
      "Notre développement API inclut authentification, rate limiting, stratégies de versioning, documentation complète et portails développeurs pour consommateurs internes et externes.",
      "Nous modernisons aussi les intégrations héritées en enveloppant les systèmes existants dans des couches API propres, permettant une migration progressive sans réécritures disruptives.",
    ],
    benefits: [
      { title: "Intégration fluide", description: "Endpoints standardisés simplifiant les connexions entre systèmes internes et tiers." },
      { title: "Expérience développeur", description: "Documentation claire, SDK et environnements sandbox accélérant l'onboarding partenaires." },
      { title: "Sécurité first", description: "OAuth 2.0, clés API, chiffrement et validation des entrées protégeant les échanges sensibles." },
      { title: "Performance à l'échelle", description: "Cache, pagination et conception de requêtes efficace pour une consommation API à haut débit." },
    ],
    process: processFor("Développement d'API"),
  },

  "database-design": {
    title: "Conception de bases de données",
    tagline: "Une architecture de données fiable supportant performance, intégrité et croissance.",
    description: [
      "Les données comptent parmi vos actifs les plus précieux. Teraplus Solutions conçoit schémas, stratégies de migration et plans d'optimisation pour stores relationnels, documentaires et hybrides.",
      "Nous modélisons entités et relations, définissons stratégies d'indexation, implémentons sauvegarde et reprise, et établissons gouvernance des données alignée sur les exigences de conformité.",
      "Que nous construisions des couches de données greenfield ou refactorisions des bases héritées, nous priorisons intégrité, performance des requêtes et maintenabilité long terme.",
    ],
    benefits: [
      { title: "Performance optimisée", description: "Schémas, index et plans de requête efficaces maintenant la vitesse à mesure que les volumes croissent." },
      { title: "Intégrité des données", description: "Contraintes, règles de validation et gestion transactionnelle prévenant corruption et incohérence." },
      { title: "Expertise migration", description: "Chemins de migration zero-downtime depuis bases héritées vers plateformes modernes." },
      { title: "Prêt conformité", description: "Chiffrement, contrôles d'accès et politiques de rétention pour exigences réglementaires." },
    ],
    process: processFor("Conception de bases de données"),
  },

  "ui-ux-design": {
    title: "Conception UI/UX",
    tagline: "Un design centré humain rendant les logiciels complexes simples à utiliser.",
    description: [
      "Un grand logiciel commence par comprendre les utilisateurs. Notre équipe UI/UX recherche les besoins, cartographie les parcours, crée wireframes et prototypes, et livre des designs visuels prêts pour le développement.",
      "Nous appliquons heuristiques d'utilisabilité, standards d'accessibilité (WCAG) et principes de design system pour des expériences cohérentes et inclusives sur web et mobile.",
      "Les livrables incluent personas, architecture de l'information, prototypes interactifs et spécifications prêtes pour les développeurs facilitant le handoff à l'ingénierie.",
    ],
    benefits: [
      { title: "Piloté par la recherche utilisateur", description: "Décisions de design fondées sur entretiens, analytique et retours de tests d'utilisabilité." },
      { title: "Interfaces accessibles", description: "Designs conformes WCAG servant utilisateurs de toutes capacités et technologies d'assistance." },
      { title: "Design systems", description: "Bibliothèques de composants réutilisables assurant cohérence et accélérant le développement futur." },
      { title: "Prototypage rapide", description: "Maquettes interactives pour validation stakeholders avant investissement développement." },
    ],
    process: processFor("Conception UI/UX"),
  },

  "devops": {
    title: "DevOps",
    tagline: "Des pipelines de delivery rationalisés livrant du code plus vite et plus fiabilité.",
    description: [
      "Les pratiques DevOps relient développement et opérations, permettant intégration continue, tests automatisés et déploiements fiables. Teraplus Solutions implémente des pipelines DevOps adaptés à votre structure d'équipe et cadence de release.",
      "Nous configurons workflows CI/CD, orchestration de conteneurs, monitoring d'infrastructure et procédures de réponse aux incidents réduisant le risque de déploiement et accélérant la livraison fonctionnelle.",
      "Nos engagements DevOps incluent recommandations culturelles et processus aux côtés de l'implémentation outillage, assurant des améliorations durables au-delà de la configuration initiale.",
    ],
    benefits: [
      { title: "Releases plus rapides", description: "Pipelines build, test et deploy automatisés réduisant les cycles de release de semaines à heures." },
      { title: "Fiabilité améliorée", description: "Tests automatisés, capacités de rollback et déploiements blue-green minimisant les interruptions." },
      { title: "Visibilité infrastructure", description: "Tableaux de bord monitoring, alertes et logging pour détection proactive des problèmes." },
      { title: "Efficacité équipe", description: "Environnements self-service et workflows standardisés réduisant la charge opérationnelle." },
    ],
    process: processFor("DevOps"),
  },

  "managed-it-services": {
    title: "Services informatiques managés",
    tagline: "Une gestion IT proactive maintenant votre technologie en bon état de marche.",
    description: [
      "Gérer l'infrastructure IT en interne exige des compétences spécialisées, une disponibilité 24h/24 et un investissement continu. Nos services managés fournissent une supervision complète de vos systèmes, réseaux et endpoints.",
      "Nous offrons monitoring proactif, gestion des correctifs, vérification des sauvegardes, mises à jour sécurité et support help desk sous accords de service mensuels prévisibles.",
      "Les services managés libèrent votre équipe interne pour des initiatives stratégiques pendant que nous gérons la fiabilité opérationnelle quotidienne.",
    ],
    benefits: [
      { title: "Monitoring proactif", description: "Contrôles santé système 24/7 détectant et résolvant les problèmes avant impact utilisateur." },
      { title: "Coûts prévisibles", description: "Tarification mensuelle fixe simplifiant le budget par rapport aux modèles break-fix réactifs." },
      { title: "Maintenance sécurité", description: "Correctifs réguliers, mises à jour antivirus et remédiation vulnérabilités planifiés." },
      { title: "Support dédié", description: "Help desk réactif avec SLA définis pour réponse et résolution d'incidents." },
    ],
    process: processFor("Services informatiques managés"),
  },

  "technical-support": {
    title: "Support technique",
    tagline: "Un help desk réactif et une assistance technique quand votre équipe en a le plus besoin.",
    description: [
      "Les problèmes technologiques perturbent la productivité et frustrent les utilisateurs. Teraplus Solutions fournit des services de support technique structurés avec temps de réponse définis, chemins d'escalade et développement de base de connaissances.",
      "Notre équipe support gère triage d'incidents, dépannage, assistance à distance et coordination avec fournisseurs pour problèmes matériels et logiciels dans votre organisation.",
      "Nous complétons les équipes IT internes ou servons de fonction support entièrement externalisée, adaptant la couverture à vos horaires d'exploitation et base utilisateurs.",
    ],
    benefits: [
      { title: "SLA définis", description: "Temps de réponse et résolution garantis selon gravité et impact métier." },
      { title: "Support multicanal", description: "Assistance par email, téléphone, chat et systèmes de ticketing pour la commodité utilisateur." },
      { title: "Base de connaissances", description: "Solutions documentées et articles self-service réduisant les incidents répétés." },
      { title: "Gestion des escalades", description: "Chemins clairs vers ingénieurs seniors et coordination fournisseurs pour problèmes complexes." },
    ],
    process: processFor("Support technique"),
  },

  "network-infrastructure": {
    title: "Infrastructure réseau",
    tagline: "Une conception réseau fiable et sécurisée pour les lieux de travail connectés modernes.",
    description: [
      "L'infrastructure réseau sous-tend chaque interaction numérique dans votre organisation. Nous concevons, implémentons et maintenons réseaux filaires et sans fil, VPN, pare-feu et solutions SD-WAN pour bureaux, datacenters et télétravail.",
      "Nos ingénieurs réseau réalisent audits de site, planification de capacité, conception de segmentation et optimisation de performance pour que la connectivité réponde aux exigences métier.",
      "Des relocations de bureaux aux expansions multi-sites, nous livrons une infrastructure réseau sécurisée, évolutive et gérable.",
    ],
    benefits: [
      { title: "Segmentation sécurisée", description: "Zones réseau isolant systèmes sensibles et limitant les risques de mouvement latéral." },
      { title: "Haute disponibilité", description: "Liens redondants, configurations failover et load balancing pour une connectivité ininterrompue." },
      { title: "Accès distant", description: "VPN et solutions zero-trust permettant un travail sécurisé depuis tout lieu." },
      { title: "Optimisation performance", description: "Politiques QoS et gestion bande passante pour voix, vidéo et applications critiques." },
    ],
    process: processFor("Infrastructure réseau"),
  },

  "server-infrastructure": {
    title: "Infrastructure serveur",
    tagline: "Des environnements serveur de niveau entreprise conçus pour stabilité et performance.",
    description: [
      "L'infrastructure serveur reste critique pour applications, bases de données, services fichiers et virtualisation. Teraplus Solutions conçoit et gère des environnements serveur on-premises, hybrides et cloud.",
      "Nous gérons spécification matérielle, durcissement OS, plateformes de virtualisation, configuration stockage et planification reprise après sinistre.",
      "Nos services infrastructure serveur garantissent que vos charges tournent sur des fondations fiables, correctement dimensionnées et bien maintenues.",
    ],
    benefits: [
      { title: "Matériel dimensionné", description: "Planification capacité alignant ressources serveur sur exigences réelles des charges." },
      { title: "Configurations durcies", description: "Baselines sécurité, calendriers de correctifs et contrôles d'accès pour environnements serveur." },
      { title: "Efficacité virtualisation", description: "Déploiements VMware, Hyper-V ou Proxmox maximisant l'utilisation matérielle." },
      { title: "Reprise après sinistre", description: "Sauvegarde, réplication et procédures de recovery testées régulièrement." },
    ],
    process: processFor("Infrastructure serveur"),
  },

  "cybersecurity": {
    title: "Cybersécurité",
    tagline: "Une protection complète contre les menaces numériques en évolution.",
    description: [
      "Les cybermenaces gagnent en sophistication et fréquence. Teraplus Solutions livre des services cybersécurité couvrant évaluation des risques, architecture sécurité, tests d'intrusion et planification réponse aux incidents.",
      "Nous implémentons des défenses en profondeur incluant protection endpoint, sécurité réseau, gestion identités, filtrage email et sensibilisation sécurité pour votre personnel.",
      "Notre approche sécurité s'aligne sur des cadres reconnus tels que NIST et ISO 27001, offrant des chemins d'amélioration structurés pour organisations de toute maturité.",
    ],
    benefits: [
      { title: "Évaluation des risques", description: "Identification et priorisation des vulnérabilités dans votre environnement technologique." },
      { title: "Défense en profondeur", description: "Contrôles sécurité multiples protégeant endpoints, réseaux, applications et données." },
      { title: "Support conformité", description: "Contrôles sécurité et documentation alignés sur réglementations et standards sectoriels." },
      { title: "Préparation incidents", description: "Plans de réponse, exercices tabletop et procédures de recovery pour événements sécurité." },
    ],
    process: processFor("Cybersécurité"),
  },

  "system-integration": {
    title: "Intégration de systèmes",
    tagline: "Connecter des systèmes disparates en un écosystème technologique unifié et efficace.",
    description: [
      "Les organisations accumulent logiciels de multiples éditeurs, acquisitions et achats départementaux. L'intégration de systèmes élimine les silos de données en connectant applications, bases de données et services en workflows cohérents.",
      "Nous concevons architectures d'intégration utilisant APIs, files de messages, pipelines ETL et plateformes middleware synchronisant les données de façon fiable dans votre stack technologique.",
      "Les projets d'intégration incluent cartographie des flux, gestion de la reprise sur erreur, monitoring santé des transactions et documentation des dépendances pour maintenabilité long terme.",
    ],
    benefits: [
      { title: "Silos de données éliminés", description: "Données cohérentes et synchronisées entre CRM, ERP, e-commerce et applications custom." },
      { title: "Workflows automatisés", description: "Intégrations event-driven déclenchant actions entre systèmes sans intervention manuelle." },
      { title: "Duplication réduite", description: "Points de saisie unique propageant mises à jour à tous les systèmes connectés." },
      { title: "Monitoring intégration", description: "Tableaux de bord et alertes pour transactions échouées, latence et problèmes qualité données." },
    ],
    process: processFor("Intégration de systèmes"),
  },

  "maintenance-support": {
    title: "Maintenance et support",
    tagline: "Maintenir vos logiciels et systèmes en bonne santé avec un suivi et des mises à jour continus.",
    description: [
      "Logiciels et infrastructure exigent une attention continue après le lancement. Nos services maintenance et support fournissent corrections de bugs, correctifs sécurité, optimisation performance et évolutions fonctionnelles de façon planifiée.",
      "Nous établissons SLA, procédures de gestion du changement et calendriers de release équilibrant stabilité et besoin d'amélioration continue.",
      "Que nous supportions une application custom, un site web ou une plateforme intégrée, nous garantissons que votre technologie reste sécurisée, compatible et alignée sur les attentes utilisateurs.",
    ],
    benefits: [
      { title: "Mises à jour planifiées", description: "Cycles de correctifs réguliers pour sécurité, dépendances et compatibilité plateforme." },
      { title: "Résolution de bugs", description: "Corrections de défauts priorisées avec suivi et communication transparents." },
      { title: "Optimisation performance", description: "Optimisation continue des requêtes, cache et utilisation des ressources." },
      { title: "Roadmap d'évolution", description: "Planification collaborative d'ajouts fonctionnels et améliorations incrémentales." },
    ],
    process: processFor("Maintenance et support"),
  },
};
