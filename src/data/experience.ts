// Generado por 12_PORTFOLIO_WEB/sincronizar_portfolio.py desde
// 05_CV/00_fuente_maestra/banco_canonico.yaml. No editar a mano.
import type { I18nText, I18nList } from '../i18n/utils';

export interface Experience {
  company: string;
  /** Logo/escudo de la empresa (ruta en /public). */
  logo?: string;
  role: I18nText;
  /** Periodo legible; usa null en "to" para indicar "actualidad". */
  period: { from: string; to: string | null };
  location: I18nText;
  summary: I18nText;
  highlights: I18nList;
  tags: string[];
  /** Enlace externo relevante (p.ej. catálogo público). */
  link?: { label: string; href: string };
}

export const experiences: Experience[] = [
  {
    company: 'Atida Mifarma',
    logo: '/img/companies/atida-mifarma.svg',
    role: { es: 'Ingeniero de Datos', en: 'Data Engineer' },
    period: { from: '2026-12', to: null },
    location: { es: 'Albacete, España', en: 'Albacete, Spain' },
    summary: { es: 'Trabajo con el equipo europeo de datos para apoyar las decisiones de negocio en varios mercados.', en: 'I work with the European data team to support business decisions across markets.' },
    highlights: {
      es: [
        'Mantengo pipelines en Apache Airflow para que finanzas, operaciones y marketing dispongan de datos para sus análisis.',
        'Colaboro en el modelado de tablas y vistas en BigQuery para que los equipos europeos calculen sus indicadores con definiciones comunes.',
        'Preparo conjuntos de datos para que los equipos comerciales exploren ventas e indicadores de negocio en Apache Superset.',
        'Especifico contratos de datos para que los equipos de análisis y los agentes de IA puedan interpretar los mismos datos.',
        'Integro herramientas MCP para dar acceso a los datos y preparo pruebas para evaluar las respuestas de los agentes de IA.',
      ],
      en: [
        'Orchestrate data pipelines in Apache Airflow to supply finance, operations and marketing teams with data for analysis.',
        'Model tables and views in BigQuery with colleagues across Europe so teams calculate business metrics using shared definitions.',
        'Prepare datasets for commercial teams to explore sales figures and business metrics in Apache Superset.',
        'Specify data contracts so analysts and AI agents can interpret shared datasets consistently across markets.',
        'Integrate MCP tools for data access and develop evaluations to check how AI agents respond to business questions.',
      ],
    },
    tags: ['Apache Airflow', 'BigQuery', 'Apache Superset', 'MCP'],
  },
  {
    company: 'Tragsatec',
    logo: '/img/companies/tragsatec.jpg',
    role: { es: 'Ingeniero de Datos · ImpulsaDATA', en: 'Data Engineer · ImpulsaDATA' },
    period: { from: '2025-10', to: '2026-12' },
    location: { es: 'Albacete, España', en: 'Albacete, Spain' },
    summary: { es: 'Trabajé en el proyecto ImpulsaDATA / Gestión de la Demanda del Dato Público para la Dirección General del Dato. Mi trabajo se centró en integrar, transformar, validar y publicar la información de los catálogos de datos de 22 ministerios y organismos públicos.', en: 'I worked on the ImpulsaDATA project (public data demand management) for the Spanish Data Directorate. My work focused on integrating, transforming, validating and publishing the data catalog information of 22 Spanish ministries and public bodies.' },
    highlights: {
      es: [
        'Construí y mantuve pipelines ETL en Python y SQL que recogen, validan y publican a diario o cada semana los catálogos de ImpulsaDATA, un programa que suma 5.771 conjuntos de datos abiertos.',
        'Diseñé transformaciones, agregaciones y vistas en PostgreSQL y Oracle listas para consulta y publicación.',
        'Evolucioné con el equipo el modelo relacional de metadatos cuidando la integridad en cada cambio.',
        'Automaticé los controles que validan cada conjunto de datos contra el estándar europeo de datos abiertos, para que ningún error llegue a los catálogos oficiales de 22 organismos.',
        'Elaboré con el equipo informes de conformidad por catálogo y conjunto de datos que señalan el dato responsable de cada incumplimiento y permiten cerrarlo de forma trazable.',
        'Adapté y extendí CKAN, la plataforma de datos abiertos del proyecto, con un perfil común DCAT-AP-ES para los 22 organismos, recolección automática de catálogos (harvesting) y datos geoespaciales.',
        'Implementé paginación RDF con Hydra y validé en laboratorio la recolección con datos.gob.es.',
        'Administré OpenMetadata, la plataforma de catálogo y gobierno del dato, en pruebas, la usé en producción y la integré por API con el proceso de conversión de metadatos.',
        'Operé los entornos de desarrollo, pruebas, preproducción y producción con Docker, Podman, Git y SSH.',
        'Desplegué CKAN en varias versiones con PostgreSQL, Redis, Solr y nginx como proxy inverso, para que cada organismo acceda a su catálogo bajo su propio dominio.',
        'Dentro del proyecto AgoraData lideré el desarrollo de la interfaz web para que la oficina del dato configure, programe y supervise el Conversor de Metadatos.',
        'Definí indicadores de gobernanza y calidad para detectar metadatos incompletos del catálogo.',
        'Resolví observaciones del cliente sobre la interfaz con una revisión funcional, cambios trazables y pruebas de los casos corregidos.',
        'Verifiqué la instalación desde cero y documenté el despliegue para que otros equipos puedan repetirlo en su entorno.',
        'Reforcé con el equipo la seguridad de CKAN (actualizaciones, cifrado TLS, cabeceras y cookies) y verifiqué cada corrección con pruebas antes de cerrarla.',
        'Acompañé a perfiles en prácticas y junior y convertí el conocimiento del equipo en guías reutilizables.',
        'Dirigí agentes de IA con criterios de aceptación, revisión de código y pruebas, y documenté las correcciones para reutilizarlas.',
      ],
      en: [
        'Built and maintained Python and SQL ETL pipelines that collect, validate and publish ImpulsaDATA catalogs daily or weekly, in a program that has released 5,771 open datasets.',
        'Designed PostgreSQL and Oracle transformations, aggregations and views ready to be queried and published.',
        'Evolved the relational metadata model with the team, protecting data integrity in every schema change.',
        'Automated the checks that validate every dataset against the European open data standard, keeping errors out of the official catalogs of 22 public bodies.',
        'Produced conformity reports with the team per catalog and dataset, pinpointing the data responsible for each breach so it can be closed traceably.',
        'Adapted and extended CKAN, the project\'s open data platform, with a shared DCAT-AP-ES profile for all 22 public bodies, automated catalog harvesting and geospatial data support.',
        'Paginated RDF with Hydra and verified harvesting with datos.gob.es in a lab.',
        'Administered OpenMetadata, the data catalog and governance platform, in the test environment, used it in production and integrated it through its API with the metadata conversion process.',
        'Ran development, test, pre-production and production environments with Docker, Podman, Git and SSH.',
        'Deployed CKAN in several versions with PostgreSQL, Redis, Solr and nginx as reverse proxy, so each public body reaches its catalog under its own domain.',
        'Within the AgoraData project, led development of the web interface that lets the data office configure, schedule and monitor metadata conversion jobs.',
        'Defined governance and quality indicators to identify gaps in public catalog metadata.',
        'Addressed client feedback on the interface through functional review, traceable changes and testing of the corrected workflows.',
        'Verified installation from scratch and documented deployment so other teams can reproduce it in their own environments.',
        'Hardened CKAN security with the team (upgrades, TLS encryption, headers and cookies) and verified every fix with tests before closing it.',
        'Mentored interns and junior colleagues and turned team knowledge into reusable guides.',
        'Guided AI coding agents with acceptance criteria, code review and tests, and documented corrections for future work.',
      ],
    },
    tags: ['Python', 'SQL', 'PostgreSQL', 'Oracle', 'CKAN', 'OpenMetadata', 'DCAT-AP-ES', 'SHACL', 'Docker/Podman', 'Java', 'Spring Boot', 'Vaadin'],
    link: { label: 'datos.gob.es', href: 'https://datos.gob.es/es/catalogo/conjuntos-datos' },
  },
  {
    company: 'Tragsatec',
    logo: '/img/companies/tragsatec.jpg',
    role: { es: 'Ingeniero de Datos (Prácticas) · ImpulsaDATA', en: 'Data Engineer (Internship) · ImpulsaDATA' },
    period: { from: '2025-06', to: '2025-09' },
    location: { es: 'Albacete, España', en: 'Albacete, Spain' },
    summary: { es: 'Primera etapa en ImpulsaDATA, centrada en diseñar y desarrollar la primera versión de la herramienta de conversión de metadatos del proyecto.', en: 'First stage at ImpulsaDATA, focused on designing and building the first version of the project\'s metadata conversion tool.' },
    highlights: {
      es: [
        'Desarrollé la primera versión de la herramienta de conversión de metadatos del proyecto, un ETL en Python que publica automáticamente en CKAN datos públicos que antes no estaban disponibles en abierto.',
        'Añadí configuración externa, registros de ejecución y documentación para facilitar su mantenimiento.',
      ],
      en: [
        'Developed the first version of the project\'s metadata conversion tool, a Python ETL that automatically publishes in CKAN public data that was not previously available as open data.',
        'Added external configuration, execution logs and documentation so the team could maintain the tool.',
      ],
    },
    tags: ['Python', 'ETL', 'JSON-LD', 'RDF', 'SHACL', 'CKAN', 'Docker', 'GitLab'],
    link: { label: 'datos.gob.es', href: 'https://datos.gob.es/es/catalogo/conjuntos-datos' },
  },
  {
    company: 'La Fábrica del Tiempo',
    logo: '/img/companies/lafabrica.png',
    role: { es: 'Ingeniero de Datos y Automatización (Prácticas)', en: 'Data & Automation Engineer (Internship)' },
    period: { from: '2024-02', to: '2024-08' },
    location: { es: 'Albacete, España', en: 'Albacete, Spain' },
    summary: { es: 'Integración de datos y automatización de procesos con Power Platform y Microsoft 365 en una empresa de consultoría y productividad.', en: 'Data integration and process automation with Power Platform and Microsoft 365 at a consulting and productivity company.' },
    highlights: {
      es: [
        'Implanté con Power Apps una aplicación interna que centraliza procesos y datos para al menos 10 personas.',
        'Mejoré más de un 25 % la eficiencia de la gestión de clientes potenciales, notificaciones y aprobaciones al automatizarla con Power Automate sobre SharePoint, el CRM y Microsoft 365.',
        'Organicé la documentación en SharePoint y la conecté con el CRM para dar al equipo una base ordenada.',
        'Formé al equipo en las nuevas herramientas y preparé contenido técnico para facilitar su adopción.',
      ],
      en: [
        'Delivered an internal Power Apps application that centralizes processes and information for 10+ people.',
        'Improved the efficiency of lead management, notifications and approvals by more than 25%, automating them with Power Automate across SharePoint, the CRM and Microsoft 365.',
        'Organized documentation in SharePoint and connected it to the CRM, giving the team an orderly base.',
        'Trained the team on the new tools and prepared technical content to support their adoption.',
      ],
    },
    tags: ['Power Apps', 'Power Automate', 'SharePoint', 'Microsoft 365', 'CRM'],
  },
  {
    company: 'Ayuntamiento de Alcázar de San Juan',
    logo: '/img/companies/alcazar.svg',
    role: { es: 'Técnico Informático (Prácticas)', en: 'IT Technician (Internship)' },
    period: { from: '2019-03', to: '2019-06' },
    location: { es: 'Alcázar de San Juan, España', en: 'Alcázar de San Juan, Spain' },
    summary: { es: 'Soporte técnico y mantenimiento informático en un entorno de administración pública.', en: 'Technical support and IT maintenance in a public administration setting.' },
    highlights: {
      es: [
        'Di soporte técnico a los usuarios municipales y resolví incidencias de hardware, software y red en un entorno de administración pública.',
        'Mantuve equipos e infraestructura básica, apoyé la administración de sistemas y documenté las incidencias para agilizar su seguimiento.',
      ],
      en: [
        'Provided technical support to municipal staff and resolved hardware, software and network incidents in a public administration setting.',
        'Maintained equipment and basic infrastructure, supported systems administration and documented incidents to speed up their follow-up.',
      ],
    },
    tags: ['Soporte IT', 'Sistemas', 'Redes'],
  },
];
