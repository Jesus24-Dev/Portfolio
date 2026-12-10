export interface ProjectLocale {
  title: string
  description: string
  problemContext: string
  objective: string
  systemFlow: string
  result: string
}

export type ProjectCategory =
  | "workflow-automation"
  | "ai-automation"
  | "api-integrations"
  | "full-stack"

export interface Project {
  id: string
  category: ProjectCategory
  image: string
  tech: string[]
  live: string
  code: string
  en: ProjectLocale
  es: ProjectLocale
}

export interface ProjectCategoryFilter {
  id: "all" | ProjectCategory
  labelKey: string
}

export const projectCategories: ProjectCategoryFilter[] = [
  { id: "all", labelKey: "projects.filter_all" },
  { id: "workflow-automation", labelKey: "projects.filter_automation" },
  { id: "ai-automation", labelKey: "projects.filter_ai" },
  { id: "api-integrations", labelKey: "projects.filter_integrations" },
  { id: "full-stack", labelKey: "projects.filter_development" },
]

export const projects: Project[] = [
  {
    id: "crm-pipeline-etl-reporting",
    category: "workflow-automation",
    image: "/projects/crm-pipeline-etl-reporting.png",
    tech: [
      "n8n",
      "GoHighLevel API v2",
      "JavaScript",
      "PostgreSQL",
      "Google Sheets",
      "Slack API",
      "Gmail API",
      "Docker",
    ],
    live: "",
    code: "",
    en: {
      title:
        "Automated CRM Pipeline ETL & Executive Reporting (GoHighLevel to PostgreSQL, Sheets, Slack & Email)",
      description:
        "Fully automated, idempotent ETL and reporting pipeline that extracts opportunity data from GoHighLevel on a fixed schedule, enforces data quality and KPI calculations, and delivers consolidated executive summaries to stakeholders without manual intervention.",
      problemContext:
        "Revenue and operations teams often rely on manual CSV exports and spreadsheet formatting to track CRM pipeline performance. This manual workflow is time-consuming, prone to duplicate records or human error, and delays visibility into high-value opportunities that stall without timely follow-up.",
      objective:
        "Build a fully automated, idempotent ETL and reporting pipeline that extracts opportunity data from GoHighLevel on a fixed schedule, enforces data quality and KPI calculations, synchronizes records across relational and operational storage, and delivers consolidated executive summaries to stakeholders without manual intervention.",
      systemFlow:
        "A scheduled trigger initiates a paginated API request (GET /opportunities/search) to the GoHighLevel API v2 with automatic retry handling, splitting the returned opportunity array into individual records. A JavaScript processing layer standardizes currency, timestamps and field types, deduplicates records by opportunity_id, flags deals inactive for 14+ days (is_stalled) and aggregates global pipeline KPIs. Cleaned records are upserted idempotently into PostgreSQL (opportunity_id primary key) for historical persistence and synchronized in parallel with Google Sheets for live operational visibility. Aggregated metrics and top stalled opportunities are compiled into a single payload and distributed simultaneously to Slack and Gmail in formatted executive reports.",
      result:
        "Eliminated recurring manual CRM exports and spreadsheet compilation through scheduled, hands-free execution, achieving zero manual reporting overhead. Duplicate entries across reruns were prevented using primary-key upserts and strict schema normalization, ensuring reliable data integrity. Proactive pipeline visibility highlights stalled deals (+14 days without activity) alongside real-time win rates and open/won pipeline values in every digest. Built-in retry policies and fault-tolerant error routing ensure temporary API or storage hiccups do not silently break reporting delivery.",
    },
    es: {
      title:
        "Pipeline ETL y Reportes Ejecutivos Automatizados del CRM (GoHighLevel a PostgreSQL, Sheets, Slack y Email)",
      description:
        "Pipeline ETL y de reportes totalmente automatizado e idempotente que extrae datos de oportunidades desde GoHighLevel en un horario fijo, aplica calidad de datos y cálculos de KPI, y entrega resúmenes ejecutivos consolidados a los interesados sin intervención manual.",
      problemContext:
        "Los equipos de ingresos y operaciones suelen depender de exportaciones CSV manuales y del formateo de hojas de cálculo para seguir el rendimiento del pipeline del CRM. Este flujo manual consume tiempo, es propenso a registros duplicados o errores humanos y retrasa la visibilidad de oportunidades de alto valor que se estancan sin un seguimiento oportuno.",
      objective:
        "Construir un pipeline ETL y de reportes totalmente automatizado e idempotente que extrae datos de oportunidades desde GoHighLevel en un horario fijo, aplica calidad de datos y cálculos de KPI, sincroniza registros entre almacenamiento relacional y operativo, y entrega resúmenes ejecutivos consolidados a los interesados sin intervención manual.",
      systemFlow:
        "Un disparador programado inicia una solicitud paginada a la API (GET /opportunities/search) de GoHighLevel API v2 con manejo automático de reintentos, dividiendo el arreglo de oportunidades devuelto en registros individuales. Una capa de procesamiento en JavaScript estandariza moneda, marcas de tiempo y tipos de datos, deduplica registros por opportunity_id, marca las oportunidades inactivas por 14+ días (is_stalled) y agrega los KPI globales del pipeline. Los registros limpios se insertan de forma idempotente en PostgreSQL (clave primaria opportunity_id) para persistencia histórica y se sincronizan en paralelo con Google Sheets para visibilidad operativa en vivo. Las métricas agregadas y las principales oportunidades estancadas se compilan en un único payload y se distribuyen simultáneamente a Slack y Gmail en reportes ejecutivos formateados.",
      result:
        "Se eliminaron las exportaciones manuales recurrentes del CRM y la compilación de hojas de cálculo mediante una ejecución programada y sin intervención, alcanzando cero sobrecarga de reportes manuales. Se evitaron entradas duplicadas entre ejecuciones usando upserts por clave primaria y una normalización estricta del esquema, garantizando una integridad de datos confiable. La visibilidad proactiva del pipeline resalta las oportunidades estancadas (+14 días sin actividad) junto con tasas de cierre en tiempo real y valores de pipeline abierto/ganado en cada resumen. Las políticas de reintentos integradas y el enrutamiento de errores tolerante a fallos garantizan que caídas temporales de API o almacenamiento no rompan silenciosamente la entrega de reportes.",
    },
  },
  {
    id: "ai-support-triage-pipeline",
    category: "ai-automation",
    image: "/projects/ai-support-triage-pipeline.png",
    tech: [
      "n8n",
      "AI Agent",
      "OpenAI / Gemini API",
      "Structured Output Parser",
      "JavaScript",
      "PostgreSQL",
      "SQL",
      "Slack API",
      "Gmail API",
      "Notion API",
      "Docker",
    ],
    live: "",
    code: "",
    en: {
      title: "AI-Powered Support & Operations Triage Pipeline",
      description:
        "Event-driven, fault-tolerant automation pipeline that ingests support emails in real time, classifies and routes them with AI plus deterministic business rules, and dispatches operational alerts within seconds.",
      problemContext:
        "Operations and support teams face significant bottlenecks when manually reviewing, categorizing and routing high volumes of incoming emails. Manual triage leads to delayed response times on critical production incidents (P1), inconsistent ticket prioritization, duplicated database entries and lack of real-time visibility for cross-functional teams such as Engineering, Billing and Operations.",
      objective:
        "Design and deploy an event-driven, fault-tolerant automation pipeline that ingests incoming support emails in real time, uses deterministic AI classification alongside hard-coded business rules to assess priority and sentiment, ensures idempotent database persistence and dispatches dynamic operational alerts to the right team within seconds.",
      systemFlow:
        "The pipeline listens for incoming emails via Gmail, normalizes payload schemas, generates unique idempotent keys and filters out automated replies (Out of Office) or empty messages before consuming LLM tokens. An AI Agent (temperature 0.1) paired with a Structured Output Parser strictly enforces a JSON schema for category, priority, sentiment, summary and suggested action, while a JavaScript validation layer overrides AI decisions when critical keywords (such as 500 internal or production down) are detected. Tickets are routed through conditional logic and persisted with idempotent UPSERT (ON CONFLICT DO NOTHING) operations into PostgreSQL/Notion. Rich Slack Block Kit notifications are dynamically routed to specific channels based on severity and the original email is tagged as Processed_AI. Node-level retry policies, AI error fallback branches for manual review and a global Error Trigger that logs failures into a Dead Letter Queue with instant DevOps alerts provide end-to-end resilience.",
      result:
        "Reduced triage time by 95%+, cutting average ticket classification and routing from ~25 minutes of manual review to under 8 seconds end-to-end. Critical P1 incidents are never missed thanks to immediate escalation that combines LLM intent analysis with deterministic JavaScript override rules. Data integrity and fault tolerance reached 100% by eliminating duplicate tickets through idempotent writes and preventing ticket loss during third-party API outages via fallback branches and global error monitoring.",
    },
    es: {
      title: "Pipeline de Triage de Soporte y Operaciones con IA",
      description:
        "Pipeline de automatización orientado a eventos y tolerante a fallos que ingiere correos de soporte en tiempo real, los clasifica y enruta con IA junto a reglas de negocio deterministas, y despacha alertas operativas en segundos.",
      problemContext:
        "Los equipos de operaciones y soporte enfrentan cuellos de botella importantes al revisar, categorizar y enrutar manualmente altos volúmenes de correos entrantes. El triage manual provoca tiempos de respuesta lentos ante incidentes críticos de producción (P1), priorización inconsistente de tickets, registros duplicados en base de datos y falta de visibilidad en tiempo real para equipos transversales como Ingeniería, Facturación y Operaciones.",
      objective:
        "Diseñar y desplegar un pipeline de automatización orientado a eventos y tolerante a fallos que ingiere correos de soporte en tiempo real, usa clasificación con IA determinista junto a reglas de negocio codificadas para evaluar prioridad y sentimiento, garantiza una persistencia idempotente en base de datos y despacha alertas operativas dinámicas al equipo correcto en segundos.",
      systemFlow:
        "El pipeline escucha correos entrantes mediante Gmail, normaliza los esquemas de los payloads, genera claves únicas idempotentes y filtra respuestas automáticas (Out of Office) o mensajes vacíos antes de consumir tokens del LLM. Un AI Agent (temperatura 0.1) junto a un Structured Output Parser impone estrictamente un esquema JSON para categoría, prioridad, sentimiento, resumen y acción sugerida, mientras que una capa de validación en JavaScript sobrescribe las decisiones de la IA cuando detecta palabras clave críticas (como 500 internal o production down). Los tickets se enrutan mediante lógica condicional y se persisten con operaciones UPSERT idempotentes (ON CONFLICT DO NOTHING) en PostgreSQL/Notion. Las notificaciones enriquecidas con Slack Block Kit se enrutan dinámicamente a canales específicos según la severidad y el correo original se etiqueta como Processed_AI. Las políticas de reintentos a nivel de nodo, las ramas de respaldo ante errores de IA para revisión manual y un Error Trigger global que registra fallos en una Dead Letter Queue con alertas instantáneas a DevOps aportan resiliencia de extremo a extremo.",
      result:
        "Se redujo el tiempo de triage en más del 95%, pasando de ~25 minutos de revisión manual a menos de 8 segundos de extremo a extremo en la clasificación y enrutamiento de tickets. Los incidentes críticos P1 nunca se pasan por alto gracias a una escalación inmediata que combina el análisis de intención del LLM con reglas deterministas de sobrescritura en JavaScript. La integridad de datos y la tolerancia a fallos alcanzaron el 100% al eliminar tickets duplicados mediante escrituras idempotentes y evitar la pérdida de tickets durante caídas de APIs de terceros mediante ramas de respaldo y monitoreo global de errores.",
    },
  },
  {
    id: "secure-focus-tracker-automation",
    category: "api-integrations",
    image: "/projects/focus-automation-workflow.png",
    tech: [
      "JavaScript",
      "Node.js",
      "Express",
      "Docker",
      "PostgreSQL",
      "n8n",
      "HMAC",
      "Notion API",
      "Slack API",
    ],
    live: "",
    code: "https://github.com/Jesus24-Dev/focus-tracker-automation-workflow",
    en: {
      title: "Secure API Automation Pipeline",
      description:
        "Workflow developed with n8n to orchestrate requests between services through validation, HMAC signature generation, automatic retries and centralized execution monitoring.",
      problemContext:
        "Distributed systems require an integration layer capable of coordinating requests between multiple services securely and reliably. Direct communication between applications makes it difficult to validate data, guarantee request authenticity, handle transient errors and maintain execution traceability.",
      objective:
        "Develop an n8n workflow responsible for validating incoming requests, normalizing received information, generating HMAC cryptographic signatures through a specialized service, securely communicating different APIs and recording successful executions and errors.",
      systemFlow:
        "The workflow receives requests through a Webhook. Each request is validated and normalized before being sent to a specialized service responsible for generating an HMAC signature. The workflow applies retry policies when temporary failures occur. Once the signature is obtained, the request is sent to the target API with the authentication header. Finally, executions are recorded in Notion, notifications are sent through Slack and an Error Trigger captures unhandled exceptions.",
      result:
        "The workflow provides a secure and resilient integration layer for inter-service communication, reducing manual intervention and increasing operational reliability. Validations, HMAC signatures, automatic retries, centralized logging, notifications and global error handling improve observability and facilitate maintenance.",
    },
    es: {
      title: "Secure API Automation Pipeline",
      description:
        "Workflow desarrollado con n8n para orquestar solicitudes entre servicios mediante validación, generación de firmas HMAC, reintentos automáticos y monitoreo centralizado de las ejecuciones.",
      problemContext:
        "Los sistemas distribuidos requieren una capa de integración capaz de coordinar solicitudes entre múltiples servicios de forma segura y confiable. La comunicación directa entre aplicaciones dificulta la validación de datos, la autenticidad de las peticiones, el manejo de errores transitorios y la trazabilidad de las ejecuciones.",
      objective:
        "Desarrollar un workflow en n8n encargado de validar solicitudes entrantes, normalizar información, generar firmas criptográficas HMAC mediante un servicio especializado, comunicar diferentes APIs de forma segura y registrar las ejecuciones exitosas y los errores.",
      systemFlow:
        "El workflow recibe solicitudes mediante un Webhook. Cada petición es validada y normalizada antes de enviarse a un servicio especializado en generar firmas HMAC. El flujo aplica políticas de reintentos cuando ocurren fallos temporales. Una vez obtenida la firma, la solicitud se envía a la API de destino incluyendo el encabezado de autenticación. Finalmente, las ejecuciones se registran en Notion, se envían notificaciones mediante Slack y un Error Trigger captura excepciones no controladas.",
      result:
        "El workflow proporciona una capa de integración segura y resiliente para la comunicación entre servicios, reduciendo la intervención manual y aumentando la confiabilidad operativa. Las validaciones, firmas HMAC, reintentos automáticos, registros centralizados, notificaciones y manejo global de errores mejoran la observabilidad y facilitan el mantenimiento.",
    },
  },
  {
    id: "employee-onboarding-automation",
    category: "workflow-automation",
    image: "/projects/employee-onboarding-automation.png",
    tech: [
      "Google Sheets",
      "Google Forms",
      "Data Validation",
      "Process Automation",
      "Workflow Optimization",
    ],
    live: "",
    code: "",
    en: {
      title: "Employee Onboarding & Data Collection Automation",
      description:
        "Business process optimization solution designed to streamline employee onboarding and eliminate repetitive data collection across multiple departments.",
      problemContext:
        "The employee onboarding process relied on manually maintained spreadsheets and repetitive information requests across three departments. Employees were required to provide the same general information multiple times, creating duplicated work, unnecessary administrative overhead and potential inconsistencies between records.",
      objective:
        "Redesign the onboarding workflow by centralizing shared employee information and creating department-specific data collection processes. The goal was to eliminate redundant requests, improve data consistency and reduce administrative workload across the three departments.",
      systemFlow:
        "The process uses a centralized Google Sheets document as the main information source, combined with Google Forms and data validation. Common employee information is collected and made available to each department, while individual forms focus exclusively on department-specific information. Each department receives the relevant shared data and only needs to collect the additional information required for its own operations.",
      result:
        "The redesigned process reduced administrative work time by approximately 50% across the three departments involved. It eliminated repetitive information requests, centralized common employee data and established a more consistent onboarding process, improving operational efficiency and reducing manual data entry.",
    },
    es: {
      title: "Automatización de Incorporación y Recopilación de Datos",
      description:
        "Solución de optimización de procesos empresariales diseñada para agilizar la incorporación de funcionarios y eliminar la recopilación repetitiva de información entre múltiples departamentos.",
      problemContext:
        "El proceso de incorporación de funcionarios dependía de hojas de cálculo administradas manualmente y solicitudes repetitivas de información entre tres departamentos. Los funcionarios debían proporcionar los mismos datos generales varias veces, generando trabajo duplicado, sobrecarga administrativa e inconsistencias potenciales entre registros.",
      objective:
        "Rediseñar el flujo de incorporación mediante la centralización de la información común de los funcionarios y la creación de procesos de recopilación de datos específicos para cada departamento. El objetivo era eliminar solicitudes redundantes, mejorar la consistencia de los datos y reducir la carga administrativa de los tres departamentos.",
      systemFlow:
        "El proceso utiliza un documento centralizado de Google Sheets como fuente principal de información, complementado con Google Forms y validaciones de datos. La información general de cada funcionario se recopila y se pone a disposición de cada departamento, mientras que los formularios individuales se enfocan exclusivamente en los datos específicos de cada área. Cada departamento recibe la información común y únicamente debe recopilar los datos adicionales que necesita para sus operaciones.",
      result:
        "El proceso rediseñado permitió reducir aproximadamente un 50% el tiempo de trabajo administrativo de los tres departamentos involucrados. Se eliminaron solicitudes repetitivas de información, se centralizaron los datos comunes de los funcionarios y se estableció un proceso de incorporación más consistente, mejorando la eficiencia operativa y reduciendo la entrada manual de datos.",
    },
  },
  {
    id: "lead-collection-automation",
    category: "workflow-automation",
    image: "/projects/lead-collection-automation.png",
    tech: [
      "n8n",
      "JavaScript",
      "APIs",
      "Webhooks",
      "Data Processing",
      "Workflow Automation",
    ],
    live: "",
    code: "",
    en: {
      title: "Automated Lead Data Collection",
      description:
        "Automated data collection workflows developed with n8n to streamline lead acquisition and reduce repetitive manual data handling.",
      problemContext:
        "Manual lead data collection requires repetitive operations and consumes time that could otherwise be dedicated to analyzing and managing potential customers. Without automated workflows, collecting and organizing information becomes a time-consuming process that can introduce inconsistencies and operational friction.",
      objective:
        "Develop automated workflows using n8n to streamline lead data collection, organize incoming information and reduce manual intervention during the acquisition and processing of lead data.",
      systemFlow:
        "The workflows use n8n as their orchestration platform to coordinate the lead data collection process. Automated nodes handle the execution of configured operations, process collected information and organize the resulting data according to the workflow requirements.",
      result:
        "The implementation established reusable automated workflows for lead data collection, reducing repetitive manual operations and providing a more structured approach to handling incoming lead information.",
    },
    es: {
      title: "Recopilación Automatizada de Leads",
      description:
        "Flujos de recopilación automatizada de datos desarrollados con n8n para optimizar la adquisición de leads y reducir la manipulación manual y repetitiva de información.",
      problemContext:
        "La recopilación manual de datos de leads requiere operaciones repetitivas y consume tiempo que podría dedicarse al análisis y gestión de potenciales clientes. Sin flujos automatizados, recopilar y organizar información se convierte en un proceso lento que puede generar inconsistencias y fricción operativa.",
      objective:
        "Desarrollar workflows automatizados utilizando n8n para optimizar la recopilación de datos de leads, organizar la información entrante y reducir la intervención manual durante la adquisición y procesamiento de datos.",
      systemFlow:
        "Los workflows utilizan n8n como plataforma de orquestación para coordinar el proceso de recopilación de datos de leads. Los nodos automatizados ejecutan las operaciones configuradas, procesan la información recopilada y organizan los datos resultantes según los requerimientos del flujo de trabajo.",
      result:
        "La implementación permitió establecer flujos automatizados reutilizables para la recopilación de datos de leads, reduciendo operaciones manuales repetitivas y proporcionando un enfoque más estructurado para gestionar la información entrante.",
    },
  },
  {
    id: "free-system-villegas",
    category: "full-stack",
    image: "/projects/freesystemvillegas.png",
    tech: [
      "TypeScript",
      "React",
      "NestJS",
      "PostgreSQL",
      "Docker",
      "Prisma",
      "TanStack Query",
      "Zustand",
      "React Hook Form",
      "Zod",
      "JWT",
      "Swagger",
      "Vite",
      "Tailwind CSS",
    ],
    live: "https://sistemalibrevillegas.vercel.app",
    code: "https://github.com/Jesus24-Dev/Free-System-Villegas-Server",
    en: {
      title: "Free System Villegas – Kickboxing Gym Management",
      description:
        "Web platform for comprehensive kickboxing gym management, centralizing athletes, coaches, gyms, competitions, registrations and payments.",
      problemContext:
        "Kickboxing gym management typically relies on spreadsheets, manual records and standalone applications. This fragmentation generates duplicate information, administrative errors and low traceability during competition organization. Different users also require different permissions and functionalities.",
      objective:
        "Develop a complete web platform to centralize kickboxing gym administration through role-based authentication and specialized modules for athletes, coaches, gyms, competitions, registrations and payments.",
      systemFlow:
        "Users access the system through JWT authentication and receive permissions according to their roles: Administrator, Coach or Athlete. Administrators manage users, gyms, competitions and general settings. Coaches manage gym information, register athletes and supervise payments. Athletes manage their profiles and payments. Competition modules support divisions, participant registration, information validation and athlete list exports. All operations are validated before being stored in PostgreSQL through Prisma.",
      result:
        "The project resulted in a complete administrative management platform integrating previously fragmented processes. It incorporates JWT authentication, role-based authorization, client and server validations, pagination, logical deletion, Swagger documentation, Excel exports and a modular architecture that facilitates future expansions.",
    },
    es: {
      title: "Free System Villegas – Gestión de Gimnasio de Kickboxing",
      description:
        "Plataforma web para la gestión integral de gimnasios de kickboxing, centralizando atletas, entrenadores, gimnasios, competiciones, inscripciones y pagos.",
      problemContext:
        "La administración de gimnasios de kickboxing suele depender de hojas de cálculo, registros manuales y aplicaciones independientes. Esta fragmentación genera duplicidad de información, errores administrativos y baja trazabilidad durante la organización de competencias. Además, los distintos usuarios requieren permisos y funcionalidades diferentes.",
      objective:
        "Desarrollar una plataforma web para centralizar la administración de gimnasios de kickboxing mediante autenticación basada en roles y módulos especializados para atletas, entrenadores, gimnasios, competencias, inscripciones y pagos.",
      systemFlow:
        "Los usuarios acceden mediante autenticación JWT y reciben permisos según sus roles: Administrador, Entrenador o Atleta. Los administradores gestionan usuarios, gimnasios, competencias y configuraciones generales. Los entrenadores administran la información de sus gimnasios, registran atletas y supervisan pagos. Los atletas gestionan sus perfiles y pagos. Los módulos de competencias permiten definir divisiones, registrar participantes, validar información y exportar listados de atletas. Todas las operaciones se validan antes de almacenarse en PostgreSQL mediante Prisma.",
      result:
        "El proyecto dio como resultado una plataforma completa de gestión administrativa que integra procesos anteriormente fragmentados. Incorpora autenticación JWT, autorización basada en roles, validaciones en cliente y servidor, paginación, eliminación lógica, documentación Swagger, exportación a Excel y una arquitectura modular que facilita futuras ampliaciones.",
    },
  },
  {
    id: "dr-logistics-ca",
    category: "full-stack",
    image: "/projects/drlogistcsca.jpeg",
    tech: [
      "TypeScript",
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Docker",
      "Prisma",
      "JWT",
      "Zod",
      "React Flow",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    live: "",
    code: "https://github.com/Jesus24-Dev/proyecto-p3-mvc-seccion1-grupo-e10",
    en: {
      title: "Dr Logistics CA – Courier Logistics Management",
      description:
        "Web platform for courier company logistics management, including users, agencies, shipments, packages, contacts and visual workflow automation management.",
      problemContext:
        "Logistics companies handle large volumes of information related to clients, agencies, packages and shipments. Manual records and independent tools increase the probability of errors, inconsistencies and operational delays. Managing multiple branches also requires centralized information and role-based permissions.",
      objective:
        "Develop a web system to centralize courier company operations, integrating authentication, user management, agencies, contacts, shipments, packages and visual automation management.",
      systemFlow:
        "Administrators access a centralized dashboard through JWT authentication. They manage users, agencies, contacts, shipments and packages. Each shipment records its life cycle, while packages automatically generate unique tracking codes. Agencies function as independent sub-accounts with their own members. The system also incorporates a visual automation editor for designing workflows with triggers, conditions, webhooks and actions, storing configurations for future execution.",
      result:
        "The project resulted in a complete administrative platform developed with Express, Prisma, PostgreSQL, React and Vite. It includes JWT authentication, role-based access control, operational dashboards, CRUD modules, multi-agency support, automatic tracking code generation, visual automation management and Docker deployment.",
    },
    es: {
      title: "Dr Logistics CA – Gestión Logística Courier",
      description:
        "Plataforma web para la gestión logística de empresas courier, incluyendo usuarios, agencias, envíos, paquetes, contactos y gestión visual de automatizaciones.",
      problemContext:
        "Las empresas de logística manejan grandes volúmenes de información relacionados con clientes, agencias, paquetes y envíos. Los registros manuales y las herramientas independientes incrementan la probabilidad de errores, inconsistencias y retrasos operativos. La gestión de múltiples sucursales también requiere información centralizada y permisos basados en roles.",
      objective:
        "Desarrollar un sistema web para centralizar las operaciones de una empresa courier, integrando autenticación, gestión de usuarios, agencias, contactos, envíos, paquetes y administración visual de automatizaciones.",
      systemFlow:
        "Los administradores acceden a un panel centralizado mediante autenticación JWT. Desde allí gestionan usuarios, agencias, contactos, envíos y paquetes. Cada envío registra su ciclo de vida, mientras que los paquetes generan automáticamente códigos de rastreo únicos. Las agencias funcionan como subcuentas independientes con sus propios miembros. El sistema también incorpora un editor visual para diseñar workflows con disparadores, condiciones, webhooks y acciones, almacenando las configuraciones para futuras ejecuciones.",
      result:
        "El proyecto dio como resultado una plataforma administrativa completa desarrollada con Express, Prisma, PostgreSQL, React y Vite. Incluye autenticación JWT, control de acceso por roles, paneles operativos, módulos CRUD, soporte multiagencia, generación automática de códigos de rastreo, gestión visual de automatizaciones y despliegue mediante Docker.",
    },
  },
  {
    id: "medical-appointments-manager",
    category: "full-stack",
    image: "/projects/medical.webp",
    tech: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "Spring MVC",
      "MySQL",
      "Thymeleaf",
      "Tailwind CSS",
    ],
    live: "",
    code: "https://github.com/Jesus24-Dev/SpringBoot-Medical-Appointments-Manager",
    en: {
      title: "Medical Appointments Manager",
      description:
        "Web application for managing medical appointments, allowing patients to register, browse available specialists and manage their consultations.",
      problemContext:
        "Manual administration of medical appointments can generate schedule conflicts, duplicate reservations and difficulties for patients to manage their upcoming consultations. Medical centers need a platform to organize specialist availability and control reservations.",
      objective:
        "Develop a web application to manage the medical reservation process, incorporating user authentication, specialist management, appointment scheduling and cancellation, and validations to guarantee schedule availability.",
      systemFlow:
        "Patients create accounts and authenticate through Spring Security. They can browse doctors, filter by specialty and select available dates and times. The system validates availability and prevents duplicate reservations. Users can consult their appointment history and cancel eligible appointments.",
      result:
        "The project resulted in a functional medical appointment management application developed with Spring Boot. It incorporates secure authentication, role-based access control, JPA and Hibernate persistence, business validations and a responsive interface built with Thymeleaf and Tailwind CSS.",
    },
    es: {
      title: "Medical Appointments Manager",
      description:
        "Aplicación web para gestionar citas médicas, permitiendo a pacientes registrarse, consultar especialistas disponibles y administrar sus consultas.",
      problemContext:
        "La administración manual de citas médicas puede generar conflictos de horarios, reservas duplicadas y dificultades para que los pacientes gestionen sus próximas consultas. Los centros médicos necesitan una plataforma para organizar la disponibilidad de especialistas y controlar las reservas.",
      objective:
        "Desarrollar una aplicación web para gestionar el proceso de reservas médicas, incorporando autenticación de usuarios, administración de especialistas, programación y cancelación de citas, y validaciones que garanticen la disponibilidad de horarios.",
      systemFlow:
        "Los pacientes crean cuentas y se autentican mediante Spring Security. Pueden consultar médicos, filtrar por especialidad y seleccionar fechas y horarios disponibles. El sistema valida la disponibilidad y evita reservas duplicadas. Los usuarios pueden consultar su historial de citas y cancelar aquellas que cumplan las condiciones establecidas.",
      result:
        "El proyecto dio como resultado una aplicación funcional para la gestión de citas médicas desarrollada con Spring Boot. Incorpora autenticación segura, control de acceso basado en roles, persistencia con JPA e Hibernate, validaciones de negocio e interfaz responsive construida con Thymeleaf y Tailwind CSS.",
    },
  },
]
