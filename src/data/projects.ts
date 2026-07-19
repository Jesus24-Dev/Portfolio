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
]
