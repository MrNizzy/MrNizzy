import { localized, type Localized } from '../i18n/types';

export const PROJECT_CATEGORY_LABELS = {
  Academic: localized('Academic', 'Académico'),
  Company: localized('Company', 'Empresa'),
  Game: localized('Game', 'Juego'),
  Mobile: localized('Mobile', 'Móvil'),
  'Open Source': localized('Open Source', 'Código abierto'),
  Tool: localized('Tool', 'Herramienta'),
  Web: localized('Web', 'Web'),
} as const satisfies Record<string, Localized<string>>;

export type ProjectCategory = keyof typeof PROJECT_CATEGORY_LABELS;

export interface ProjectLink {
  text: Localized<string>;
  url: string;
}

export interface Project {
  title: string;
  /**
   * Original screenshots. The first one is shown, through its WebP renditions.
   * Non-empty on purpose: the card always renders a screenshot.
   */
  images: [string, ...string[]];
  /**
   * Optional alternate banner shown on hover/focus (e.g. a perspective mockup).
   * When present, `images[0]` is served directly as the base image without
   * derived WebP renditions.
   */
  hoverImage?: string;
  /**
   * Widths of the WebP renditions generated next to `images[0]`. Set it only
   * when the original is narrower than the defaults (`SCREENSHOT_WIDTHS`).
   */
  screenshotWidths?: readonly number[];
  icon?: string;
  /**
   * The icon is dark artwork on a transparent background (for example a logo
   * with a dark wordmark). It is drawn on a light plate so it stays legible in
   * the dark theme.
   */
  iconOnLight?: boolean;
  description?: Localized<string>;
  details?: Localized<string[]>;
  categories?: ProjectCategory[];
  tags?: Localized<string>[];
  /** Optional short status chip e.g. for private builds. */
  status?: Localized<string>;
  links: ProjectLink[];
}

/**
 * Pixel widths of the WebP renditions generated next to every screenshot
 * (`<name>-480.webp`, `<name>-960.webp`). 960 covers the card at 2x density.
 */
export const SCREENSHOT_WIDTHS: readonly number[] = [480, 960];

/** Rendered width of the screenshot inside a project card. */
export const SCREENSHOT_SIZES = '(min-width: 768px) 50vw, 100vw';

export interface ScreenshotSources {
  /** The original image, used as the `<img>` fallback. */
  src: string;
  /** Comma-separated WebP renditions for the `<source>` element. */
  srcset: string;
}

/** Derives the WebP renditions of a project's first screenshot from its path. */
export function screenshotSources(
  project: Pick<Project, 'images' | 'screenshotWidths' | 'hoverImage'>
): ScreenshotSources {
  const src = project.images[0];
  if (project.hoverImage || /\.webp$/i.test(src)) {
    return { src, srcset: '' };
  }
  const base = src.replace(/\.[^./]+$/, '');
  const widths = [...(project.screenshotWidths ?? SCREENSHOT_WIDTHS)].sort(
    (a, b) => a - b
  );
  const rendition = (width: number) => `${base}-${width}.webp`;

  return {
    src,
    srcset: widths.map((width) => `${rendition(width)} ${width}w`).join(', '),
  };
}

export const PROJECTS: Project[] = [
  {
    title: 'Sprintaria',
    images: ['/screenshots/Sprintaria-banner.webp'],
    hoverImage: '/screenshots/Sprintaria-banner-hover.webp',
    categories: ['Mobile'],
    status: localized('In private development', 'En desarrollo privado'),
    tags: [
      localized('Kotlin', 'Kotlin'),
      localized('Jetpack Compose', 'Jetpack Compose'),
      localized('Room', 'Room'),
      localized('PMTiles', 'PMTiles'),
    ],
    description: localized(
      'Offline-first running and walking tracker with foreground GPS, offline city maps and GPX/Health Connect export. No accounts, no telemetry; in private development.',
      'App de seguimiento de running y caminatas offline-first con GPS en primer plano, mapas de ciudades sin conexión y exportación a GPX/Health Connect. Sin cuentas ni telemetría; en desarrollo privado.',
    ),
    links: [],
  },
  {
    title: 'Código de Policía Colombia',
    images: ['/screenshots/Codigo-policia-banner.webp'],
    hoverImage: '/screenshots/Codigo-policia-banner-hover.webp',
    categories: ['Mobile'],
    status: localized('Private build', 'Versión privada'),
    tags: [
      localized('Kotlin', 'Kotlin'),
      localized('Jetpack Compose', 'Jetpack Compose'),
      localized('Glance', 'Glance'),
      localized('Offline', 'Sin conexión'),
    ],
    description: localized(
      'Offline reader for Ley 1801 de 2016: 249 articles with amendments marked in place, search, situation-based guidance, fines, favorites and widgets. No accounts or tracking.',
      'Lector sin conexión de la Ley 1801 de 2016: 249 artículos con las modificaciones marcadas en su lugar, búsqueda, orientación según la situación, multas, favoritos y widgets. Sin cuentas ni rastreo.',
    ),
    links: [],
  },
  {
    title: 'Código de Tránsito Colombia',
    images: ['/screenshots/Codigo-transito-banner.webp'],
    hoverImage: '/screenshots/Codigo-transito-banner-hover.webp',
    categories: ['Mobile'],
    status: localized('Private build', 'Versión privada'),
    tags: [
      localized('Kotlin', 'Kotlin'),
      localized('Jetpack Compose', 'Jetpack Compose'),
      localized('Offline', 'Sin conexión'),
      localized('Content pipeline', 'Pipeline de contenido'),
    ],
    description: localized(
      'Offline reader for Ley 769 de 2002: 179 articles and 40 divisions verbatim, hierarchical browsing, search, fine calculator and favorites, built by a verified content pipeline.',
      'Lector sin conexión de la Ley 769 de 2002: 179 artículos y 40 divisiones textuales, navegación jerárquica, búsqueda, calculadora de multas y favoritos, construido con un pipeline de contenido verificado.',
    ),
    links: [],
  },
  {
    title: 'Calendario Festivo de Colombia',
    images: ['/screenshots/calendario-festivo-colombia-banner.webp'],
    hoverImage: '/screenshots/calendario-festivo-colombia-banner-hover.webp',
    categories: ['Mobile', 'Tool'],
    status: localized('Private build', 'Versión privada'),
    tags: [
      localized('Kotlin', 'Kotlin'),
      localized('Jetpack Compose', 'Jetpack Compose'),
      localized('WorkManager', 'WorkManager'),
      localized('Glance', 'Glance'),
    ],
    description: localized(
      'Offline Colombian holiday calendar computing dates from Ley Emiliani and Meeus/Jones Easter, with a 1984–2100 explorer, reminders and home-screen widgets.',
      'Calendario festivo colombiano sin conexión que calcula las fechas a partir de la Ley Emiliani y la Pascua de Meeus/Jones, con un explorador de 1984–2100, recordatorios y widgets en la pantalla de inicio.',
    ),
    links: [],
  },
  {
    title: 'Caffy: A Magical World',
    images: ['/screenshots/caffy-banner.webp'],
    hoverImage: '/screenshots/caffy-banner-hover.webp',
    icon: '/icons/caffy.png',
    categories: ['Mobile', 'Web'],
    tags: [
      localized('Ionic', 'Ionic'),
      localized('Angular', 'Angular'),
      localized('NestJS', 'NestJS'),
    ],
    description: localized(
      "Android app built with Ionic and Angular that showcases Colombia's culture, gastronomy and landmarks, backed by a NestJS API and mobile-first UI.",
      'App Android construida con Ionic y Angular que muestra la cultura, la gastronomía y los lugares emblemáticos de Colombia, con una API NestJS y una interfaz mobile-first.',
    ),
    links: [
      {
        text: localized('Visit website', 'Visitar sitio web'),
        url: 'https://caffy.pages.dev/',
      },
    ],
  },
  {
    title: 'Repos Trackr',
    images: ['/screenshots/repos-trackr-banner.webp'],
    hoverImage: '/screenshots/repos-trackr-banner-hover.webp',
    icon: '/icons/repos-trackr.png',
    iconOnLight: true,
    categories: ['Web', 'Open Source'],
    tags: [
      localized('Angular', 'Angular'),
      localized('NestJS', 'NestJS'),
      localized('GitHub API', 'GitHub API'),
      localized('Laravel Proxy', 'Laravel Proxy'),
    ],
    description: localized(
      "Angular 19 web app to explore a GitHub user's repositories with stars, forks, language and commit insights, built with Signals, standalone components and Material.",
      'Aplicación web en Angular 19 para explorar los repositorios de un usuario de GitHub con estrellas, forks, lenguaje e información de commits, construida con Signals, componentes standalone y Material.',
    ),
    links: [
      {
        text: localized('Visit website', 'Visitar sitio web'),
        url: 'https://repo-trackr-angular.pages.dev/',
      },
      {
        text: localized('View code', 'Ver código'),
        url: 'https://github.com/MrNizzy/repo-trackr-angular',
      },
    ],
  },
  {
    title: 'Invessoft',
    images: ['/screenshots/invessoft-banner.webp'],
    hoverImage: '/screenshots/invessoft-banner-hover.webp',
    icon: 'https://invessoft.app/assets/logo/LogoIconBlue.svg',
    categories: ['Company', 'Web'],
    tags: [
      localized('Angular', 'Angular'),
      localized('NestJS', 'NestJS'),
      localized('PostgreSQL', 'PostgreSQL'),
      localized('Architecture', 'Arquitectura'),
    ],
    description: localized(
      "Led the migration of Invessoft's platform to a decoupled Angular + NestJS architecture, cutting load times ~50% and improving quality and UX over 40%.",
      'Lideré la migración de la plataforma de Invessoft a una arquitectura desacoplada Angular + NestJS, reduciendo los tiempos de carga en ~50% y mejorando la calidad y la UX en más del 40%.',
    ),
    links: [
      {
        text: localized('Visit website', 'Visitar sitio web'),
        url: 'https://invessoft.app/',
      },
    ],
  },
  {
    title: 'Promediar',
    images: ['/screenshots/promediar-banner.webp'],
    hoverImage: '/screenshots/promediar-banner-hover.webp',
    icon: 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People%20with%20professions/Man%20Teacher%20Medium%20Skin%20Tone.png',
    categories: ['Web', 'Open Source'],
    tags: [
      localized('Angular', 'Angular'),
      localized('Reactive Forms', 'Reactive Forms'),
      localized('PWA', 'PWA'),
    ],
    description: localized(
      'Angular PWA that calculates weighted averages and estimates the grade needed to pass, installable on mobile and desktop, with configurable grading scales.',
      'PWA en Angular que calcula promedios ponderados y estima la nota necesaria para aprobar, instalable en móvil y escritorio, con escalas de calificación configurables.',
    ),
    links: [
      {
        text: localized('Visit website', 'Visitar sitio web'),
        url: 'https://promediar.netlify.app/',
      },
      {
        text: localized('View code', 'Ver código'),
        url: 'https://github.com/MrNizzy/promediar-angular',
      },
    ],
  },
  {
    title: 'NShorts',
    images: ['/screenshots/nshorts-banner.webp'],
    hoverImage: '/screenshots/nshorts-banner-hover.webp',
    categories: ['Web', 'Tool'],
    tags: [
      localized('Cloudflare Workers', 'Cloudflare Workers'),
      localized('Hono', 'Hono'),
      localized('D1', 'D1'),
    ],
    description: localized(
      'Edge URL shortener built with Cloudflare Workers, Hono and D1, designed for low-latency reads and writes at the edge with Wrangler-managed migrations.',
      'Acortador de URLs en el edge construido con Cloudflare Workers, Hono y D1, diseñado para lecturas y escrituras de baja latencia en el edge con migraciones gestionadas por Wrangler.',
    ),
    links: [
      {
        text: localized('Open API (URL preview)', 'API abierta (vista previa de URL)'),
        url: 'https://nshorts.mrnizzy.workers.dev/api/short',
      },
    ],
  },
  {
    title: 'Ninja Frog',
    images: ['/screenshots/ninja_frog-banner.webp'],
    hoverImage: '/screenshots/ninja_frog-banner-hover.webp',
    categories: ['Game'],
    tags: [
      localized('Python', 'Python'),
      localized('Pygame', 'Pygame'),
    ],
    description: localized(
      '2D platformer built in Python with Pygame: collect fruit for points, dodge enemies, earn extra lives every five fruits and beat your high score.',
      'Juego de plataformas 2D construido en Python con Pygame: recolecta frutas para sumar puntos, esquiva enemigos, gana vidas extra cada cinco frutas y supera tu puntaje máximo.',
    ),
    links: [
      {
        text: localized('View code', 'Ver código'),
        url: 'https://github.com/MrNizzy/Ninja-Frog',
      },
    ],
  },
  {
    title: 'MiniZinc Converter',
    images: ['/screenshots/minizinc-banner.webp'],
    hoverImage: '/screenshots/minizinc-banner-hover.webp',
    categories: ['Academic', 'Tool'],
    tags: [
      localized('Angular', 'Angular'),
      localized('MiniZinc', 'MiniZinc'),
      localized('Optimization', 'Optimización'),
    ],
    description: localized(
      'Angular 17 academic tool that converts chemistry optimization inputs into MiniZinc models, built for a complexity and optimization course.',
      'Herramienta académica en Angular 17 que convierte entradas de optimización de química en modelos MiniZinc, creada para un curso de complejidad y optimización.',
    ),
    links: [
      {
        text: localized('View code', 'Ver código'),
        url: 'https://github.com/MrNizzy/convertidor-minizinc',
      },
    ],
  },
  {
    title: 'TODO 16',
    images: ['/screenshots/todo-16-banner.webp'],
    hoverImage: '/screenshots/todo-16-banner-hover.webp',
    categories: ['Web', 'Open Source'],
    tags: [
      localized('Angular', 'Angular'),
      localized('Angular Material', 'Angular Material'),
      localized('RxJS', 'RxJS'),
    ],
    description: localized(
      'Angular 16 task manager with reactive forms, priorities, assignees, filters and completion states, built with Angular Material and RxJS for a technical assessment.',
      'Gestor de tareas en Angular 16 con formularios reactivos, prioridades, responsables, filtros y estados de finalización, construido con Angular Material y RxJS para una evaluación técnica.',
    ),
    links: [
      {
        text: localized('Visit website', 'Visitar sitio web'),
        url: 'https://todo-16.netlify.app/',
      },
      {
        text: localized('View code', 'Ver código'),
        url: 'https://github.com/MrNizzy/TODO-16.git',
      },
    ],
  },
  {
    title: 'FLP Language (Pyscheme)',
    images: ['/screenshots/pyscheme-banner.webp'],
    hoverImage: '/screenshots/pyscheme-banner-hover.webp',
    categories: ['Academic', 'Open Source'],
    tags: [
      localized('Scheme', 'Scheme'),
      localized('Interpreter', 'Intérprete'),
      localized('Language', 'Lenguaje'),
    ],
    description: localized(
      'Scheme/Racket interpreter for a course-designed language with variables, conditionals, loops, strings, structs and procedures, implemented from scratch.',
      'Intérprete de Scheme/Racket para un lenguaje diseñado para un curso, con variables, condicionales, ciclos, cadenas, structs y procedimientos, implementado desde cero.',
    ),
    links: [
      {
        text: localized('View code', 'Ver código'),
        url: 'https://github.com/MrNizzy/Lenguaje-FLP',
      },
    ],
  },
];
