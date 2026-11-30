import type { I18nText } from '../i18n/utils';

export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'email' | 'external';
}

export interface SiteProfile {
  name: string;
  /** Titular profesional corto, mostrado bajo el nombre. */
  role: I18nText;
  /** Una frase de posicionamiento (hero). */
  tagline: I18nText;
  /** Párrafo(s) de perfil para la sección "Sobre mí". */
  about: I18nText[];
  location: I18nText;
  email: string;
  socials: SocialLink[];
  /** CV por idioma (rutas dentro de /public). */
  cv: { es: string; en: string };
}

export const profile: SiteProfile = {
  name: 'Alonso Marcos Muñoz',
  role: {
    es: 'Data Engineer · Pipelines, modelado y plataformas',
    en: 'Data Engineer · Pipelines, data modeling & platforms',
  },
  tagline: {
    es: 'Construyo pipelines, modelos y plataformas de datos con Python y SQL. Aporto experiencia profesional en metadatos públicos y proyectos aplicados con Databricks, Spark, Airflow, Kafka y AWS.',
    en: 'I build data pipelines, models and platforms with Python and SQL. I bring professional public-metadata experience and applied projects with Databricks, Spark, Airflow, Kafka and AWS.',
  },
  about: [
    {
      es: 'Soy Ingeniero de Datos en Atida Mifarma. En Tragsatec trabajé en el proyecto ImpulsaDATA para la Dirección General del Dato. Construí y operé pipelines ETL con Python y SQL que integran, validan y publican la información de los catálogos de datos de 22 ministerios y organismos públicos.',
      en: 'I am a Data Engineer at Atida Mifarma. At Tragsatec I worked on the ImpulsaDATA project for the Spanish Data Directorate. I built and ran Python and SQL ETL pipelines that integrate, validate and publish the data catalog information of 22 Spanish ministries and public bodies.',
    },
    {
      es: 'Cubrí el ciclo completo: modelar y transformar datos en PostgreSQL y Oracle, automatizar controles de calidad y desplegar en desarrollo, pruebas y producción. Dentro del proyecto AgoraData lideré el desarrollo de la interfaz web que permite a la oficina del dato configurar, programar y supervisar el Conversor de Metadatos. Trabajé con Java, Spring Boot, Vaadin y PostgreSQL.',
      en: 'I covered the full cycle: modeling and transforming data in PostgreSQL and Oracle, automating quality checks and deploying to development, test and production. Within the AgoraData project, I led development of the web interface that lets the data office configure, schedule and monitor metadata conversion jobs. I worked with Java, Spring Boot, Vaadin and PostgreSQL.',
    },
    {
      es: 'El Máster en Big Data y Computación en la Nube me ha dado práctica con Databricks, Spark, Kafka, Airflow y AWS, y la certificación CAPM, método para planificar alcance, riesgos y entregas. Con Codex y Claude Code trabajo a partir de criterios de aceptación, reviso el código, compruebo los cambios con pruebas y documento las correcciones que puedo reutilizar.',
      en: 'My MSc in Big Data and Cloud Computing gave me hands-on practice with Databricks, Spark, Kafka, Airflow and AWS, and the CAPM certification a structured method to plan scope, risks and deliveries. With Codex and Claude Code I start from acceptance criteria, review code, verify changes with tests and document corrections I can reuse.',
    },
    {
      es: 'En Sistemas y servicios en la nube implementé prácticas de EC2, VPC, balanceo ALB y Auto Scaling con Terraform. Desarrollé el código de DAMN-TEAMSSN para recoger logs en S3, analizarlos con Lambda y activar alertas SNS y observabilidad CloudWatch. Proyecto: https://github.com/alonsomarcosm99/DAMN-TEAMSSN',
      en: 'In Cloud Systems and Services I implemented EC2, VPC, ALB load balancing and Auto Scaling labs with Terraform. I developed the DAMN-TEAMSSN code to collect logs in S3, analyze them with Lambda and enable SNS alerts and CloudWatch observability. Project: https://github.com/alonsomarcosm99/DAMN-TEAMSSN',
    },
    {
      es: 'En Arquitectura de Sistemas Big Data configuré tres máquinas Ubuntu con Vagrant y Ansible, automatizando la instalación y configuración de Mosquitto y verificando la comunicación MQTT. Es una práctica propia del máster que complementa mi experiencia profesional en operación y despliegues.',
      en: 'In Big Data Systems Architecture I configured three Ubuntu machines with Vagrant and Ansible, automating Mosquitto installation and configuration and verifying MQTT communication. This hands-on MSc lab complements my professional experience in operations and deployments.',
    },
  ],
  location: { es: 'Albacete, España', en: 'Albacete, Spain' },
  email: 'alonsomarcosm99@gmail.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com/alonsomarcosm99', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alonsomarcosm99/', icon: 'linkedin' },
    { label: 'Timeline CV · Manfred', href: 'https://www.getmanfred.com/perfil/735337eb-0689-4fa6-8776-0dc0784bfb27', icon: 'external' },
    { label: 'Perfil profesional · Tecnoempleo', href: 'https://www.tecnoempleo.com/alonso-marcos-munoz.mpt', icon: 'external' },
    { label: 'Email', href: 'mailto:alonsomarcosm99@gmail.com', icon: 'email' },
  ],
  cv: {
    es: '/cv/CV_Alonso_Marcos_Muñoz_ES.pdf',
    en: '/cv/CV_Alonso_Marcos_Muñoz_EN.pdf',
  },
};

/** Secciones navegables del home (ancla -> etiqueta i18n). */
export const navSections = [
  { id: 'about', key: 'nav.about', icon: 'lucide:user-round' },
  { id: 'experience', key: 'nav.experience', icon: 'lucide:briefcase' },
  { id: 'projects', key: 'nav.projects', icon: 'lucide:layers' },
  { id: 'skills', key: 'nav.skills', icon: 'lucide:code-xml' },
  { id: 'education', key: 'nav.education', icon: 'lucide:graduation-cap' },
  { id: 'contact', key: 'nav.contact', icon: 'lucide:mail' },
] as const;
