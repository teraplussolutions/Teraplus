import type { ProjectContent } from "@/lib/types/content";

export const projectsEn: ProjectContent[] = [
  {
    slug: "healthcare-patient-portal",
    title: "Healthcare Patient Portal Platform",
    excerpt:
      "A secure, HIPAA-aligned patient portal enabling appointment scheduling, medical record access, and telehealth integration for a regional healthcare network.",
    industrySlug: "healthcare",
    serviceSlugs: [
      "custom-software-development",
      "cloud-solutions",
      "cybersecurity",
      "ui-ux-design",
    ],
    challenge:
      "A regional healthcare provider needed to replace fragmented patient communication tools with a unified digital portal. Existing systems required patients to call for appointments, lacked secure messaging, and offered no integration with telehealth services. Clinical staff spent significant time on administrative tasks that could be self-served.",
    approach:
      "Teraplus Solutions conducted discovery workshops with clinical and administrative stakeholders to map patient journeys and compliance requirements. We designed a responsive web portal with role-based access, encrypted messaging, EHR integration via HL7 FHIR APIs, and a telehealth module connected to the provider's video platform. Security was validated through penetration testing and HIPAA control mapping before launch.",
    outcome:
      "The portal reduced appointment scheduling calls by 40%, enabled secure document sharing for over 50,000 registered patients, and provided a foundation for expanded telehealth services. Patient satisfaction scores for digital interactions increased measurably within the first quarter after launch.",
    technologies: [
      "React",
      "Node.js",
      "PostgreSQL",
      "AWS",
      "HL7 FHIR",
      "OAuth 2.0",
    ],
    image: "/images/projects/healthcare-patient-portal.jpg",
  },
  {
    slug: "ecommerce-omnichannel-platform",
    title: "Omnichannel E-Commerce Platform",
    excerpt:
      "A scalable e-commerce platform integrating online storefront, inventory management, and marketplace channels for a multi-brand retail operation.",
    industrySlug: "retail-ecommerce",
    serviceSlugs: [
      "web-applications",
      "system-integration",
      "cloud-solutions",
      "devops",
    ],
    challenge:
      "A growing retail operation managed separate systems for its online store, warehouse inventory, and third-party marketplace listings. Manual synchronization caused overselling, inconsistent pricing, and delayed order fulfillment during peak shopping periods.",
    approach:
      "We architected a centralized commerce platform with real-time inventory synchronization, unified product catalog management, and automated order routing to fulfillment centers. API integrations connected the platform to major marketplace channels, payment processors, and shipping carriers. Auto-scaling cloud infrastructure was configured to handle seasonal traffic spikes.",
    outcome:
      "Inventory accuracy improved to 99.5%, order processing time decreased by 35%, and the platform handled a 300% traffic increase during peak season without performance degradation. The unified catalog reduced manual listing updates across channels by 80%.",
    technologies: [
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "AWS",
      "Stripe",
      "Docker",
    ],
    image: "/images/projects/ecommerce-omnichannel-platform.jpg",
  },
  {
    slug: "manufacturing-production-dashboard",
    title: "Manufacturing Production Dashboard",
    excerpt:
      "A real-time production monitoring dashboard connecting shop floor equipment with enterprise planning systems for an industrial manufacturer.",
    industrySlug: "manufacturing",
    serviceSlugs: [
      "custom-software-development",
      "system-integration",
      "api-development",
      "database-design",
    ],
    challenge:
      "An industrial manufacturer lacked visibility into production line performance across three facilities. Data from programmable logic controllers and manual shift reports existed in silos, making it difficult to identify bottlenecks, track quality metrics, or respond to equipment issues promptly.",
    approach:
      "Teraplus Solutions deployed an IoT data collection layer that aggregated machine telemetry from shop floor equipment. A real-time dashboard visualized production rates, downtime events, and quality indicators alongside ERP production orders. Alert rules notified supervisors of threshold breaches, and historical analytics supported continuous improvement initiatives.",
    outcome:
      "Unplanned downtime decreased by 22% within six months through faster issue detection. Production managers gained shift-level visibility that previously required manual report compilation. Quality defect tracking improved traceability across batches and production lines.",
    technologies: [
      "Python",
      "MQTT",
      "PostgreSQL",
      "React",
      "Grafana",
      "REST APIs",
    ],
    image: "/images/projects/manufacturing-production-dashboard.jpg",
  },
  {
    slug: "logistics-fleet-tracking-system",
    title: "Fleet Tracking & Dispatch System",
    excerpt:
      "A mobile-enabled fleet management platform providing real-time vehicle tracking, route optimization, and proof-of-delivery for a logistics operation.",
    industrySlug: "logistics",
    serviceSlugs: [
      "mobile-app-development",
      "custom-software-development",
      "cloud-solutions",
      "api-development",
    ],
    challenge:
      "A logistics company coordinated deliveries using phone calls and spreadsheets, resulting in inefficient routing, limited customer visibility, and disputes over delivery confirmation. Drivers lacked a standardized mobile tool for navigation and status updates.",
    approach:
      "We developed a dispatch management web application paired with Android and iOS driver apps featuring GPS tracking, optimized route assignment, digital proof-of-delivery with photo capture, and customer notification triggers. A customer tracking portal provided estimated arrival times via shareable links integrated with the company's existing CRM.",
    outcome:
      "Average deliveries per driver increased by 18%, customer inquiry calls about shipment status dropped by 50%, and proof-of-delivery disputes were resolved within minutes using timestamped digital records.",
    technologies: [
      "React Native",
      "Node.js",
      "MongoDB",
      "Google Maps API",
      "AWS",
      "WebSockets",
    ],
    image: "/images/projects/logistics-fleet-tracking-system.jpg",
  },
  {
    slug: "fintech-payment-api",
    title: "Payment Processing API Platform",
    excerpt:
      "A secure, PCI-compliant payment API enabling a financial technology product to process transactions, manage subscriptions, and generate reconciliation reports.",
    industrySlug: "financial-services",
    serviceSlugs: [
      "api-development",
      "cloud-solutions",
      "cybersecurity",
      "database-design",
    ],
    challenge:
      "A financial technology startup needed to launch payment processing capabilities quickly while meeting PCI DSS requirements. Building payment infrastructure in-house would delay product launch by months and require specialized compliance expertise the team lacked.",
    approach:
      "Teraplus Solutions designed a payment API layer abstracting multiple payment gateway providers behind a unified interface. The architecture included tokenization for card data, idempotent transaction handling, webhook delivery for status updates, and automated reconciliation reporting. Security controls were documented for PCI compliance assessment, and load testing validated throughput for projected transaction volumes.",
    outcome:
      "The platform processed its first live transactions within 12 weeks of project kickoff. Transaction success rates exceeded 98.5%, and the unified API reduced integration effort for subsequent product features requiring payment capabilities.",
    technologies: [
      "Node.js",
      "PostgreSQL",
      "Redis",
      "AWS",
      "Stripe",
      "OpenAPI",
      "Docker",
    ],
    image: "/images/projects/fintech-payment-api.jpg",
  },
  {
    slug: "education-learning-management-system",
    title: "Learning Management System",
    excerpt:
      "A cloud-hosted learning management platform supporting course delivery, assessments, and progress tracking for an educational institution.",
    industrySlug: "education",
    serviceSlugs: [
      "saas-development",
      "web-applications",
      "ui-ux-design",
      "cloud-solutions",
    ],
    challenge:
      "An educational institution relied on a combination of email, file shares, and a legacy LMS that lacked mobile support and modern analytics. Instructors struggled to track student progress, and administrators could not generate accreditation reports efficiently.",
    approach:
      "We built a multi-tenant learning management system with course authoring tools, quiz and assignment modules, gradebook functionality, and student progress dashboards. The platform supported SCORM content import, video lecture hosting, discussion forums, and automated accreditation report generation. Accessibility was validated against WCAG 2.1 AA standards.",
    outcome:
      "Course completion rates improved by 15% through better progress visibility and mobile access. Instructor time spent on administrative tasks decreased significantly, and accreditation reporting that previously took weeks was generated on demand.",
    technologies: [
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "AWS S3",
      "Video Streaming CDN",
      "SCORM",
    ],
    image: "/images/projects/education-learning-management-system.jpg",
  },
  {
    slug: "enterprise-crm-integration",
    title: "Enterprise CRM Integration Hub",
    excerpt:
      "A system integration layer connecting CRM, ERP, marketing automation, and support platforms for a professional services organization.",
    industrySlug: "professional-services",
    serviceSlugs: [
      "system-integration",
      "crm-solutions",
      "api-development",
      "business-automation",
    ],
    challenge:
      "A professional services firm operated disconnected CRM, ERP, email marketing, and help desk systems. Sales teams lacked visibility into project delivery status, marketing campaigns could not leverage CRM segmentation, and finance reconciliation required manual data exports between platforms.",
    approach:
      "Teraplus Solutions mapped data flows across all four platforms and implemented an integration hub using event-driven architecture. Bidirectional synchronization kept client records, project statuses, invoices, and support tickets consistent. Automated workflows triggered marketing sequences based on CRM pipeline changes and created support tickets from client portal submissions.",
    outcome:
      "Data duplication across systems was eliminated, sales-to-delivery handoff time decreased by 60%, and marketing campaign targeting accuracy improved through unified client segmentation. Finance reconciliation cycles shortened from days to hours.",
    technologies: [
      "MuleSoft",
      "Salesforce",
      "REST APIs",
      "Apache Kafka",
      "PostgreSQL",
    ],
    image: "/images/projects/enterprise-crm-integration.jpg",
  },
  {
    slug: "cloud-migration-modernization",
    title: "Cloud Migration & Infrastructure Modernization",
    excerpt:
      "A phased migration of on-premises applications and infrastructure to a cloud-native architecture for an energy sector organization.",
    industrySlug: "energy",
    serviceSlugs: [
      "cloud-solutions",
      "devops",
      "digital-transformation",
      "managed-it-services",
    ],
    challenge:
      "An energy sector organization maintained critical applications on aging on-premises servers with limited disaster recovery capabilities. Hardware refresh cycles were costly, scaling required lengthy procurement processes, and remote access for field teams was unreliable.",
    approach:
      "We developed a phased cloud migration roadmap prioritizing applications by business criticality and migration complexity. Infrastructure was provisioned using infrastructure-as-code, CI/CD pipelines were established for automated deployments, and a hybrid connectivity model maintained secure links to remaining on-premises systems during transition. Monitoring, alerting, and backup policies were configured to meet the organization's operational requirements.",
    outcome:
      "Fourteen applications were migrated to cloud infrastructure within the planned timeline with zero unplanned downtime during cutover. Infrastructure costs decreased by 25% compared to the previous hardware refresh cycle, and disaster recovery recovery time objectives improved from days to hours.",
    technologies: [
      "AWS",
      "Terraform",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Prometheus",
    ],
    image: "/images/projects/cloud-migration-modernization.jpg",
  },
];

export const projectsEnBySlug = Object.fromEntries(
  projectsEn.map((project) => [project.slug, project]),
) as Record<string, ProjectContent>;
