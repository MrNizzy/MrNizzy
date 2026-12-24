import { MailIcon } from '../components/Icons';
import { CONTACT_EMAIL } from '../data/home';

const LAST_UPDATED_ISO = '2026-12-24';
const LAST_UPDATED_FORMAT = new Intl.DateTimeFormat('es-CO', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});
const LAST_UPDATED_LABEL = LAST_UPDATED_FORMAT.format(
  new Date(LAST_UPDATED_ISO),
);
const MAILTO_HREF = `mailto:${CONTACT_EMAIL}`;

const TOC_SECTIONS = [
  {
    id: 'apps',
    index: '01',
    label: 'Aplicaciones cubiertas',
  },
  {
    id: 'datos',
    index: '02',
    label: 'Qué datos tratamos y para qué',
  },
  {
    id: 'permisos',
    index: '03',
    label: 'Permisos y funciones por aplicación',
  },
  {
    id: 'terceros',
    index: '04',
    label: 'Red, terceros y servicios de plataforma',
  },
  {
    id: 'seguridad',
    index: '05',
    label: 'Conservación, eliminación y seguridad',
  },
  {
    id: 'derechos',
    index: '06',
    label: 'Tus derechos y contacto (Ley 1581 de 2012)',
  },
] as const;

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
  return (
    <article
      lang="es"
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
            06 / Privacy
          </span>
        </div>

        <div className="grid min-w-0 gap-4">
          <h1
            id="privacy-title"
            className="font-display text-[clamp(2rem,5.6vw,3.9rem)] font-bold leading-[1.02] tracking-[-0.035em] text-balance text-fg"
          >
            Política de Privacidad — Aplicaciones Android de MrNizzy
          </h1>

          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.7rem] tracking-[0.02em] text-fg-subtle sm:text-xs">
            <span>
              Actualizado el:{' '}
              <time dateTime={LAST_UPDATED_ISO} className="text-fg-muted">
                {LAST_UPDATED_LABEL}
              </time>
            </span>
            <span aria-hidden="true" className="text-line-strong">
              ·
            </span>
            <span>Tiempo de lectura: 7 minutos</span>
          </p>

          <p className="max-w-3xl text-base leading-relaxed text-fg-muted sm:text-lg">
            Esta política describe cómo las cuatro aplicaciones Android
            desarrolladas por MrNizzy (Brallan Hernandez) tratan los datos:
            qué información manejan, con qué finalidad, qué permisos solicitan
            y cómo puedes ejercer tus derechos. Las aplicaciones son{' '}
            <strong className="font-semibold text-fg">Sprintaria</strong>,{' '}
            <strong className="font-semibold text-fg">
              Código de Policía Colombia
            </strong>
            ,{' '}
            <strong className="font-semibold text-fg">
              Código de Tránsito Colombia
            </strong>{' '}
            y{' '}
            <strong className="font-semibold text-fg">
              Calendario Festivo de Colombia
            </strong>
            .
          </p>
        </div>
      </header>

      <div className="mt-10 grid min-w-0 gap-8 border-t border-line pt-8 md:mt-12 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14">
        <nav
          aria-label="Contenido de la política"
          className="min-w-0 lg:sticky lg:top-28 lg:self-start"
        >
          <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-fg-subtle">
            Contenido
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
                    {section.label}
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
                Aplicaciones cubiertas
              </h2>
            </div>

            <div className="mt-5 grid gap-5">
              <p className={PARAGRAPH_CLASS}>
                Esta política aplica a las siguientes aplicaciones para Android
                desarrolladas por MrNizzy (Brallan Hernandez), Colombia:
              </p>

              <div className="grid min-w-0 gap-8 sm:gap-10">
                <div className={APP_CARD_CLASS}>
                  <h3 className={SUBHEADING_CLASS}>Sprintaria</h3>
                  <p className={`mt-3 ${PARAGRAPH_CLASS}`}>
                    Aplicación Android para registrar entrenamientos de carrera
                    y caminata. Funciona con un enfoque offline-first: guarda
                    las rutas y sesiones localmente en el dispositivo y no
                    requiere cuentas ni backend.
                  </p>
                </div>

                <div className={APP_CARD_CLASS}>
                  <h3 className={SUBHEADING_CLASS}>
                    Código de Policía Colombia
                  </h3>
                  <p className={`mt-3 ${PARAGRAPH_CLASS}`}>
                    Lector completamente offline de la Ley 1801 de 2016.
                    Permite consultar el articulado, guardar favoritos y
                    compartir artículos mediante el menú de compartir de
                    Android.
                  </p>
                </div>

                <div className={APP_CARD_CLASS}>
                  <h3 className={SUBHEADING_CLASS}>
                    Código de Tránsito Colombia
                  </h3>
                  <p className={`mt-3 ${PARAGRAPH_CLASS}`}>
                    Lector completamente offline de la Ley 769 de 2002. El
                    contenido normativo se incluye como activo empaquetado en
                    la aplicación y se puede consultar sin conexión a internet.
                  </p>
                </div>

                <div className={APP_CARD_CLASS}>
                  <h3 className={SUBHEADING_CLASS}>
                    Calendario Festivo de Colombia
                  </h3>
                  <p className={`mt-3 ${PARAGRAPH_CLASS}`}>
                    Calendario offline de festivos colombianos. Permite
                    consultar fechas festivas y configurar recordatorios
                    locales opcionales, sin conexión a internet.
                  </p>
                </div>
              </div>

              <p className={PARAGRAPH_CLASS}>
                Todas las aplicaciones se distribuyen para la plataforma
                Android a través de Google Play Store. El responsable es
                MrNizzy (Brallan Hernandez), con correo de contacto{' '}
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
                Qué datos tratamos y para qué
              </h2>
            </div>

            <div className="mt-5 grid gap-5">
              <p className={PARAGRAPH_CLASS}>
                En las cuatro aplicaciones los datos permanecen almacenados
                localmente en el dispositivo. Ninguna aplicación crea cuentas
                de usuario, presenta telemetría o analítica, muestra anuncios
                ni vende o comparte datos personales con terceros. Las
                aplicaciones no dependen de servidores del desarrollador.
              </p>

              <div className={CARD_CLASS}>
                <h3 className={SUBHEADING_CLASS}>
                  Datos locales en todas las aplicaciones
                </h3>
                <p className={PARAGRAPH_CLASS}>
                  Las preferencias, los ajustes y la configuración de cada
                  aplicación se guardan en el almacenamiento local del
                  dispositivo. En los lectores normativos y en el calendario,
                  esto incluye favoritos, ajustes de apariencia, recordatorios
                  y datos de widgets locales.
                </p>
              </div>

              <div className={CARD_CLASS}>
                <h3 className={SUBHEADING_CLASS}>
                  Datos de actividad y ubicación en Sprintaria
                </h3>
                <p className={PARAGRAPH_CLASS}>
                  Sprintaria es la única aplicación que trata datos de
                  sensores y ubicación. Para registrar un entrenamiento, la
                  aplicación almacena localmente los puntos de ruta GPS, los
                  resúmenes derivados de cada sesión, los paquetes de mapas sin
                  conexión descargados, las preferencias y, si el usuario lo
                  decide, las fotos asociadas a una sesión. Estos datos se
                  guardan en el almacenamiento privado de la aplicación
                  (incluida la base de datos local Room).
                </p>
              </div>

              <div className={CARD_CLASS}>
                <h3 className={SUBHEADING_CLASS}>
                  Lo que no hacemos con los datos
                </h3>
                <ul role="list" className={LIST_CLASS}>
                  <li>No solicitamos registro ni creamos cuentas de usuario.</li>
                  <li>
                    No recopilamos telemetría ni utilizamos SDK de analítica.
                  </li>
                  <li>No mostramos anuncios ni vendemos datos personales.</li>
                  <li>
                    No sincronizamos datos entre dispositivos ni los enviamos a
                    servidores del desarrollador.
                  </li>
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
                Permisos y funciones por aplicación
              </h2>
            </div>

            <div className="mt-5 grid gap-5">
              <p className={PARAGRAPH_CLASS}>
                Cada aplicación declara únicamente los permisos necesarios para
                sus funciones. El detalle por aplicación es el siguiente:
              </p>

              <div className="grid min-w-0 gap-8 sm:gap-10">
                <div className={APP_CARD_CLASS}>
                  <h3 className={SUBHEADING_CLASS}>Sprintaria</h3>
                  <ul role="list" className={`mt-3 ${LIST_CLASS}`}>
                    <li>
                      <strong className="font-semibold text-fg">
                        Ubicación precisa y aproximada
                      </strong>{' '}
                      junto con un servicio de ubicación en primer plano para
                      registrar rutas de carrera o caminata mientras la sesión
                      está activa.
                    </li>
                    <li>
                      <strong className="font-semibold text-fg">
                        Reconocimiento de actividad
                      </strong>{' '}
                      para detectar la actividad física durante el
                      entrenamiento.
                    </li>
                    <li>
                      <strong className="font-semibold text-fg">
                        Notificaciones
                      </strong>{' '}
                      para mostrar el estado de la grabación y avisos
                      relacionados con la sesión.
                    </li>
                    <li>
                      <strong className="font-semibold text-fg">
                        Recibir el inicio del sistema
                      </strong>{' '}
                      para mantener el funcionamiento previsto de los servicios
                      y recordatorios de la aplicación tras reiniciar el
                      dispositivo.
                    </li>
                    <li>
                      <strong className="font-semibold text-fg">
                        Escritura en Health Connect
                      </strong>{' '}
                      (ejercicio, ruta de ejercicio y distancia) solicitada
                      solo cuando el usuario inicia una exportación. Health
                      Connect es un servicio de terceros de Google.
                    </li>
                    <li>
                      <strong className="font-semibold text-fg">Internet</strong>{' '}
                      y estado de red utilizados únicamente para descargar
                      paquetes opcionales de mapas sin conexión por ciudad. No
                      existe cuenta ni backend asociado a esa descarga.
                    </li>
                    <li>
                      <strong className="font-semibold text-fg">
                        Fotos opcionales
                      </strong>{' '}
                      adjuntas a una sesión, almacenadas localmente en el
                      dispositivo.
                    </li>
                    <li>
                      Las exportaciones a GPX o a Health Connect son
                      iniciadas por el usuario y los archivos o registros
                      resultantes quedan fuera del control de la aplicación.
                    </li>
                  </ul>
                </div>

                <div className={APP_CARD_CLASS}>
                  <h3 className={SUBHEADING_CLASS}>
                    Código de Policía Colombia
                  </h3>
                  <ul role="list" className={`mt-3 ${LIST_CLASS}`}>
                    <li>
                      No solicita permisos de ejecución (en tiempo de
                      ejecución) ni declara permiso de internet.
                    </li>
                    <li>
                      Guarda favoritos y ajustes localmente en el dispositivo.
                    </li>
                    <li>No requiere cuentas ni sincronización.</li>
                    <li>
                      Compartir artículos solo ocurre cuando el usuario lo
                      inicia mediante el menú de compartir de Android.
                    </li>
                  </ul>
                </div>

                <div className={APP_CARD_CLASS}>
                  <h3 className={SUBHEADING_CLASS}>
                    Código de Tránsito Colombia
                  </h3>
                  <ul role="list" className={`mt-3 ${LIST_CLASS}`}>
                    <li>
                      No solicita permisos de ejecución ni declara permiso de
                      internet; no tiene acceso a la red en tiempo de
                      ejecución.
                    </li>
                    <li>
                      Guarda favoritos y ajustes localmente en el dispositivo.
                    </li>
                    <li>No requiere cuentas ni sincronización.</li>
                    <li>
                      El contenido normativo es un activo incluido en la
                      aplicación y verificado por el proceso de construcción;
                      las herramientas de autoría no forman parte del
                      funcionamiento en tiempo de ejecución.
                    </li>
                  </ul>
                </div>

                <div className={APP_CARD_CLASS}>
                  <h3 className={SUBHEADING_CLASS}>
                    Calendario Festivo de Colombia
                  </h3>
                  <ul role="list" className={`mt-3 ${LIST_CLASS}`}>
                    <li>
                      Solicita únicamente el permiso opcional de notificaciones
                      para los recordatorios locales que el usuario decida
                      activar.
                    </li>
                    <li>No declara permiso de internet.</li>
                    <li>
                      Guarda apariencia, recordatorios y preferencias localmente
                      en el dispositivo (DataStore), y los widgets funcionan de
                      forma local.
                    </li>
                    <li>No requiere cuentas ni sincronización.</li>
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
                Red, terceros y servicios de plataforma
              </h2>
            </div>

            <div className="mt-5 grid gap-5">
              <div className={CARD_CLASS}>
                <h3 className={SUBHEADING_CLASS}>
                  Uso de la red en Sprintaria
                </h3>
                <p className={PARAGRAPH_CLASS}>
                  El único uso de la red en Sprintaria es la descarga opcional
                  de paquetes de mapas sin conexión por ciudad. Esa descarga no
                  requiere cuenta de usuario y no está asociada a un backend
                  del desarrollador. Las otras tres aplicaciones funcionan
                  completamente sin conexión.
                </p>
              </div>

              <div className={CARD_CLASS}>
                <h3 className={SUBHEADING_CLASS}>
                  Exportaciones a Health Connect (Google)
                </h3>
                <p className={PARAGRAPH_CLASS}>
                  Si el usuario decide exportar una sesión a Health Connect, la
                  escritura se realiza en un servicio de terceros de Google.
                  El tratamiento posterior de esos registros se rige por los
                  términos y las políticas de privacidad de Health Connect y de
                  Google.
                </p>
              </div>

              <div className={CARD_CLASS}>
                <h3 className={SUBHEADING_CLASS}>
                  Distribución en Google Play
                </h3>
                <p className={PARAGRAPH_CLASS}>
                  Las aplicaciones se distribuyen a través de Google Play
                  Store. Los datos procesados por Google Play como plataforma
                  de distribución están sujetos a las políticas y los términos
                  de Google.
                </p>
              </div>

              <div className={CARD_CLASS}>
                <h3 className={SUBHEADING_CLASS}>
                  Sin servidores propios ni venta de datos
                </h3>
                <p className={PARAGRAPH_CLASS}>
                  El desarrollador no opera servidores ni backend para estas
                  aplicaciones. No vendemos ni compartimos datos personales con
                  terceros, no incluimos anuncios y no integramos SDK de
                  analítica.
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
                Conservación, eliminación y seguridad
              </h2>
            </div>

            <div className="mt-5 grid gap-5">
              <div className="grid min-w-0 gap-6 sm:grid-cols-2">
                <div className="min-w-0 border-t border-line pt-4">
                  <h3 className={SUBHEADING_CLASS}>
                    Almacenamiento local y eliminación
                  </h3>
                  <p className={`mt-2 ${PARAGRAPH_CLASS}`}>
                    Los datos se guardan en el almacenamiento local o privado
                    de cada aplicación. Desinstalar la aplicación o borrar sus
                    datos almacenados elimina la información local asociada.
                  </p>
                </div>
                <div className="min-w-0 border-t border-line pt-4">
                  <h3 className={SUBHEADING_CLASS}>
                    Copias exportadas y Health Connect
                  </h3>
                  <p className={`mt-2 ${PARAGRAPH_CLASS}`}>
                    Los archivos GPX exportados y los registros enviados a
                    Health Connect son copias controladas por el usuario fuera
                    de la aplicación. No existe información en servidores del
                    desarrollador que deba eliminarse.
                  </p>
                </div>
                <div className="min-w-0 border-t border-line pt-4">
                  <h3 className={SUBHEADING_CLASS}>
                    Diseño offline-first y sin telemetría
                  </h3>
                  <p className={`mt-2 ${PARAGRAPH_CLASS}`}>
                    Las aplicaciones están diseñadas para funcionar localmente,
                    sin telemetría ni analítica. La recopilación se limita a
                    los datos necesarios para las funciones descritas en esta
                    política.
                  </p>
                </div>
                <div className="min-w-0 border-t border-line pt-4">
                  <h3 className={SUBHEADING_CLASS}>
                    Seguridad razonable y cambios
                  </h3>
                  <p className={`mt-2 ${PARAGRAPH_CLASS}`}>
                    Aplicamos medidas razonables para proteger la información,
                    aunque ningún sistema es completamente infalible ni 100 %
                    seguro. Los cambios en esta política se publicarán en esta
                    página con la fecha de actualización correspondiente.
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
                Tus derechos y contacto (Ley 1581 de 2012)
              </h2>
            </div>

            <div className="mt-5 grid gap-5">
              <div className="grid gap-4">
                <h3 className={SUBHEADING_CLASS}>
                  Derechos de acceso, corrección y eliminación
                </h3>
                <p className={PARAGRAPH_CLASS}>
                  De acuerdo con la Ley 1581 de 2012 de Colombia, puedes
                  solicitar el acceso a tus datos, pedir la corrección de
                  información inexacta y solicitar la eliminación de tus datos
                  personales.
                </p>
              </div>

              <ul role="list" className={LIST_CLASS}>
                <li>Solicitar acceso a tus datos almacenados</li>
                <li>Pedir corrección de información inexacta</li>
                <li>Solicitar eliminación de datos personales</li>
              </ul>

              <p className={PARAGRAPH_CLASS}>
                Como los datos se almacenan localmente en tu dispositivo, la
                mayoría de las acciones se realizan directamente en el mismo
                dispositivo, por ejemplo al borrar los datos de la aplicación o
                desinstalarla. Para consultas o solicitudes sobre privacidad
                también puedes escribir al correo de contacto.
              </p>

              <div className="grid min-w-0 gap-3 border-t border-b border-line py-5 sm:py-6">
                <h3 className={SUBHEADING_CLASS}>Canal de contacto</h3>
                <p className={PARAGRAPH_CLASS}>
                  Para ejercer tus derechos o consultas sobre privacidad:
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
              Esta política aplica a las versiones distribuidas a través de
              Google Play Store y a futuras actualizaciones. Recomendamos
              revisar la ficha de la tienda y las declaraciones de privacidad
              aplicables de cada aplicación.
            </p>
          </footer>
        </div>
      </div>
    </article>
  );
}
