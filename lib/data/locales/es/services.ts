import type { ServiceContent, ServiceProcessStep } from "@/lib/types/content";

const processFor = (serviceName: string): ServiceProcessStep[] => [
  {
    step: "Descubrimiento y requisitos",
    description: `Comenzamos con talleres estructurados para comprender sus objetivos de negocio, las necesidades de los usuarios y las restricciones técnicas para ${serviceName.toLowerCase()}.`,
  },
  { step: "Arquitectura y planificación", description: "Nuestro equipo define la arquitectura de la solución, la hoja de ruta, los hitos y las métricas de éxito alineadas con sus prioridades operativas." },
  { step: "Diseño y desarrollo", description: "Ejecutamos en sprints ágiles con demostraciones regulares, seguimiento transparente del progreso y aseguramiento de calidad continuo durante todo el desarrollo." },
  { step: "Pruebas y despliegue", description: "Pruebas rigurosas, validación de seguridad y despliegue por fases garantizan un lanzamiento estable con mínima interrupción de sus operaciones." },
  { step: "Soporte y optimización", description: "El monitoreo post-lanzamiento, la optimización del rendimiento y el soporte continuo mantienen su solución fiable, segura y alineada con necesidades en evolución." },
];

export const serviceOverrides: Record<string, Partial<ServiceContent>> = {
  "custom-software-development": {
    title: "Desarrollo de software a medida",
    tagline: "Aplicaciones adaptadas a la forma real en que opera su negocio.",
    description: [
      "El software estándar rara vez se ajusta a flujos de trabajo complejos, requisitos regulatorios o diferenciadores competitivos. Teraplus Solutions entrega software personalizado diseñado específicamente para sus operaciones, usuarios y estrategia de crecimiento.",
      "Desde herramientas internas y plataformas orientadas al cliente hasta sistemas empresariales críticos, diseñamos y construimos software que se integra limpiamente con su panorama tecnológico existente y sigue siendo flexible ante cambios futuros.",
      "Nuestro enfoque enfatiza arquitectura mantenible, documentación clara y resultados de negocio medibles, para que su inversión siga generando valor mucho después del lanzamiento.",
    ],
    benefits: [
      { title: "Diseñado para su flujo de trabajo", description: "Software moldeado a sus procesos en lugar de obligar a su equipo a adaptarse a las limitaciones de un producto genérico." },
      { title: "Arquitectura escalable", description: "Bases de código modulares y bien documentadas, diseñadas para crecer con el volumen de usuarios, el alcance funcional y las demandas de integración." },
      { title: "Tiempo de valor más rápido", description: "La entrega ágil con lanzamientos iterativos le permite validar funciones temprano y obtener ROI antes." },
      { title: "Propiedad total", description: "Conserva el control completo de su propiedad intelectual, código fuente y entorno de despliegue." },
    ],
    process: processFor("Desarrollo de software a medida"),
  },

  "mobile-app-development": {
    title: "Desarrollo de aplicaciones móviles",
    tagline: "Experiencias móviles de calidad nativa que involucran usuarios y generan resultados.",
    description: [
      "Las aplicaciones móviles se han convertido en puntos de contacto principales para clientes, equipos de campo y socios. Diseñamos y desarrollamos apps intuitivas, performantes y alineadas con su marca y objetivos de negocio.",
      "Ya sea que necesite un producto de consumo, una solución de movilidad empresarial o una app complementaria para una plataforma existente, nuestro equipo entrega desarrollo móvil de extremo a extremo, desde el concepto hasta el despliegue en tiendas.",
      "Nos enfocamos en usabilidad, resiliencia offline, manejo seguro de datos e integración analítica para que su inversión móvil respalde engagement medible y eficiencia operativa.",
    ],
    benefits: [
      { title: "Diseño centrado en el usuario", description: "Interfaces creadas mediante investigación y prototipado para maximizar adopción y tasas de finalización de tareas." },
      { title: "Consistencia multi-dispositivo", description: "Experiencias cohesionadas en teléfono y tablet con diseños responsivos y convenciones de plataforma." },
      { title: "Seguro por diseño", description: "Autenticación, cifrado y comunicación API segura integrados desde el primer sprint." },
      { title: "Listo para app stores", description: "Soporte completo para envío, revisión de cumplimiento y gestión de actualizaciones en las principales tiendas." },
    ],
    process: processFor("Desarrollo de aplicaciones móviles"),
  },

  "android-development": {
    title: "Desarrollo Android",
    tagline: "Aplicaciones Android robustas optimizadas para la plataforma móvil más grande del mundo.",
    description: [
      "Android impulsa miles de millones de dispositivos en todo el mundo, siendo esencial para organizaciones que necesitan amplio alcance en hardware y mercados diversos. Construimos aplicaciones Android que funcionan de forma fiable en distintos niveles de dispositivo y versiones de OS.",
      "Nuestros especialistas Android siguen las Material Design Guidelines de Google adaptando la experiencia a su identidad de marca y expectativas de usuario. Aprovechamos componentes de arquitectura Android modernos para código mantenible y testeable.",
      "Desde MVPs hasta soluciones de movilidad empresarial, entregamos apps Android con notificaciones push, sincronización offline, autenticación biométrica e integración backend fluida.",
    ],
    benefits: [
      { title: "Amplio alcance de mercado", description: "Acceda a la mayor audiencia móvil global con apps optimizadas para tamaños de pantalla y capacidades de dispositivo variadas." },
      { title: "Stack Android moderno", description: "Jetpack Compose, corrutinas Kotlin y patrones de arquitectura actuales para apps responsivas y mantenibles." },
      { title: "Rendimiento optimizado", description: "Uso eficiente de memoria, inicio rápido y animaciones fluidas incluso en dispositivos de gama media." },
      { title: "Cumplimiento Google Play", description: "Orientación sobre políticas Play Store, firma, despliegues graduales y configuración de monitoreo de crashes." },
    ],
    process: processFor("Desarrollo Android"),
  },

  "ios-development": {
    title: "Desarrollo iOS",
    tagline: "Aplicaciones iPhone y iPad pulidas que cumplen los exigentes estándares de Apple.",
    description: [
      "Los usuarios iOS esperan experiencias móviles refinadas, seguras y fluidas. Teraplus Solutions construye aplicaciones iOS nativas que aprovechan las capacidades del ecosistema Apple mientras entregan la fiabilidad que su negocio exige.",
      "Desarrollamos para iPhone, iPad y Apple Watch usando Swift y SwiftUI, asegurando que su app se sienta nativa, funcione con fluidez e integre servicios Apple como Face ID, Apple Pay y notificaciones push.",
      "Nuestro equipo iOS gestiona el ciclo completo — desde envío a App Store y distribución TestFlight hasta analítica post-lanzamiento e iteración de funciones.",
    ],
    benefits: [
      { title: "Experiencia de usuario premium", description: "Interacciones nativas, animaciones y funciones de accesibilidad alineadas con estándares de diseño iOS." },
      { title: "Integración con el ecosistema", description: "Conexión fluida con HealthKit, CoreLocation, CloudKit y otros frameworks Apple cuando sea necesario." },
      { title: "Aseguramiento de calidad riguroso", description: "Pruebas en versiones iOS y modelos de dispositivo para garantizar comportamiento consistente antes del release." },
      { title: "Experiencia App Store", description: "Dominio de guías de revisión, perfiles de aprovisionamiento y mejores prácticas de gestión de releases." },
    ],
    process: processFor("Desarrollo iOS"),
  },

  "cross-platform-development": {
    title: "Desarrollo multiplataforma",
    tagline: "Una base de código, múltiples plataformas — sin comprometer la calidad.",
    description: [
      "El desarrollo multiplataforma permite entregas más rápidas y menores costos de mantenimiento al compartir lógica de negocio y componentes UI entre iOS, Android y web. Teraplus Solutions le ayuda a elegir e implementar el framework adecuado para sus requisitos de producto.",
      "Evaluamos compensaciones entre rendimiento nativo, velocidad de desarrollo y mantenibilidad a largo plazo para recomendar React Native, Flutter o enfoques híbridos que encajen con su equipo y hoja de ruta.",
      "Nuestros proyectos multiplataforma incluyen capas API compartidas, pipelines CI/CD unificados y refinamientos específicos de plataforma donde más importa la sensación nativa.",
    ],
    benefits: [
      { title: "Entrega acelerada", description: "La base de código compartida reduce esfuerzo duplicado y acelera el time-to-market en plataformas móviles." },
      { title: "Branding consistente", description: "Lenguaje de diseño unificado y paridad funcional mantenidos en todas las plataformas objetivo." },
      { title: "Menor costo total", description: "Un solo equipo y base de código para actualizaciones, correcciones y despliegues de funciones en todas las plataformas." },
      { title: "Arquitectura flexible", description: "Integración de módulos nativos disponible para funciones críticas de rendimiento o específicas de plataforma." },
    ],
    process: processFor("Desarrollo multiplataforma"),
  },

  "website-development": {
    title: "Desarrollo de sitios web",
    tagline: "Sitios web profesionales que establecen credibilidad y convierten visitantes.",
    description: [
      "Su sitio web suele ser la primera impresión que clientes potenciales, socios y talento tienen de su organización. Construimos sitios rápidos, accesibles y visualmente atractivos que comunican claramente su propuesta de valor.",
      "Desde sitios corporativos y landing pages hasta portales ricos en contenido, nuestro equipo web combina ingeniería front-end moderna, mejores prácticas SEO y diseño responsive para cada tamaño de pantalla.",
      "Integramos CMS, analítica y herramientas de marketing para que su equipo actualice contenido de forma independiente manteniendo rendimiento y seguridad.",
    ],
    benefits: [
      { title: "Diseño mobile-first", description: "Diseños responsivos que ofrecen excelentes experiencias en teléfonos, tablets y escritorio." },
      { title: "Base SEO", description: "Marcado semántico, rendimiento optimizado y datos estructurados para apoyar visibilidad en búsqueda." },
      { title: "Gestión de contenido sencilla", description: "Integración CMS que permite a equipos no técnicos publicar y actualizar contenido eficientemente." },
      { title: "Enfoque en rendimiento", description: "Activos optimizados, estrategias de caché y cumplimiento Core Web Vitals para tiempos de carga rápidos." },
    ],
    process: processFor("Desarrollo de sitios web"),
  },

  "web-applications": {
    title: "Aplicaciones web",
    tagline: "Software potente basado en navegador para flujos de trabajo empresariales complejos.",
    description: [
      "Las aplicaciones web modernas rivalizan con software de escritorio en capacidad mientras ofrecen acceso universal desde cualquier navegador. Desarrollamos apps web ricas e interactivas para dashboards, portales, productos SaaS y herramientas operativas internas.",
      "Nuestro equipo construye con arquitecturas orientadas a componentes, sincronización de datos en tiempo real, control de acceso basado en roles y servicios backend escalables para casos de uso empresariales exigentes.",
      "Ya sea reemplazando software de escritorio heredado o lanzando un nuevo producto digital, entregamos aplicaciones web seguras, performantes e intuitivas para usuarios diarios.",
    ],
    benefits: [
      { title: "Acceso universal", description: "Sin instalación requerida — los usuarios acceden desde cualquier navegador moderno en cualquier dispositivo." },
      { title: "Colaboración en tiempo real", description: "Actualizaciones en vivo, espacios de trabajo compartidos y sistemas de notificación que mantienen equipos sincronizados." },
      { title: "Seguridad basada en roles", description: "Permisos granulares y registros de auditoría para proteger datos sensibles y cumplir normativas." },
      { title: "Despliegue continuo", description: "Pipelines cloud-native para actualizaciones frecuentes y de bajo riesgo sin interrumpir a usuarios." },
    ],
    process: processFor("Aplicaciones web"),
  },

  "saas-development": {
    title: "Desarrollo SaaS",
    tagline: "Plataformas de software listas para suscripción, diseñadas para escalar con su base de clientes.",
    description: [
      "Software as a Service exige arquitectura multi-tenant, integración de facturación, flujos de onboarding y herramientas operativas desde el día uno. Teraplus Solutions se especializa en construir productos SaaS listos para lanzamiento comercial y crecimiento sostenido.",
      "Arquitecturamos aislamiento de tenants, medición de uso, gestión de suscripciones y dashboards admin junto a las funciones core de las que dependen sus clientes.",
      "Desde validación MVP hasta conjuntos de funciones enterprise, ayudamos a fundadores SaaS y empresas establecidas a lanzar plataformas fiables y monetizables.",
    ],
    benefits: [
      { title: "Arquitectura multi-tenant", description: "Entornos seguros y aislados para cada cliente con utilización eficiente de recursos." },
      { title: "Integración de facturación", description: "Stripe, Paddle o flujos de facturación personalizados con niveles de suscripción, pruebas y facturación." },
      { title: "Onboarding y retención", description: "Flujos de configuración guiados, guía in-app y analítica para reducir churn y acelerar activación." },
      { title: "Dashboards operativos", description: "Herramientas admin para gestión de usuarios, monitoreo de salud del sistema y flujos de soporte." },
    ],
    process: processFor("Desarrollo SaaS"),
  },

  "cloud-solutions": {
    title: "Soluciones cloud",
    tagline: "Infraestructura cloud escalable y resiliente adaptada a sus cargas de trabajo.",
    description: [
      "La computación cloud transforma cómo las organizaciones despliegan, escalan y gestionan tecnología. Diseñamos e implementamos soluciones cloud en AWS, Azure y Google Cloud equilibrando rendimiento, costo y simplicidad operativa.",
      "Nuestros servicios cloud incluyen planificación de migración, infraestructura como código, arquitecturas serverless y configuración de servicios gestionados para reducir carga operativa.",
      "Le ayudamos a ir más allá de migraciones lift-and-shift hacia diseños cloud-native que desbloquean elasticidad, alcance global y mejor recuperación ante desastres.",
    ],
    benefits: [
      { title: "Escalabilidad elástica", description: "Infraestructura autoescalable que se adapta a picos de tráfico sin intervención manual." },
      { title: "Optimización de costos", description: "Recursos dimensionados, instancias reservadas y monitoreo para controlar gasto cloud." },
      { title: "Alta disponibilidad", description: "Despliegues multi-región, balanceo de carga y estrategias de failover para continuidad del negocio." },
      { title: "Infraestructura como código", description: "Entornos reproducibles y versionados para paridad consistente entre staging y producción." },
    ],
    process: processFor("Soluciones cloud"),
  },

  "digital-transformation": {
    title: "Transformación digital",
    tagline: "Modernizar operaciones, cultura y tecnología para un futuro digital-first.",
    description: [
      "La transformación digital va más allá de adoptar tecnología — reimagina cómo su organización entrega valor a clientes y opera internamente. Teraplus Solutions colabora con equipos directivos para definir y ejecutar hojas de ruta de transformación.",
      "Evaluamos procesos actuales, identificamos oportunidades de automatización, priorizamos iniciativas por impacto e implementamos plataformas y flujos que permiten cambio sostenible.",
      "Nuestro enfoque holístico alinea personas, procesos y tecnología para que las iniciativas entreguen mejoras medibles en eficiencia, experiencia del cliente y posicionamiento competitivo.",
    ],
    benefits: [
      { title: "Hoja de ruta estratégica", description: "Iniciativas priorizadas con hitos claros, presupuestos y resultados de negocio esperados." },
      { title: "Modernización de procesos", description: "Eliminación de cuellos de botella manuales mediante automatización, integración y flujos rediseñados." },
      { title: "Habilitación del cambio", description: "Capacitación, documentación y comunicación con stakeholders para apoyar adopción organizacional." },
      { title: "ROI medible", description: "Marcos KPI y dashboards para seguir el progreso de la transformación en el tiempo." },
    ],
    process: processFor("Transformación digital"),
  },

  "it-consultancy": {
    title: "Consultoría de TI",
    tagline: "Orientación experta para alinear inversiones tecnológicas con objetivos de negocio.",
    description: [
      "Las decisiones tecnológicas tienen implicaciones a largo plazo en costo, agilidad y riesgo. Nuestros servicios de consultoría IT ofrecen asesoramiento independiente y neutral respecto a proveedores para decisiones informadas sobre arquitectura, vendors y modelos de entrega.",
      "Realizamos evaluaciones tecnológicas, desarrollamos estrategias IT, evaluamos build vs buy y apoyamos procesos de compra con due diligence técnica.",
      "Ya sea que escale rápidamente, consolide sistemas o se prepare para auditorías de cumplimiento, nuestros consultores aportan experiencia práctica en industrias y stacks tecnológicos.",
    ],
    benefits: [
      { title: "Asesoramiento neutral", description: "Recomendaciones basadas en sus requisitos, no en incentivos de vendors o acuerdos de reventa." },
      { title: "Reducción de riesgos", description: "Identificación temprana de deuda técnica, brechas de seguridad y limitaciones de escalabilidad." },
      { title: "Claridad de costos", description: "Análisis transparente del costo total de propiedad para inversiones tecnológicas propuestas." },
      { title: "Alineación ejecutiva", description: "Comunicación clara de conceptos técnicos para decisiones informadas de liderazgo." },
    ],
    process: processFor("Consultoría de TI"),
  },

  "technology-advisory": {
    title: "Asesoría tecnológica",
    tagline: "Orientación tecnológica prospectiva para tomadores de decisiones estratégicas.",
    description: [
      "Los panoramas tecnológicos evolucionan rápidamente. Nuestros servicios de asesoría ayudan a ejecutivos y líderes de producto a entender tendencias emergentes, evaluar nuevas plataformas y planificar inversiones que mantengan ventaja competitiva.",
      "Ofrecemos briefings ejecutivos, evaluaciones technology radar, talleres de innovación y desarrollo de proof-of-concept para reducir riesgo al explorar nuevas capacidades.",
      "Los compromisos de asesoría se adaptan a su contexto sectorial, entorno regulatorio y madurez organizacional — entregando insights accionables en lugar de informes de tendencias genéricos.",
    ],
    benefits: [
      { title: "Análisis de tendencias", description: "Evaluación curada de tecnologías relevantes incluyendo IA, cloud y plataformas de integración." },
      { title: "Proof of concept", description: "Prototipos rápidos para validar viabilidad antes de comprometer inversión a gran escala." },
      { title: "Priorización de inversiones", description: "Marcos para clasificar iniciativas por valor estratégico, riesgo y recursos requeridos." },
      { title: "Briefings ejecutivos", description: "Presentaciones concisas orientadas al negocio para liderazgo y stakeholders de gobernanza." },
    ],
    process: processFor("Asesoría tecnológica"),
  },

  "business-automation": {
    title: "Automatización empresarial",
    tagline: "Eliminar trabajo repetitivo y acelerar operaciones con automatización inteligente.",
    description: [
      "Los procesos manuales drenan productividad, introducen errores y limitan escalabilidad. Teraplus Solutions diseña e implementa soluciones de automatización que conectan sistemas, orquestan flujos y liberan equipos para trabajo de alto valor.",
      "Automatizamos procesamiento documental, cadenas de aprobación, sincronización de datos, reporting y comunicaciones con clientes mediante integraciones personalizadas, RPA y motores de workflow.",
      "Cada iniciativa de automatización comienza con mapeo de procesos y análisis ROI para asegurar inversiones en las oportunidades de mayor impacto.",
    ],
    benefits: [
      { title: "Menor esfuerzo manual", description: "Transferencias automatizadas y entrada de datos que ahorran horas de trabajo repetitivo semanalmente." },
      { title: "Menos errores", description: "Procesamiento consistente basado en reglas que elimina errores humanos en tareas rutinarias." },
      { title: "Ciclos más rápidos", description: "Aprobaciones, facturación, onboarding y fulfillment acelerados mediante flujos optimizados." },
      { title: "Visibilidad de auditoría", description: "Registros completos de acciones automatizadas para reporting de cumplimiento y mejora de procesos." },
    ],
    process: processFor("Automatización empresarial"),
  },

  "erp-solutions": {
    title: "Soluciones ERP",
    tagline: "Planificación unificada de recursos empresariales para finanzas, operaciones y cadena de suministro.",
    description: [
      "Los sistemas ERP centralizan funciones críticas — desde contabilidad e inventario hasta manufactura y recursos humanos. Ayudamos a organizaciones a seleccionar, implementar, personalizar e integrar plataformas ERP.",
      "Nuestros servicios ERP cubren análisis de requisitos, migración de datos, configuración de módulos, capacitación de usuarios y optimización continua para que el sistema respalde su modelo operativo.",
      "Ya sea desplegando un ERP nuevo o modernizando una instalación heredada, minimizamos disrupción mientras maximizamos adopción entre departamentos.",
    ],
    benefits: [
      { title: "Datos unificados", description: "Fuente única de verdad en finanzas, inventario, compras y operaciones." },
      { title: "Estandarización de procesos", description: "Flujos y reporting consistentes entre departamentos y unidades de negocio." },
      { title: "Cumplimiento regulatorio", description: "Controles integrados, registros de auditoría y reporting para regulaciones financieras e industriales." },
      { title: "Listo para integración", description: "Conexiones a CRM, e-commerce, almacén y sistemas de terceros vía APIs." },
    ],
    process: processFor("Soluciones ERP"),
  },

  "crm-solutions": {
    title: "Soluciones CRM",
    tagline: "Plataformas de relación con clientes que impulsan ventas, servicio y retención.",
    description: [
      "Los CRM son la columna vertebral de pipelines de ventas, campañas de marketing y operaciones de soporte. Teraplus Solutions implementa y personaliza plataformas CRM alineadas con su ciclo de vida del cliente.",
      "Configuramos gestión de leads, seguimiento de oportunidades, segmentación de clientes, automatización de email y flujos de mesa de ayuda — integrados con sus herramientas de marketing, facturación y comunicación existentes.",
      "Nuestros proyectos CRM enfatizan adopción de usuarios mediante configuración intuitiva, dashboards por rol y programas de capacitación adaptados a equipos de ventas y soporte.",
    ],
    benefits: [
      { title: "Visibilidad del pipeline", description: "Dashboards en tiempo real mostrando etapas de deals, pronósticos y métricas de rendimiento del equipo." },
      { title: "Seguimiento automatizado", description: "Emails disparados, asignaciones de tareas y recordatorios que mantienen leads comprometidos." },
      { title: "Vista 360° del cliente", description: "Historial consolidado de interacciones, compras y tickets de soporte en un perfil." },
      { title: "Alineación de marketing", description: "Integración con plataformas de email, seguimiento de anuncios y herramientas de analítica de campañas." },
    ],
    process: processFor("Soluciones CRM"),
  },

  "ai-integration": {
    title: "Integración de IA",
    tagline: "Inteligencia artificial práctica integrada en sus productos y flujos de trabajo.",
    description: [
      "La inteligencia artificial transforma cómo las organizaciones analizan datos, atienden clientes y automatizan decisiones. Integramos capacidades de IA — desde grandes modelos de lenguaje hasta analítica predictiva — en sistemas existentes y nuevos productos.",
      "Nuestros servicios incluyen identificación de casos de uso, selección de modelos, diseño de pipelines de datos, integración API, salvaguardas para IA responsable y monitoreo de precisión y drift.",
      "Nos enfocamos en implementaciones de IA listas para producción que entregan valor de negocio medible en lugar de prototipos experimentales.",
    ],
    benefits: [
      { title: "Automatización inteligente", description: "Procesamiento documental, clasificación y soporte de decisiones impulsados por IA para tareas complejas." },
      { title: "Experiencia de cliente mejorada", description: "Interfaces conversacionales, recomendaciones personalizadas y búsqueda inteligente." },
      { title: "Insights basados en datos", description: "Modelos predictivos y analítica que revelan tendencias y anomalías en datos operativos." },
      { title: "Prácticas de IA responsable", description: "Salvaguardas, supervisión humana y medidas de transparencia para despliegue seguro de IA." },
    ],
    process: processFor("Integración de IA"),
  },

  "api-development": {
    title: "Desarrollo de APIs",
    tagline: "APIs robustas y bien documentadas que conectan sus sistemas y socios.",
    description: [
      "Las APIs son el tejido conectivo de los ecosistemas de software modernos. Diseñamos y desarrollamos APIs RESTful y GraphQL que permiten intercambio de datos seguro y eficiente entre aplicaciones, socios y dispositivos.",
      "Nuestro desarrollo de APIs incluye autenticación, rate limiting, estrategias de versionado, documentación completa y portales para desarrolladores que apoyan consumidores internos y externos.",
      "También modernizamos integraciones heredadas envolviendo sistemas existentes en capas API limpias, permitiendo migración gradual sin reescrituras disruptivas.",
    ],
    benefits: [
      { title: "Integración fluida", description: "Endpoints estandarizados que simplifican conexiones entre sistemas internos y de terceros." },
      { title: "Experiencia de desarrollador", description: "Documentación clara, SDKs y entornos sandbox que aceleran onboarding de socios." },
      { title: "Seguridad primero", description: "OAuth 2.0, claves API, cifrado y validación de entradas protegiendo intercambios sensibles." },
      { title: "Rendimiento a escala", description: "Caché, paginación y diseño eficiente de consultas para consumo API de alto throughput." },
    ],
    process: processFor("Desarrollo de APIs"),
  },

  "database-design": {
    title: "Diseño de bases de datos",
    tagline: "Arquitectura de datos fiable que soporta rendimiento, integridad y crecimiento.",
    description: [
      "Los datos están entre sus activos más valiosos. Teraplus Solutions diseña esquemas, estrategias de migración y planes de optimización para almacenes relacionales, documentales e híbridos.",
      "Modelamos entidades y relaciones, definimos estrategias de indexación, implementamos backup y recuperación, y establecemos gobernanza de datos alineada con requisitos de cumplimiento.",
      "Ya sea construyendo capas de datos greenfield o refactorizando bases heredadas, priorizamos integridad, rendimiento de consultas y mantenibilidad a largo plazo.",
    ],
    benefits: [
      { title: "Rendimiento optimizado", description: "Esquemas, índices y planes de consulta eficientes manteniendo velocidad conforme crecen volúmenes." },
      { title: "Integridad de datos", description: "Restricciones, reglas de validación y gestión transaccional previniendo corrupción e inconsistencia." },
      { title: "Experiencia en migración", description: "Rutas de migración sin downtime desde bases heredadas a plataformas modernas." },
      { title: "Listo para cumplimiento", description: "Cifrado, controles de acceso y políticas de retención para requisitos regulatorios." },
    ],
    process: processFor("Diseño de bases de datos"),
  },

  "ui-ux-design": {
    title: "Diseño UI/UX",
    tagline: "Diseño centrado en humanos que hace simple usar software complejo.",
    description: [
      "El gran software comienza entendiendo usuarios. Nuestro equipo UI/UX investiga necesidades, mapea recorridos, crea wireframes y prototipos, y entrega diseños visuales listos para desarrollo.",
      "Aplicamos heurísticas de usabilidad, estándares de accesibilidad (WCAG) y principios de design system para experiencias consistentes e inclusivas en web y móvil.",
      "Entregables incluyen personas, arquitectura de información, prototipos interactivos y especificaciones listas para desarrolladores que agilizan el handoff a ingeniería.",
    ],
    benefits: [
      { title: "Impulsado por investigación", description: "Decisiones de diseño basadas en entrevistas, analítica y retroalimentación de pruebas de usabilidad." },
      { title: "Interfaces accesibles", description: "Diseños conformes WCAG que sirven a usuarios de todas las capacidades y tecnologías de asistencia." },
      { title: "Design systems", description: "Bibliotecas de componentes reutilizables que aseguran consistencia y aceleran desarrollo futuro." },
      { title: "Prototipado rápido", description: "Mockups interactivos para validación de stakeholders antes de invertir en desarrollo." },
    ],
    process: processFor("Diseño UI/UX"),
  },

  "devops": {
    title: "DevOps",
    tagline: "Pipelines de entrega optimizados que despliegan código más rápido y con mayor fiabilidad.",
    description: [
      "Las prácticas DevOps unen desarrollo y operaciones, habilitando integración continua, pruebas automatizadas y despliegues fiables. Teraplus Solutions implementa pipelines DevOps adaptados a su estructura de equipo y cadencia de release.",
      "Configuramos flujos CI/CD, orquestación de contenedores, monitoreo de infraestructura y procedimientos de respuesta a incidentes que reducen riesgo de despliegue y aceleran entrega de funciones.",
      "Nuestros compromisos DevOps incluyen recomendaciones culturales y de procesos junto a implementación de herramientas, asegurando mejoras sostenibles más allá de la configuración inicial.",
    ],
    benefits: [
      { title: "Releases más rápidos", description: "Pipelines automatizados de build, test y deploy reducen ciclos de release de semanas a horas." },
      { title: "Mayor fiabilidad", description: "Pruebas automatizadas, capacidades de rollback y despliegues blue-green minimizan downtime." },
      { title: "Visibilidad de infraestructura", description: "Dashboards de monitoreo, alertas y logging para detección proactiva de problemas." },
      { title: "Eficiencia del equipo", description: "Entornos self-service y flujos estandarizados que reducen carga operativa." },
    ],
    process: processFor("DevOps"),
  },

  "managed-it-services": {
    title: "Servicios de TI gestionados",
    tagline: "Gestión IT proactiva que mantiene su tecnología funcionando sin problemas.",
    description: [
      "Gestionar infraestructura IT internamente exige habilidades especializadas, disponibilidad 24/7 e inversión continua. Nuestros servicios gestionados proporcionan supervisión integral de sistemas, redes y endpoints.",
      "Ofrecemos monitoreo proactivo, gestión de parches, verificación de backups, actualizaciones de seguridad y soporte de help desk bajo acuerdos mensuales predecibles.",
      "Los servicios gestionados liberan a su equipo interno para iniciativas estratégicas mientras nosotros gestionamos la fiabilidad operativa diaria.",
    ],
    benefits: [
      { title: "Monitoreo proactivo", description: "Chequeos de salud del sistema 24/7 que detectan y resuelven problemas antes de impactar usuarios." },
      { title: "Costos predecibles", description: "Precio mensual fijo que simplifica presupuesto versus modelos reactivos break-fix." },
      { title: "Mantenimiento de seguridad", description: "Parches regulares, actualizaciones antivirus y remediación de vulnerabilidades programada." },
      { title: "Soporte dedicado", description: "Help desk responsivo con SLAs definidos para respuesta y resolución de incidentes." },
    ],
    process: processFor("Servicios de TI gestionados"),
  },

  "technical-support": {
    title: "Soporte técnico",
    tagline: "Help desk responsivo y asistencia técnica cuando su equipo más lo necesita.",
    description: [
      "Los problemas tecnológicos interrumpen productividad y frustran usuarios. Teraplus Solutions proporciona servicios de soporte técnico estructurados con tiempos de respuesta definidos, rutas de escalación y desarrollo de base de conocimientos.",
      "Nuestro equipo de soporte gestiona triage de incidentes, troubleshooting, asistencia remota y coordinación con vendors para problemas de hardware y software en su organización.",
      "Complementamos equipos IT internos o servimos como función de soporte totalmente externalizada, escalando cobertura según horarios operativos y base de usuarios.",
    ],
    benefits: [
      { title: "SLAs definidos", description: "Tiempos garantizados de respuesta y resolución según severidad e impacto en el negocio." },
      { title: "Soporte multicanal", description: "Asistencia vía email, teléfono, chat y sistemas de tickets para conveniencia del usuario." },
      { title: "Base de conocimientos", description: "Soluciones documentadas y artículos self-service que reducen incidentes repetidos." },
      { title: "Gestión de escalaciones", description: "Rutas claras a ingenieros senior y coordinación con vendors para problemas complejos." },
    ],
    process: processFor("Soporte técnico"),
  },

  "network-infrastructure": {
    title: "Infraestructura de red",
    tagline: "Diseño de red fiable y seguro para lugares de trabajo conectados modernos.",
    description: [
      "La infraestructura de red sustenta cada interacción digital en su organización. Diseñamos, implementamos y mantenemos redes cableadas e inalámbricas, VPNs, firewalls y soluciones SD-WAN para oficinas, datacenters y fuerza laboral remota.",
      "Nuestros ingenieros de red realizan surveys de sitio, planificación de capacidad, diseño de segmentación y optimización de rendimiento para que la conectividad cumpla demandas del negocio.",
      "Desde reubicaciones de oficinas hasta expansiones multi-sitio, entregamos infraestructura de red segura, escalable y gestionable.",
    ],
    benefits: [
      { title: "Segmentación segura", description: "Zonas de red que aíslan sistemas sensibles y limitan riesgos de movimiento lateral." },
      { title: "Alta disponibilidad", description: "Enlaces redundantes, configuraciones failover y balanceo de carga para conectividad ininterrumpida." },
      { title: "Acceso remoto", description: "VPN y soluciones zero-trust que permiten trabajo seguro desde cualquier ubicación." },
      { title: "Optimización de rendimiento", description: "Políticas QoS y gestión de ancho de banda para voz, video y aplicaciones críticas." },
    ],
    process: processFor("Infraestructura de red"),
  },

  "server-infrastructure": {
    title: "Infraestructura de servidores",
    tagline: "Entornos de servidores de nivel empresarial construidos para estabilidad y rendimiento.",
    description: [
      "La infraestructura de servidores sigue siendo crítica para aplicaciones, bases de datos, servicios de archivos y virtualización. Teraplus Solutions diseña y gestiona entornos on-premises, híbridos y cloud.",
      "Gestionamos especificación de hardware, hardening de SO, plataformas de virtualización, configuración de almacenamiento y planificación de recuperación ante desastres.",
      "Nuestros servicios aseguran que sus cargas corran sobre fundamentos fiables, dimensionados correctamente y bien mantenidos.",
    ],
    benefits: [
      { title: "Hardware dimensionado", description: "Planificación de capacidad que alinea recursos de servidor con requisitos reales de carga." },
      { title: "Configuraciones endurecidas", description: "Baselines de seguridad, calendarios de parches y controles de acceso para entornos de servidores." },
      { title: "Eficiencia de virtualización", description: "Despliegues VMware, Hyper-V o Proxmox que maximizan utilización de hardware." },
      { title: "Recuperación ante desastres", description: "Backup, replicación y procedimientos de recovery probados regularmente." },
    ],
    process: processFor("Infraestructura de servidores"),
  },

  "cybersecurity": {
    title: "Ciberseguridad",
    tagline: "Protección integral contra amenazas digitales en evolución.",
    description: [
      "Las ciberamenazas crecen en sofisticación y frecuencia. Teraplus Solutions entrega servicios de ciberseguridad que abarcan evaluación de riesgos, arquitectura de seguridad, pruebas de penetración y planificación de respuesta a incidentes.",
      "Implementamos defensas en capas incluyendo protección de endpoints, seguridad de red, gestión de identidades, filtrado de email y capacitación en conciencia de seguridad para su fuerza laboral.",
      "Nuestro enfoque se alinea con marcos reconocidos como NIST e ISO 27001, ofreciendo caminos de mejora estructurados para organizaciones de cualquier madurez.",
    ],
    benefits: [
      { title: "Evaluación de riesgos", description: "Identificación y priorización de vulnerabilidades en su entorno tecnológico." },
      { title: "Defensa en profundidad", description: "Múltiples controles de seguridad protegiendo endpoints, redes, aplicaciones y datos." },
      { title: "Soporte de cumplimiento", description: "Controles y documentación alineados con regulaciones y estándares sectoriales." },
      { title: "Preparación para incidentes", description: "Planes de respuesta, ejercicios tabletop y procedimientos de recovery para eventos de seguridad." },
    ],
    process: processFor("Ciberseguridad"),
  },

  "system-integration": {
    title: "Integración de sistemas",
    tagline: "Conectar sistemas dispares en un ecosistema tecnológico unificado y eficiente.",
    description: [
      "Las organizaciones acumulan software de múltiples vendors, adquisiciones y compras departamentales. La integración de sistemas elimina silos de datos conectando aplicaciones, bases de datos y servicios en flujos cohesivos.",
      "Diseñamos arquitecturas de integración usando APIs, colas de mensajes, pipelines ETL y plataformas middleware que sincronizan datos de forma fiable en su stack tecnológico.",
      "Los proyectos incluyen mapeo de flujos de datos, manejo de recuperación de errores, monitoreo de salud de transacciones y documentación de dependencias para mantenibilidad a largo plazo.",
    ],
    benefits: [
      { title: "Silos de datos eliminados", description: "Datos consistentes y sincronizados entre CRM, ERP, e-commerce y aplicaciones personalizadas." },
      { title: "Flujos automatizados", description: "Integraciones event-driven que disparan acciones entre sistemas sin intervención manual." },
      { title: "Duplicación reducida", description: "Puntos únicos de entrada de datos que propagan actualizaciones a todos los sistemas conectados." },
      { title: "Monitoreo de integración", description: "Dashboards y alertas para transacciones fallidas, latencia y problemas de calidad de datos." },
    ],
    process: processFor("Integración de sistemas"),
  },

  "maintenance-support": {
    title: "Mantenimiento y soporte",
    tagline: "Mantener su software y sistemas saludables con cuidado y actualizaciones continuas.",
    description: [
      "Software e infraestructura requieren atención continua después del lanzamiento. Nuestros servicios de mantenimiento y soporte proporcionan corrección de bugs, parches de seguridad, optimización de rendimiento y mejoras funcionales de forma programada.",
      "Establecemos SLAs, procedimientos de gestión de cambios y calendarios de release que equilibran estabilidad con necesidad de mejora continua.",
      "Ya sea soportando una aplicación personalizada, sitio web o plataforma integrada, aseguramos que su tecnología permanezca segura, compatible y alineada con expectativas de usuarios.",
    ],
    benefits: [
      { title: "Actualizaciones programadas", description: "Ciclos regulares de parches para seguridad, dependencias y compatibilidad de plataforma." },
      { title: "Resolución de bugs", description: "Correcciones de defectos priorizadas con seguimiento y comunicación transparentes." },
      { title: "Optimización de rendimiento", description: "Optimización continua de consultas, caché y utilización de recursos." },
      { title: "Hoja de ruta de mejoras", description: "Planificación colaborativa de adiciones funcionales e incrementales." },
    ],
    process: processFor("Mantenimiento y soporte"),
  },
};
