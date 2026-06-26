import type { ServiceContent } from "@/lib/types/content";

const defaultProcess = (
  serviceName: string,
): ServiceContent["process"] => [
  {
    step: "Discovery & Requirements",
    description: `We begin with structured workshops to understand your business objectives, user needs, and technical constraints for ${serviceName.toLowerCase()}.`,
  },
  {
    step: "Architecture & Planning",
    description:
      "Our team defines the solution architecture, delivery roadmap, milestones, and success metrics aligned with your operational priorities.",
  },
  {
    step: "Design & Development",
    description:
      "We execute in agile sprints with regular demos, transparent progress tracking, and continuous quality assurance throughout the build.",
  },
  {
    step: "Testing & Deployment",
    description:
      "Rigorous testing, security validation, and staged deployment ensure a stable launch with minimal disruption to your operations.",
  },
  {
    step: "Support & Optimization",
    description:
      "Post-launch monitoring, performance tuning, and ongoing support keep your solution reliable, secure, and aligned with evolving needs.",
  },
];

export const servicesEn: Record<string, ServiceContent> = {
  "custom-software-development": {
    title: "Custom Software Development",
    tagline: "Tailored applications built around how your business actually works.",
    description: [
      "Off-the-shelf software rarely fits complex workflows, regulatory requirements, or competitive differentiators. Teraplus Solutions delivers custom software engineered specifically for your operations, users, and growth strategy.",
      "From internal tools and customer-facing platforms to mission-critical enterprise systems, we design and build software that integrates cleanly with your existing technology landscape while remaining flexible for future change.",
      "Our development approach emphasizes maintainable architecture, clear documentation, and measurable business outcomes — so your investment continues to deliver value long after launch.",
    ],
    benefits: [
      {
        title: "Built for Your Workflow",
        description:
          "Software shaped around your processes instead of forcing your team to adapt to generic product limitations.",
      },
      {
        title: "Scalable Architecture",
        description:
          "Modular, well-documented codebases designed to grow with user volume, feature scope, and integration demands.",
      },
      {
        title: "Faster Time to Value",
        description:
          "Agile delivery with iterative releases lets you validate features early and realize ROI sooner.",
      },
      {
        title: "Full Ownership",
        description:
          "You retain complete control of your intellectual property, codebase, and deployment environment.",
      },
    ],
    process: defaultProcess("Custom Software Development"),
    technologies: [
      "TypeScript",
      "Node.js",
      ".NET",
      "Python",
      "PostgreSQL",
      "React",
      "Docker",
      "AWS",
    ],
    image: "/images/services/custom-software-development.jpg",
  },

  "mobile-app-development": {
    title: "Mobile App Development",
    tagline: "Native-quality mobile experiences that engage users and drive results.",
    description: [
      "Mobile applications have become primary touchpoints for customers, field teams, and partners. We design and develop mobile apps that are intuitive, performant, and aligned with your brand and business goals.",
      "Whether you need a consumer-facing product, an enterprise mobility solution, or a companion app for an existing platform, our team delivers end-to-end mobile development from concept through app store deployment.",
      "We focus on usability, offline resilience, secure data handling, and analytics integration so your mobile investment supports measurable engagement and operational efficiency.",
    ],
    benefits: [
      {
        title: "User-Centered Design",
        description:
          "Interfaces crafted through research and prototyping to maximize adoption and task completion rates.",
      },
      {
        title: "Cross-Device Consistency",
        description:
          "Cohesive experiences across phone and tablet form factors with responsive layouts and platform conventions.",
      },
      {
        title: "Secure by Design",
        description:
          "Authentication, encryption, and secure API communication built in from the first sprint.",
      },
      {
        title: "App Store Ready",
        description:
          "Full support for submission, compliance review, and ongoing update management on major app stores.",
      },
    ],
    process: defaultProcess("Mobile App Development"),
    technologies: [
      "React Native",
      "Flutter",
      "Swift",
      "Kotlin",
      "Firebase",
      "GraphQL",
      "REST APIs",
    ],
    image: "/images/services/mobile-app-development.jpg",
  },

  "android-development": {
    title: "Android Development",
    tagline: "Robust Android applications optimized for the world's largest mobile platform.",
    description: [
      "Android powers billions of devices worldwide, making it essential for organizations that need broad reach across diverse hardware and markets. We build Android applications that perform reliably across device tiers and OS versions.",
      "Our Android specialists follow Google's Material Design guidelines while tailoring experiences to your brand identity and user expectations. We leverage modern Android architecture components for maintainable, testable code.",
      "From MVPs to enterprise-grade mobility solutions, we deliver Android apps with push notifications, offline sync, biometric authentication, and seamless backend integration.",
    ],
    benefits: [
      {
        title: "Broad Market Reach",
        description:
          "Access the largest global mobile audience with apps optimized for varied screen sizes and device capabilities.",
      },
      {
        title: "Modern Android Stack",
        description:
          "Jetpack Compose, Kotlin coroutines, and current architecture patterns for responsive, maintainable apps.",
      },
      {
        title: "Performance Optimized",
        description:
          "Efficient memory usage, fast startup times, and smooth animations even on mid-range devices.",
      },
      {
        title: "Google Play Compliance",
        description:
          "Guidance through Play Store policies, signing, staged rollouts, and crash monitoring setup.",
      },
    ],
    process: defaultProcess("Android Development"),
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Android SDK",
      "Room",
      "Retrofit",
      "Firebase",
      "Gradle",
    ],
    image: "/images/services/android-development.jpg",
  },

  "ios-development": {
    title: "iOS Development",
    tagline: "Polished iPhone and iPad applications that meet Apple's exacting standards.",
    description: [
      "iOS users expect refined, secure, and seamless mobile experiences. Teraplus Solutions builds native iOS applications that leverage the full capabilities of Apple's ecosystem while delivering the reliability your business demands.",
      "We develop for iPhone, iPad, and Apple Watch using Swift and SwiftUI, ensuring your app feels native, performs smoothly, and integrates with platform services such as Face ID, Apple Pay, and push notifications.",
      "Our iOS team handles the complete lifecycle — from App Store submission and TestFlight beta distribution to post-launch analytics and feature iteration.",
    ],
    benefits: [
      {
        title: "Premium User Experience",
        description:
          "Native interactions, animations, and accessibility features that align with iOS design standards.",
      },
      {
        title: "Ecosystem Integration",
        description:
          "Seamless connection with HealthKit, CoreLocation, CloudKit, and other Apple frameworks when needed.",
      },
      {
        title: "Rigorous Quality Assurance",
        description:
          "Testing across iOS versions and device models to ensure consistent behavior before release.",
      },
      {
        title: "App Store Expertise",
        description:
          "Navigation of review guidelines, provisioning profiles, and release management best practices.",
      },
    ],
    process: defaultProcess("iOS Development"),
    technologies: [
      "Swift",
      "SwiftUI",
      "UIKit",
      "Core Data",
      "CloudKit",
      "Xcode",
      "TestFlight",
    ],
    image: "/images/services/ios-development.jpg",
  },

  "cross-platform-development": {
    title: "Cross-Platform Development",
    tagline: "One codebase, multiple platforms — without compromising quality.",
    description: [
      "Cross-platform development enables faster delivery and lower maintenance costs by sharing business logic and UI components across iOS, Android, and web. Teraplus Solutions helps you choose and implement the right framework for your product requirements.",
      "We evaluate trade-offs between native performance, development velocity, and long-term maintainability to recommend React Native, Flutter, or hybrid approaches that fit your team and roadmap.",
      "Our cross-platform projects include shared API layers, unified CI/CD pipelines, and platform-specific refinements where native feel matters most.",
    ],
    benefits: [
      {
        title: "Accelerated Delivery",
        description:
          "Shared codebase reduces duplicate effort and speeds time-to-market across mobile platforms.",
      },
      {
        title: "Consistent Branding",
        description:
          "Unified design language and feature parity maintained across all target platforms.",
      },
      {
        title: "Lower Total Cost",
        description:
          "Single team and codebase for updates, bug fixes, and feature rollouts across platforms.",
      },
      {
        title: "Flexible Architecture",
        description:
          "Native module integration available for performance-critical or platform-specific features.",
      },
    ],
    process: defaultProcess("Cross-Platform Development"),
    technologies: [
      "React Native",
      "Flutter",
      "Expo",
      "TypeScript",
      "Redux",
      "Fastlane",
    ],
    image: "/images/services/cross-platform-development.jpg",
  },

  "website-development": {
    title: "Website Development",
    tagline: "Professional websites that establish credibility and convert visitors.",
    description: [
      "Your website is often the first impression potential clients, partners, and talent have of your organization. We build fast, accessible, and visually compelling websites that communicate your value proposition clearly.",
      "From corporate sites and landing pages to content-rich portals, our web development team combines modern front-end engineering with SEO best practices and responsive design for every screen size.",
      "We integrate content management systems, analytics, and marketing tools so your team can update content independently while maintaining performance and security standards.",
    ],
    benefits: [
      {
        title: "Mobile-First Design",
        description:
          "Responsive layouts that deliver excellent experiences on phones, tablets, and desktops.",
      },
      {
        title: "SEO Foundation",
        description:
          "Semantic markup, optimized performance, and structured data to support search visibility.",
      },
      {
        title: "Easy Content Management",
        description:
          "CMS integration that empowers non-technical teams to publish and update content efficiently.",
      },
      {
        title: "Performance Focused",
        description:
          "Optimized assets, caching strategies, and Core Web Vitals compliance for fast load times.",
      },
    ],
    process: defaultProcess("Website Development"),
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "WordPress",
      "Headless CMS",
      "Vercel",
    ],
    image: "/images/services/website-development.jpg",
  },

  "web-applications": {
    title: "Web Applications",
    tagline: "Powerful browser-based software for complex business workflows.",
    description: [
      "Modern web applications rival desktop software in capability while offering universal access through any browser. We develop rich, interactive web apps for dashboards, portals, SaaS products, and internal operations tools.",
      "Our team builds with component-driven architectures, real-time data synchronization, role-based access control, and scalable backend services to support demanding business use cases.",
      "Whether replacing legacy desktop software or launching a new digital product, we deliver web applications that are secure, performant, and intuitive for daily users.",
    ],
    benefits: [
      {
        title: "Universal Access",
        description:
          "No installation required — users access the application from any modern browser on any device.",
      },
      {
        title: "Real-Time Collaboration",
        description:
          "Live updates, shared workspaces, and notification systems that keep teams synchronized.",
      },
      {
        title: "Role-Based Security",
        description:
          "Granular permissions and audit trails to protect sensitive data and enforce compliance.",
      },
      {
        title: "Continuous Deployment",
        description:
          "Cloud-native delivery pipelines for frequent, low-risk updates without user disruption.",
      },
    ],
    process: defaultProcess("Web Applications"),
    technologies: [
      "Next.js",
      "React",
      "Vue.js",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "WebSockets",
    ],
    image: "/images/services/web-applications.jpg",
  },

  "saas-development": {
    title: "SaaS Development",
    tagline: "Subscription-ready software platforms built to scale with your customer base.",
    description: [
      "Software as a Service demands multi-tenant architecture, billing integration, onboarding flows, and operational tooling from day one. Teraplus Solutions specializes in building SaaS products that are ready for commercial launch and sustained growth.",
      "We architect tenant isolation, usage metering, subscription management, and admin dashboards alongside the core product features your customers depend on.",
      "From MVP validation to enterprise-tier feature sets, we help SaaS founders and established businesses launch reliable, monetizable platforms.",
    ],
    benefits: [
      {
        title: "Multi-Tenant Architecture",
        description:
          "Secure, isolated environments for each customer with efficient resource utilization.",
      },
      {
        title: "Billing Integration",
        description:
          "Stripe, Paddle, or custom billing workflows with subscription tiers, trials, and invoicing.",
      },
      {
        title: "Onboarding & Retention",
        description:
          "Guided setup flows, in-app guidance, and analytics to reduce churn and accelerate activation.",
      },
      {
        title: "Operational Dashboards",
        description:
          "Admin tools for user management, system health monitoring, and support workflows.",
      },
    ],
    process: defaultProcess("SaaS Development"),
    technologies: [
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Stripe",
      "Redis",
      "AWS",
      "Kubernetes",
    ],
    image: "/images/services/saas-development.jpg",
  },

  "cloud-solutions": {
    title: "Cloud Solutions",
    tagline: "Scalable, resilient cloud infrastructure tailored to your workloads.",
    description: [
      "Cloud computing transforms how organizations deploy, scale, and manage technology. We design and implement cloud solutions on AWS, Azure, and Google Cloud that balance performance, cost, and operational simplicity.",
      "Our cloud services include migration planning, infrastructure as code, serverless architectures, and managed services configuration to reduce operational overhead.",
      "We help you move beyond lift-and-shift migrations toward cloud-native designs that unlock elasticity, global reach, and improved disaster recovery.",
    ],
    benefits: [
      {
        title: "Elastic Scalability",
        description:
          "Auto-scaling infrastructure that adapts to traffic spikes without manual intervention.",
      },
      {
        title: "Cost Optimization",
        description:
          "Right-sized resources, reserved instances, and monitoring to control cloud spending.",
      },
      {
        title: "High Availability",
        description:
          "Multi-region deployments, load balancing, and failover strategies for business continuity.",
      },
      {
        title: "Infrastructure as Code",
        description:
          "Repeatable, version-controlled environments for consistent staging and production parity.",
      },
    ],
    process: defaultProcess("Cloud Solutions"),
    technologies: [
      "AWS",
      "Azure",
      "Google Cloud",
      "Terraform",
      "Docker",
      "Kubernetes",
      "CloudFront",
    ],
    image: "/images/services/cloud-solutions.jpg",
  },

  "digital-transformation": {
    title: "Digital Transformation",
    tagline: "Modernize operations, culture, and technology for a digital-first future.",
    description: [
      "Digital transformation goes beyond technology adoption — it reimagines how your organization delivers value to customers and operates internally. Teraplus Solutions partners with leadership teams to define and execute transformation roadmaps.",
      "We assess current-state processes, identify automation opportunities, prioritize initiatives by impact, and implement the platforms and workflows that enable sustainable change.",
      "Our holistic approach aligns people, processes, and technology so transformation initiatives deliver measurable improvements in efficiency, customer experience, and competitive positioning.",
    ],
    benefits: [
      {
        title: "Strategic Roadmapping",
        description:
          "Prioritized initiatives with clear milestones, budgets, and expected business outcomes.",
      },
      {
        title: "Process Modernization",
        description:
          "Elimination of manual bottlenecks through automation, integration, and redesigned workflows.",
      },
      {
        title: "Change Enablement",
        description:
          "Training, documentation, and stakeholder communication to support organizational adoption.",
      },
      {
        title: "Measurable ROI",
        description:
          "KPI frameworks and reporting dashboards to track transformation progress over time.",
      },
    ],
    process: defaultProcess("Digital Transformation"),
    technologies: [
      "Cloud Platforms",
      "RPA",
      "Low-Code Platforms",
      "Analytics",
      "Integration Middleware",
    ],
    image: "/images/services/digital-transformation.jpg",
  },

  "it-consultancy": {
    title: "IT Consultancy",
    tagline: "Expert guidance to align technology investments with business objectives.",
    description: [
      "Technology decisions carry long-term implications for cost, agility, and risk. Our IT consultancy services provide independent, vendor-neutral advice to help you make informed choices about architecture, vendors, and delivery models.",
      "We conduct technology assessments, develop IT strategies, evaluate build-versus-buy decisions, and support procurement processes with technical due diligence.",
      "Whether you are scaling rapidly, consolidating systems, or preparing for compliance audits, our consultants bring practical experience across industries and technology stacks.",
    ],
    benefits: [
      {
        title: "Vendor-Neutral Advice",
        description:
          "Recommendations based on your requirements, not vendor incentives or reseller agreements.",
      },
      {
        title: "Risk Reduction",
        description:
          "Early identification of technical debt, security gaps, and scalability limitations.",
      },
      {
        title: "Cost Clarity",
        description:
          "Transparent total cost of ownership analysis for proposed technology investments.",
      },
      {
        title: "Executive Alignment",
        description:
          "Clear communication of technical concepts for informed leadership decision-making.",
      },
    ],
    process: defaultProcess("IT Consultancy"),
    technologies: [
      "Enterprise Architecture",
      "Cloud Assessment",
      "Security Frameworks",
      "ITIL",
      "TOGAF",
    ],
    image: "/images/services/it-consultancy.jpg",
  },

  "technology-advisory": {
    title: "Technology Advisory",
    tagline: "Forward-looking technology guidance for strategic decision-makers.",
    description: [
      "Technology landscapes evolve rapidly. Our technology advisory services help executives and product leaders understand emerging trends, evaluate new platforms, and plan investments that maintain competitive advantage.",
      "We provide board-level briefings, technology radar assessments, innovation workshops, and proof-of-concept development to de-risk exploration of new capabilities.",
      "Advisory engagements are tailored to your industry context, regulatory environment, and organizational maturity — delivering actionable insight rather than generic trend reports.",
    ],
    benefits: [
      {
        title: "Trend Analysis",
        description:
          "Curated assessment of relevant technologies including AI, cloud, and integration platforms.",
      },
      {
        title: "Proof of Concept",
        description:
          "Rapid prototypes to validate feasibility before committing to full-scale investment.",
      },
      {
        title: "Investment Prioritization",
        description:
          "Frameworks to rank initiatives by strategic value, risk, and resource requirements.",
      },
      {
        title: "Executive Briefings",
        description:
          "Concise, business-focused presentations for leadership and board stakeholders.",
      },
    ],
    process: defaultProcess("Technology Advisory"),
    technologies: [
      "AI/ML Platforms",
      "Cloud Native",
      "IoT",
      "Blockchain",
      "Data Analytics",
    ],
    image: "/images/services/technology-advisory.jpg",
  },

  "business-automation": {
    title: "Business Automation",
    tagline: "Eliminate repetitive work and accelerate operations with intelligent automation.",
    description: [
      "Manual processes drain productivity, introduce errors, and limit scalability. Teraplus Solutions designs and implements business automation solutions that connect systems, orchestrate workflows, and free teams to focus on high-value work.",
      "We automate document processing, approval chains, data synchronization, reporting, and customer communications using a combination of custom integrations, RPA, and workflow engines.",
      "Every automation initiative begins with process mapping and ROI analysis to ensure investments target the highest-impact opportunities.",
    ],
    benefits: [
      {
        title: "Reduced Manual Effort",
        description:
          "Automated handoffs and data entry that save hours of repetitive work each week.",
      },
      {
        title: "Fewer Errors",
        description:
          "Consistent, rule-based processing that eliminates human mistakes in routine tasks.",
      },
      {
        title: "Faster Cycle Times",
        description:
          "Accelerated approvals, invoicing, onboarding, and fulfillment through streamlined workflows.",
      },
      {
        title: "Audit Visibility",
        description:
          "Complete logs of automated actions for compliance reporting and process improvement.",
      },
    ],
    process: defaultProcess("Business Automation"),
    technologies: [
      "Power Automate",
      "Zapier",
      "n8n",
      "Custom APIs",
      "RPA",
      "Event-Driven Architecture",
    ],
    image: "/images/services/business-automation.jpg",
  },

  "erp-solutions": {
    title: "ERP Solutions",
    tagline: "Unified enterprise resource planning for finance, operations, and supply chain.",
    description: [
      "Enterprise Resource Planning systems centralize critical business functions — from accounting and inventory to manufacturing and human resources. We help organizations select, implement, customize, and integrate ERP platforms.",
      "Our ERP services cover requirements analysis, data migration, module configuration, user training, and ongoing optimization to ensure the system supports your operational model.",
      "Whether deploying a new ERP or modernizing a legacy installation, we minimize disruption while maximizing adoption across departments.",
    ],
    benefits: [
      {
        title: "Unified Data",
        description:
          "Single source of truth across finance, inventory, procurement, and operations.",
      },
      {
        title: "Process Standardization",
        description:
          "Consistent workflows and reporting across departments and business units.",
      },
      {
        title: "Regulatory Compliance",
        description:
          "Built-in controls, audit trails, and reporting for financial and industry regulations.",
      },
      {
        title: "Integration Ready",
        description:
          "Connections to CRM, e-commerce, warehouse, and third-party systems via APIs.",
      },
    ],
    process: defaultProcess("ERP Solutions"),
    technologies: [
      "SAP",
      "Microsoft Dynamics",
      "Odoo",
      "NetSuite",
      "Custom ERP Modules",
    ],
    image: "/images/services/erp-solutions.jpg",
  },

  "crm-solutions": {
    title: "CRM Solutions",
    tagline: "Customer relationship platforms that drive sales, service, and retention.",
    description: [
      "Customer Relationship Management systems are the backbone of sales pipelines, marketing campaigns, and support operations. Teraplus Solutions implements and customizes CRM platforms aligned with your customer lifecycle.",
      "We configure lead management, opportunity tracking, customer segmentation, email automation, and service desk workflows — integrated with your existing marketing, billing, and communication tools.",
      "Our CRM projects emphasize user adoption through intuitive configuration, role-based dashboards, and training programs tailored to sales and support teams.",
    ],
    benefits: [
      {
        title: "Pipeline Visibility",
        description:
          "Real-time dashboards showing deal stages, forecasts, and team performance metrics.",
      },
      {
        title: "Automated Follow-Up",
        description:
          "Triggered emails, task assignments, and reminders that keep leads engaged.",
      },
      {
        title: "360-Degree Customer View",
        description:
          "Consolidated history of interactions, purchases, and support tickets in one profile.",
      },
      {
        title: "Marketing Alignment",
        description:
          "Integration with email platforms, ad tracking, and campaign analytics tools.",
      },
    ],
    process: defaultProcess("CRM Solutions"),
    technologies: [
      "Salesforce",
      "HubSpot",
      "Microsoft Dynamics CRM",
      "Custom CRM",
      "API Integrations",
    ],
    image: "/images/services/crm-solutions.jpg",
  },

  "ai-integration": {
    title: "AI Integration",
    tagline: "Practical artificial intelligence embedded into your products and workflows.",
    description: [
      "Artificial intelligence is transforming how organizations analyze data, serve customers, and automate decisions. We integrate AI capabilities — from large language models to predictive analytics — into existing systems and new products.",
      "Our AI integration services include use case identification, model selection, data pipeline design, API integration, guardrails for responsible AI, and monitoring for accuracy and drift.",
      "We focus on practical, production-ready AI implementations that deliver measurable business value rather than experimental prototypes.",
    ],
    benefits: [
      {
        title: "Intelligent Automation",
        description:
          "AI-powered document processing, classification, and decision support for complex tasks.",
      },
      {
        title: "Enhanced Customer Experience",
        description:
          "Conversational interfaces, personalized recommendations, and smart search capabilities.",
      },
      {
        title: "Data-Driven Insights",
        description:
          "Predictive models and analytics that surface trends and anomalies in operational data.",
      },
      {
        title: "Responsible AI Practices",
        description:
          "Guardrails, human oversight, and transparency measures for safe AI deployment.",
      },
    ],
    process: defaultProcess("AI Integration"),
    technologies: [
      "OpenAI",
      "Azure AI",
      "AWS Bedrock",
      "LangChain",
      "Python",
      "Vector Databases",
    ],
    image: "/images/services/ai-integration.jpg",
  },

  "api-development": {
    title: "API Development",
    tagline: "Robust, well-documented APIs that connect your systems and partners.",
    description: [
      "Application Programming Interfaces are the connective tissue of modern software ecosystems. We design and develop RESTful and GraphQL APIs that enable secure, efficient data exchange between applications, partners, and devices.",
      "Our API development includes authentication, rate limiting, versioning strategies, comprehensive documentation, and developer portals to support internal and external consumers.",
      "We also modernize legacy integrations by wrapping existing systems in clean API layers, enabling gradual migration without disruptive rewrites.",
    ],
    benefits: [
      {
        title: "Seamless Integration",
        description:
          "Standardized endpoints that simplify connections between internal and third-party systems.",
      },
      {
        title: "Developer Experience",
        description:
          "Clear documentation, SDKs, and sandbox environments that accelerate partner onboarding.",
      },
      {
        title: "Security First",
        description:
          "OAuth 2.0, API keys, encryption, and input validation to protect sensitive data exchanges.",
      },
      {
        title: "Performance at Scale",
        description:
          "Caching, pagination, and efficient query design for high-throughput API consumption.",
      },
    ],
    process: defaultProcess("API Development"),
    technologies: [
      "REST",
      "GraphQL",
      "OpenAPI",
      "Node.js",
      "FastAPI",
      "API Gateway",
      "Postman",
    ],
    image: "/images/services/api-development.jpg",
  },

  "database-design": {
    title: "Database Design",
    tagline: "Reliable data architecture that supports performance, integrity, and growth.",
    description: [
      "Data is among your most valuable assets. Teraplus Solutions designs database schemas, migration strategies, and optimization plans for relational, document, and hybrid data stores.",
      "We model entities and relationships, define indexing strategies, implement backup and recovery procedures, and establish data governance practices aligned with compliance requirements.",
      "Whether building greenfield data layers or refactoring legacy databases, we prioritize data integrity, query performance, and long-term maintainability.",
    ],
    benefits: [
      {
        title: "Optimized Performance",
        description:
          "Efficient schemas, indexes, and query plans that maintain speed as data volumes grow.",
      },
      {
        title: "Data Integrity",
        description:
          "Constraints, validation rules, and transaction management to prevent corruption and inconsistency.",
      },
      {
        title: "Migration Expertise",
        description:
          "Zero-downtime migration paths from legacy databases to modern platforms.",
      },
      {
        title: "Compliance Ready",
        description:
          "Encryption, access controls, and retention policies for regulatory requirements.",
      },
    ],
    process: defaultProcess("Database Design"),
    technologies: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "SQL Server",
      "Database Migration Tools",
    ],
    image: "/images/services/database-design.jpg",
  },

  "ui-ux-design": {
    title: "UI/UX Design",
    tagline: "Human-centered design that makes complex software simple to use.",
    description: [
      "Great software starts with understanding users. Our UI/UX design team researches user needs, maps journeys, creates wireframes and prototypes, and delivers polished visual designs ready for development.",
      "We apply usability heuristics, accessibility standards (WCAG), and design system principles to ensure consistent, inclusive experiences across web and mobile products.",
      "Design deliverables include user personas, information architecture, interactive prototypes, and developer-ready specifications that streamline the handoff to engineering.",
    ],
    benefits: [
      {
        title: "User Research Driven",
        description:
          "Design decisions grounded in interviews, analytics, and usability testing feedback.",
      },
      {
        title: "Accessible Interfaces",
        description:
          "WCAG-compliant designs that serve users of all abilities and assistive technologies.",
      },
      {
        title: "Design Systems",
        description:
          "Reusable component libraries that ensure consistency and speed future development.",
      },
      {
        title: "Rapid Prototyping",
        description:
          "Interactive mockups for stakeholder validation before development investment.",
      },
    ],
    process: defaultProcess("UI/UX Design"),
    technologies: [
      "Figma",
      "Adobe XD",
      "Design Systems",
      "Prototyping",
      "Usability Testing",
    ],
    image: "/images/services/ui-ux-design.jpg",
  },

  devops: {
    title: "DevOps",
    tagline: "Streamlined delivery pipelines that ship code faster and more reliably.",
    description: [
      "DevOps practices bridge development and operations, enabling continuous integration, automated testing, and reliable deployments. Teraplus Solutions implements DevOps pipelines tailored to your team structure and release cadence.",
      "We configure CI/CD workflows, container orchestration, infrastructure monitoring, and incident response procedures that reduce deployment risk and accelerate feature delivery.",
      "Our DevOps engagements include culture and process recommendations alongside tooling implementation, ensuring sustainable improvements beyond initial setup.",
    ],
    benefits: [
      {
        title: "Faster Releases",
        description:
          "Automated build, test, and deploy pipelines that reduce release cycles from weeks to hours.",
      },
      {
        title: "Improved Reliability",
        description:
          "Automated testing, rollback capabilities, and blue-green deployments minimize downtime.",
      },
      {
        title: "Infrastructure Visibility",
        description:
          "Monitoring, alerting, and logging dashboards for proactive issue detection.",
      },
      {
        title: "Team Efficiency",
        description:
          "Self-service environments and standardized workflows that reduce operational toil.",
      },
    ],
    process: defaultProcess("DevOps"),
    technologies: [
      "GitHub Actions",
      "GitLab CI",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Prometheus",
      "Grafana",
    ],
    image: "/images/services/devops.jpg",
  },

  "managed-it-services": {
    title: "Managed IT Services",
    tagline: "Proactive IT management that keeps your technology running smoothly.",
    description: [
      "Managing IT infrastructure internally demands specialized skills, round-the-clock availability, and continuous investment. Our managed IT services provide comprehensive oversight of your systems, networks, and endpoints.",
      "We offer proactive monitoring, patch management, backup verification, security updates, and help desk support under predictable monthly service agreements.",
      "Managed services free your internal team to focus on strategic initiatives while we handle day-to-day operational reliability.",
    ],
    benefits: [
      {
        title: "Proactive Monitoring",
        description:
          "24/7 system health checks that detect and resolve issues before they impact users.",
      },
      {
        title: "Predictable Costs",
        description:
          "Fixed monthly pricing that simplifies budgeting compared to reactive break-fix models.",
      },
      {
        title: "Security Maintenance",
        description:
          "Regular patching, antivirus updates, and vulnerability remediation on schedule.",
      },
      {
        title: "Dedicated Support",
        description:
          "Responsive help desk with defined SLAs for incident response and resolution.",
      },
    ],
    process: defaultProcess("Managed IT Services"),
    technologies: [
      "RMM Tools",
      "Microsoft 365",
      "Active Directory",
      "Backup Solutions",
      "Endpoint Management",
    ],
    image: "/images/services/managed-it-services.jpg",
  },

  "technical-support": {
    title: "Technical Support",
    tagline: "Responsive help desk and technical assistance when your team needs it most.",
    description: [
      "Technology issues disrupt productivity and frustrate users. Teraplus Solutions provides structured technical support services with defined response times, escalation paths, and knowledge base development.",
      "Our support team handles incident triage, troubleshooting, remote assistance, and coordination with vendors for hardware and software issues across your organization.",
      "We complement internal IT teams or serve as a fully outsourced support function, scaling coverage to match your operating hours and user base.",
    ],
    benefits: [
      {
        title: "Defined SLAs",
        description:
          "Guaranteed response and resolution times based on issue severity and business impact.",
      },
      {
        title: "Multi-Channel Support",
        description:
          "Assistance via email, phone, chat, and ticketing systems for user convenience.",
      },
      {
        title: "Knowledge Base",
        description:
          "Documented solutions and self-service articles that reduce repeat incidents.",
      },
      {
        title: "Escalation Management",
        description:
          "Clear paths to senior engineers and vendor coordination for complex problems.",
      },
    ],
    process: defaultProcess("Technical Support"),
    technologies: [
      "Service Desk Platforms",
      "Remote Support Tools",
      "Ticketing Systems",
      "Knowledge Management",
    ],
    image: "/images/services/technical-support.jpg",
  },

  "network-infrastructure": {
    title: "Network Infrastructure",
    tagline: "Reliable, secure network design for connected modern workplaces.",
    description: [
      "Network infrastructure underpins every digital interaction in your organization. We design, implement, and maintain wired and wireless networks, VPNs, firewalls, and SD-WAN solutions for offices, data centers, and remote workforces.",
      "Our network engineers conduct site surveys, capacity planning, segmentation design, and performance optimization to ensure connectivity meets business demands.",
      "From office relocations to multi-site expansions, we deliver network infrastructure that is secure, scalable, and manageable.",
    ],
    benefits: [
      {
        title: "Secure Segmentation",
        description:
          "Network zones that isolate sensitive systems and limit lateral movement risks.",
      },
      {
        title: "High Availability",
        description:
          "Redundant links, failover configurations, and load balancing for uninterrupted connectivity.",
      },
      {
        title: "Remote Access",
        description:
          "VPN and zero-trust solutions that enable secure work from any location.",
      },
      {
        title: "Performance Optimization",
        description:
          "QoS policies and bandwidth management for voice, video, and critical applications.",
      },
    ],
    process: defaultProcess("Network Infrastructure"),
    technologies: [
      "Cisco",
      "Fortinet",
      "Ubiquiti",
      "SD-WAN",
      "VPN",
      "Wi-Fi 6",
    ],
    image: "/images/services/network-infrastructure.jpg",
  },

  "server-infrastructure": {
    title: "Server Infrastructure",
    tagline: "Enterprise-grade server environments built for stability and performance.",
    description: [
      "Server infrastructure remains critical for applications, databases, file services, and virtualization. Teraplus Solutions designs and manages on-premises, hybrid, and cloud-based server environments.",
      "We handle hardware specification, operating system hardening, virtualization platforms, storage configuration, and disaster recovery planning.",
      "Our server infrastructure services ensure your workloads run on reliable, properly sized, and well-maintained foundations.",
    ],
    benefits: [
      {
        title: "Right-Sized Hardware",
        description:
          "Capacity planning that matches server resources to actual workload requirements.",
      },
      {
        title: "Hardened Configurations",
        description:
          "Security baselines, patch schedules, and access controls for server environments.",
      },
      {
        title: "Virtualization Efficiency",
        description:
          "VMware, Hyper-V, or Proxmox deployments that maximize hardware utilization.",
      },
      {
        title: "Disaster Recovery",
        description:
          "Backup, replication, and recovery procedures tested on a regular schedule.",
      },
    ],
    process: defaultProcess("Server Infrastructure"),
    technologies: [
      "Windows Server",
      "Linux",
      "VMware",
      "Hyper-V",
      "SAN/NAS Storage",
      "Backup Systems",
    ],
    image: "/images/services/server-infrastructure.jpg",
  },

  cybersecurity: {
    title: "Cybersecurity",
    tagline: "Comprehensive protection against evolving digital threats.",
    description: [
      "Cyber threats continue to grow in sophistication and frequency. Teraplus Solutions delivers cybersecurity services spanning risk assessment, security architecture, penetration testing, and incident response planning.",
      "We implement layered defenses including endpoint protection, network security, identity management, email filtering, and security awareness training for your workforce.",
      "Our security approach aligns with recognized frameworks such as NIST and ISO 27001, providing structured improvement paths for organizations at any maturity level.",
    ],
    benefits: [
      {
        title: "Risk Assessment",
        description:
          "Identification and prioritization of vulnerabilities across your technology environment.",
      },
      {
        title: "Layered Defense",
        description:
          "Multiple security controls that protect endpoints, networks, applications, and data.",
      },
      {
        title: "Compliance Support",
        description:
          "Security controls and documentation aligned with industry regulations and standards.",
      },
      {
        title: "Incident Preparedness",
        description:
          "Response plans, tabletop exercises, and recovery procedures for security events.",
      },
    ],
    process: defaultProcess("Cybersecurity"),
    technologies: [
      "SIEM",
      "EDR",
      "Firewalls",
      "IAM",
      "Penetration Testing",
      "Security Frameworks",
    ],
    image: "/images/services/cybersecurity.jpg",
  },

  "system-integration": {
    title: "System Integration",
    tagline: "Connect disparate systems into a unified, efficient technology ecosystem.",
    description: [
      "Organizations accumulate software from multiple vendors, acquisitions, and departmental purchases. System integration eliminates data silos by connecting applications, databases, and services into cohesive workflows.",
      "We design integration architectures using APIs, message queues, ETL pipelines, and middleware platforms that synchronize data reliably across your technology stack.",
      "Integration projects include mapping data flows, handling error recovery, monitoring transaction health, and documenting dependencies for long-term maintainability.",
    ],
    benefits: [
      {
        title: "Eliminated Data Silos",
        description:
          "Consistent, synchronized data across CRM, ERP, e-commerce, and custom applications.",
      },
      {
        title: "Automated Workflows",
        description:
          "Event-driven integrations that trigger actions across systems without manual intervention.",
      },
      {
        title: "Reduced Duplication",
        description:
          "Single data entry points that propagate updates to all connected systems.",
      },
      {
        title: "Integration Monitoring",
        description:
          "Dashboards and alerts for failed transactions, latency, and data quality issues.",
      },
    ],
    process: defaultProcess("System Integration"),
    technologies: [
      "MuleSoft",
      "Apache Kafka",
      "REST APIs",
      "ETL Tools",
      "iPaaS",
      "Message Queues",
    ],
    image: "/images/services/system-integration.jpg",
  },

  "maintenance-support": {
    title: "Maintenance & Support",
    tagline: "Keep your software and systems healthy with ongoing care and updates.",
    description: [
      "Software and infrastructure require continuous attention after launch. Our maintenance and support services provide bug fixes, security patches, performance optimization, and feature enhancements on a scheduled basis.",
      "We establish service level agreements, change management procedures, and release calendars that balance stability with the need for ongoing improvement.",
      "Whether supporting a custom application, website, or integrated platform, we ensure your technology remains secure, compatible, and aligned with user expectations.",
    ],
    benefits: [
      {
        title: "Scheduled Updates",
        description:
          "Regular patch cycles for security, dependencies, and platform compatibility.",
      },
      {
        title: "Bug Resolution",
        description:
          "Prioritized defect fixes with transparent tracking and communication.",
      },
      {
        title: "Performance Tuning",
        description:
          "Ongoing optimization of queries, caching, and resource utilization.",
      },
      {
        title: "Enhancement Roadmap",
        description:
          "Collaborative planning for incremental feature additions and improvements.",
      },
    ],
    process: defaultProcess("Maintenance & Support"),
    technologies: [
      "Monitoring Tools",
      "Version Control",
      "CI/CD",
      "Dependency Management",
      "Log Analysis",
    ],
    image: "/images/services/maintenance-support.jpg",
  },
};
