import type { IndustryContent } from "@/lib/types/content";

export const industriesEn: IndustryContent[] = [
  {
    slug: "healthcare",
    title: "Healthcare & Life Sciences",
    description:
      "Teraplus Solutions supports healthcare providers, medical device companies, and life sciences organizations with secure, compliant technology solutions. We understand the sensitivity of patient data and the regulatory landscape governing healthcare IT.",
    challenges: [
      "Protecting patient data while enabling clinical staff access across devices and locations",
      "Integrating electronic health records with billing, scheduling, and laboratory systems",
      "Meeting HIPAA, GDPR, and regional healthcare compliance requirements",
      "Modernizing legacy systems without disrupting critical care workflows",
    ],
    relatedServiceSlugs: [
      "custom-software-development",
      "cloud-solutions",
      "cybersecurity",
      "system-integration",
      "mobile-app-development",
    ],
  },
  {
    slug: "financial-services",
    title: "Financial Services",
    description:
      "Banks, insurance firms, fintech startups, and investment companies rely on technology that is secure, auditable, and available around the clock. We deliver financial technology solutions with rigorous security controls and regulatory awareness.",
    challenges: [
      "Maintaining transaction integrity and audit trails across distributed systems",
      "Balancing innovation speed with strict regulatory and compliance obligations",
      "Detecting and preventing fraud in real time across digital channels",
      "Migrating from legacy core banking systems to modern cloud architectures",
    ],
    relatedServiceSlugs: [
      "api-development",
      "cloud-solutions",
      "cybersecurity",
      "database-design",
      "ai-integration",
    ],
  },
  {
    slug: "retail-ecommerce",
    title: "Retail & E-Commerce",
    description:
      "Retailers and e-commerce businesses need technology that delivers seamless customer experiences, manages inventory in real time, and scales during peak demand. We build omnichannel platforms that connect online and in-store operations.",
    challenges: [
      "Handling traffic spikes during promotions and seasonal peaks without downtime",
      "Synchronizing inventory, pricing, and orders across multiple sales channels",
      "Personalizing customer experiences while respecting privacy preferences",
      "Integrating payment gateways, shipping providers, and marketplace platforms",
    ],
    relatedServiceSlugs: [
      "web-applications",
      "saas-development",
      "mobile-app-development",
      "system-integration",
      "ui-ux-design",
    ],
  },
  {
    slug: "manufacturing",
    title: "Manufacturing & Industrial",
    description:
      "Manufacturing organizations depend on technology to optimize production, manage supply chains, and maintain quality standards. Teraplus Solutions delivers industrial software, IoT integrations, and ERP implementations tailored to factory operations.",
    challenges: [
      "Connecting shop floor equipment with enterprise planning and inventory systems",
      "Tracking production quality and traceability across complex supply chains",
      "Reducing unplanned downtime through predictive maintenance capabilities",
      "Standardizing processes across multiple production facilities and regions",
    ],
    relatedServiceSlugs: [
      "erp-solutions",
      "business-automation",
      "system-integration",
      "cloud-solutions",
      "api-development",
    ],
  },
  {
    slug: "logistics",
    title: "Logistics & Supply Chain",
    description:
      "Logistics and supply chain companies require real-time visibility, route optimization, and seamless coordination between warehouses, carriers, and customers. We build tracking platforms, warehouse management tools, and integration layers for logistics operations.",
    challenges: [
      "Providing end-to-end shipment visibility across multiple carriers and borders",
      "Optimizing routes and warehouse operations to reduce cost and delivery times",
      "Integrating legacy warehouse systems with modern transportation management platforms",
      "Managing high-volume data streams from GPS, RFID, and IoT sensors",
    ],
    relatedServiceSlugs: [
      "custom-software-development",
      "mobile-app-development",
      "api-development",
      "cloud-solutions",
      "database-design",
    ],
  },
  {
    slug: "education",
    title: "Education & E-Learning",
    description:
      "Educational institutions and e-learning providers need accessible, engaging platforms for content delivery, assessment, and student management. We develop learning management systems, virtual classrooms, and administrative tools for the education sector.",
    challenges: [
      "Delivering reliable online learning experiences for diverse student populations",
      "Managing enrollment, grading, and accreditation reporting across departments",
      "Ensuring accessibility compliance for students with varying needs",
      "Protecting student data in accordance with FERPA and regional privacy laws",
    ],
    relatedServiceSlugs: [
      "web-applications",
      "mobile-app-development",
      "ui-ux-design",
      "cloud-solutions",
      "saas-development",
    ],
  },
  {
    slug: "real-estate",
    title: "Real Estate & Construction",
    description:
      "Real estate firms, property managers, and construction companies benefit from technology that streamlines listings, transactions, project management, and tenant services. We build property portals, CRM integrations, and field management applications.",
    challenges: [
      "Centralizing property data, documents, and communication across portfolios",
      "Coordinating construction projects with subcontractors, suppliers, and inspectors",
      "Providing virtual tours and digital transaction workflows for remote buyers",
      "Integrating accounting, CRM, and property management systems",
    ],
    relatedServiceSlugs: [
      "crm-solutions",
      "web-applications",
      "mobile-app-development",
      "business-automation",
      "system-integration",
    ],
  },
  {
    slug: "hospitality",
    title: "Hospitality & Travel",
    description:
      "Hotels, travel agencies, and hospitality groups need technology that enhances guest experiences, manages bookings, and optimizes operations. Teraplus Solutions delivers reservation platforms, guest apps, and back-office automation for the hospitality industry.",
    challenges: [
      "Managing bookings and availability across online travel agencies and direct channels",
      "Delivering personalized guest experiences before, during, and after stays",
      "Integrating property management systems with payment and loyalty platforms",
      "Supporting multilingual, multi-currency operations across global locations",
    ],
    relatedServiceSlugs: [
      "web-applications",
      "mobile-app-development",
      "api-development",
      "cloud-solutions",
      "ui-ux-design",
    ],
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    description:
      "Law firms, consultancies, accounting practices, and agencies require technology that supports client engagement, project delivery, and knowledge management. We build practice management tools, client portals, and workflow automation for professional services.",
    challenges: [
      "Tracking billable time, project milestones, and client deliverables accurately",
      "Securing confidential client documents and communications",
      "Automating repetitive administrative tasks to maximize billable capacity",
      "Integrating document management with CRM and accounting systems",
    ],
    relatedServiceSlugs: [
      "crm-solutions",
      "business-automation",
      "custom-software-development",
      "cybersecurity",
      "cloud-solutions",
    ],
  },
  {
    slug: "government",
    title: "Government & Public Sector",
    description:
      "Government agencies and public sector organizations need technology that is accessible, secure, and transparent. We deliver citizen portals, case management systems, and infrastructure modernization aligned with public sector standards.",
    challenges: [
      "Meeting accessibility, security, and procurement requirements for public systems",
      "Modernizing legacy government applications while maintaining service continuity",
      "Enabling digital self-service for citizens while protecting personal data",
      "Coordinating technology projects across departments with varying technical maturity",
    ],
    relatedServiceSlugs: [
      "digital-transformation",
      "cloud-solutions",
      "cybersecurity",
      "web-applications",
      "system-integration",
    ],
  },
  {
    slug: "energy",
    title: "Energy & Utilities",
    description:
      "Energy producers, utility companies, and renewable energy firms depend on technology for asset monitoring, customer billing, and regulatory reporting. We build SCADA integrations, customer portals, and data analytics platforms for the energy sector.",
    challenges: [
      "Monitoring distributed assets and infrastructure across large geographic areas",
      "Processing meter data and billing for millions of customers accurately",
      "Integrating renewable energy sources with existing grid management systems",
      "Meeting environmental reporting and regulatory compliance deadlines",
    ],
    relatedServiceSlugs: [
      "system-integration",
      "cloud-solutions",
      "database-design",
      "api-development",
      "managed-it-services",
    ],
  },
  {
    slug: "media",
    title: "Media & Entertainment",
    description:
      "Media companies, streaming platforms, and entertainment businesses need technology that delivers content at scale, manages rights, and engages audiences. We develop content management systems, streaming integrations, and audience analytics platforms.",
    challenges: [
      "Delivering high-quality streaming experiences to global audiences with low latency",
      "Managing digital rights, licensing, and content metadata across platforms",
      "Monetizing content through subscriptions, advertising, and pay-per-view models",
      "Scaling infrastructure to handle viral content spikes and live events",
    ],
    relatedServiceSlugs: [
      "cloud-solutions",
      "web-applications",
      "devops",
      "api-development",
      "ui-ux-design",
    ],
  },
  {
    slug: "non-profit",
    title: "Non-Profit & NGOs",
    description:
      "Non-profit organizations and NGOs need cost-effective technology that amplifies their mission, manages donors, and coordinates volunteers. Teraplus Solutions delivers donor management platforms, program tracking tools, and volunteer coordination systems.",
    challenges: [
      "Maximizing impact with limited technology budgets and internal IT resources",
      "Managing donor relationships, campaigns, and grant reporting requirements",
      "Coordinating volunteers and field operations across multiple regions",
      "Demonstrating program outcomes to funders with transparent reporting",
    ],
    relatedServiceSlugs: [
      "crm-solutions",
      "web-applications",
      "business-automation",
      "cloud-solutions",
      "website-development",
    ],
  },
];

export const industriesEnBySlug = Object.fromEntries(
  industriesEn.map((industry) => [industry.slug, industry]),
) as Record<string, IndustryContent>;
