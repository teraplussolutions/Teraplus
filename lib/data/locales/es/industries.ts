import type { IndustryContent } from "@/lib/types/content";

export const industryOverrides: Record<string, Partial<IndustryContent>> = {
  healthcare: {
    title: "Salud y ciencias de la vida",
    description:
      "Teraplus Solutions apoya a proveedores de salud, empresas de dispositivos médicos y organizaciones de ciencias de la vida con soluciones tecnológicas seguras y conformes. Entendemos la sensibilidad de los datos de pacientes y el panorama regulatorio de la TI sanitaria.",
    challenges: [
      "Proteger datos de pacientes mientras se permite acceso al personal clínico en distintos dispositivos y ubicaciones",
      "Integrar historias clínicas electrónicas con facturación, programación y sistemas de laboratorio",
      "Cumplir HIPAA, GDPR y requisitos regionales de conformidad sanitaria",
      "Modernizar sistemas heredados sin interrumpir flujos de atención críticos",
    ],
  },
  "financial-services": {
    title: "Servicios financieros",
    description:
      "Bancos, aseguradoras, fintechs y empresas de inversión dependen de tecnología segura, auditable y disponible las 24 horas. Entregamos soluciones fintech con controles de seguridad rigurosos y conciencia regulatoria.",
    challenges: [
      "Mantener integridad de transacciones y registros de auditoría en sistemas distribuidos",
      "Equilibrar velocidad de innovación con estrictas obligaciones regulatorias",
      "Detectar y prevenir fraude en tiempo real en canales digitales",
      "Migrar de sistemas bancarios centrales heredados a arquitecturas cloud modernas",
    ],
  },
  "retail-ecommerce": {
    title: "Retail y comercio electrónico",
    description:
      "Minoristas y empresas de e-commerce necesitan tecnología que ofrezca experiencias fluidas, gestione inventario en tiempo real y escale en picos de demanda. Construimos plataformas omnicanal que conectan operaciones online y en tienda.",
    challenges: [
      "Gestionar picos de tráfico en promociones y temporadas sin caídas",
      "Sincronizar inventario, precios y pedidos en múltiples canales de venta",
      "Personalizar experiencias respetando preferencias de privacidad",
      "Integrar pasarelas de pago, transportistas y plataformas marketplace",
    ],
  },
  manufacturing: {
    title: "Manufactura e industria",
    description:
      "Las organizaciones manufactureras dependen de la tecnología para optimizar producción, gestionar cadenas de suministro y mantener estándares de calidad. Teraplus Solutions entrega software industrial, integraciones IoT e implementaciones ERP adaptadas a operaciones de fábrica.",
    challenges: [
      "Conectar equipos de planta con sistemas de planificación e inventario empresarial",
      "Rastrear calidad de producción y trazabilidad en cadenas de suministro complejas",
      "Reducir paradas no planificadas mediante mantenimiento predictivo",
      "Estandarizar procesos en múltiples instalaciones y regiones",
    ],
  },
  logistics: {
    title: "Logística y cadena de suministro",
    description:
      "Empresas logísticas requieren visibilidad en tiempo real, optimización de rutas y coordinación fluida entre almacenes, transportistas y clientes. Construimos plataformas de seguimiento, herramientas de gestión de almacén e integraciones para operaciones logísticas.",
    challenges: [
      "Proporcionar visibilidad de envíos de extremo a extremo entre transportistas y fronteras",
      "Optimizar rutas y operaciones de almacén para reducir costos y tiempos de entrega",
      "Integrar sistemas de almacén heredados con plataformas modernas de gestión del transporte",
      "Gestionar flujos de datos de alto volumen de GPS, RFID y sensores IoT",
    ],
  },
  education: {
    title: "Educación y e-learning",
    description:
      "Instituciones educativas y proveedores de e-learning necesitan plataformas accesibles y atractivas para entrega de contenido, evaluaciones y gestión estudiantil. Desarrollamos LMS, aulas virtuales y herramientas administrativas para el sector educativo.",
    challenges: [
      "Ofrecer experiencias de aprendizaje online fiables para poblaciones estudiantiles diversas",
      "Gestionar matrículas, calificaciones e informes de acreditación entre departamentos",
      "Garantizar cumplimiento de accesibilidad para estudiantes con necesidades variadas",
      "Proteger datos estudiantiles conforme a FERPA y leyes regionales de privacidad",
    ],
  },
  "real-estate": {
    title: "Inmobiliaria y construcción",
    description:
      "Inmobiliarias, administradores de propiedades y constructoras se benefician de tecnología que agiliza listados, transacciones, gestión de proyectos y servicios a inquilinos. Construimos portales inmobiliarios, integraciones CRM y aplicaciones de gestión de campo.",
    challenges: [
      "Centralizar datos, documentos y comunicación de propiedades en portafolios",
      "Coordinar proyectos de construcción con subcontratistas, proveedores e inspectores",
      "Ofrecer tours virtuales y flujos de transacción digital para compradores remotos",
      "Integrar contabilidad, CRM y sistemas de gestión de propiedades",
    ],
  },
  hospitality: {
    title: "Hospitalidad y viajes",
    description:
      "Hoteles, agencias de viaje y grupos hoteleros necesitan tecnología que mejore la experiencia del huésped, gestione reservas y optimice operaciones. Teraplus Solutions entrega plataformas de reservas, apps para huéspedes y automatización de back-office.",
    challenges: [
      "Gestionar reservas y disponibilidad en OTAs y canales directos",
      "Ofrecer experiencias personalizadas antes, durante y después de la estancia",
      "Integrar PMS con plataformas de pago y fidelización",
      "Soportar operaciones multilingües y multidivisa a nivel global",
    ],
  },
  "professional-services": {
    title: "Servicios profesionales",
    description:
      "Despachos legales, consultorías, firmas contables y agencias requieren tecnología para engagement con clientes, entrega de proyectos y gestión del conocimiento. Construimos herramientas de gestión de práctica, portales de clientes y automatización de workflows.",
    challenges: [
      "Registrar con precisión tiempo facturable, hitos y entregables de clientes",
      "Proteger documentos y comunicaciones confidenciales de clientes",
      "Automatizar tareas administrativas repetitivas para maximizar capacidad facturable",
      "Integrar gestión documental con CRM y sistemas contables",
    ],
  },
  government: {
    title: "Gobierno y sector público",
    description:
      "Agencias gubernamentales y organizaciones del sector público necesitan tecnología accesible, segura y transparente. Entregamos portales ciudadanos, sistemas de gestión de casos y modernización de infraestructura alineada con estándares del sector público.",
    challenges: [
      "Cumplir requisitos de accesibilidad, seguridad y adquisiciones para sistemas públicos",
      "Modernizar aplicaciones gubernamentales heredadas manteniendo continuidad del servicio",
      "Habilitar autoservicio digital para ciudadanos protegiendo datos personales",
      "Coordinar proyectos tecnológicos entre departamentos con distinta madurez técnica",
    ],
  },
  energy: {
    title: "Energía y utilities",
    description:
      "Productores de energía, utilities y empresas de energías renovables dependen de la tecnología para monitoreo de activos, facturación y reportes regulatorios. Construimos integraciones SCADA, portales de clientes y plataformas de analítica para el sector energético.",
    challenges: [
      "Monitorear activos e infraestructura distribuidos en amplias áreas geográficas",
      "Procesar datos de medidores y facturación para millones de clientes con precisión",
      "Integrar fuentes renovables con sistemas existentes de gestión de red",
      "Cumplir plazos de reportes ambientales y conformidad regulatoria",
    ],
  },
  media: {
    title: "Medios y entretenimiento",
    description:
      "Empresas de medios, plataformas de streaming y negocios de entretenimiento necesitan tecnología que entregue contenido a escala, gestione derechos y enganche audiencias. Desarrollamos CMS, integraciones de streaming y plataformas de analítica de audiencia.",
    challenges: [
      "Entregar streaming de alta calidad a audiencias globales con baja latencia",
      "Gestionar derechos digitales, licencias y metadatos de contenido en plataformas",
      "Monetizar mediante suscripciones, publicidad y modelos pay-per-view",
      "Escalar infraestructura para picos virales y eventos en vivo",
    ],
  },
  "non-profit": {
    title: "Organizaciones sin ánimo de lucro y ONG",
    description:
      "Las ONG necesitan tecnología rentable que amplifique su misión, gestione donantes y coordine voluntarios. Teraplus Solutions entrega plataformas de gestión de donantes, herramientas de seguimiento de programas y sistemas de coordinación de voluntarios.",
    challenges: [
      "Maximizar impacto con presupuestos tecnológicos y recursos IT internos limitados",
      "Gestionar relaciones con donantes, campañas y requisitos de reportes de subvenciones",
      "Coordinar voluntarios y operaciones de campo en múltiples regiones",
      "Demostrar resultados de programas a financiadores con reportes transparentes",
    ],
  },
};
