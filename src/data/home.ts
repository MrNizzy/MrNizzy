export interface NavLink {
  label: string;
  href: `#${string}`;
}

export interface Metric {
  value: number;
  suffix: string;
  label: string;
}

export interface CareerRole {
  company: string;
  position: string;
  start: string;
  end: string;
  startLabel: string;
  endLabel: string;
  months: number;
  highlights: string[];
  stack: string[];
}

export interface SelectedWorkItem {
  title: string;
  description: string;
  stack: string[];
  links: {
    text: string;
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
  label: string;
  tools: Tool[];
}

export interface OffClockItem {
  icon: string;
  text: string;
  link?: {
    text: string;
    url: string;
  };
}

export interface ContactChannel {
  name: string;
  url: string;
  purpose: string;
  icon: string;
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

export interface SocialItem {
  label: string;
  link: string;
}

export const MENU_ITEMS: readonly MenuItem[] = [
  { label: 'Home', ariaLabel: 'Go to home', link: '/' },
  { label: 'Projects', ariaLabel: 'Go to projects', link: '/projects' },
  { label: 'About', ariaLabel: 'Go to about', link: '/about' },
  { label: 'Resources', ariaLabel: 'Go to resources', link: '/resources' },
  { label: 'Contact', ariaLabel: 'Go to contact', link: '/contact' },
];

export const SOCIAL_ITEMS: readonly SocialItem[] = [
  { label: 'GitHub', link: 'https://github.com/MrNizzy' },
  { label: 'LinkedIn', link: 'https://www.linkedin.com/in/mrnizzy/' },
  { label: 'YouTube', link: 'https://www.youtube.com/@MrNizzy' },
];

export const ROLE_WORDS = [
  'FULL-STACK DEVELOPER',
  'ANGULAR + NESTJS',
  'KOTLIN + COMPOSE',
  'OFFLINE-FIRST',
] as const;

export const HERO = {
  lead: 'Systems Engineer',
  headline: 'building software end to end',
  paragraph:
    'I ship production software end to end: Angular interfaces, NestJS APIs, PostgreSQL schemas and Kotlin/Compose Android apps. Led a legacy migration that cut load times by 50%.',
  metrics: [
    {
      value: 3,
      suffix: '+ yrs',
      label: 'shipping production software',
    },
    {
      value: -50,
      suffix: '%',
      label: 'load time after leading a legacy migration',
    },
    {
      value: 100,
      suffix: 'k+',
      label: 'icons rendered by my Angular npm library',
    },
  ] satisfies Metric[],
} as const;

export const CAREER_ROLES: readonly CareerRole[] = [
  {
    company: 'WittyPlus',
    position: 'Software Developer',
    start: '2025-07',
    end: '2026-12',
    startLabel: 'July 2025',
    endLabel: 'Dec 2026',
    months: 17,
    highlights: [
      'Built micro-frontend applications with Angular integrated with RESTful APIs.',
      'Created a reusable UI component library with Angular and DaisyUI to improve consistency and delivery speed.',
      'Contributed to Carpii, an AI-assisted furniture workspace (Next.js editor, chat and 3D viewer; TypeScript conversational agent).',
      'Applied best practices and performance optimizations.',
      'Collaborated in agile rituals (code reviews, sprint planning).',
    ],
    stack: ['Angular', 'TypeScript', 'DaisyUI', 'REST APIs'],
  },
  {
    company: 'Independent',
    position: 'Freelance Developer - Ionic (Angular) / NestJS',
    start: '2024-08',
    end: '2025-07',
    startLabel: 'Aug 2024',
    endLabel: 'July 2025',
    months: 11,
    highlights: [
      'Created Caffy (Android, Ionic).',
      'Applied architecture patterns to improve performance, network usage, and session security.',
      'Designed branding and UI/UX (logos, themes).',
    ],
    stack: ['Ionic', 'Angular', 'NestJS', 'Android'],
  },
  {
    company: 'WebCloster S.A.S.',
    position: 'Full-Stack Developer',
    start: '2023-03',
    end: '2024-08',
    startLabel: 'March 2023',
    endLabel: 'Aug 2024',
    months: 17,
    highlights: [
      'Led the migration of Invessoft to a decoupled architecture (Angular + NestJS), cutting load times ~50% and improving quality >40%.',
      'Scaled permissions/roles and reduced technical debt >65%.',
      'Led Frontend and improved UI/UX >40%.',
      'Supported MySQL→PostgreSQL migration (normalization, schema design).',
      'Provisioned VPS for deployment (domain, subdomains, Nginx, PM2).',
      'Built a certificate generation API for research events.',
    ],
    stack: ['Angular', 'NestJS', 'PostgreSQL', 'MySQL', 'Nginx', 'PM2'],
  },
  {
    company: 'Lt-Automation',
    position: 'Freelance Developer',
    start: '2020-04',
    end: '2020-06',
    startLabel: 'April 2020',
    endLabel: 'June 2020',
    months: 2,
    highlights: [
      'Built a new landing page, improving accessibility and UX by ~80% per client specs.',
      'Modernized HTML5/CSS3, replacing deprecated elements (~35%).',
      'Added responsive design for mobile, tablet, and desktop.',
    ],
    stack: ['HTML5', 'CSS3'],
  },
];

export const EDUCATION =
  'Systems Engineering, Universidad del Valle (Sede Tuluá), 2017–2024. Degree thesis: migration and redesign of Invessoft to a decoupled architecture.';

export const SELECTED_WORK: readonly SelectedWorkItem[] = [
  {
    title: 'ngx-icons-extra',
    stack: ['Angular', 'TypeScript', 'npm'],
    description:
      'Open-source Angular library published on npm that renders 100,000+ Iconify icons with signals, standalone components and OnPush change detection.',
    links: [
      {
        text: 'View on npm',
        url: 'https://www.npmjs.com/package/ngx-icons-extra',
      },
      {
        text: 'Browse icons',
        url: 'https://ngx-icons-extra.pages.dev/',
      },
    ],
  },
  {
    title: 'Sprintaria',
    stack: ['Kotlin', 'Jetpack Compose', 'Room', 'PMTiles'],
    description:
      'Offline-first running and walking tracker with a foreground GPS service, offline city maps and GPX/Health Connect export. No accounts and no telemetry; currently in private development for Android.',
    links: [],
  },
];

export const TOOL_GROUPS: readonly ToolGroup[] = [
  {
    label: 'Core stack',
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
    label: 'Also in the toolbox',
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
    text: 'Building web products with Angular, NestJS and PostgreSQL',
  },
  {
    icon: '/icons/Man Teacher Medium Skin Tone.png',
    text: 'Currently building offline-first Android apps',
    link: {
      text: 'Kotlin + Compose',
      url: 'https://developer.android.com/compose',
    },
  },
  {
    icon: '/icons/Beaming Face with Smiling Eyes.png',
    text: 'Love innovation in technology',
  },
  {
    icon: '/icons/Hundred Points.png',
    text: 'Use electronic devices since I was a child',
  },
  {
    icon: '/icons/Face with Monocle.png',
    text: 'This web is built with ❤️',
    link: {
      text: 'Angular',
      url: 'https://angular.dev',
    },
  },
  {
    icon: '/icons/Smiling Face with Heart-Eyes.png',
    text: 'I like to write, watch anime and play video games',
  },
  {
    icon: '/icons/Nerd Face.png',
    text: 'I have a',
    link: {
      text: 'YouTube Channel',
      url: 'https://www.youtube.com/@MrNizzy',
    },
  },
  {
    icon: '/icons/Smiling Face with Heart-Eyes.png',
    text: 'Love the science and cats 😺',
  },
];

export const CONTACT_EMAIL = 'mr.nizzy@proton.me';

export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/mrnizzy/',
    purpose: 'Experience and proposals',
    icon: '/icons/linkedin.svg',
  },
  {
    name: 'GitHub',
    url: 'https://github.com/MrNizzy',
    purpose: 'Code and open source',
    icon: '/icons/github.svg',
  },
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/@MrNizzy',
    purpose: 'Tutorials and videos',
    icon: '/icons/youtube.svg',
  },
];
