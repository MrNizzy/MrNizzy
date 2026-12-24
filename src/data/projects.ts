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
    tags: ['Kotlin', 'Jetpack Compose', 'Room', 'PMTiles'],
    description:
      'Offline-first running and walking tracker with foreground GPS, offline city maps and GPX/Health Connect export. No accounts, no telemetry; in private development.',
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
      'Offline reader for Ley 1801 de 2016: 249 articles with amendments marked in place, search, situation-based guidance, fines, favorites and widgets. No accounts or tracking.',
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
      'Offline reader for Ley 769 de 2002: 179 articles and 40 divisions verbatim, hierarchical browsing, search, fine calculator and favorites, built by a verified content pipeline.',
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
      'Offline Colombian holiday calendar that computes dates from Ley Emiliani and Meeus/Jones Easter, with a 1984–2100 explorer, local reminders and home-screen widgets.',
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
      "Android app built with Ionic and Angular that showcases Colombia's culture, gastronomy and landmarks, backed by a NestJS API and mobile-first UI.",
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
      "Angular 19 web app to explore a GitHub user's repositories with stars, forks, language and commit insights, built with Signals, standalone components and Material.",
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
    tags: ['Angular', 'NestJS', 'PostgreSQL', 'Architecture'],
    description:
      "Led the migration of Invessoft's platform to a decoupled Angular + NestJS architecture, cutting load times ~50% and improving quality and UX over 40%.",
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
    tags: ['Angular', 'Reactive Forms', 'PWA'],
    description:
      'Angular PWA that calculates weighted averages and estimates the grade needed to pass, installable on mobile and desktop, with configurable grading scales.',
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
    tags: ['Cloudflare Workers', 'Hono', 'D1'],
    description:
      'Edge URL shortener built with Cloudflare Workers, Hono and D1, designed for low-latency reads and writes at the edge with Wrangler-managed migrations.',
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
      '2D platformer built in Python with Pygame: collect fruit for points, dodge enemies, earn extra lives every five fruits and beat your high score.',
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
    tags: ['Angular', 'MiniZinc', 'Optimization'],
    description:
      'Angular 17 academic tool that converts chemistry optimization inputs into MiniZinc models, built for a complexity and optimization course.',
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
    tags: ['Angular', 'Angular Material', 'RxJS'],
    description:
      'Angular 16 task manager with reactive forms, priorities, assignees, filters and completion states, built with Angular Material and RxJS for a technical assessment.',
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
      'Scheme/Racket interpreter for a course-designed language with variables, conditionals, loops, strings, structs and procedures, implemented from scratch.',
    links: [
      {
        text: 'View code',
        url: 'https://github.com/MrNizzy/Lenguaje-FLP',
      },
    ],
  },
];
