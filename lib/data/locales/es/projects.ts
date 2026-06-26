import type { ProjectContent } from "@/lib/types/content";

export const projectOverrides: Record<string, Partial<ProjectContent>> = {
  "healthcare-patient-portal": {
    title: "Plataforma de portal de pacientes sanitario",
    excerpt:
      "Un portal de pacientes seguro, alineado con HIPAA, que permite programación de citas, acceso a historiales médicos e integración de telemedicina para una red sanitaria regional.",
    challenge:
      "Un proveedor de salud regional necesitaba reemplazar herramientas fragmentadas de comunicación con pacientes por un portal digital unificado. Los sistemas existentes obligaban a llamar para citas, carecían de mensajería segura y no integraban telemedicina. El personal clínico dedicaba mucho tiempo a tareas administrativas que podían automatizarse.",
    approach:
      "Teraplus Solutions realizó talleres de descubrimiento con stakeholders clínicos y administrativos para mapear recorridos de pacientes y requisitos de cumplimiento. Diseñamos un portal web responsive con acceso basado en roles, mensajería cifrada, integración EHR vía APIs HL7 FHIR y un módulo de telemedicina conectado a la plataforma de video del proveedor. La seguridad se validó con pruebas de penetración y mapeo de controles HIPAA antes del lanzamiento.",
    outcome:
      "El portal redujo las llamadas de programación de citas en un 40 %, habilitó el intercambio seguro de documentos para más de 50.000 pacientes registrados y sentó las bases para telemedicina ampliada. Las puntuaciones de satisfacción del paciente en interacciones digitales aumentaron de forma medible en el primer trimestre tras el lanzamiento.",
  },
  "ecommerce-omnichannel-platform": {
    title: "Plataforma de comercio electrónico omnicanal",
    excerpt:
      "Una plataforma e-commerce escalable que integra tienda online, gestión de inventario y canales marketplace para una operación retail multimarca.",
    challenge:
      "Una operación retail en crecimiento gestionaba sistemas separados para tienda online, inventario de almacén y listados en marketplaces. La sincronización manual causaba sobreventa, precios inconsistentes y retrasos en fulfillment durante picos de compras.",
    approach:
      "Arquitecturamos una plataforma de comercio centralizada con sincronización de inventario en tiempo real, catálogo unificado y enrutamiento automático de pedidos a centros de fulfillment. Integraciones API conectaron la plataforma con marketplaces principales, procesadores de pago y transportistas. Se configuró infraestructura cloud autoescalable para picos estacionales.",
    outcome:
      "La precisión de inventario mejoró al 99,5 %, el tiempo de procesamiento de pedidos disminuyó un 35 %, y la plataforma soportó un aumento de tráfico del 300 % en temporada alta sin degradación. El catálogo unificado redujo un 80 % las actualizaciones manuales entre canales.",
  },
  "manufacturing-production-dashboard": {
    title: "Panel de producción industrial",
    excerpt:
      "Un panel de monitoreo de producción en tiempo real que conecta equipos de planta con sistemas de planificación empresarial para un fabricante industrial.",
    challenge:
      "Un fabricante industrial carecía de visibilidad del rendimiento de líneas de producción en tres instalaciones. Datos de PLCs y reportes manuales de turno existían en silos, dificultando identificar cuellos de botella, métricas de calidad y respuesta a fallos de equipos.",
    approach:
      "Teraplus Solutions desplegó una capa de recolección IoT que agregó telemetría de equipos de planta. Un panel en tiempo real visualizó tasas de producción, eventos de parada e indicadores de calidad junto a órdenes de producción ERP. Reglas de alerta notificaron supervisores de umbrales superados, y analítica histórica apoyó iniciativas de mejora continua.",
    outcome:
      "Las paradas no planificadas disminuyeron un 22 % en seis meses gracias a detección más rápida. Los gerentes de producción obtuvieron visibilidad por turno que antes requería compilación manual. El seguimiento de defectos mejoró la trazabilidad por lotes y líneas.",
  },
  "logistics-fleet-tracking-system": {
    title: "Sistema de seguimiento y despacho de flota",
    excerpt:
      "Una plataforma de gestión de flota habilitada para móvil con seguimiento de vehículos en tiempo real, optimización de rutas y prueba de entrega para una operación logística.",
    challenge:
      "Una empresa logística coordinaba entregas con llamadas y hojas de cálculo, generando rutas ineficientes, visibilidad limitada para clientes y disputas sobre confirmación de entrega. Los conductores carecían de una herramienta móvil estandarizada para navegación y actualizaciones de estado.",
    approach:
      "Desarrollamos una aplicación web de despacho junto con apps para conductores Android e iOS con seguimiento GPS, asignación de rutas optimizadas, prueba de entrega digital con captura de foto y notificaciones al cliente. Un portal de seguimiento proporcionó tiempos estimados de llegada mediante enlaces compartibles integrados con el CRM existente.",
    outcome:
      "Las entregas promedio por conductor aumentaron un 18 %, las consultas de clientes sobre estado de envío cayeron un 50 %, y las disputas de prueba de entrega se resolvieron en minutos con registros digitales con marca de tiempo.",
  },
  "fintech-payment-api": {
    title: "Plataforma API de procesamiento de pagos",
    excerpt:
      "Una API de pagos segura y conforme PCI que permite a un producto fintech procesar transacciones, gestionar suscripciones y generar informes de reconciliación.",
    challenge:
      "Una fintech necesitaba lanzar capacidades de pago rápidamente cumpliendo PCI DSS. Construir infraestructura de pagos internamente retrasaría el lanzamiento meses y requeriría expertise de cumplimiento que el equipo no tenía.",
    approach:
      "Teraplus Solutions diseñó una capa API de pagos abstrayendo múltiples gateways detrás de una interfaz unificada. La arquitectura incluyó tokenización de tarjetas, manejo idempotente de transacciones, webhooks de estado e informes de reconciliación automatizados. Los controles de seguridad se documentaron para evaluación PCI, y pruebas de carga validaron el throughput proyectado.",
    outcome:
      "La plataforma procesó sus primeras transacciones en vivo en 12 semanas desde el inicio. Las tasas de éxito superaron el 98,5 %, y la API unificada redujo el esfuerzo de integración para funciones posteriores que requerían pagos.",
  },
  "education-learning-management-system": {
    title: "Sistema de gestión del aprendizaje",
    excerpt:
      "Una plataforma LMS alojada en la nube que soporta entrega de cursos, evaluaciones y seguimiento de progreso para una institución educativa.",
    challenge:
      "Una institución educativa dependía de email, archivos compartidos y un LMS heredado sin soporte móvil ni analítica moderna. Los instructores luchaban por seguir el progreso estudiantil, y los administradores no generaban informes de acreditación eficientemente.",
    approach:
      "Construimos un LMS multi-tenant con herramientas de autoría, módulos de cuestionarios y tareas, libro de calificaciones y paneles de progreso. La plataforma soportó importación SCORM, hosting de video, foros y generación automatizada de informes de acreditación. La accesibilidad se validó contra WCAG 2.1 AA.",
    outcome:
      "Las tasas de finalización mejoraron un 15 % gracias a mejor visibilidad y acceso móvil. El tiempo administrativo de instructores disminuyó significativamente, y los informes de acreditación que tomaban semanas ahora se generan bajo demanda.",
  },
  "enterprise-crm-integration": {
    title: "Hub de integración CRM empresarial",
    excerpt:
      "Una capa de integración que conecta CRM, ERP, automatización de marketing y plataformas de soporte para una organización de servicios profesionales.",
    challenge:
      "Una firma operaba CRM, ERP, email marketing y help desk desconectados. Ventas carecía de visibilidad del estado de entrega de proyectos, marketing no aprovechaba segmentación CRM, y finanzas reconciliaba manualmente entre plataformas.",
    approach:
      "Teraplus Solutions mapeó flujos de datos en las cuatro plataformas e implementó un hub de integración con arquitectura orientada a eventos. La sincronización bidireccional mantuvo coherentes registros de clientes, estados de proyecto, facturas y tickets. Workflows automatizados activaron secuencias de marketing según cambios en el pipeline CRM y crearon tickets desde el portal de clientes.",
    outcome:
      "Se eliminó la duplicación de datos, el tiempo de traspaso ventas-entrega disminuyó un 60 %, y la precisión de segmentación de marketing mejoró con segmentación unificada. Los ciclos de reconciliación financiera pasaron de días a horas.",
  },
  "cloud-migration-modernization": {
    title: "Migración cloud y modernización de infraestructura",
    excerpt:
      "Una migración por fases de aplicaciones e infraestructura on-premises hacia arquitectura cloud-native para una organización del sector energético.",
    challenge:
      "Una organización energética mantenía aplicaciones críticas en servidores on-premises envejecidos con capacidades limitadas de recuperación ante desastres. Los ciclos de renovación de hardware eran costosos, escalar requería largos procesos de compra, y el acceso remoto para equipos de campo era poco fiable.",
    approach:
      "Desarrollamos una hoja de ruta de migración cloud por fases priorizando aplicaciones por criticidad y complejidad. La infraestructura se provisionó con infraestructura como código, se establecieron pipelines CI/CD, y un modelo híbrido mantuvo enlaces seguros a sistemas on-premises restantes. Se configuraron monitoreo, alertas y políticas de backup según requisitos operativos.",
    outcome:
      "Catorce aplicaciones migraron dentro del cronograma planificado sin tiempo de inactividad no planificado durante el cutover. Los costos de infraestructura disminuyeron un 25 % comparado con el ciclo anterior de renovación de hardware, y los objetivos de recuperación mejoraron de días a horas.",
  },
};
