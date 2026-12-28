import { localized, type Localized } from '../i18n/types';

export interface CvLink {
  label: Localized<string>;
  url: string;
}

export interface CvProfile {
  name: string;
  role: Localized<string>;
  summary: Localized<string>;
}

export interface CvExperienceRole {
  company: string;
  position: Localized<string>;
  /** ISO year-month start, kept for sorting and structured markup. */
  start: string;
  /** ISO year-month end. */
  end: string;
  period: Localized<string>;
  highlights: Localized<readonly string[]>;
  stack: readonly string[];
}

export interface CvEducationItem {
  institution: string;
  degree: Localized<string>;
  period: Localized<string>;
  thesis: Localized<string>;
}

export interface CvCertification {
  name: Localized<string>;
  issuer: string;
  year: string;
}

export interface CvSkillGroup {
  id: string;
  label: Localized<string>;
  items: Localized<readonly string[]>;
}

export interface CvLanguage {
  name: Localized<string>;
  level: Localized<string>;
}

export interface CvSelectedProject {
  id: string;
  title: string;
  description: Localized<string>;
  stack: readonly string[];
  link?: CvLink;
}

export const CV_PROFILE: CvProfile = {
  name: 'Brallan Hernandez',
  role: localized(
    'Systems Engineer · Full-Stack Developer',
    'Ingeniero de Sistemas · Desarrollador Full-Stack',
  ),
  summary: localized(
    'Systems engineer and full-stack developer with 3+ years shipping production software end to end: Angular interfaces, NestJS APIs, PostgreSQL schemas and Kotlin/Compose Android apps. Led the migration of a legacy platform to a decoupled architecture, cutting load times by 50%.',
    'Ingeniero de sistemas y desarrollador full-stack con más de 3 años desarrollando software en producción de punta a punta: interfaces Angular, APIs NestJS, esquemas PostgreSQL y apps Android en Kotlin/Compose. Lideré la migración de una plataforma legacy a una arquitectura desacoplada, reduciendo los tiempos de carga en un 50 %.',
  ),
};

export const CV_EXPERIENCE: readonly CvExperienceRole[] = [
  {
    company: 'WittyPlus',
    position: localized('Software Developer', 'Desarrollador de Software'),
    start: '2025-07',
    end: '2026-12',
    period: localized('Jul 2025 – Dec 2026', 'jul 2025 – dic 2026'),
    highlights: localized(
      [
        'Built micro-frontend applications with Angular integrated with REST APIs.',
        'Created a reusable UI component library with Angular and DaisyUI to improve consistency and delivery speed.',
        'Contributed to Carpii, an AI-assisted furniture workspace with a Next.js editor, chat and 3D viewer, and a TypeScript conversational agent.',
        'Applied Angular best practices and performance optimizations, collaborating through code reviews and sprint planning.',
      ],
      [
        'Desarrollé aplicaciones micro-frontend con Angular integradas con APIs REST.',
        'Creé una librería reutilizable de componentes UI con Angular y DaisyUI para mejorar la consistencia y la velocidad de entrega.',
        'Contribuí a Carpii, un espacio de trabajo de mobiliario asistido por IA con editor, chat y visor 3D en Next.js, y un agente conversacional en TypeScript.',
        'Apliqué buenas prácticas y optimizaciones de rendimiento en Angular, colaborando mediante revisiones de código y planificación de sprints.',
      ],
    ),
    stack: ['Angular', 'TypeScript', 'DaisyUI', 'REST APIs', 'Next.js'],
  },
  {
    company: 'Independent',
    position: localized('Freelance Developer', 'Desarrollador Freelance'),
    start: '2024-08',
    end: '2025-07',
    period: localized('Aug 2024 – Jul 2025', 'ago 2024 – jul 2025'),
    highlights: localized(
      [
        'Built Caffy, an Android app with Ionic and Angular backed by NestJS.',
        'Applied architecture patterns that improved performance, network usage and session security.',
        'Designed the brand and UI/UX: logos, themes and interaction details.',
      ],
      [
        'Desarrollé Caffy, una app Android con Ionic y Angular respaldada por NestJS.',
        'Apliqué patrones de arquitectura que mejoraron el rendimiento, el uso de red y la seguridad de sesión.',
        'Diseñé la marca y la UI/UX: logos, temas y detalles de interacción.',
      ],
    ),
    stack: ['Ionic', 'Angular', 'NestJS', 'Android'],
  },
  {
    company: 'WebCloster S.A.S.',
    position: localized('Full-Stack Developer', 'Desarrollador Full-Stack'),
    start: '2023-03',
    end: '2024-08',
    period: localized('Mar 2023 – Aug 2024', 'mar 2023 – ago 2024'),
    highlights: localized(
      [
        'Led the migration of Invessoft to a decoupled Angular + NestJS architecture, cutting load times by 50%.',
        'Led the frontend team and improved UI/UX by over 40%.',
        'Scaled permissions and roles, and reduced technical debt by over 65%.',
        'Supported the MySQL to PostgreSQL migration: normalization and schema design.',
        'Provisioned and deployed on a VPS: domains, subdomains, Nginx and PM2.',
        'Built a certificate-generation API for research events.',
      ],
      [
        'Lideré la migración de Invessoft a una arquitectura desacoplada Angular + NestJS, reduciendo los tiempos de carga en un 50 %.',
        'Lideré el equipo frontend y mejoré la UI/UX en más del 40 %.',
        'Escalé permisos y roles, y reduje la deuda técnica en más del 65 %.',
        'Apoyé la migración de MySQL a PostgreSQL: normalización y diseño de esquemas.',
        'Aprovisioné y desplegué en un VPS: dominios, subdominios, Nginx y PM2.',
        'Desarrollé una API de generación de certificados para eventos de investigación.',
      ],
    ),
    stack: ['Angular', 'NestJS', 'PostgreSQL', 'MySQL', 'Nginx', 'PM2'],
  },
  {
    company: 'Lt-Automation',
    position: localized('Freelance Developer', 'Desarrollador Freelance'),
    start: '2020-04',
    end: '2020-06',
    period: localized('Apr 2020 – Jun 2020', 'abr 2020 – jun 2020'),
    highlights: localized(
      [
        'Rebuilt the landing page, improving accessibility and UX by about 80% per client specs.',
        'Modernized HTML5/CSS3, replacing deprecated elements (about 35%).',
        'Added responsive layouts for mobile, tablet and desktop.',
      ],
      [
        'Reconstruí la landing page, mejorando la accesibilidad y la UX en cerca del 80 % según las especificaciones del cliente.',
        'Modernicé HTML5/CSS3, reemplazando elementos obsoletos (cerca del 35 %).',
        'Agregué diseños responsive para móvil, tablet y escritorio.',
      ],
    ),
    stack: ['HTML5', 'CSS3'],
  },
];

export const CV_EDUCATION: readonly CvEducationItem[] = [
  {
    institution: 'Universidad del Valle',
    degree: localized('Systems Engineering', 'Ingeniería de Sistemas'),
    period: localized('2017 – 2024', '2017 – 2024'),
    thesis: localized(
      'Degree thesis: migration and redesign of Invessoft to a decoupled architecture.',
      'Trabajo de grado: migración y rediseño de Invessoft a una arquitectura desacoplada.',
    ),
  },
];

export const CV_CERTIFICATIONS: readonly CvCertification[] = [
  {
    name: localized(
      'Agile Software Development',
      'Desarrollo de Software Ágil',
    ),
    issuer: 'University of Minnesota',
    year: '2020',
  },
];

export const CV_SKILLS: readonly CvSkillGroup[] = [
  {
    id: 'frontend',
    label: localized('Frontend', 'Frontend'),
    items: localized(
      [
        'Angular',
        'TypeScript',
        'JavaScript',
        'HTML5',
        'CSS3',
        'Sass',
        'Tailwind CSS',
        'DaisyUI',
        'Angular Material',
        'Bootstrap',
        'React',
        'Next.js',
        'Three.js',
      ],
      [
        'Angular',
        'TypeScript',
        'JavaScript',
        'HTML5',
        'CSS3',
        'Sass',
        'Tailwind CSS',
        'DaisyUI',
        'Angular Material',
        'Bootstrap',
        'React',
        'Next.js',
        'Three.js',
      ],
    ),
  },
  {
    id: 'backend',
    label: localized('Backend', 'Backend'),
    items: localized(
      [
        'NestJS',
        'Node.js',
        'Hono',
        'REST APIs',
        'Python',
        'Cloudflare Workers',
      ],
      [
        'NestJS',
        'Node.js',
        'Hono',
        'REST APIs',
        'Python',
        'Cloudflare Workers',
      ],
    ),
  },
  {
    id: 'mobile',
    label: localized('Mobile', 'Móvil'),
    items: localized(
      [
        'Kotlin',
        'Jetpack Compose',
        'Material 3 Expressive',
        'CameraX',
        'Room',
        'WorkManager',
        'Glance',
        'MapLibre',
        'Ionic',
      ],
      [
        'Kotlin',
        'Jetpack Compose',
        'Material 3 Expressive',
        'CameraX',
        'Room',
        'WorkManager',
        'Glance',
        'MapLibre',
        'Ionic',
      ],
    ),
  },
  {
    id: 'data',
    label: localized('Data', 'Datos'),
    items: localized(
      ['PostgreSQL', 'MySQL', 'SQLite', 'Cloudflare D1'],
      ['PostgreSQL', 'MySQL', 'SQLite', 'Cloudflare D1'],
    ),
  },
  {
    id: 'testing',
    label: localized('Testing', 'Pruebas'),
    items: localized(
      ['JUnit', 'Truth', 'Compose UI Test', 'instrumented tests'],
      ['JUnit', 'Truth', 'Compose UI Test', 'pruebas instrumentadas'],
    ),
  },
  {
    id: 'tooling',
    label: localized(
      'Tooling and Infrastructure',
      'Herramientas e infraestructura',
    ),
    items: localized(
      [
        'Git',
        'Linux',
        'Nginx',
        'PM2',
        'Cloudflare',
        'Figma',
        'LaTeX',
      ],
      [
        'Git',
        'Linux',
        'Nginx',
        'PM2',
        'Cloudflare',
        'Figma',
        'LaTeX',
      ],
    ),
  },
];

export const CV_LANGUAGES: readonly CvLanguage[] = [
  {
    name: localized('Spanish', 'Español'),
    level: localized('Native', 'Nativo'),
  },
  {
    name: localized('English', 'Inglés'),
    level: localized('Intermediate (B1)', 'Intermedio (B1)'),
  },
];

export const CV_SELECTED_PROJECTS: readonly CvSelectedProject[] = [
  {
    id: 'sprintaria',
    title: 'Sprintaria',
    description: localized(
      'Offline-first running and walking tracker with foreground GPS, offline city maps and GPX/Health Connect export. No accounts, no telemetry.',
      'App de running y caminatas offline-first con GPS en primer plano, mapas de ciudades sin conexión y exportación a GPX/Health Connect. Sin cuentas ni telemetría.',
    ),
    stack: ['Kotlin', 'Jetpack Compose', 'Room', 'PMTiles', 'GPX'],
  },
  {
    id: 'froggy-cam',
    title: 'Froggy Cam',
    description: localized(
      'Tamper-evident camera that seals each capture with Android Keystore attestation into a signed evidence chain, with a pure-JVM offline verifier CLI.',
      'Cámara a prueba de manipulación que sella cada captura con atestación de Android Keystore en una cadena de evidencia firmada, con un verificador CLI offline en JVM puro.',
    ),
    stack: ['Kotlin', 'CameraX', 'Android Keystore', 'MapLibre'],
  },
  {
    id: 'codigo-de-policia',
    title: 'Código de Policía',
    description: localized(
      'Offline reader for Ley 1801 de 2016: 249 articles with amendments marked in place, search, situation-based guidance, fines, favorites and widgets. No accounts, permissions or tracking.',
      'Lector sin conexión de la Ley 1801 de 2016: 249 artículos con las modificaciones marcadas en su lugar, búsqueda, orientación según la situación, multas, favoritos y widgets. Sin cuentas, permisos ni rastreo.',
    ),
    stack: ['Kotlin', 'Jetpack Compose', 'Glance'],
  },
  {
    id: 'codigo-de-transito',
    title: 'Código de Tránsito',
    description: localized(
      'Offline reader for Ley 769 de 2002: 179 articles verbatim with search, fine calculator and favorites, built from a verified content pipeline.',
      'Lector sin conexión de la Ley 769 de 2002: 179 artículos textuales con búsqueda, calculadora de multas y favoritos, construido con un pipeline de contenido verificado.',
    ),
    stack: ['Kotlin', 'Jetpack Compose', 'Content pipeline'],
  },
  {
    id: 'calendario-festivo',
    title: 'Calendario Festivo',
    description: localized(
      'Offline Colombian holiday calendar that computes dates from Ley Emiliani and the Meeus/Jones Easter algorithm, with reminders and home-screen widgets.',
      'Calendario festivo colombiano sin conexión que calcula las fechas a partir de la Ley Emiliani y la Pascua de Meeus/Jones, con recordatorios y widgets en la pantalla de inicio.',
    ),
    stack: ['Kotlin', 'Jetpack Compose', 'WorkManager', 'Glance'],
  },
  {
    id: 'promediar',
    title: 'Promediar',
    description: localized(
      'Angular PWA that calculates weighted averages and estimates the grade needed to pass, designed around keyboard-first interactions for accessibility.',
      'PWA en Angular que calcula promedios ponderados y estima la nota necesaria para aprobar, diseñada con interacciones keyboard-first para accesibilidad.',
    ),
    stack: ['Angular', 'Reactive Forms', 'PWA'],
    link: {
      label: localized('Visit website', 'Visitar sitio web'),
      url: 'https://promediar.netlify.app/',
    },
  },
  {
    id: 'ngx-icons-extra',
    title: 'ngx-icons-extra',
    description: localized(
      'Open-source Angular library published on npm that renders 100,000+ Iconify icons with signals, standalone components and OnPush change detection.',
      'Librería Angular open source publicada en npm que renderiza más de 100.000 íconos de Iconify con signals, componentes standalone y detección de cambios OnPush.',
    ),
    stack: ['Angular', 'TypeScript', 'npm'],
    link: {
      label: localized('View on npm', 'Ver en npm'),
      url: 'https://www.npmjs.com/package/ngx-icons-extra',
    },
  },
];
