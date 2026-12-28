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

export interface ProjectCaseStudy {
  challenge: Localized<string>;
  approach: Localized<string>;
  highlights: Localized<readonly string[]>;
}

export interface Project {
  title: string;
  /** Stable kebab-case identifier used by the `/projects/:slug` route. */
  slug: string;
  /** Bilingual editorial case study derived from verified project facts. */
  caseStudy: ProjectCaseStudy;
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

/**
 * Derives the WebP renditions of a project's first screenshot from its path.
 * Vector `.svg` screenshots and projects with a hover image are served directly.
 */
export function screenshotSources(
  project: Pick<Project, 'images' | 'screenshotWidths' | 'hoverImage'>
): ScreenshotSources {
  const src = project.images[0];
  if (project.hoverImage || /\.(?:webp|svg)$/i.test(src)) {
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
    slug: 'sprintaria',
    caseStudy: {
      challenge: localized(
        'Running and walking sessions need reliable tracking and maps without accounts, connectivity or telemetry.',
        'Las sesiones de running y caminata necesitan seguimiento y mapas fiables sin cuentas, conexión ni telemetría.',
      ),
      approach: localized(
        'Built with Kotlin and Jetpack Compose, the app pairs foreground GPS tracking with Room and PMTiles offline city maps, and exports sessions to GPX and Health Connect.',
        'Construida con Kotlin y Jetpack Compose, la app combina seguimiento GPS en primer plano con mapas de ciudades sin conexión en Room y PMTiles, y exporta las sesiones a GPX y Health Connect.',
      ),
      highlights: localized(
        [
          'Foreground GPS tracking for running and walking sessions.',
          'Offline city maps stored locally with Room and PMTiles.',
          'GPX and Health Connect export for recorded sessions.',
          'No accounts and no telemetry.',
        ],
        [
          'Seguimiento GPS en primer plano para sesiones de running y caminata.',
          'Mapas de ciudades sin conexión almacenados localmente con Room y PMTiles.',
          'Exportación a GPX y Health Connect de las sesiones registradas.',
          'Sin cuentas ni telemetría.',
        ],
      ),
    },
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
    slug: 'codigo-de-policia-colombia',
    caseStudy: {
      challenge: localized(
        'Consulting Ley 1801 de 2016 in the field means finding the right article quickly and seeing amendments in context, without depending on a connection or an account.',
        'Consultar la Ley 1801 de 2016 en la calle implica encontrar el artículo correcto con rapidez y ver las modificaciones en contexto, sin depender de una conexión ni de una cuenta.',
      ),
      approach: localized(
        'A Kotlin and Jetpack Compose offline reader packages 249 articles with amendments marked in place, search, situation-based guidance, fines and favorites, with Glance widgets for quick access.',
        'Un lector sin conexión en Kotlin y Jetpack Compose reúne 249 artículos con las modificaciones marcadas en su lugar, búsqueda, orientación según la situación, multas y favoritos, con widgets Glance para acceso rápido.',
      ),
      highlights: localized(
        [
          '249 articles of Ley 1801 de 2016 available offline.',
          'Amendments marked in place, alongside search and situation-based guidance.',
          'Fines reference and saved favorites.',
          'Home-screen Glance widgets with no accounts or tracking.',
        ],
        [
          '249 artículos de la Ley 1801 de 2016 disponibles sin conexión.',
          'Modificaciones marcadas en su lugar, junto con búsqueda y orientación según la situación.',
          'Consulta de multas y favoritos guardados.',
          'Widgets Glance en la pantalla de inicio sin cuentas ni rastreo.',
        ],
      ),
    },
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
    slug: 'codigo-de-transito-colombia',
    caseStudy: {
      challenge: localized(
        'Ley 769 de 2002 covers 179 articles and 40 divisions; consulting it offline requires faithful structure, fast lookup and a way to calculate fines.',
        'La Ley 769 de 2002 abarca 179 artículos y 40 divisiones; consultarla sin conexión exige una estructura fiel, búsqueda rápida y una forma de calcular multas.',
      ),
      approach: localized(
        'A verified content pipeline turns the legal text into an offline reader built with Kotlin, Jetpack Compose and hierarchical browsing, adding search, favorites and a fine calculator.',
        'Un pipeline de contenido verificado convierte el texto legal en un lector sin conexión construido con Kotlin y Jetpack Compose, con navegación jerárquica, búsqueda, favoritos y una calculadora de multas.',
      ),
      highlights: localized(
        [
          '179 articles and 40 divisions reproduced verbatim.',
          'Hierarchical browsing for navigating the structure of the law.',
          'Search, favorites and a fine calculator in the same offline app.',
          'Content assembled through a verified pipeline.',
        ],
        [
          '179 artículos y 40 divisiones reproducidos textualmente.',
          'Navegación jerárquica para recorrer la estructura de la ley.',
          'Búsqueda, favoritos y calculadora de multas en la misma app sin conexión.',
          'Contenido reunido mediante un pipeline verificado.',
        ],
      ),
    },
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
    slug: 'calendario-festivo-de-colombia',
    caseStudy: {
      challenge: localized(
        'Colombian holidays depend on Ley Emiliani and Easter calculations; users need accurate dates and reminders without a network connection.',
        'Los festivos colombianos dependen de la Ley Emiliani y del cálculo de la Pascua; los usuarios necesitan fechas precisas y recordatorios sin conexión.',
      ),
      approach: localized(
        'The app computes dates from Ley Emiliani and the Meeus/Jones Easter algorithm, offering a 1984–2100 explorer, WorkManager reminders and Glance home-screen widgets in Kotlin and Jetpack Compose.',
        'La app calcula las fechas a partir de la Ley Emiliani y el algoritmo de Meeus/Jones para la Pascua, con un explorador de 1984–2100, recordatorios con WorkManager y widgets Glance en la pantalla de inicio en Kotlin y Jetpack Compose.',
      ),
      highlights: localized(
        [
          'Holiday dates computed offline from Ley Emiliani and Meeus/Jones Easter.',
          'Explorer covering years 1984–2100.',
          'Reminders scheduled with WorkManager.',
          'Home-screen widgets built with Glance.',
        ],
        [
          'Fechas festivas calculadas sin conexión con la Ley Emiliani y la Pascua de Meeus/Jones.',
          'Explorador que abarca los años 1984–2100.',
          'Recordatorios programados con WorkManager.',
          'Widgets en la pantalla de inicio construidos con Glance.',
        ],
      ),
    },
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
    slug: 'caffy-a-magical-world',
    caseStudy: {
      challenge: localized(
        "Showcasing Colombia's culture, gastronomy and landmarks needs a mobile-first experience backed by a reliable API.",
        'Mostrar la cultura, la gastronomía y los lugares emblemáticos de Colombia requiere una experiencia mobile-first respaldada por una API confiable.',
      ),
      approach: localized(
        "Built for Android with Ionic and Angular, Caffy's mobile-first interface is backed by a NestJS API.",
        'Construida para Android con Ionic y Angular, la interfaz mobile-first de Caffy se apoya en una API NestJS.',
      ),
      highlights: localized(
        [
          'Android app built with Ionic and Angular.',
          'Mobile-first interface focused on Colombian culture, gastronomy and landmarks.',
          'NestJS API behind the app.',
          'Public website available at caffy.pages.dev.',
        ],
        [
          'App Android construida con Ionic y Angular.',
          'Interfaz mobile-first centrada en la cultura, la gastronomía y los lugares emblemáticos de Colombia.',
          'API NestJS detrás de la app.',
          'Sitio web público disponible en caffy.pages.dev.',
        ],
      ),
    },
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
    slug: 'repos-trackr',
    caseStudy: {
      challenge: localized(
        "Understanding a GitHub user's repositories at a glance means surfacing stars, forks, languages and commit insights in one place.",
        'Entender de un vistazo los repositorios de un usuario de GitHub implica reunir estrellas, forks, lenguajes e información de commits en un solo lugar.',
      ),
      approach: localized(
        'An Angular 19 web app built with Signals, standalone components and Material, using the GitHub API and a Laravel proxy.',
        'Una aplicación web en Angular 19 construida con Signals, componentes standalone y Material, que usa la API de GitHub y un proxy en Laravel.',
      ),
      highlights: localized(
        [
          'Explore GitHub repositories with stars, forks, language and commit insights.',
          'Angular 19 with Signals, standalone components and Material.',
          'GitHub API access through a Laravel proxy.',
          'Open-source code on GitHub and a live demo website.',
        ],
        [
          'Explora repositorios de GitHub con estrellas, forks, lenguaje e información de commits.',
          'Angular 19 con Signals, componentes standalone y Material.',
          'Acceso a la API de GitHub mediante un proxy en Laravel.',
          'Código abierto en GitHub y un sitio de demostración en vivo.',
        ],
      ),
    },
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
    slug: 'invessoft',
    caseStudy: {
      challenge: localized(
        "Invessoft's platform needed an architecture migration that improved load times, quality and user experience.",
        'La plataforma de Invessoft necesitaba una migración de arquitectura que mejorara los tiempos de carga, la calidad y la experiencia de usuario.',
      ),
      approach: localized(
        'Led the migration to a decoupled Angular + NestJS architecture backed by PostgreSQL, cutting load times by ~50% and improving quality and UX by over 40%.',
        'Lideré la migración a una arquitectura desacoplada Angular + NestJS con PostgreSQL, reduciendo los tiempos de carga en ~50 % y mejorando la calidad y la UX en más del 40 %.',
      ),
      highlights: localized(
        [
          'Platform migrated to a decoupled Angular + NestJS architecture.',
          'Load times reduced by ~50%.',
          'Quality and UX improved by over 40%.',
          'PostgreSQL database layer.',
        ],
        [
          'Plataforma migrada a una arquitectura desacoplada Angular + NestJS.',
          'Tiempos de carga reducidos en ~50 %.',
          'Calidad y UX mejoradas en más del 40 %.',
          'Capa de base de datos PostgreSQL.',
        ],
      ),
    },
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
    slug: 'promediar',
    caseStudy: {
      challenge: localized(
        'Calculating weighted averages and figuring out the grade needed to pass is error-prone; students need a fast tool that works on mobile and desktop.',
        'Calcular promedios ponderados y estimar la nota necesaria para aprobar es propenso a errores; los estudiantes necesitan una herramienta rápida que funcione en móvil y escritorio.',
      ),
      approach: localized(
        'An Angular PWA with reactive forms and configurable grading scales, installable on mobile and desktop.',
        'Una PWA en Angular con formularios reactivos y escalas de calificación configurables, instalable en móvil y escritorio.',
      ),
      highlights: localized(
        [
          'Calculates weighted averages.',
          'Estimates the grade needed to pass.',
          'Configurable grading scales.',
          'Installable PWA for mobile and desktop.',
          'Open-source code and live site.',
        ],
        [
          'Calcula promedios ponderados.',
          'Estima la nota necesaria para aprobar.',
          'Escalas de calificación configurables.',
          'PWA instalable en móvil y escritorio.',
          'Código abierto y sitio en vivo.',
        ],
      ),
    },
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
    slug: 'nshorts',
    caseStudy: {
      challenge: localized(
        'URL shorteners need low-latency reads and writes, which benefits from running close to users at the edge.',
        'Los acortadores de URLs necesitan lecturas y escrituras de baja latencia, algo que favorece ejecutarse cerca de los usuarios en el edge.',
      ),
      approach: localized(
        'Built with Cloudflare Workers, Hono and D1 to handle URL shortening at the edge, with Wrangler-managed database migrations.',
        'Construido con Cloudflare Workers, Hono y D1 para acortar URLs en el edge, con migraciones de base de datos gestionadas por Wrangler.',
      ),
      highlights: localized(
        [
          'URL shortening running on Cloudflare Workers.',
          'Hono API layer with D1 storage.',
          'Low-latency reads and writes at the edge.',
          'Wrangler-managed migrations.',
          'Public API endpoint for URL preview.',
        ],
        [
          'Acortamiento de URLs ejecutándose en Cloudflare Workers.',
          'Capa de API con Hono y almacenamiento en D1.',
          'Lecturas y escrituras de baja latencia en el edge.',
          'Migraciones gestionadas por Wrangler.',
          'Endpoint público de API para vista previa de URL.',
        ],
      ),
    },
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
    slug: 'ninja-frog',
    caseStudy: {
      challenge: localized(
        'A 2D platformer built for fun needs responsive movement, clear scoring and replayability through a high score.',
        'Un juego de plataformas 2D hecho por diversión necesita movimiento fluido, puntuación clara y rejugabilidad mediante un puntaje máximo.',
      ),
      approach: localized(
        'Built in Python with Pygame, the game has players collect fruit for points, dodge enemies, earn extra lives every five fruits and beat their high score.',
        'Construido en Python con Pygame, el juego propone recolectar frutas para sumar puntos, esquivar enemigos, ganar vidas extra cada cinco frutas y superar el puntaje máximo.',
      ),
      highlights: localized(
        [
          '2D platformer built with Python and Pygame.',
          'Fruit collection scoring and enemy dodging.',
          'Extra life awarded every five fruits.',
          'High-score chase.',
          'Source code available on GitHub.',
        ],
        [
          'Juego de plataformas 2D construido con Python y Pygame.',
          'Puntuación al recolectar frutas y esquiva de enemigos.',
          'Vida extra cada cinco frutas.',
          'Búsqueda del puntaje máximo.',
          'Código fuente disponible en GitHub.',
        ],
      ),
    },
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
    slug: 'minizinc-converter',
    caseStudy: {
      challenge: localized(
        'A complexity and optimization course project needed a way to turn chemistry optimization inputs into MiniZinc models.',
        'Un proyecto de curso de complejidad y optimización necesitaba convertir entradas de optimización de química en modelos MiniZinc.',
      ),
      approach: localized(
        'An Angular 17 academic tool that converts chemistry optimization inputs into MiniZinc models.',
        'Una herramienta académica en Angular 17 que convierte entradas de optimización de química en modelos MiniZinc.',
      ),
      highlights: localized(
        [
          'Converts chemistry optimization inputs into MiniZinc models.',
          'Angular 17 interface.',
          'Built for a complexity and optimization course.',
          'Open-source code on GitHub.',
        ],
        [
          'Convierte entradas de optimización de química en modelos MiniZinc.',
          'Interfaz en Angular 17.',
          'Creado para un curso de complejidad y optimización.',
          'Código abierto en GitHub.',
        ],
      ),
    },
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
    slug: 'todo-16',
    caseStudy: {
      challenge: localized(
        'A technical assessment called for a task manager that handled priorities, assignees, filters and completion states through reactive forms.',
        'Una evaluación técnica pedía un gestor de tareas que manejara prioridades, responsables, filtros y estados de finalización mediante formularios reactivos.',
      ),
      approach: localized(
        'Built with Angular 16, Angular Material and RxJS, using reactive forms for task creation and filtering.',
        'Construido con Angular 16, Angular Material y RxJS, usando formularios reactivos para crear y filtrar tareas.',
      ),
      highlights: localized(
        [
          'Task management with priorities and assignees.',
          'Filters and completion states.',
          'Reactive forms powered by RxJS.',
          'Angular Material interface on Angular 16.',
          'Live website and open-source code.',
        ],
        [
          'Gestión de tareas con prioridades y responsables.',
          'Filtros y estados de finalización.',
          'Formularios reactivos impulsados por RxJS.',
          'Interfaz Angular Material en Angular 16.',
          'Sitio en vivo y código abierto.',
        ],
      ),
    },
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
    slug: 'flp-language-pyscheme',
    caseStudy: {
      challenge: localized(
        'A course-designed language needed an interpreter built from scratch for variables, conditionals, loops, strings, structs and procedures.',
        'Un lenguaje diseñado para un curso necesitaba un intérprete construido desde cero para variables, condicionales, ciclos, cadenas, structs y procedimientos.',
      ),
      approach: localized(
        'A Scheme/Racket interpreter implemented from scratch for the course language, covering variables, conditionals, loops, strings, structs and procedures.',
        'Un intérprete de Scheme/Racket implementado desde cero para el lenguaje del curso, con variables, condicionales, ciclos, cadenas, structs y procedimientos.',
      ),
      highlights: localized(
        [
          'Scheme/Racket interpreter for a course-designed language.',
          'Supports variables, conditionals and loops.',
          'Handles strings, structs and procedures.',
          'Implemented from scratch.',
          'Open-source code on GitHub.',
        ],
        [
          'Intérprete de Scheme/Racket para un lenguaje diseñado para un curso.',
          'Soporta variables, condicionales y ciclos.',
          'Maneja cadenas, structs y procedimientos.',
          'Implementado desde cero.',
          'Código abierto en GitHub.',
        ],
      ),
    },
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
  {
    title: 'Froggy Cam',
    slug: 'froggy-cam',
    caseStudy: {
      challenge: localized(
        'Captures taken as evidence can be altered after the fact, so a camera needs a way to prove each image came from a trusted device and was not tampered with.',
        'Las capturas tomadas como evidencia pueden alterarse después; una cámara necesita poder demostrar que cada imagen proviene de un dispositivo confiable y no fue manipulada.',
      ),
      approach: localized(
        'Built with Kotlin, CameraX and Android Keystore, Froggy Cam seals every capture with Android Keystore attestation and links it into a signed evidence chain, verified offline by a pure-JVM CLI.',
        'Construida con Kotlin, CameraX y Android Keystore, Froggy Cam sella cada captura con atestación de Android Keystore y la enlaza en una cadena de evidencia firmada, verificable sin conexión mediante una CLI en JVM pura.',
      ),
      highlights: localized(
        [
          'Seals each capture with Android Keystore attestation.',
          'Links captures into a signed, tamper-evident evidence chain.',
          'Pure-JVM offline verifier CLI checks the chain without a network connection.',
          'Android camera built with Kotlin, CameraX and MapLibre.',
        ],
        [
          'Sella cada captura con atestación de Android Keystore.',
          'Enlaza las capturas en una cadena de evidencia firmada a prueba de manipulación.',
          'CLI verificadora offline en JVM pura que comprueba la cadena sin conexión.',
          'Cámara Android construida con Kotlin, CameraX y MapLibre.',
        ],
      ),
    },
    images: ['/screenshots/froggy-cam-banner.svg'],
    categories: ['Mobile'],
    status: localized('In private development', 'En desarrollo privado'),
    tags: [
      localized('Kotlin', 'Kotlin'),
      localized('CameraX', 'CameraX'),
      localized('Android Keystore', 'Android Keystore'),
      localized('MapLibre', 'MapLibre'),
    ],
    description: localized(
      'Tamper-evident Android camera that seals each capture with Android Keystore attestation into a signed evidence chain, with a pure-JVM offline verifier CLI; in private development.',
      'Cámara Android a prueba de manipulación que sella cada captura con atestación de Android Keystore en una cadena de evidencia firmada, con una CLI verificadora offline en JVM pura; en desarrollo privado.',
    ),
    links: [],
  },
  {
    title: 'ngx-icons-extra',
    slug: 'ngx-icons-extra',
    caseStudy: {
      challenge: localized(
        'Angular apps need a large, consistent icon set without bundling every icon or writing boilerplate wrappers.',
        'Las apps Angular necesitan un conjunto amplio y consistente de iconos sin empaquetarlos todos ni escribir envoltorios repetitivos.',
      ),
      approach: localized(
        'An open-source Angular library published on npm that renders 100,000+ Iconify icons using signals, standalone components and OnPush change detection.',
        'Una librería Angular de código abierto publicada en npm que renderiza 100 000+ iconos de Iconify con signals, componentes standalone y detección de cambios OnPush.',
      ),
      highlights: localized(
        [
          'Renders 100,000+ Iconify icons.',
          'Built with Angular signals and standalone components.',
          'Uses OnPush change detection for predictable rendering.',
          'Published as an open-source package on npm.',
        ],
        [
          'Renderiza 100 000+ iconos de Iconify.',
          'Construida con signals de Angular y componentes standalone.',
          'Detección de cambios OnPush para un renderizado predecible.',
          'Publicada como paquete de código abierto en npm.',
        ],
      ),
    },
    images: ['/screenshots/ngx-icons-extra-banner.svg'],
    categories: ['Open Source'],
    tags: [
      localized('Angular', 'Angular'),
      localized('TypeScript', 'TypeScript'),
      localized('Npm', 'Npm'),
      localized('Signals', 'Signals'),
    ],
    description: localized(
      'Open-source Angular library published on npm that renders 100,000+ Iconify icons with signals, standalone components and OnPush change detection.',
      'Librería Angular de código abierto publicada en npm que renderiza 100 000+ iconos de Iconify con signals, componentes standalone y detección de cambios OnPush.',
    ),
    links: [
      {
        text: localized('View on npm', 'Ver en npm'),
        url: 'https://www.npmjs.com/package/ngx-icons-extra',
      },
    ],
  },
];
