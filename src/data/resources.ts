import { localized, type Localized } from '../i18n/types';

export const RESOURCE_TYPE_LABELS = {
  Library: localized('Library', 'Biblioteca'),
  Tool: localized('Tool', 'Herramienta'),
  Blog: localized('Blog', 'Blog'),
  Reference: localized('Reference', 'Referencia'),
  Gallery: localized('Gallery', 'Galería'),
} as const satisfies Record<string, Localized<string>>;

export type ResourceType = keyof typeof RESOURCE_TYPE_LABELS;

export const RESOURCE_CATEGORY_LABELS = {
  Icons: localized('Icons', 'Íconos'),
  'UI components': localized('UI components', 'Componentes UI'),
  CSS: localized('CSS', 'CSS'),
  'Browser support': localized('Browser support', 'Soporte de navegadores'),
  AI: localized('AI', 'IA'),
  Hardware: localized('Hardware', 'Hardware'),
  Design: localized('Design', 'Diseño'),
  Accessibility: localized('Accessibility', 'Accesibilidad'),
  Performance: localized('Performance', 'Rendimiento'),
  Debugging: localized('Debugging', 'Depuración'),
  Software: localized('Software', 'Software'),
  Utilities: localized('Utilities', 'Utilidades'),
} as const satisfies Record<string, Localized<string>>;

export type ResourceCategory = keyof typeof RESOURCE_CATEGORY_LABELS;

export interface Resource {
  /** Stable slug, unique across the catalog. */
  readonly id: string;
  readonly name: string;
  readonly url: string;
  readonly description: Localized<string>;
  readonly type: ResourceType;
  readonly category: ResourceCategory;
  /**
   * Date the resource was added to the catalog, ISO `YYYY-MM-DD`. Drives the
   * Newest/Oldest order; on equal dates the entry later in the catalog counts
   * as newer, so appending a resource makes it the newest.
   */
  readonly added: string;
  readonly tags?: readonly Localized<string>[];
  /** Preview image URL. */
  readonly image?: string;
  /** Source code URL. */
  readonly repository?: string;
}

/** The catalog shown on the Resources page: adding a resource means adding an object here. */
export const RESOURCES: readonly Resource[] = [
  {
    id: 'iconify',
    added: '2026-11-04',
    name: 'Iconify',
    url: 'https://icon-sets.iconify.design/',
    description: localized(
      'Searchable catalog of open source vector icons from many icon sets, usable in web projects through one unified API.',
      'Catálogo con búsqueda de íconos vectoriales de código abierto de muchos sets, usable en proyectos web mediante una API unificada.',
    ),
    type: 'Library',
    category: 'Icons',
    tags: [
      localized('icons', 'íconos'),
      localized('svg', 'svg'),
      localized('open source', 'código abierto'),
    ],
    repository: 'https://github.com/iconify/iconify',
  },
  {
    id: 'react-bits',
    added: '2026-11-04',
    name: 'React Bits',
    url: 'https://www.reactbits.dev/',
    description: localized(
      'Free, open source animated and interactive React components for building creative websites.',
      'Componentes React animados e interactivos, gratuitos y de código abierto, para construir sitios web creativos.',
    ),
    type: 'Library',
    category: 'UI components',
    tags: [
      localized('react', 'react'),
      localized('animation', 'animación'),
      localized('components', 'componentes'),
    ],
    repository: 'https://github.com/DavidHDev/react-bits',
  },
  {
    id: 'angular-material',
    added: '2026-11-04',
    name: 'Angular Material',
    url: 'https://material.angular.dev/',
    description: localized(
      'Material Design UI components and component infrastructure for Angular applications, by the Angular team.',
      'Componentes UI de Material Design e infraestructura de componentes para aplicaciones Angular, del equipo de Angular.',
    ),
    type: 'Library',
    category: 'UI components',
    tags: [
      localized('angular', 'angular'),
      localized('material design', 'material design'),
      localized('components', 'componentes'),
    ],
    repository: 'https://github.com/angular/components',
  },
  {
    id: 'daisyui',
    added: '2026-11-04',
    name: 'daisyUI',
    url: 'https://daisyui.com/components/',
    description: localized(
      'Tailwind CSS component library with semantic class names, so UI does not need long lists of utilities.',
      'Librería de componentes de Tailwind CSS con nombres de clase semánticos, sin largas listas de utilidades en la UI.',
    ),
    type: 'Library',
    category: 'UI components',
    tags: [
      localized('tailwindcss', 'tailwindcss'),
      localized('css', 'css'),
      localized('components', 'componentes'),
    ],
    repository: 'https://github.com/saadeghi/daisyui',
  },
  {
    id: 'primeng',
    added: '2026-11-04',
    name: 'PrimeNG',
    url: 'https://primeng.dev/',
    description: localized(
      'Collection of accessible, design-agnostic UI components and themes for Angular.',
      'Colección de componentes UI y temas accesibles e independientes del diseño para Angular.',
    ),
    type: 'Library',
    category: 'UI components',
    tags: [
      localized('angular', 'angular'),
      localized('components', 'componentes'),
      localized('themes', 'temas'),
    ],
    repository: 'https://github.com/primefaces/primeng',
  },
  {
    id: 'carmen-ansio-articles',
    added: '2026-11-04',
    name: 'Carmen Ansio’s articles',
    url: 'https://www.carmenansio.com/articles/',
    description: localized(
      'Articles on CSS, animation, design systems and frontend engineering by Carmen Ansio.',
      'Artículos sobre CSS, animación, sistemas de diseño e ingeniería frontend de Carmen Ansio.',
    ),
    type: 'Blog',
    category: 'CSS',
    tags: [
      localized('css', 'css'),
      localized('animation', 'animación'),
      localized('design systems', 'sistemas de diseño'),
    ],
  },
  {
    id: 'chrome-carousel-gallery',
    added: '2026-11-04',
    name: 'Carousel Gallery',
    url: 'https://chrome.dev/carousel/',
    description: localized(
      'Gallery of carousel demos built with CSS alone, no JavaScript, by Adam Argyle from the Chrome team.',
      'Galería de demos de carrusel hechas solo con CSS, sin JavaScript, por Adam Argyle del equipo de Chrome.',
    ),
    type: 'Gallery',
    category: 'CSS',
    tags: [
      localized('css', 'css'),
      localized('carousel', 'carrusel'),
      localized('demos', 'demos'),
    ],
    repository:
      'https://github.com/GoogleChromeLabs/css-web-ui-demos/tree/main/carousels-gallery',
  },
  {
    id: 'caniuse',
    added: '2026-11-04',
    name: 'Can I use',
    url: 'https://caniuse.com/',
    description: localized(
      'Browser support tables for HTML, CSS and JavaScript features across desktop and mobile browsers.',
      'Tablas de compatibilidad de HTML, CSS y JavaScript en navegadores de escritorio y móviles.',
    ),
    type: 'Reference',
    category: 'Browser support',
    tags: [
      localized('compatibility', 'compatibilidad'),
      localized('css', 'css'),
      localized('html', 'html'),
    ],
    repository: 'https://github.com/Fyrd/caniuse',
  },
  {
    id: 'canirun-ai',
    added: '2026-11-04',
    name: 'CanIRun.ai',
    url: 'https://canirun.ai/',
    description: localized(
      'Detects your hardware in the browser and shows which open AI models can run locally on it.',
      'Detecta tu hardware en el navegador y muestra qué modelos de IA abiertos pueden ejecutarse localmente.',
    ),
    type: 'Tool',
    category: 'AI',
    tags: [
      localized('ai', 'ia'),
      localized('llm', 'llm'),
      localized('hardware', 'hardware'),
    ],
    repository: 'https://github.com/midudev/canirun.ai',
  },
  {
    id: 'can-you-run-it',
    added: '2026-11-04',
    name: 'Can You RUN It',
    url: 'https://www.systemrequirementslab.com/cyri',
    description: localized(
      'Checks your PC against the system requirements of a game to tell whether it will run.',
      'Revisa tu PC frente a los requisitos del sistema de un juego para decirte si podrá ejecutarse.',
    ),
    type: 'Tool',
    category: 'Hardware',
    tags: [
      localized('gaming', 'videojuegos'),
      localized('pc', 'pc'),
      localized('system requirements', 'requisitos del sistema'),
    ],
  },
  {
    id: 'spartan',
    added: '2026-11-04',
    name: 'spartan',
    url: 'https://spartan.ng/',
    description: localized(
      'Accessible Angular UI primitives with styles you copy in and customize to build your own component library.',
      'Primitivos UI accesibles para Angular con estilos que copias y personalizas para crear tu propia librería de componentes.',
    ),
    type: 'Library',
    category: 'UI components',
    tags: [
      localized('angular', 'angular'),
      localized('components', 'componentes'),
      localized('accessibility', 'accesibilidad'),
    ],
    repository: 'https://github.com/spartan-ng/spartan',
  },
  {
    id: 'shadcn-ui',
    added: '2026-11-04',
    name: 'shadcn/ui',
    url: 'https://ui.shadcn.com/',
    description: localized(
      'Accessible React components you copy into your project and customize, with a CLI to add them.',
      'Componentes React accesibles que copias en tu proyecto y personalizas, con una CLI para agregarlos.',
    ),
    type: 'Library',
    category: 'UI components',
    tags: [
      localized('react', 'react'),
      localized('components', 'componentes'),
      localized('accessibility', 'accesibilidad'),
    ],
    repository: 'https://github.com/shadcn-ui/ui',
  },
  {
    id: 'modern-css-solutions',
    added: '2026-11-04',
    name: 'Modern CSS Solutions',
    url: 'https://moderncss.dev/',
    description: localized(
      'Articles by Stephanie Eckles on modern CSS techniques that replace old workarounds.',
      'Artículos de Stephanie Eckles sobre técnicas modernas de CSS que reemplazan viejos trucos.',
    ),
    type: 'Blog',
    category: 'CSS',
    tags: [
      localized('css', 'css'),
      localized('layout', 'maquetación'),
      localized('tutorials', 'tutoriales'),
    ],
  },
  {
    id: 'josh-w-comeau',
    added: '2026-11-04',
    name: 'Josh W. Comeau’s blog',
    url: 'https://www.joshwcomeau.com/',
    description: localized(
      'In-depth, interactive tutorials on CSS, animation, React, JavaScript and SVG.',
      'Tutoriales interactivos y a fondo sobre CSS, animación, React, JavaScript y SVG.',
    ),
    type: 'Blog',
    category: 'CSS',
    tags: [
      localized('css', 'css'),
      localized('animation', 'animación'),
      localized('react', 'react'),
    ],
  },
  {
    id: 'oklch-color-picker',
    added: '2026-11-04',
    name: 'OKLCH Color Picker',
    url: 'https://oklch.com/',
    description: localized(
      'Picks colors in the OKLCH color space and converts HEX, RGB or HSL values to OKLCH, by Evil Martians.',
      'Elige colores en el espacio de color OKLCH y convierte valores HEX, RGB o HSL a OKLCH, de Evil Martians.',
    ),
    type: 'Tool',
    category: 'Design',
    tags: [
      localized('color', 'color'),
      localized('oklch', 'oklch'),
      localized('css', 'css'),
    ],
    repository: 'https://github.com/evilmartians/oklch-picker',
  },
  {
    id: 'utopia',
    added: '2026-11-04',
    name: 'Utopia',
    url: 'https://utopia.fyi/',
    description: localized(
      'Calculators for fluid type, space and grid scales that grow smoothly with the viewport width.',
      'Calculadoras de escalas fluidas de tipografía, espacio y grilla que crecen suavemente con el ancho del viewport.',
    ),
    type: 'Tool',
    category: 'Design',
    tags: [
      localized('fluid design', 'diseño fluido'),
      localized('typography', 'tipografía'),
      localized('spacing', 'espaciado'),
    ],
  },
  {
    id: 'aria-apg',
    added: '2026-11-04',
    name: 'ARIA Authoring Practices Guide',
    url: 'https://www.w3.org/WAI/ARIA/apg/',
    description: localized(
      'W3C guide to building accessible widgets and design patterns with ARIA, with working examples.',
      'Guía del W3C para construir widgets accesibles y patrones de diseño con ARIA, con ejemplos funcionales.',
    ),
    type: 'Reference',
    category: 'Accessibility',
    tags: [
      localized('accessibility', 'accesibilidad'),
      localized('aria', 'aria'),
      localized('patterns', 'patrones'),
    ],
    repository: 'https://github.com/w3c/aria-practices',
  },
  {
    id: 'pagespeed-insights',
    added: '2026-11-04',
    name: 'PageSpeed Insights',
    url: 'https://pagespeed.web.dev/',
    description: localized(
      'Google tool that analyzes the performance of a web page and suggests how to make it faster.',
      'Herramienta de Google que analiza el rendimiento de una página web y sugiere cómo hacerla más rápida.',
    ),
    type: 'Tool',
    category: 'Performance',
    tags: [
      localized('performance', 'rendimiento'),
      localized('web vitals', 'web vitals'),
      localized('lighthouse', 'lighthouse'),
    ],
  },
  {
    id: 'squoosh',
    added: '2026-11-04',
    name: 'Squoosh',
    url: 'https://squoosh.app/',
    description: localized(
      'Compresses and converts images in the browser, without uploading them, with a side-by-side comparison.',
      'Comprime y convierte imágenes en el navegador, sin subirlas, con comparación lado a lado.',
    ),
    type: 'Tool',
    category: 'Performance',
    tags: [
      localized('images', 'imágenes'),
      localized('compression', 'compresión'),
      localized('webp', 'webp'),
    ],
    repository: 'https://github.com/GoogleChromeLabs/squoosh',
  },
  {
    id: 'regex101',
    added: '2026-11-04',
    name: 'regex101',
    url: 'https://regex101.com/',
    description: localized(
      'Tests, explains and debugs regular expressions across several flavors, and generates code for them.',
      'Prueba, explica y depura expresiones regulares de varios sabores y genera código para ellas.',
    ),
    type: 'Tool',
    category: 'Debugging',
    tags: [
      localized('regex', 'regex'),
      localized('debugging', 'depuración'),
      localized('testing', 'pruebas'),
    ],
  },
  {
    id: 'ollama',
    added: '2026-11-04',
    name: 'Ollama',
    url: 'https://ollama.com/',
    description: localized(
      'Runs open AI models locally on your own machine from the command line or an API.',
      'Ejecuta modelos de IA abiertos localmente en tu propia máquina desde la línea de comandos o una API.',
    ),
    type: 'Tool',
    category: 'AI',
    tags: [
      localized('ai', 'ia'),
      localized('local models', 'modelos locales'),
      localized('cli', 'cli'),
    ],
    repository: 'https://github.com/ollama/ollama',
  },
  {
    id: 'rustyard',
    added: '2026-12-24',
    name: 'Rustyard',
    url: 'https://rustyard.store/',
    description: localized(
      'Catalog of free Rust-based apps for Windows, macOS and Linux, with verified installs and a desktop helper that replaces everyday programs with Rust alternatives.',
      'Catálogo de aplicaciones gratuitas hechas en Rust para Windows, macOS y Linux, con instalaciones verificadas y una app de escritorio que reemplaza programas por alternativas en Rust.',
    ),
    type: 'Tool',
    category: 'Software',
    tags: [
      localized('rust', 'rust'),
      localized('desktop apps', 'apps de escritorio'),
      localized('open source', 'código abierto'),
    ],
  },
  {
    id: 'shots',
    added: '2026-12-24',
    name: 'Shots',
    url: 'https://shots.so/',
    description: localized(
      'Free browser mockup generator: drop in screenshots to frame them in iPhone, Android, MacBook or browser mockups, with backgrounds, animations and App Store-ready exports.',
      'Generador de mockups gratuito en el navegador: coloca capturas en marcos de iPhone, Android, MacBook o navegador, con fondos, animaciones y exportaciones listas para App Store.',
    ),
    type: 'Tool',
    category: 'Design',
    tags: [
      localized('mockups', 'mockups'),
      localized('screenshots', 'capturas'),
      localized('design', 'diseño'),
      localized('video', 'video'),
    ],
  },
  {
    id: 'gemini-developer-solutions',
    added: '2026-12-24',
    name: 'Gemini Developer Solutions',
    url: 'https://developers.google.com/solutions/catalog',
    description: localized(
      "Google's catalog of recommended architectures, guides and code labs for building AI-powered apps with Gemini, Firebase and Google Cloud.",
      'Catálogo de Google con arquitecturas recomendadas, guías y labs para construir aplicaciones con IA usando Gemini, Firebase y Google Cloud.',
    ),
    type: 'Reference',
    category: 'AI',
    tags: [
      localized('ai', 'ia'),
      localized('gemini', 'gemini'),
      localized('google cloud', 'google cloud'),
      localized('architecture', 'arquitectura'),
    ],
  },
  {
    id: 'google-labs',
    added: '2026-12-24',
    name: 'Google Labs',
    url: 'https://labs.google/',
    description: localized(
      "Google's hub of experimental AI tools and research prototypes across games, music, learning, coding and creative experiments, open for early testing.",
      'Centro de herramientas experimentales de IA y prototipos de investigación de Google en juegos, música, aprendizaje, código y experimentos creativos, abiertos para pruebas tempranas.',
    ),
    type: 'Tool',
    category: 'AI',
    tags: [
      localized('ai', 'ia'),
      localized('experiments', 'experimentos'),
      localized('google', 'google'),
      localized('tools', 'herramientas'),
    ],
  },
  {
    id: 'jellykit',
    added: '2026-12-24',
    name: 'Jellykit',
    url: 'https://jellykit.site/',
    description: localized(
      '552 free browser tools for photos, PDFs, data, code and files — everything runs locally in your browser and your files never leave the device. No sign-up, no install.',
      '552 herramientas gratuitas en el navegador para fotos, PDF, datos, código y archivos: todo se procesa localmente y tus archivos nunca salen del dispositivo. Sin registro ni instalación.',
    ),
    type: 'Tool',
    category: 'Utilities',
    tags: [
      localized('tools', 'herramientas'),
      localized('privacy', 'privacidad'),
      localized('pdf', 'pdf'),
      localized('images', 'imágenes'),
    ],
  },
  {
    id: 'angular-material-custom-themes',
    added: '2026-12-27',
    name: 'Usando temas personalizados con Angular Material',
    url: 'https://www.linkedin.com/pulse/usando-temas-personalizados-con-angular-material-en-hernandez-pardo-ymxce/',
    description: localized(
      'Hands-on guide to Angular Material 19 custom themes: generate palettes with the Material schematic, apply mat.theme for light/dark, combine multiple themes and reuse the exported CSS system variables in your own components.',
      'Guía práctica de temas personalizados en Angular Material 19: genera paletas con el schematic de Material, aplica mat.theme para claro/oscuro, combina varios temas y reutiliza las variables CSS del sistema en tus propios componentes.',
    ),
    type: 'Blog',
    category: 'UI components',
    tags: [
      localized('angular', 'angular'),
      localized('angular material', 'angular material'),
      localized('theming', 'temas'),
      localized('sass', 'sass'),
    ],
  },
];

/** The default order comes first. */
export const SORT_ORDERS = ['A–Z', 'Z–A', 'Newest', 'Oldest'] as const;

export type SortOrder = (typeof SORT_ORDERS)[number];

export const SORT_ORDER_LABELS: Record<SortOrder, Localized<string>> = {
  'A–Z': localized('A–Z', 'A–Z'),
  'Z–A': localized('Z–A', 'Z–A'),
  Newest: localized('Newest', 'Más recientes'),
  Oldest: localized('Oldest', 'Más antiguos'),
};

const collator = new Intl.Collator('en', {
  sensitivity: 'base',
  numeric: true,
});

/**
 * Returns a sorted copy of the resources; the input is never mutated.
 * Ties keep catalog order, except for dates: on equal `added` dates the entry
 * later in the catalog counts as newer.
 */
export function sortResources(
  items: readonly Resource[],
  order: SortOrder
): Resource[] {
  const indexed = items.map((resource, index) => ({ resource, index }));

  indexed.sort((a, b) => {
    switch (order) {
      case 'A–Z':
        return collator.compare(a.resource.name, b.resource.name) || a.index - b.index;
      case 'Z–A':
        return collator.compare(b.resource.name, a.resource.name) || a.index - b.index;
      case 'Newest':
        return (
          compareDates(b.resource.added, a.resource.added) || b.index - a.index
        );
      case 'Oldest':
        return (
          compareDates(a.resource.added, b.resource.added) || a.index - b.index
        );
      default: {
        const unreachable: never = order;
        return unreachable;
      }
    }
  });

  return indexed.map(({ resource }) => resource);
}

/** ISO `YYYY-MM-DD` dates order correctly as plain strings. */
function compareDates(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}
