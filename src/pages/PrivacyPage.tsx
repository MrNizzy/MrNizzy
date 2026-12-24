import { MailIcon } from '../components/Icons';
import { CONTACT_EMAIL } from '../data/home';
import { localized, useI18n, type Language, type Localized } from '../i18n';

const LAST_UPDATED_ISO = '2026-12-24';
const LAST_UPDATED_FORMATS: Record<Language, Intl.DateTimeFormat> = {
  en: new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }),
  es: new Intl.DateTimeFormat('es-CO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }),
};
const MAILTO_HREF = `mailto:${CONTACT_EMAIL}`;

const TOC_SECTIONS = [
  {
    id: 'apps',
    index: '01',
    label: localized('Apps covered', 'Aplicaciones cubiertas'),
  },
  {
    id: 'datos',
    index: '02',
    label: localized(
      'What data we process and why',
      'Qué datos tratamos y para qué',
    ),
  },
  {
    id: 'permisos',
    index: '03',
    label: localized(
      'Permissions and features by app',
      'Permisos y funciones por aplicación',
    ),
  },
  {
    id: 'terceros',
    index: '04',
    label: localized(
      'Network, third parties and platform services',
      'Red, terceros y servicios de plataforma',
    ),
  },
  {
    id: 'seguridad',
    index: '05',
    label: localized(
      'Retention, deletion and security',
      'Conservación, eliminación y seguridad',
    ),
  },
  {
    id: 'derechos',
    index: '06',
    label: localized(
      'Your rights and contact (Law 1581 of 2012)',
      'Tus derechos y contacto (Ley 1581 de 2012)',
    ),
  },
] as const;

interface PermissionItem {
  label?: Localized<string>;
  text: Localized<string>;
}

const SPRINTARIA_PERMISSIONS: readonly PermissionItem[] = [
  {
    label: localized(
      'Precise and approximate location',
      'Ubicación precisa y aproximada',
    ),
    text: localized(
      ' together with a foreground location service to record running or walking routes while the session is active.',
      ' junto con un servicio de ubicación en primer plano para registrar rutas de carrera o caminata mientras la sesión está activa.',
    ),
  },
  {
    label: localized('Activity recognition', 'Reconocimiento de actividad'),
    text: localized(
      ' to detect physical activity during the workout.',
      ' para detectar la actividad física durante el entrenamiento.',
    ),
  },
  {
    label: localized('Notifications', 'Notificaciones'),
    text: localized(
      ' to show the recording status and session-related notices.',
      ' para mostrar el estado de la grabación y avisos relacionados con la sesión.',
    ),
  },
  {
    label: localized(
      'Receive boot completed',
      'Recibir el inicio del sistema',
    ),
    text: localized(
      " to keep the application's intended services and reminders working after the device restarts.",
      ' para mantener el funcionamiento previsto de los servicios y recordatorios de la aplicación tras reiniciar el dispositivo.',
    ),
  },
  {
    label: localized(
      'Write to Health Connect',
      'Escritura en Health Connect',
    ),
    text: localized(
      ' (exercise, exercise route and distance) requested only when the user starts an export. Health Connect is a third-party Google service.',
      ' (ejercicio, ruta de ejercicio y distancia) solicitada solo cuando el usuario inicia una exportación. Health Connect es un servicio de terceros de Google.',
    ),
  },
  {
    label: localized('Internet', 'Internet'),
    text: localized(
      ' and network state used only to download optional offline map packs by city. There is no account or backend associated with that download.',
      ' y estado de red utilizados únicamente para descargar paquetes opcionales de mapas sin conexión por ciudad. No existe cuenta ni backend asociado a esa descarga.',
    ),
  },
  {
    label: localized('Optional photos', 'Fotos opcionales'),
    text: localized(
      ' attached to a session, stored locally on the device.',
      ' adjuntas a una sesión, almacenadas localmente en el dispositivo.',
    ),
  },
  {
    text: localized(
      "Exports to GPX or Health Connect are initiated by the user, and the resulting files or records remain outside the application's control.",
      'Las exportaciones a GPX o a Health Connect son iniciadas por el usuario y los archivos o registros resultantes quedan fuera del control de la aplicación.',
    ),
  },
];

const PRIVACY_COPY = {
  eyebrow: localized('06 / Privacy', '06 / Privacidad'),
  title: localized(
    'Privacy Policy — MrNizzy Android Apps',
    'Política de Privacidad — Aplicaciones Android de MrNizzy',
  ),
  updatedLabel: localized('Updated:', 'Actualizado el:'),
  readingTime: localized(
    'Reading time: 7 minutes',
    'Tiempo de lectura: 7 minutos',
  ),
  intro: localized(
    'This policy describes how the four Android applications developed by MrNizzy (Brallan Hernandez) handle data: what information they handle, for what purpose, what permissions they request, and how you can exercise your rights. The applications are ',
    'Esta política describe cómo las cuatro aplicaciones Android desarrolladas por MrNizzy (Brallan Hernandez) tratan los datos: qué información manejan, con qué finalidad, qué permisos solicitan y cómo puedes ejercer tus derechos. Las aplicaciones son ',
  ),
  and: localized('and', 'y'),
  policyContentsAria: localized(
    'Contents of the policy',
    'Contenido de la política',
  ),
  contents: localized('Contents', 'Contenido'),
  appsTitle: localized('Apps covered', 'Aplicaciones cubiertas'),
  appsIntro: localized(
    'This policy applies to the following Android applications developed by MrNizzy (Brallan Hernandez), Colombia:',
    'Esta política aplica a las siguientes aplicaciones para Android desarrolladas por MrNizzy (Brallan Hernandez), Colombia:',
  ),
  sprintariaDesc: localized(
    'Android application for recording running and walking workouts. It works with an offline-first approach: it stores routes and sessions locally on the device and requires no accounts or backend.',
    'Aplicación Android para registrar entrenamientos de carrera y caminata. Funciona con un enfoque offline-first: guarda las rutas y sesiones localmente en el dispositivo y no requiere cuentas ni backend.',
  ),
  policeDesc: localized(
    'A fully offline reader of Law 1801 of 2016. It lets you browse the articles, save favorites, and share articles through the Android share menu.',
    'Lector completamente offline de la Ley 1801 de 2016. Permite consultar el articulado, guardar favoritos y compartir artículos mediante el menú de compartir de Android.',
  ),
  transitDesc: localized(
    'A fully offline reader of Law 769 of 2002. The regulatory content is bundled as an asset in the application and can be viewed without an internet connection.',
    'Lector completamente offline de la Ley 769 de 2002. El contenido normativo se incluye como activo empaquetado en la aplicación y se puede consultar sin conexión a internet.',
  ),
  calendarDesc: localized(
    'An offline calendar of Colombian holidays. It lets you check holiday dates and configure optional local reminders, without an internet connection.',
    'Calendario offline de festivos colombianos. Permite consultar fechas festivas y configurar recordatorios locales opcionales, sin conexión a internet.',
  ),
  appsDistributionPrefix: localized(
    'All applications are distributed for Android through the Google Play Store. The controller is MrNizzy (Brallan Hernandez), with contact email ',
    'Todas las aplicaciones se distribuyen para la plataforma Android a través de Google Play Store. El responsable es MrNizzy (Brallan Hernandez), con correo de contacto ',
  ),
  dataTitle: localized(
    'What data we process and why',
    'Qué datos tratamos y para qué',
  ),
  dataIntro: localized(
    'In all four applications, data remains stored locally on the device. No application creates user accounts, includes telemetry or analytics, shows ads, or sells or shares personal data with third parties. The applications do not depend on developer servers.',
    'En las cuatro aplicaciones los datos permanecen almacenados localmente en el dispositivo. Ninguna aplicación crea cuentas de usuario, presenta telemetría o analítica, muestra anuncios ni vende o comparte datos personales con terceros. Las aplicaciones no dependen de servidores del desarrollador.',
  ),
  localDataTitle: localized(
    'Local data in all applications',
    'Datos locales en todas las aplicaciones',
  ),
  localDataBody: localized(
    "Each application's preferences, settings and configuration are saved in the device's local storage. In the regulatory readers and the calendar, this includes favorites, appearance settings, reminders and local widget data.",
    'Las preferencias, los ajustes y la configuración de cada aplicación se guardan en el almacenamiento local del dispositivo. En los lectores normativos y en el calendario, esto incluye favoritos, ajustes de apariencia, recordatorios y datos de widgets locales.',
  ),
  sprintariaDataTitle: localized(
    'Activity and location data in Sprintaria',
    'Datos de actividad y ubicación en Sprintaria',
  ),
  sprintariaDataBody: localized(
    "Sprintaria is the only application that processes sensor and location data. To record a workout, the application stores locally the GPS route points, the summaries derived from each session, the downloaded offline map packs, preferences and, if the user chooses, photos associated with a session. This data is stored in the application's private storage (including the local Room database).",
    'Sprintaria es la única aplicación que trata datos de sensores y ubicación. Para registrar un entrenamiento, la aplicación almacena localmente los puntos de ruta GPS, los resúmenes derivados de cada sesión, los paquetes de mapas sin conexión descargados, las preferencias y, si el usuario lo decide, las fotos asociadas a una sesión. Estos datos se guardan en el almacenamiento privado de la aplicación (incluida la base de datos local Room).',
  ),
  noDoTitle: localized(
    'What we do not do with data',
    'Lo que no hacemos con los datos',
  ),
  noDoItems: localized(
    [
      'We do not request registration or create user accounts.',
      'We do not collect telemetry or use analytics SDKs.',
      'We do not show ads or sell personal data.',
      'We do not sync data between devices or send it to developer servers.',
    ],
    [
      'No solicitamos registro ni creamos cuentas de usuario.',
      'No recopilamos telemetría ni utilizamos SDK de analítica.',
      'No mostramos anuncios ni vendemos datos personales.',
      'No sincronizamos datos entre dispositivos ni los enviamos a servidores del desarrollador.',
    ],
  ),
  permissionsTitle: localized(
    'Permissions and features by app',
    'Permisos y funciones por aplicación',
  ),
  permissionsIntro: localized(
    'Each application declares only the permissions necessary for its features. The per-application details are as follows:',
    'Cada aplicación declara únicamente los permisos necesarios para sus funciones. El detalle por aplicación es el siguiente:',
  ),
  policePermissions: localized(
    [
      'It does not request runtime permissions nor declare the internet permission.',
      'It stores favorites and settings locally on the device.',
      'It requires no accounts or synchronization.',
      'Sharing articles only happens when the user initiates it through the Android share menu.',
    ],
    [
      'No solicita permisos de ejecución (en tiempo de ejecución) ni declara permiso de internet.',
      'Guarda favoritos y ajustes localmente en el dispositivo.',
      'No requiere cuentas ni sincronización.',
      'Compartir artículos solo ocurre cuando el usuario lo inicia mediante el menú de compartir de Android.',
    ],
  ),
  transitPermissions: localized(
    [
      'It does not request runtime permissions nor declare the internet permission; it has no network access at runtime.',
      'It stores favorites and settings locally on the device.',
      'It requires no accounts or synchronization.',
      'The regulatory content is an asset bundled in the application and verified by the build process; authoring tools are not part of the runtime operation.',
    ],
    [
      'No solicita permisos de ejecución ni declara permiso de internet; no tiene acceso a la red en tiempo de ejecución.',
      'Guarda favoritos y ajustes localmente en el dispositivo.',
      'No requiere cuentas ni sincronización.',
      'El contenido normativo es un activo incluido en la aplicación y verificado por el proceso de construcción; las herramientas de autoría no forman parte del funcionamiento en tiempo de ejecución.',
    ],
  ),
  calendarPermissions: localized(
    [
      'It requests only the optional notifications permission for the local reminders the user chooses to enable.',
      'It does not declare the internet permission.',
      'It stores appearance, reminders and preferences locally on the device (DataStore), and widgets work locally.',
      'It requires no accounts or synchronization.',
    ],
    [
      'Solicita únicamente el permiso opcional de notificaciones para los recordatorios locales que el usuario decida activar.',
      'No declara permiso de internet.',
      'Guarda apariencia, recordatorios y preferencias localmente en el dispositivo (DataStore), y los widgets funcionan de forma local.',
      'No requiere cuentas ni sincronización.',
    ],
  ),
  thirdPartiesTitle: localized(
    'Network, third parties and platform services',
    'Red, terceros y servicios de plataforma',
  ),
  sprintariaNetworkTitle: localized(
    'Network use in Sprintaria',
    'Uso de la red en Sprintaria',
  ),
  sprintariaNetworkBody: localized(
    'The only network use in Sprintaria is the optional download of offline map packs by city. That download does not require a user account and is not associated with a developer backend. The other three applications work completely offline.',
    'El único uso de la red en Sprintaria es la descarga opcional de paquetes de mapas sin conexión por ciudad. Esa descarga no requiere cuenta de usuario y no está asociada a un backend del desarrollador. Las otras tres aplicaciones funcionan completamente sin conexión.',
  ),
  healthConnectTitle: localized(
    'Exports to Health Connect (Google)',
    'Exportaciones a Health Connect (Google)',
  ),
  healthConnectBody: localized(
    "If the user chooses to export a session to Health Connect, the write is performed to a third-party Google service. Subsequent processing of those records is governed by Health Connect's and Google's terms and privacy policies.",
    'Si el usuario decide exportar una sesión a Health Connect, la escritura se realiza en un servicio de terceros de Google. El tratamiento posterior de esos registros se rige por los términos y las políticas de privacidad de Health Connect y de Google.',
  ),
  googlePlayTitle: localized(
    'Distribution on Google Play',
    'Distribución en Google Play',
  ),
  googlePlayBody: localized(
    "The applications are distributed through the Google Play Store. Data processed by Google Play as the distribution platform is subject to Google's policies and terms.",
    'Las aplicaciones se distribuyen a través de Google Play Store. Los datos procesados por Google Play como plataforma de distribución están sujetos a las políticas y los términos de Google.',
  ),
  noServersTitle: localized(
    'No own servers or data sales',
    'Sin servidores propios ni venta de datos',
  ),
  noServersBody: localized(
    'The developer does not operate servers or backend for these applications. We do not sell or share personal data with third parties, do not include ads, and do not integrate analytics SDKs.',
    'El desarrollador no opera servidores ni backend para estas aplicaciones. No vendemos ni compartimos datos personales con terceros, no incluimos anuncios y no integramos SDK de analítica.',
  ),
  securityTitle: localized(
    'Retention, deletion and security',
    'Conservación, eliminación y seguridad',
  ),
  localStorageTitle: localized(
    'Local storage and deletion',
    'Almacenamiento local y eliminación',
  ),
  localStorageBody: localized(
    "Data is saved in each application's local or private storage. Uninstalling the application or clearing its stored data deletes the associated local information.",
    'Los datos se guardan en el almacenamiento local o privado de cada aplicación. Desinstalar la aplicación o borrar sus datos almacenados elimina la información local asociada.',
  ),
  exportedCopiesTitle: localized(
    'Exported copies and Health Connect',
    'Copias exportadas y Health Connect',
  ),
  exportedCopiesBody: localized(
    'Exported GPX files and records sent to Health Connect are copies controlled by the user outside the application. There is no information on developer servers that needs to be deleted.',
    'Los archivos GPX exportados y los registros enviados a Health Connect son copias controladas por el usuario fuera de la aplicación. No existe información en servidores del desarrollador que deba eliminarse.',
  ),
  offlineTitle: localized(
    'Offline-first design and no telemetry',
    'Diseño offline-first y sin telemetría',
  ),
  offlineBody: localized(
    'The applications are designed to work locally, without telemetry or analytics. Collection is limited to the data necessary for the features described in this policy.',
    'Las aplicaciones están diseñadas para funcionar localmente, sin telemetría ni analítica. La recopilación se limita a los datos necesarios para las funciones descritas en esta política.',
  ),
  securityChangesTitle: localized(
    'Reasonable security and changes',
    'Seguridad razonable y cambios',
  ),
  securityChangesBody: localized(
    'We apply reasonable measures to protect information, although no system is completely infallible or 100% secure. Changes to this policy will be published on this page with the corresponding update date.',
    'Aplicamos medidas razonables para proteger la información, aunque ningún sistema es completamente infalible ni 100 % seguro. Los cambios en esta política se publicarán en esta página con la fecha de actualización correspondiente.',
  ),
  rightsTitle: localized(
    'Your rights and contact (Law 1581 of 2012)',
    'Tus derechos y contacto (Ley 1581 de 2012)',
  ),
  rightsHeading: localized(
    'Access, correction and deletion rights',
    'Derechos de acceso, corrección y eliminación',
  ),
  rightsBody: localized(
    "Under Colombia's Law 1581 of 2012, you may request access to your data, request correction of inaccurate information, and request deletion of your personal data.",
    'De acuerdo con la Ley 1581 de 2012 de Colombia, puedes solicitar el acceso a tus datos, pedir la corrección de información inexacta y solicitar la eliminación de tus datos personales.',
  ),
  rightsItems: localized(
    [
      'Request access to your stored data',
      'Request correction of inaccurate information',
      'Request deletion of personal data',
    ],
    [
      'Solicitar acceso a tus datos almacenados',
      'Pedir corrección de información inexacta',
      'Solicitar eliminación de datos personales',
    ],
  ),
  rightsLocalNote: localized(
    "Because data is stored locally on your device, most actions are performed directly on the device itself, for example by clearing the application's data or uninstalling it. For privacy inquiries or requests, you can also write to the contact email.",
    'Como los datos se almacenan localmente en tu dispositivo, la mayoría de las acciones se realizan directamente en el mismo dispositivo, por ejemplo al borrar los datos de la aplicación o desinstalarla. Para consultas o solicitudes sobre privacidad también puedes escribir al correo de contacto.',
  ),
  contactTitle: localized('Contact channel', 'Canal de contacto'),
  contactIntro: localized(
    'To exercise your rights or ask privacy questions:',
    'Para ejercer tus derechos o consultas sobre privacidad:',
  ),
  footerNote: localized(
    'This policy applies to versions distributed through the Google Play Store and to future updates. We recommend reviewing the store listing and the applicable privacy statements for each application.',
    'Esta política aplica a las versiones distribuidas a través de Google Play Store y a futuras actualizaciones. Recomendamos revisar la ficha de la tienda y las declaraciones de privacidad aplicables de cada aplicación.',
  ),
};

const PARAGRAPH_CLASS =
  'max-w-2xl text-base leading-relaxed text-fg-muted';

const LIST_CLASS =
  'grid max-w-2xl list-disc gap-2 pl-5 text-base leading-relaxed marker:text-accent';

const SUBHEADING_CLASS =
  'font-display text-lg font-semibold text-fg sm:text-xl';

const SECTION_HEADER_CLASS =
  'flex items-baseline gap-3 sm:gap-4';

const SECTION_CLASS =
  'scroll-mt-28 border-t border-line pt-7 sm:pt-9';

const APP_CARD_CLASS =
  'min-w-0 border-l-2 border-line pl-4 sm:pl-5';

const CARD_CLASS =
  'grid min-w-0 gap-4 rounded-xl border border-line bg-surface/30 p-5';

export function PrivacyPage() {
  const { language, t } = useI18n();
  const lastUpdatedLabel = LAST_UPDATED_FORMATS[language].format(
    new Date(LAST_UPDATED_ISO),
  );

  return (
    <article
      lang={language}
      aria-labelledby="privacy-title"
      className="relative mx-auto w-full max-w-6xl px-4 pt-32 pb-24 sm:px-6 sm:pt-36 lg:px-8"
    >
      <header className="grid min-w-0 gap-5">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="flex items-center gap-1">
            <span className="size-2 rounded-[2px] bg-accent" />
            <span className="size-2 rounded-[2px] bg-iris" />
            <span className="size-2 rounded-[2px] bg-accent/50" />
          </span>
          <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-fg-subtle">
            {t(PRIVACY_COPY.eyebrow)}
          </span>
        </div>

        <div className="grid min-w-0 gap-4">
          <h1
            id="privacy-title"
            className="font-display text-[clamp(2rem,5.6vw,3.9rem)] font-bold leading-[1.02] tracking-[-0.035em] text-balance text-fg"
          >
            {t(PRIVACY_COPY.title)}
          </h1>

          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.7rem] tracking-[0.02em] text-fg-subtle sm:text-xs">
            <span>
              {t(PRIVACY_COPY.updatedLabel)}{' '}
              <time dateTime={LAST_UPDATED_ISO} className="text-fg-muted">
                {lastUpdatedLabel}
              </time>
            </span>
            <span aria-hidden="true" className="text-line-strong">
              ·
            </span>
            <span>{t(PRIVACY_COPY.readingTime)}</span>
          </p>

          <p className="max-w-3xl text-base leading-relaxed text-fg-muted sm:text-lg">
            {t(PRIVACY_COPY.intro)}
            <strong className="font-semibold text-fg">Sprintaria</strong>,{' '}
            <strong className="font-semibold text-fg">
              Código de Policía Colombia
            </strong>
            ,{' '}
            <strong className="font-semibold text-fg">
              Código de Tránsito Colombia
            </strong>{' '}
            {t(PRIVACY_COPY.and)}{' '}
            <strong className="font-semibold text-fg">
              Calendario Festivo de Colombia
            </strong>
            .
          </p>
        </div>
      </header>

      <div className="mt-10 grid min-w-0 gap-8 border-t border-line pt-8 md:mt-12 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14">
        <nav
          aria-label={t(PRIVACY_COPY.policyContentsAria)}
          className="min-w-0 lg:sticky lg:top-28 lg:self-start"
        >
          <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-fg-subtle">
            {t(PRIVACY_COPY.contents)}
          </p>
          <ol
            role="list"
            className="mt-3 grid gap-1 border-t border-line pt-3 sm:grid-cols-2 sm:gap-x-4 lg:grid-cols-1"
          >
            {TOC_SECTIONS.map((section) => (
              <li
                key={section.id}
                className="min-w-0 border-b border-line/70 last:border-b-0 sm:border-b-0 lg:border-b-0"
              >
                <a
                  href={`#${section.id}`}
                  className="group flex min-h-11 items-center gap-2.5 rounded-lg px-1 py-2 text-sm leading-snug text-fg-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-mono text-[0.65rem] font-semibold tabular-nums text-accent"
                  >
                    {section.index}
                  </span>
                  <span className="min-w-0 break-words group-hover:text-accent">
                    {t(section.label)}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="grid min-w-0 gap-10 sm:gap-12">
          <section
            id="apps"
            aria-labelledby="apps-title"
            className={SECTION_CLASS}
          >
            <div className={SECTION_HEADER_CLASS}>
              <span
                aria-hidden="true"
                className="shrink-0 font-mono text-[0.68rem] font-semibold tabular-nums text-accent"
              >
                01
              </span>
              <h2
                id="apps-title"
                className="min-w-0 font-display text-2xl font-bold tracking-[-0.03em] text-fg sm:text-3xl"
              >
                {t(PRIVACY_COPY.appsTitle)}
              </h2>
            </div>

            <div className="mt-5 grid gap-5">
              <p className={PARAGRAPH_CLASS}>
                {t(PRIVACY_COPY.appsIntro)}
              </p>

              <div className="grid min-w-0 gap-8 sm:gap-10">
                <div className={APP_CARD_CLASS}>
                  <h3 className={SUBHEADING_CLASS}>Sprintaria</h3>
                  <p className={`mt-3 ${PARAGRAPH_CLASS}`}>
                    {t(PRIVACY_COPY.sprintariaDesc)}
                  </p>
                </div>

                <div className={APP_CARD_CLASS}>
                  <h3 className={SUBHEADING_CLASS}>
                    Código de Policía Colombia
                  </h3>
                  <p className={`mt-3 ${PARAGRAPH_CLASS}`}>
                    {t(PRIVACY_COPY.policeDesc)}
                  </p>
                </div>

                <div className={APP_CARD_CLASS}>
                  <h3 className={SUBHEADING_CLASS}>
                    Código de Tránsito Colombia
                  </h3>
                  <p className={`mt-3 ${PARAGRAPH_CLASS}`}>
                    {t(PRIVACY_COPY.transitDesc)}
                  </p>
                </div>

                <div className={APP_CARD_CLASS}>
                  <h3 className={SUBHEADING_CLASS}>
                    Calendario Festivo de Colombia
                  </h3>
                  <p className={`mt-3 ${PARAGRAPH_CLASS}`}>
                    {t(PRIVACY_COPY.calendarDesc)}
                  </p>
                </div>
              </div>

              <p className={PARAGRAPH_CLASS}>
                {t(PRIVACY_COPY.appsDistributionPrefix)}
                <a
                  href={MAILTO_HREF}
                  className="font-medium break-all text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </div>
          </section>

          <section
            id="datos"
            aria-labelledby="datos-title"
            className={SECTION_CLASS}
          >
            <div className={SECTION_HEADER_CLASS}>
              <span
                aria-hidden="true"
                className="shrink-0 font-mono text-[0.68rem] font-semibold tabular-nums text-accent"
              >
                02
              </span>
              <h2
                id="datos-title"
                className="min-w-0 font-display text-2xl font-bold tracking-[-0.03em] text-fg sm:text-3xl"
              >
                {t(PRIVACY_COPY.dataTitle)}
              </h2>
            </div>

            <div className="mt-5 grid gap-5">
              <p className={PARAGRAPH_CLASS}>
                {t(PRIVACY_COPY.dataIntro)}
              </p>

              <div className={CARD_CLASS}>
                <h3 className={SUBHEADING_CLASS}>
                  {t(PRIVACY_COPY.localDataTitle)}
                </h3>
                <p className={PARAGRAPH_CLASS}>
                  {t(PRIVACY_COPY.localDataBody)}
                </p>
              </div>

              <div className={CARD_CLASS}>
                <h3 className={SUBHEADING_CLASS}>
                  {t(PRIVACY_COPY.sprintariaDataTitle)}
                </h3>
                <p className={PARAGRAPH_CLASS}>
                  {t(PRIVACY_COPY.sprintariaDataBody)}
                </p>
              </div>

              <div className={CARD_CLASS}>
                <h3 className={SUBHEADING_CLASS}>
                  {t(PRIVACY_COPY.noDoTitle)}
                </h3>
                <ul role="list" className={LIST_CLASS}>
                  {t(PRIVACY_COPY.noDoItems).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section
            id="permisos"
            aria-labelledby="permisos-title"
            className={SECTION_CLASS}
          >
            <div className={SECTION_HEADER_CLASS}>
              <span
                aria-hidden="true"
                className="shrink-0 font-mono text-[0.68rem] font-semibold tabular-nums text-accent"
              >
                03
              </span>
              <h2
                id="permisos-title"
                className="min-w-0 font-display text-2xl font-bold tracking-[-0.03em] text-fg sm:text-3xl"
              >
                {t(PRIVACY_COPY.permissionsTitle)}
              </h2>
            </div>

            <div className="mt-5 grid gap-5">
              <p className={PARAGRAPH_CLASS}>
                {t(PRIVACY_COPY.permissionsIntro)}
              </p>

              <div className="grid min-w-0 gap-8 sm:gap-10">
                <div className={APP_CARD_CLASS}>
                  <h3 className={SUBHEADING_CLASS}>Sprintaria</h3>
                  <ul role="list" className={`mt-3 ${LIST_CLASS}`}>
                    {SPRINTARIA_PERMISSIONS.map((item, index) => (
                      <li key={index}>
                        {item.label ? (
                          <strong className="font-semibold text-fg">
                            {t(item.label)}
                          </strong>
                        ) : null}
                        {t(item.text)}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={APP_CARD_CLASS}>
                  <h3 className={SUBHEADING_CLASS}>
                    Código de Policía Colombia
                  </h3>
                  <ul role="list" className={`mt-3 ${LIST_CLASS}`}>
                    {t(PRIVACY_COPY.policePermissions).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className={APP_CARD_CLASS}>
                  <h3 className={SUBHEADING_CLASS}>
                    Código de Tránsito Colombia
                  </h3>
                  <ul role="list" className={`mt-3 ${LIST_CLASS}`}>
                    {t(PRIVACY_COPY.transitPermissions).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className={APP_CARD_CLASS}>
                  <h3 className={SUBHEADING_CLASS}>
                    Calendario Festivo de Colombia
                  </h3>
                  <ul role="list" className={`mt-3 ${LIST_CLASS}`}>
                    {t(PRIVACY_COPY.calendarPermissions).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section
            id="terceros"
            aria-labelledby="terceros-title"
            className={SECTION_CLASS}
          >
            <div className={SECTION_HEADER_CLASS}>
              <span
                aria-hidden="true"
                className="shrink-0 font-mono text-[0.68rem] font-semibold tabular-nums text-accent"
              >
                04
              </span>
              <h2
                id="terceros-title"
                className="min-w-0 font-display text-2xl font-bold tracking-[-0.03em] text-fg sm:text-3xl"
              >
                {t(PRIVACY_COPY.thirdPartiesTitle)}
              </h2>
            </div>

            <div className="mt-5 grid gap-5">
              <div className={CARD_CLASS}>
                <h3 className={SUBHEADING_CLASS}>
                  {t(PRIVACY_COPY.sprintariaNetworkTitle)}
                </h3>
                <p className={PARAGRAPH_CLASS}>
                  {t(PRIVACY_COPY.sprintariaNetworkBody)}
                </p>
              </div>

              <div className={CARD_CLASS}>
                <h3 className={SUBHEADING_CLASS}>
                  {t(PRIVACY_COPY.healthConnectTitle)}
                </h3>
                <p className={PARAGRAPH_CLASS}>
                  {t(PRIVACY_COPY.healthConnectBody)}
                </p>
              </div>

              <div className={CARD_CLASS}>
                <h3 className={SUBHEADING_CLASS}>
                  {t(PRIVACY_COPY.googlePlayTitle)}
                </h3>
                <p className={PARAGRAPH_CLASS}>
                  {t(PRIVACY_COPY.googlePlayBody)}
                </p>
              </div>

              <div className={CARD_CLASS}>
                <h3 className={SUBHEADING_CLASS}>
                  {t(PRIVACY_COPY.noServersTitle)}
                </h3>
                <p className={PARAGRAPH_CLASS}>
                  {t(PRIVACY_COPY.noServersBody)}
                </p>
              </div>
            </div>
          </section>

          <section
            id="seguridad"
            aria-labelledby="seguridad-title"
            className={SECTION_CLASS}
          >
            <div className={SECTION_HEADER_CLASS}>
              <span
                aria-hidden="true"
                className="shrink-0 font-mono text-[0.68rem] font-semibold tabular-nums text-accent"
              >
                05
              </span>
              <h2
                id="seguridad-title"
                className="min-w-0 font-display text-2xl font-bold tracking-[-0.03em] text-fg sm:text-3xl"
              >
                {t(PRIVACY_COPY.securityTitle)}
              </h2>
            </div>

            <div className="mt-5 grid gap-5">
              <div className="grid min-w-0 gap-6 sm:grid-cols-2">
                <div className="min-w-0 border-t border-line pt-4">
                  <h3 className={SUBHEADING_CLASS}>
                    {t(PRIVACY_COPY.localStorageTitle)}
                  </h3>
                  <p className={`mt-2 ${PARAGRAPH_CLASS}`}>
                    {t(PRIVACY_COPY.localStorageBody)}
                  </p>
                </div>
                <div className="min-w-0 border-t border-line pt-4">
                  <h3 className={SUBHEADING_CLASS}>
                    {t(PRIVACY_COPY.exportedCopiesTitle)}
                  </h3>
                  <p className={`mt-2 ${PARAGRAPH_CLASS}`}>
                    {t(PRIVACY_COPY.exportedCopiesBody)}
                  </p>
                </div>
                <div className="min-w-0 border-t border-line pt-4">
                  <h3 className={SUBHEADING_CLASS}>
                    {t(PRIVACY_COPY.offlineTitle)}
                  </h3>
                  <p className={`mt-2 ${PARAGRAPH_CLASS}`}>
                    {t(PRIVACY_COPY.offlineBody)}
                  </p>
                </div>
                <div className="min-w-0 border-t border-line pt-4">
                  <h3 className={SUBHEADING_CLASS}>
                    {t(PRIVACY_COPY.securityChangesTitle)}
                  </h3>
                  <p className={`mt-2 ${PARAGRAPH_CLASS}`}>
                    {t(PRIVACY_COPY.securityChangesBody)}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="derechos"
            aria-labelledby="derechos-title"
            className={SECTION_CLASS}
          >
            <div className={SECTION_HEADER_CLASS}>
              <span
                aria-hidden="true"
                className="shrink-0 font-mono text-[0.68rem] font-semibold tabular-nums text-accent"
              >
                06
              </span>
              <h2
                id="derechos-title"
                className="min-w-0 font-display text-2xl font-bold tracking-[-0.03em] text-fg sm:text-3xl"
              >
                {t(PRIVACY_COPY.rightsTitle)}
              </h2>
            </div>

            <div className="mt-5 grid gap-5">
              <div className="grid gap-4">
                <h3 className={SUBHEADING_CLASS}>
                  {t(PRIVACY_COPY.rightsHeading)}
                </h3>
                <p className={PARAGRAPH_CLASS}>
                  {t(PRIVACY_COPY.rightsBody)}
                </p>
              </div>

              <ul role="list" className={LIST_CLASS}>
                {t(PRIVACY_COPY.rightsItems).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <p className={PARAGRAPH_CLASS}>
                {t(PRIVACY_COPY.rightsLocalNote)}
              </p>

              <div className="grid min-w-0 gap-3 border-t border-b border-line py-5 sm:py-6">
                <h3 className={SUBHEADING_CLASS}>
                  {t(PRIVACY_COPY.contactTitle)}
                </h3>
                <p className={PARAGRAPH_CLASS}>
                  {t(PRIVACY_COPY.contactIntro)}
                </p>
                <a
                  href={MAILTO_HREF}
                  className="inline-flex min-h-11 w-fit max-w-full items-center gap-2.5 py-1 font-display text-[clamp(1.25rem,4.5vw,2.25rem)] font-bold leading-tight tracking-[-0.03em] break-all text-fg transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                >
                  <MailIcon className="size-5 shrink-0 sm:size-6" />
                  <span className="min-w-0 break-all">{CONTACT_EMAIL}</span>
                </a>
              </div>
            </div>
          </section>

          <footer className="border-t border-line pt-5 text-sm leading-relaxed text-fg-subtle">
            <p className="max-w-2xl">
              {t(PRIVACY_COPY.footerNote)}
            </p>
          </footer>
        </div>
      </div>
    </article>
  );
}
