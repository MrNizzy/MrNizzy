export interface ProjectLink {
  text: string;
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
  description?: string;
  details?: string[];
  categories?: string[];
  tags?: string[];
  /** Optional short status chip, e.g. for private builds. */
  status?: string;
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
    status: 'In private development',
    tags: ['Kotlin', 'Jetpack Compose', 'Room', 'PMTiles', 'Health Connect'],
    description:
      'Offline-first running and walking tracker with a foreground GPS service, offline city maps and GPX/Health Connect export. No accounts and no telemetry; currently in private development for Android.',
    links: [],
  },
  {
    title: 'Código de Policía Colombia',
    images: ['/screenshots/Codigo-policia-banner.webp'],
    hoverImage: '/screenshots/Codigo-policia-banner-hover.webp',
    categories: ['Mobile'],
    status: 'Private build',
    tags: ['Kotlin', 'Jetpack Compose', 'Glance', 'Offline'],
    description:
      'Offline reader for Ley 1801 de 2016 (Código Nacional de Seguridad y Convivencia Ciudadana): 249 articles with amendments and struck-down passages marked in place, search, situation-based guidance, fines with the minimum wage, favorites, sharing and home-screen widgets. No accounts, permissions or tracking.',
    links: [],
  },
  {
    title: 'Código de Tránsito Colombia',
    images: ['/screenshots/Codigo-transito-banner.webp'],
    hoverImage: '/screenshots/Codigo-transito-banner-hover.webp',
    categories: ['Mobile'],
    status: 'Private build',
    tags: ['Kotlin', 'Jetpack Compose', 'Offline', 'Content pipeline'],
    description:
      'Offline reader for the Código Nacional de Tránsito (Ley 769 de 2002): 179 articles and 40 divisions verbatim with source and version date, hierarchical browsing, search by number or word, fine calculator and favorites, fed by a build pipeline with independent verification.',
    links: [],
  },
  {
    title: 'Calendario Festivo de Colombia',
    images: ['/screenshots/calendario-festivo-colombia-banner.webp'],
    hoverImage: '/screenshots/calendario-festivo-colombia-banner-hover.webp',
    categories: ['Mobile', 'Tool'],
    status: 'Private build',
    tags: ['Kotlin', 'Jetpack Compose', 'WorkManager', 'Glance'],
    description:
      'Colombian holiday calendar that computes dates from the law (Ley Emiliani, Meeus/Jones Easter) instead of hardcoding them, with a year explorer from 1984 to 2100, local reminders and home-screen widgets. Fully offline: no network permission, analytics or backend.',
    links: [],
  },
  {
    title: 'Caffy: A Magical World',
    images: ['/screenshots/caffy-banner.webp'],
    hoverImage: '/screenshots/caffy-banner-hover.webp',
    icon: '/icons/caffy.png',
    categories: ['Mobile', 'Web'],
    tags: ['Ionic', 'Angular', 'NestJS'],
    description:
      'Android mobile app built with Ionic that showcases Colombia’s culture, gastronomy, landmarks, and more. Powered by Angular with a NestJS API, featuring a responsive, mobile‑first design and optimized performance.',
    links: [
      {
        text: 'Visit website',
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
    tags: ['Angular', 'NestJS', 'GitHub API', 'Laravel Proxy'],
    description:
      'Web application to explore a user’s GitHub repositories, including stars, forks, and commit insights. Built with Angular and NestJS, integrating the GitHub API via a Laravel proxy. Originally developed as part of a technical assessment.',
    links: [
      {
        text: 'Visit website',
        url: 'https://repo-trackr-angular.pages.dev/',
      },
      {
        text: 'View code',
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
    tags: ['Architecture', 'Performance', 'UI/UX'],
    description:
      'Led the migration of Invessoft’s platform to a decoupled architecture, improving load times by ~50%, enhancing software quality, and driving key UI/UX and database optimizations.',
    links: [
      {
        text: 'Visit website',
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
    tags: ['Angular', 'Reactive Forms'],
    description:
      'Web application for computing weighted averages and estimating required grades, built with Angular and reactive forms.',
    links: [
      {
        text: 'Visit website',
        url: 'https://promediar.netlify.app/',
      },
      {
        text: 'View code',
        url: 'https://github.com/MrNizzy/promediar-angular',
      },
    ],
  },
  {
    title: 'NShorts',
    images: ['/screenshots/nshorts-banner.webp'],
    hoverImage: '/screenshots/nshorts-banner-hover.webp',
    categories: ['Web', 'Tool'],
    tags: ['Cloudflare Workers', 'D1', 'Hono'],
    description:
      'URL shortener powered by Cloudflare Workers with D1 as the data store, designed for low-latency edge execution.',
    links: [
      {
        text: 'Open API (URL preview)',
        url: 'https://nshorts.mrnizzy.workers.dev/api/short',
      },
    ],
  },
  {
    title: 'Ninja Frog',
    images: ['/screenshots/ninja_frog-banner.webp'],
    hoverImage: '/screenshots/ninja_frog-banner-hover.webp',
    categories: ['Game'],
    tags: ['Python', 'Pygame'],
    description:
      '2D platformer built in Python with Pygame to practice game logic and core programming concepts.',
    links: [
      {
        text: 'View code',
        url: 'https://github.com/MrNizzy/Ninja-Frog',
      },
    ],
  },
  {
    title: 'MiniZinc Converter',
    images: ['/screenshots/minizinc-banner.webp'],
    hoverImage: '/screenshots/minizinc-banner-hover.webp',
    categories: ['Academic', 'Tool'],
    tags: ['MiniZinc', 'Optimization'],
    description:
      'Parameter converter for MiniZinc optimization problems, developed as an academic project.',
    links: [
      {
        text: 'View code',
        url: 'https://github.com/MrNizzy/convertidor-minizinc',
      },
    ],
  },
  {
    title: 'TODO 16',
    images: ['/screenshots/todo-16-banner.webp'],
    hoverImage: '/screenshots/todo-16-banner-hover.webp',
    categories: ['Web', 'Open Source'],
    tags: ['Angular', 'Forms'],
    description:
      'Technical assessment built with Angular 16 that uses reactive forms to manage tasks with validation and state handling.',
    links: [
      {
        text: 'Visit website',
        url: 'https://todo-16.netlify.app/',
      },
      {
        text: 'View code',
        url: 'https://github.com/MrNizzy/TODO-16.git',
      },
    ],
  },
  {
    title: 'FLP Language (Pyscheme)',
    images: ['/screenshots/pyscheme-banner.webp'],
    hoverImage: '/screenshots/pyscheme-banner-hover.webp',
    categories: ['Academic', 'Open Source'],
    tags: ['Scheme', 'Interpreter', 'Language'],
    description:
      'Basic interpreted programming language built with Scheme, supporting math operations, conditionals, loops, and data structures.',
    links: [
      {
        text: 'View code',
        url: 'https://github.com/MrNizzy/Lenguaje-FLP',
      },
    ],
  },
];
