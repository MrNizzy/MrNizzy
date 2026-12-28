import {
  createTranslator,
  localized,
  type Language,
  type Localized,
} from '../i18n/types';

export interface NavLink {
  label: string;
  href: `#${string}`;
}

export interface Metric {
  value: number;
  suffix: Localized<string>;
  label: Localized<string>;
}

export interface CareerRole {
  company: string;
  position: Localized<string>;
  start: string;
  end: string;
  months: number;
  highlights: Localized<readonly string[]>;
  stack: string[];
}

export interface SelectedWorkItem {
  title: string;
  description: Localized<string>;
  status: Localized<string>;
  stack: string[];
  links: {
    text: Localized<string>;
    url: string;
  }[];
}

export interface Tool {
  name: string;
  icon: string;
  url: string;
  monochrome?: boolean;
}

export interface ToolGroup {
  id: 'core' | 'toolbox';
  label: Localized<string>;
  tools: Tool[];
}

export interface OffClockItem {
  icon: string;
  text: Localized<string>;
  link?: {
    text: Localized<string>;
    url: string;
  };
}

export interface ContactChannel {
  name: string;
  url: string;
  purpose: string;
  icon: string;
  monochrome?: boolean;
}

export interface LocalizedContactChannel extends Omit<ContactChannel, 'purpose'> {
  purpose: Localized<string>;
}

export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Experience', href: '#experience' },
  { label: 'Selected work', href: '#work' },
  { label: 'Stack', href: '#stack' },
  { label: 'Connect', href: '#connect' },
];

export interface MenuItem {
  label: string;
  ariaLabel: string;
  link: string;
}

export interface LocalizedMenuItem {
  label: Localized<string>;
  ariaLabel: Localized<string>;
  link: string;
}

export interface SocialItem {
  label: string;
  link: string;
}

export const MENU_ITEMS: readonly LocalizedMenuItem[] = [
  {
    label: localized('Home', 'Inicio'),
    ariaLabel: localized('Go to home', 'Ir al inicio'),
    link: '/',
  },
  {
    label: localized('Now', 'Ahora'),
    ariaLabel: localized('Go to Now', 'Ir a Ahora'),
    link: '/now',
  },
  {
    label: localized('Projects', 'Proyectos'),
    ariaLabel: localized('Go to projects', 'Ir a proyectos'),
    link: '/projects',
  },
  {
    label: localized('About', 'Sobre mí'),
    ariaLabel: localized('Go to about', 'Ir a Sobre mí'),
    link: '/about',
  },
  {
    label: localized('CV', 'CV'),
    ariaLabel: localized('Go to CV', 'Ir a CV'),
    link: '/cv',
  },
  {
    label: localized('Resources', 'Recursos'),
    ariaLabel: localized('Go to resources', 'Ir a recursos'),
    link: '/resources',
  },
  {
    label: localized('Contact', 'Contacto'),
    ariaLabel: localized('Go to contact', 'Ir a contacto'),
    link: '/contact',
  },
];

export function getMenuItems(language: Language): MenuItem[] {
  const text = createTranslator(language);

  return MENU_ITEMS.map((item) => ({
    label: text(item.label),
    ariaLabel: text(item.ariaLabel),
    link: item.link,
  }));
}

export const SOCIAL_ITEMS: readonly SocialItem[] = [
  { label: 'GitHub', link: 'https://github.com/MrNizzy' },
  { label: 'LinkedIn', link: 'https://www.linkedin.com/in/mrnizzy/' },
];

export const ROLE_WORDS: Localized<readonly string[]> = {
  en: [
    'FULL-STACK DEVELOPER',
    'ANGULAR + NESTJS',
    'KOTLIN + COMPOSE',
    'OFFLINE-FIRST',
  ],
  es: [
    'DESARROLLADOR FULL-STACK',
    'ANGULAR + NESTJS',
    'KOTLIN + COMPOSE',
    'OFFLINE-FIRST',
  ],
};

export interface HeroContent {
  lead: Localized<string>;
  headline: Localized<string>;
  paragraph: Localized<string>;
  metrics: Metric[];
}

export const HERO: HeroContent = {
  lead: localized('Systems Engineer', 'Ingeniero de Sistemas'),
  headline: localized('building software end to end', 'construyendo software de punta a punta'),
  paragraph: localized(
    'I ship production software end to end: Angular interfaces, NestJS APIs, PostgreSQL schemas and Kotlin/Compose Android apps. Led a legacy migration that cut load times by 50%.',
    'Desarrollo software en producción de punta a punta: interfaces Angular, APIs NestJS, esquemas PostgreSQL y apps Android en Kotlin/Compose. Lideré una migración legacy que redujo los tiempos de carga en 50%.',
  ),
  metrics: [
    {
      value: 3,
      suffix: localized('+ yrs', '+ años'),
      label: localized(
        'shipping production software',
        'desarrollando software en producción',
      ),
    },
    {
      value: -50,
      suffix: localized('%', '%'),
      label: localized(
        'load time after leading a legacy migration',
        'tiempo de carga tras liderar una migración legacy',
      ),
    },
    {
      value: 100,
      suffix: localized('k+', 'k+'),
      label: localized(
        'icons rendered by my Angular npm library',
        'íconos renderizados por mi librería Angular en npm',
      ),
    },
  ],
};

export const CAREER_ROLES: readonly CareerRole[] = [
  {
    company: 'WittyPlus',
    position: localized('Software Developer', 'Desarrollador de Software'),
    start: '2025-07',
    end: '2026-12',
    months: 17,
    highlights: localized(
      [
        'Built micro-frontend applications with Angular integrated with RESTful APIs.',
        'Created a reusable UI component library with Angular and DaisyUI to improve consistency and delivery speed.',
        'Contributed to Carpii, an AI-assisted furniture workspace (Next.js editor, chat and 3D viewer; TypeScript conversational agent).',
        'Applied best practices and performance optimizations.',
        'Collaborated in agile rituals (code reviews, sprint planning).',
      ],
      [
        'Desarrollé aplicaciones micro-frontend con Angular integradas con APIs RESTful.',
        'Creé una librería reutilizable de componentes UI con Angular y DaisyUI para mejorar la consistencia y la velocidad de entrega.',
        'Contribuí a Carpii, un espacio de trabajo de mobiliario asistido por IA (editor Next.js, chat y visor 3D; agente conversacional en TypeScript).',
        'Apliqué buenas prácticas y optimizaciones de rendimiento.',
        'Colaboré en rituales ágiles (revisiones de código, planificación de sprints).',
      ],
    ),
    stack: ['Angular', 'TypeScript', 'DaisyUI', 'REST APIs'],
  },
  {
    company: 'Independent',
    position: localized(
      'Freelance Developer - Ionic (Angular) / NestJS',
      'Desarrollador freelance - Ionic (Angular) / NestJS',
    ),
    start: '2024-08',
    end: '2025-07',
    months: 11,
    highlights: localized(
      [
        'Created Caffy (Android, Ionic).',
        'Applied architecture patterns to improve performance, network usage, and session security.',
        'Designed branding and UI/UX (logos, themes).',
      ],
      [
        'Creé Caffy (Android, Ionic).',
        'Apliqué patrones de arquitectura para mejorar el rendimiento, el uso de red y la seguridad de sesión.',
        'Diseñé la identidad de marca y la UI/UX (logos, temas).',
      ],
    ),
    stack: ['Ionic', 'Angular', 'NestJS', 'Android'],
  },
  {
    company: 'WebCloster S.A.S.',
    position: localized('Full-Stack Developer', 'Desarrollador Full-Stack'),
    start: '2023-03',
    end: '2024-08',
    months: 17,
    highlights: localized(
      [
        'Led the migration of Invessoft to a decoupled architecture (Angular + NestJS), cutting load times ~50% and improving quality >40%.',
        'Scaled permissions/roles and reduced technical debt >65%.',
        'Led Frontend and improved UI/UX >40%.',
        'Supported MySQL→PostgreSQL migration (normalization, schema design).',
        'Provisioned VPS for deployment (domain, subdomains, Nginx, PM2).',
        'Built a certificate generation API for research events.',
      ],
      [
        'Lideré la migración de Invessoft a una arquitectura desacoplada (Angular + NestJS), reduciendo los tiempos de carga ~50% y mejorando la calidad >40%.',
        'Escalé permisos/roles y reduje la deuda técnica >65%.',
        'Lideré Frontend y mejoré la UI/UX >40%.',
        'Apoyé la migración MySQL→PostgreSQL (normalización, diseño de esquemas).',
        'Aprovisioné un VPS para despliegue (dominio, subdominios, Nginx, PM2).',
        'Desarrollé una API de generación de certificados para eventos de investigación.',
      ],
    ),
    stack: ['Angular', 'NestJS', 'PostgreSQL', 'MySQL', 'Nginx', 'PM2'],
  },
  {
    company: 'Lt-Automation',
    position: localized('Freelance Developer', 'Desarrollador freelance'),
    start: '2020-04',
    end: '2020-06',
    months: 2,
    highlights: localized(
      [
        'Built a new landing page, improving accessibility and UX by ~80% per client specs.',
        'Modernized HTML5/CSS3, replacing deprecated elements (~35%).',
        'Added responsive design for mobile, tablet, and desktop.',
      ],
      [
        'Desarrollé una nueva landing page, mejorando la accesibilidad y UX ~80% según los requisitos del cliente.',
        'Modernicé HTML5/CSS3, reemplazando elementos obsoletos (~35%).',
        'Agregué diseño responsive para móvil, tablet y escritorio.',
      ],
    ),
    stack: ['HTML5', 'CSS3'],
  },
];

export const EDUCATION: Localized<string> = localized(
  'Systems Engineering, Universidad del Valle (Sede Tuluá), 2017–2024. Degree thesis: migration and redesign of Invessoft to a decoupled architecture.',
  'Ingeniería de Sistemas, Universidad del Valle (Sede Tuluá), 2017–2024. Trabajo de grado: migración y rediseño de Invessoft a una arquitectura desacoplada.',
);

export const SELECTED_WORK: readonly SelectedWorkItem[] = [
  {
    title: 'ngx-icons-extra',
    status: localized('Open source', 'Código abierto'),
    stack: ['Angular', 'TypeScript', 'npm'],
    description: localized(
      'Open-source Angular library published on npm that renders 100,000+ Iconify icons with signals, standalone components and OnPush change detection.',
      'Librería Angular open source publicada en npm que renderiza más de 100.000 íconos de Iconify con signals, componentes standalone y detección de cambios OnPush.',
    ),
    links: [
      {
        text: localized('View on npm', 'Ver en npm'),
        url: 'https://www.npmjs.com/package/ngx-icons-extra',
      },
      {
        text: localized('Browse icons', 'Ver íconos'),
        url: 'https://ngx-icons-extra.pages.dev/',
      },
    ],
  },
  {
    title: 'Sprintaria',
    status: localized('In private development', 'En desarrollo privado'),
    stack: ['Kotlin', 'Jetpack Compose', 'Room', 'PMTiles'],
    description: localized(
      'Offline-first running and walking tracker with a foreground GPS service, offline city maps and GPX/Health Connect export. No accounts and no telemetry; currently in private development for Android.',
      'App de running y caminatas offline-first con servicio GPS en primer plano, mapas de ciudades sin conexión y exportación a GPX/Health Connect. Sin cuentas ni telemetría; actualmente en desarrollo privado para Android.',
    ),
    links: [],
  },
];

export const TOOL_GROUPS: readonly ToolGroup[] = [
  {
    id: 'core',
    label: localized('Core stack', 'Stack principal'),
    tools: [
      {
        name: 'Angular',
        icon: '/icons/angular.svg',
        url: 'https://angular.dev',
      },
      {
        name: 'TypeScript',
        icon: '/icons/typescript.svg',
        url: 'https://www.typescriptlang.org/',
      },
      {
        name: 'JavaScript',
        icon: '/icons/javascript.svg',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
      },
      {
        name: 'Nestjs',
        icon: '/icons/nestjs.svg',
        url: 'https://nestjs.com/',
      },
      {
        name: 'Node.js',
        icon: '/icons/nodejs.svg',
        url: 'https://nodejs.org',
      },
      {
        name: 'Hono',
        icon: '/icons/hono.svg',
        url: 'https://hono.dev',
      },
      {
        name: 'REST APIs',
        icon: '/icons/rest-api.svg',
        url: 'https://developer.mozilla.org/en-US/docs/Glossary/REST',
        monochrome: true,
      },
      {
        name: 'PostgreSQL',
        icon: '/icons/postgresql.svg',
        url: 'https://www.postgresql.org',
      },
      {
        name: 'SQLite',
        icon: '/icons/sqlite.svg',
        url: 'https://www.sqlite.org',
      },
      {
        name: 'Cloudflare Workers',
        icon: '/icons/cloudflare-workers.svg',
        url: 'https://workers.cloudflare.com',
      },
      {
        name: 'Kotlin',
        icon: '/icons/kotlin.svg',
        url: 'https://kotlinlang.org/',
      },
      {
        name: 'Jetpack Compose',
        icon: '/icons/jetpack-compose.svg',
        url: 'https://developer.android.com/compose',
      },
      {
        name: 'Material 3 Expressive',
        icon: '/icons/material3.svg',
        url: 'https://m3.material.io/',
      },
    ],
  },
  {
    id: 'toolbox',
    label: localized('Also in the toolbox', 'También en la caja de herramientas'),
    tools: [
      {
        name: 'HTML5',
        icon: '/icons/html5.svg',
        url: 'https://developer.mozilla.org/es/docs/Web/HTML',
      },
      {
        name: 'CSS3',
        icon: '/icons/css.svg',
        url: 'https://developer.mozilla.org/es/docs/Learn/Getting_started_with_the_web/CSS_basics',
      },
      {
        name: 'Sass',
        icon: '/icons/sass.svg',
        url: 'https://sass-lang.com',
      },
      {
        name: 'Figma',
        icon: '/icons/figma.svg',
        url: 'https://www.figma.com/',
      },
      {
        name: 'Git',
        icon: '/icons/git.svg',
        url: 'https://git-scm.com/',
      },
      {
        name: 'Linux',
        icon: '/icons/linux.svg',
        url: 'https://www.linux.org/',
      },
      {
        name: 'Nginx',
        icon: '/icons/nginx.svg',
        url: 'https://nginx.org/',
      },
      {
        name: 'PM2',
        icon: '/icons/pm2.svg',
        url: 'https://pm2.keymetrics.io/',
      },
      {
        name: 'MySQL',
        icon: '/icons/mysql.svg',
        url: 'https://www.mysql.com/',
      },
      {
        name: 'Ionic',
        icon: '/icons/ionic.svg',
        url: 'https://ionicframework.com',
      },
      {
        name: 'CameraX',
        icon: '/icons/camerax.svg',
        url: 'https://developer.android.com/media/camera/camerax',
        monochrome: true,
      },
      {
        name: 'Room',
        icon: '/icons/room.svg',
        url: 'https://developer.android.com/training/data-storage/room',
        monochrome: true,
      },
      {
        name: 'WorkManager',
        icon: '/icons/workmanager.svg',
        url: 'https://developer.android.com/topic/libraries/architecture/workmanager',
        monochrome: true,
      },
      {
        name: 'Glance',
        icon: '/icons/glance.svg',
        url: 'https://developer.android.com/develop/ui/compose/glance',
        monochrome: true,
      },
      {
        name: 'MapLibre',
        icon: '/icons/maplibre.svg',
        url: 'https://maplibre.org/',
      },
      {
        name: 'Cloudflare',
        icon: '/icons/cloudflare.svg',
        url: 'https://www.cloudflare.com',
      },
      {
        name: 'Cloudflare D1',
        icon: '/icons/cloudflare-d1.svg',
        url: 'https://developers.cloudflare.com/d1/',
        monochrome: true,
      },
      {
        name: 'Angular Material',
        icon: '/icons/angular.svg',
        url: 'https://material.angular.io',
      },
      {
        name: 'Python',
        icon: '/icons/python.svg',
        url: 'https://www.python.org',
      },
      {
        name: 'LaTeX',
        icon: '/icons/latex.svg',
        url: 'https://www.latex-project.org/',
      },
      {
        name: 'JUnit',
        icon: '/icons/junit.svg',
        url: 'https://junit.org/',
      },
      {
        name: 'Truth',
        icon: '/icons/truth.svg',
        url: 'https://truth.dev/',
        monochrome: true,
      },
      {
        name: 'Compose UI Test',
        icon: '/icons/compose-ui-test.svg',
        url: 'https://developer.android.com/develop/ui/compose/testing',
        monochrome: true,
      },
      {
        name: 'Tailwindcss',
        icon: '/icons/tailwindcss.svg',
        url: 'https://tailwindcss.com/',
      },
      {
        name: 'daisyUI',
        icon: '/icons/daisyui.svg',
        url: 'https://daisyui.com',
      },
      {
        name: 'Bootstrap',
        icon: '/icons/bootstrap.svg',
        url: 'https://getbootstrap.com',
      },
      {
        name: 'React',
        icon: '/icons/react.svg',
        url: 'https://react.dev',
      },
      {
        name: 'Next.js',
        icon: '/icons/nextjs.svg',
        url: 'https://nextjs.org',
      },
      {
        name: 'Three.js',
        icon: '/icons/threejs.svg',
        url: 'https://threejs.org',
        monochrome: true,
      },
      {
        name: 'Shadcn UI',
        icon: '/icons/shadcn-ui.svg',
        url: 'https://ui.shadcn.com',
        monochrome: true,
      },
      {
        name: 'Windsurf',
        icon: '/icons/windsurf.svg',
        url: 'https://windsurf.com/editor',
        monochrome: true,
      },
      {
        name: 'Warp',
        icon: '/icons/warp.avif',
        url: 'https://warp.dev',
      },
      {
        name: 'Powertoys',
        icon: '/icons/powertoys.svg',
        url: 'https://learn.microsoft.com/en-us/windows/powertoys/',
      },
    ],
  },
];

export const OFF_CLOCK_ITEMS: readonly OffClockItem[] = [
  {
    icon: '/icons/Man Technologist Medium Skin Tone.png',
    text: localized(
      'Building web products with Angular, NestJS and PostgreSQL',
      'Construyendo productos web con Angular, NestJS y PostgreSQL',
    ),
  },
  {
    icon: '/icons/Man Teacher Medium Skin Tone.png',
    text: localized(
      'Currently building offline-first Android apps',
      'Actualmente construyo apps Android offline-first',
    ),
    link: {
      text: localized('Kotlin + Compose', 'Kotlin + Compose'),
      url: 'https://developer.android.com/compose',
    },
  },
  {
    icon: '/icons/Beaming Face with Smiling Eyes.png',
    text: localized(
      'Love innovation in technology',
      'Me encanta la innovación tecnológica',
    ),
  },
  {
    icon: '/icons/Hundred Points.png',
    text: localized(
      'Use electronic devices since I was a child',
      'Uso dispositivos electrónicos desde que era niño',
    ),
  },
  {
    icon: '/icons/Face with Monocle.png',
    text: localized('This web is built with ❤️', 'Esta web está construida con ❤️'),
    link: {
      text: localized('Angular', 'Angular'),
      url: 'https://angular.dev',
    },
  },
  {
    icon: '/icons/Smiling Face with Heart-Eyes.png',
    text: localized(
      'I like to write, watch anime and play video games',
      'Me gusta escribir, ver anime y jugar videojuegos',
    ),
  },
  {
    icon: '/icons/Smiling Face with Heart-Eyes.png',
    text: localized('Love the science and cats 😺', 'Amo la ciencia y los gatos 😺'),
  },
];

export const CONTACT_EMAIL = 'mr.nizzy@proton.me';
export const CONTACT_EMAIL_SUBJECT = 'Hello Brallan';

export const LOCALIZED_CONTACT_CHANNELS: readonly LocalizedContactChannel[] = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/mrnizzy/',
    purpose: localized('Experience and proposals', 'Experiencia y propuestas'),
    icon: '/icons/linkedin.svg',
  },
  {
    name: 'GitHub',
    url: 'https://github.com/MrNizzy',
    purpose: localized('Code and open source', 'Código y open source'),
    icon: '/icons/github.svg',
    monochrome: true,
  },
];

export function getContactChannels(language: Language): ContactChannel[] {
  const text = createTranslator(language);

  return LOCALIZED_CONTACT_CHANNELS.map((channel) => ({
    ...channel,
    purpose: text(channel.purpose),
  }));
}

/**
 * English-channel list kept for pages not localized yet (e.g. ContactPage).
 * New localized pages should call getContactChannels(language).
 */
export const CONTACT_CHANNELS: readonly ContactChannel[] =
  getContactChannels('en');
