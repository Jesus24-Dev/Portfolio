export interface ProjectLocale {
  title: string
  description: string
  problemContext: string
  objective: string
  systemFlow: string
  result: string
}

export interface Project {
  id: string
  image: string
  tech: string[]
  live: string
  code: string
  en: ProjectLocale
  es: ProjectLocale
}

export const projects: Project[] = [
  {
    id: "free-system-villegas",
    image: "/projects/freesystemvillegas.png",
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "React Hook Form",
      "Zod",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "JWT",
      "Swagger",
      "Docker",
    ],
    live: "https://sistemalibrevillegas.vercel.app",
    code: "https://github.com/Jesus24-Dev/Free-System-Villegas-Server",
    en: {
      title: "Free System Villegas – Kickboxing Gym Management",
      description:
        "Web platform for comprehensive kickboxing gym management, allowing administrators to manage athletes, coaches, gyms, competitions, registrations and payments through a modern architecture based on React, NestJS and PostgreSQL.",
      problemContext:
        "Kickboxing and martial arts gym management typically relies on spreadsheets, manual records and standalone applications that make it difficult to control athletes, coaches, payments and competition registrations. This fragmentation generates duplicate information, administrative errors and low traceability during the organization of sporting events. Additionally, the different actors involved require different permissions and functionalities, making a centralized system necessary to simplify daily management and keep information organized and secure.",
      objective:
        "Develop a complete web platform to centralize kickboxing gym administration through a role-based authentication system with specialized modules for managing athletes, coaches, gyms, competitions, registrations and payments. The solution aims to optimize administrative processes, guarantee data integrity and offer a modern experience for administrators, coaches and athletes alike.",
      systemFlow:
        "Users access the system through JWT authentication and, depending on their role (Administrator, Coach or Athlete), gain access only to authorized functionalities. Administrators manage users, gyms, competitions and general settings. Coaches manage their gym information, register athletes, oversee payments and check their athletes' history. Athletes can manage their profile and register payments. During competition organization, the system allows defining divisions, registering participants, validating information and exporting athlete lists by gym. All operations are validated before being stored in PostgreSQL, maintaining data consistency through Prisma and a modular architecture based on NestJS, while the React client consumes the API through Axios and TanStack Query to keep information synchronized.",
      result:
        "The project resulted in a complete platform for kickboxing gym administrative management, integrating in a single solution processes that previously required multiple tools. The application incorporates secure authentication via JWT, role-based authorization, client and server validations, pagination, logical record deletion, automatic documentation with Swagger, Excel data export and a scalable module-based architecture. Thanks to the separation between frontend and backend, the use of modern technologies and good development practices, the system facilitates future expansions and provides a solid foundation for the digitalization of sports organizations.",
    },
    es: {
      title: "Free System Villegas – Gestión de Gimnasio de Kickboxing",
      description:
        "Plataforma web para la gestión integral de gimnasios de kickboxing, permitiendo administrar atletas, entrenadores, gimnasios, competiciones, inscripciones y pagos mediante una arquitectura moderna basada en React, NestJS y PostgreSQL.",
      problemContext:
        "La administración de gimnasios de kickboxing y artes marciales suele depender de hojas de cálculo, registros manuales y aplicaciones independientes que dificultan el control de atletas, entrenadores, pagos e inscripciones a competencias. Esta fragmentación genera duplicidad de información, errores administrativos y una baja trazabilidad durante la organización de eventos deportivos. Además, los distintos actores involucrados requieren permisos y funcionalidades diferentes, lo que hace necesario un sistema centralizado que simplifique la gestión diaria y permita mantener la información organizada y segura.",
      objective:
        "Desarrollar una plataforma web completa para centralizar la administración de gimnasios de kickboxing mediante un sistema con autenticación por roles y módulos especializados para la gestión de atletas, entrenadores, gimnasios, competencias, inscripciones y pagos. La solución busca optimizar los procesos administrativos, garantizar la integridad de los datos y ofrecer una experiencia moderna tanto para administradores como para entrenadores y atletas.",
      systemFlow:
        "Los usuarios acceden al sistema mediante autenticación con JWT y, según su rol (Administrador, Entrenador o Atleta), obtienen acceso únicamente a las funcionalidades autorizadas. Los administradores gestionan usuarios, gimnasios, competiciones y configuraciones generales. Los entrenadores administran la información de su gimnasio, registran atletas, supervisan pagos y consultan el historial de sus deportistas. Los atletas pueden gestionar su perfil y registrar pagos. Durante la organización de competencias, el sistema permite definir divisiones, registrar participantes, validar información y exportar listados de atletas por gimnasio. Todas las operaciones son validadas antes de almacenarse en PostgreSQL, manteniendo la consistencia de los datos mediante Prisma y una arquitectura modular basada en NestJS, mientras que el cliente React consume la API mediante Axios y TanStack Query para mantener la información sincronizada.",
      result:
        "El proyecto dio como resultado una plataforma completa para la gestión administrativa de gimnasios de kickboxing, integrando en una única solución procesos que anteriormente requerían múltiples herramientas. La aplicación incorpora autenticación segura mediante JWT, autorización basada en roles, validaciones tanto en cliente como en servidor, paginación, eliminación lógica de registros, documentación automática con Swagger, exportación de datos a Excel y una arquitectura escalable basada en módulos. Gracias a la separación entre frontend y backend, el uso de tecnologías modernas y buenas prácticas de desarrollo, el sistema facilita futuras ampliaciones y proporciona una base sólida para la digitalización de organizaciones deportivas.",
    },
  },
  {
    id: "dr-logistics-ca",
    image: "/projects/drlogistcsca.jpeg",
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "Express",
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "JWT",
      "Docker",
      "React Flow",
      "Zod",
    ],
    live: "",
    code: "https://github.com/Jesus24-Dev/proyecto-p3-mvc-seccion1-grupo-e10",
    en: {
      title: "Dr Logistics CA – Courier Logistics Management",
      description:
        "Web platform for courier company logistics management, allowing administrators to manage users, agencies, shipments, packages, contacts and automations through a modern architecture based on React, Express, Prisma and PostgreSQL.",
      problemContext:
        "Logistics and courier companies handle large volumes of information daily related to clients, agencies, packages and shipments. When these processes are managed through independent tools or manual records, the probability of errors, inconsistencies and operational delays increases. Additionally, managing multiple branches requires controlling permissions, maintaining centralized information and offering tools that allow real-time operational status visualization. The project was born to offer an integral solution that concentrates these processes in a single administrative platform.",
      objective:
        "Develop a web system to centralize the administrative operation of a courier company, integrating modules for authentication, user management, agencies, contacts, shipments, packages and sub-accounts. The platform incorporates metrics dashboards, role-based access control, visual automation management and a layered architecture (MVC) that facilitates maintenance, scalability and the incorporation of new functionalities.",
      systemFlow:
        "Administrators access the system through JWT authentication and manage the logistics network from a centralized dashboard. Through the dashboard they can view general metrics and manage users, agencies, contacts, shipments and packages. Each shipment records its complete life cycle, while packages automatically generate unique tracking codes and can be associated with specific orders. Agencies function as independent sub-accounts with their own appearance configuration and internal members. Additionally, the system incorporates a visual automation editor that allows designing workflows with triggers, conditions, webhooks and actions, storing the configuration for future executions.",
      result:
        "The project resulted in a complete administrative platform for courier company logistics management, developed under a layered architecture using Express, Prisma and PostgreSQL on the backend, together with React and Vite on the frontend. JWT authentication, role-based access control, dashboard with indicators, CRUDs for the main business modules, multi-agency support, automatic tracking code generation, visual automation management and Docker deployment were implemented. The modular architecture facilitates system evolution and constitutes a solid foundation for future integrations with external services and automation engines.",
    },
    es: {
      title: "Dr Logistics CA – Gestión Logística Courier",
      description:
        "Plataforma web para la gestión logística de empresas courier, permitiendo administrar usuarios, agencias, envíos, paquetes, contactos y automatizaciones mediante una arquitectura moderna basada en React, Express, Prisma y PostgreSQL.",
      problemContext:
        "Las empresas de logística y encomiendas manejan diariamente grandes volúmenes de información relacionados con clientes, agencias, paquetes y envíos. Cuando estos procesos se administran mediante herramientas independientes o registros manuales, aumenta la probabilidad de errores, inconsistencias y retrasos operativos. Además, la administración de múltiples sucursales requiere controlar permisos, mantener información centralizada y ofrecer herramientas que permitan visualizar el estado de la operación en tiempo real. El proyecto nace para ofrecer una solución integral que concentre estos procesos en una única plataforma administrativa.",
      objective:
        "Desarrollar un sistema web para centralizar la operación administrativa de una empresa courier, integrando módulos de autenticación, gestión de usuarios, agencias, contactos, envíos, paquetes y subcuentas. La plataforma incorpora paneles de métricas, control de acceso mediante roles, gestión visual de automatizaciones y una arquitectura basada en capas (MVC) que facilita el mantenimiento, la escalabilidad y la incorporación de nuevas funcionalidades.",
      systemFlow:
        "Los administradores acceden al sistema mediante autenticación con JWT y administran la red logística desde un panel centralizado. A través del dashboard pueden consultar métricas generales y gestionar usuarios, agencias, contactos, envíos y paquetes. Cada envío registra su ciclo de vida completo, mientras que los paquetes generan automáticamente códigos de rastreo únicos y pueden asociarse a órdenes específicas. Las agencias funcionan como subcuentas independientes con configuración propia de apariencia y miembros internos. Además, el sistema incorpora un editor visual de automatizaciones que permite diseñar flujos de trabajo con disparadores, condiciones, webhooks y acciones, almacenando la configuración para futuras ejecuciones.",
      result:
        "El proyecto dio como resultado una plataforma administrativa completa para la gestión logística de empresas courier, desarrollada bajo una arquitectura por capas utilizando Express, Prisma y PostgreSQL en el backend, junto con React y Vite en el frontend. Se implementaron autenticación mediante JWT, control de acceso por roles, dashboard con indicadores, CRUDs para los principales módulos del negocio, soporte para múltiples agencias, generación automática de códigos de rastreo, gestión visual de automatizaciones y despliegue mediante Docker. La arquitectura modular facilita la evolución del sistema y constituye una base sólida para futuras integraciones con servicios externos y motores de automatización.",
    },
  },
  {
    id: "medical-appointments-manager",
    image: "/projects/medical.webp",
    tech: [
      "Java",
      "Spring Boot",
      "Spring MVC",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "MySQL",
      "Thymeleaf",
      "Tailwind CSS",
    ],
    live: "",
    code: "https://github.com/Jesus24-Dev/SpringBoot-Medical-Appointments-Manager",
    en: {
      title: "Medical Appointments Manager",
      description:
        "Web application for managing medical appointments that allows patients to register, browse available specialists and manage their consultations through a solution developed with Spring Boot and MySQL.",
      problemContext:
        "Manual administration of medical appointments can generate schedule conflicts, duplicate reservations and difficulties for patients to consult or manage their upcoming appointments. Both medical centers and patients need a platform that allows organizing specialist availability, controlling reservations and offering secure access to each user's information.",
      objective:
        "Develop a web application that allows managing the complete medical reservation process, incorporating user authentication, specialist management, appointment scheduling and cancellation, as well as validations that guarantee schedule availability and integrity of stored information.",
      systemFlow:
        "Patients create an account and log in through Spring Security to access the system functionalities. Once authenticated, they can browse the list of doctors, filter by specialty and select a professional along with an available date and time to schedule an appointment. The system automatically validates schedule availability and prevents duplicate reservations. From their personal dashboard, users can view their complete appointment history and cancel only those appointments whose date has not yet passed.",
      result:
        "The project resulted in a functional application for medical appointment management developed with Spring Boot following a modular architecture. Secure authentication was implemented, role-based access control, data persistence with JPA and Hibernate, business validations to avoid schedule conflicts and a responsive web interface built with Thymeleaf and Tailwind CSS. The application demonstrates the use of best practices in enterprise web application development within the Spring ecosystem.",
    },
    es: {
      title: "Medical Appointments Manager",
      description:
        "Aplicación web para la gestión de citas médicas que permite a pacientes registrarse, consultar especialistas disponibles y administrar sus consultas mediante una solución desarrollada con Spring Boot y MySQL.",
      problemContext:
        "La administración manual de citas médicas puede generar conflictos de horarios, duplicidad de reservas y dificultades para que los pacientes consulten o gestionen sus próximas consultas. Tanto los centros médicos como los pacientes necesitan una plataforma que permita organizar la disponibilidad de los especialistas, controlar las reservas y ofrecer acceso seguro a la información de cada usuario.",
      objective:
        "Desarrollar una aplicación web que permita gestionar el proceso completo de reservas médicas, incorporando autenticación de usuarios, administración de especialistas, programación y cancelación de citas, así como validaciones que garanticen la disponibilidad de horarios y la integridad de la información almacenada.",
      systemFlow:
        "Los pacientes crean una cuenta e inician sesión mediante Spring Security para acceder a las funcionalidades del sistema. Una vez autenticados, pueden consultar el listado de médicos, filtrar por especialidad y seleccionar un profesional junto con una fecha y hora disponibles para agendar una cita. El sistema valida automáticamente la disponibilidad del horario y evita reservas duplicadas. Desde su panel personal, los usuarios pueden consultar el historial completo de citas y cancelar únicamente aquellas consultas cuya fecha aún no haya transcurrido.",
      result:
        "El proyecto dio como resultado una aplicación funcional para la gestión de citas médicas desarrollada con Spring Boot siguiendo una arquitectura modular. Se implementó autenticación segura, control de acceso mediante roles, persistencia de datos con JPA e Hibernate, validaciones de negocio para evitar conflictos de agenda y una interfaz web responsive construida con Thymeleaf y Tailwind CSS. La aplicación demuestra el uso de buenas prácticas en el desarrollo de aplicaciones web empresariales dentro del ecosistema Spring.",
    },
  },
  {
    id: "secure-focus-tracker-automation",
    image: "/projects/focus-automation-workflow.png",
    tech: [
      "n8n",
      "JavaScript",
      "Node.js",
      "Express",
      "HMAC",
      "Docker",
      "PostgreSQL",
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
        "Distributed systems require an integration layer capable of coordinating requests between multiple services securely and reliably. When communication is done directly between applications, it becomes difficult to validate data, guarantee request authenticity, handle transient errors and maintain traceability over each execution. An automation was needed to centralize these processes and provide monitoring, fault recovery and event logging mechanisms.",
      objective:
        "Develop an n8n workflow responsible for validating incoming requests, normalizing received information, generating HMAC cryptographic signatures through a specialized service, securely communicating different APIs and automatically recording both successful executions and errors produced during the flow.",
      systemFlow:
        "The workflow begins by receiving requests through a Webhook. Each request is validated to verify it contains the required information before being normalized to a standard format. Subsequently, the flow sends the data to a service responsible for generating an HMAC signature used to authenticate communication with the target API. If a temporary failure occurs during this process, the workflow applies a retry policy before logging the error. Once the signature is obtained, the request is sent to the corresponding API including the authentication header. Finally, the execution is recorded in Notion, notifications are sent via Slack and an Error Trigger catches any unhandled exception to facilitate monitoring and debugging.",
      result:
        "The workflow provides a secure and resilient integration layer for inter-service communication, reducing manual intervention and increasing reliability of automated operations. The incorporation of validations, HMAC signatures, automatic retries, centralized logging, notifications and global error handling improves system observability and facilitates maintenance of event-driven architectures and integrations between multiple applications.",
    },
    es: {
      title: "Secure API Automation Pipeline",
      description:
        "Workflow desarrollado con n8n para orquestar solicitudes entre servicios mediante validación, generación de firmas HMAC, reintentos automáticos y monitoreo centralizado de las ejecuciones.",
      problemContext:
        "Los sistemas distribuidos requieren una capa de integración capaz de coordinar solicitudes entre múltiples servicios de forma segura y confiable. Cuando la comunicación se realiza directamente entre aplicaciones, resulta difícil validar datos, garantizar la autenticidad de las peticiones, manejar errores transitorios y mantener trazabilidad sobre cada ejecución. Era necesario implementar una automatización que centralizara estos procesos y proporcionara mecanismos de monitoreo, recuperación ante fallos y registro de eventos.",
      objective:
        "Desarrollar un workflow en n8n encargado de validar solicitudes entrantes, normalizar la información recibida, generar firmas criptográficas HMAC mediante un servicio especializado, comunicar de forma segura diferentes APIs y registrar automáticamente tanto las ejecuciones exitosas como los errores producidos durante el flujo.",
      systemFlow:
        "El workflow comienza recibiendo solicitudes mediante un Webhook. Cada petición es validada para comprobar que contiene la información requerida antes de ser normalizada a un formato estándar. Posteriormente, el flujo envía los datos a un servicio encargado de generar una firma HMAC utilizada para autenticar la comunicación con la API de destino. Si ocurre un fallo temporal durante este proceso, el workflow aplica una política de reintentos antes de registrar el error. Una vez obtenida la firma, la solicitud es enviada a la API correspondiente incluyendo el encabezado de autenticación. Finalmente, la ejecución se registra en Notion, se envían notificaciones mediante Slack y un Error Trigger captura cualquier excepción no controlada para facilitar el monitoreo y la depuración.",
      result:
        "El workflow proporciona una capa de integración segura y resiliente para la comunicación entre servicios, reduciendo la intervención manual y aumentando la confiabilidad de las operaciones automatizadas. La incorporación de validaciones, firmas HMAC, reintentos automáticos, registros centralizados, notificaciones y manejo global de errores mejora la observabilidad del sistema y facilita el mantenimiento de arquitecturas basadas en eventos e integraciones entre múltiples aplicaciones.",
    },
  },
]
