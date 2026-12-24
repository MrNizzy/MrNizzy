import { MailIcon } from '../components/Icons';
import { CONTACT_EMAIL } from '../data/home';

const APP_NAME = 'MrNizzy';
const LAST_UPDATED_ISO = '2025-04-05';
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
    id: 'informacion',
    index: '01',
    label: 'Qué información recogemos y por qué',
  },
  {
    id: 'proximas',
    index: '02',
    label: 'Próximas funcionalidades y tu privacidad',
  },
  {
    id: 'seguridad',
    index: '03',
    label: 'Nuestras medidas de seguridad',
  },
  {
    id: 'derechos',
    index: '04',
    label: 'Ejercicio de derechos y contacto',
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
            Nuestro Compromiso con Tu Privacidad en {APP_NAME} y en App
            Colombia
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
            <span>Tiempo de lectura: 8 minutos</span>
          </p>

          <p className="max-w-3xl text-base leading-relaxed text-fg-muted sm:text-lg">
            En {APP_NAME}, tu privacidad es fundamental. Esta política explica
            detalladamente cómo manejamos la información en nuestra aplicación
            dedicada a la riqueza cultural, histórica y natural de Colombia.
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
            id="informacion"
            aria-labelledby="informacion-title"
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
                id="informacion-title"
                className="min-w-0 font-display text-2xl font-bold tracking-[-0.03em] text-fg sm:text-3xl"
              >
                Qué información recogemos y por qué
              </h2>
            </div>

            <div className="mt-5 grid gap-5">
              <p className={PARAGRAPH_CLASS}>
                Como aplicación informativa sin requisitos de registro inicial,
                nuestra recolección de datos se limita estrictamente a:
              </p>

              <div className="grid min-w-0 gap-4 rounded-xl border border-line bg-surface/30 p-5">
                <h3 className={SUBHEADING_CLASS}>
                  Datos esenciales de funcionamiento:
                </h3>
                <ul role="list" className={LIST_CLASS}>
                  <li>
                    Información técnica del dispositivo (modelo, versión de
                    Android)
                  </li>
                  <li>
                    Métricas de uso anonimizadas (funcionalidades más accedidas)
                  </li>
                  <li>Registro de errores para mejorar estabilidad</li>
                  <li>
                    Preferencias regionales para contenido localizado
                  </li>
                </ul>
                <div className="border-t border-line pt-4">
                  <p className={PARAGRAPH_CLASS}>
                    Estos datos nos ayudan a entender cómo nuestros usuarios
                    interactúan con los contenidos sobre departamentos
                    colombianos, especies nativas y patrimonio cultural.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="proximas"
            aria-labelledby="proximas-title"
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
                id="proximas-title"
                className="min-w-0 font-display text-2xl font-bold tracking-[-0.03em] text-fg sm:text-3xl"
              >
                Próximas funcionalidades y tu privacidad
              </h2>
            </div>

            <div className="mt-5 grid gap-6">
              <p className={PARAGRAPH_CLASS}>
                Estamos trabajando en mejoras que requerirán nuevos flujos de
                datos:
              </p>

              <div className="grid min-w-0 gap-8 sm:gap-10">
                <div className="min-w-0 border-l-2 border-line pl-4 sm:pl-5">
                  <h3 className={SUBHEADING_CLASS}>
                    Sistema de Cuentas (2025)
                  </h3>
                  <p className={`mt-3 ${PARAGRAPH_CLASS}`}>
                    Cuando implementemos el inicio de sesión:
                  </p>
                  <ul role="list" className={`mt-3 ${LIST_CLASS}`}>
                    <li>Almacenaremos solo el email y preferencias de usuario</li>
                    <li>Permitiremos eliminación completa de cuenta</li>
                    <li>
                      Implementaremos autenticación segura mediante
                      autenticación de dos factores
                    </li>
                    <li>Ofreceremos opciones de privacidad personalizadas</li>
                  </ul>
                  <blockquote className="mt-4 max-w-2xl border-l-2 border-accent pl-4 text-base leading-relaxed text-fg-muted">
                    <p>
                      <strong className="font-semibold text-fg">
                        Importante:
                      </strong>{' '}
                      Nunca compartiremos tu dirección de email con terceros
                      sin tu consentimiento explícito.
                    </p>
                  </blockquote>
                </div>

                <div className="min-w-0 border-l-2 border-line pl-4 sm:pl-5">
                  <h3 className={SUBHEADING_CLASS}>
                    Suscripciones Premium (2025)
                  </h3>
                  <p className={`mt-3 ${PARAGRAPH_CLASS}`}>
                    Para acceder a contenido exclusivo:
                  </p>
                  <ul role="list" className={`mt-3 ${LIST_CLASS}`}>
                    <li>
                      Procesaremos pagos mediante plataformas certificadas
                      (Google Pay)
                    </li>
                    <li>
                      Almacenaremos solo el estado de suscripción, no datos
                      financieros
                    </li>
                    <li>
                      Implementaremos sincronización segura entre dispositivos
                    </li>
                  </ul>
                </div>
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
                03
              </span>
              <h2
                id="seguridad-title"
                className="min-w-0 font-display text-2xl font-bold tracking-[-0.03em] text-fg sm:text-3xl"
              >
                Nuestras medidas de seguridad
              </h2>
            </div>

            <div className="mt-5 grid gap-5">
              <p className={PARAGRAPH_CLASS}>Protegemos tus datos mediante:</p>

              <ul
                role="list"
                aria-label="Medidas de seguridad"
                className="grid gap-6 sm:grid-cols-3"
              >
                <li className="min-w-0 border-t border-line pt-4">
                  <h3 className={SUBHEADING_CLASS}>Cifrado Avanzado</h3>
                  <p className={`mt-2 ${PARAGRAPH_CLASS}`}>
                    Implementación de protocolos de cifrado de vanguardia
                  </p>
                </li>
                <li className="min-w-0 border-t border-line pt-4">
                  <h3 className={SUBHEADING_CLASS}>Almacenamiento Seguro</h3>
                  <p className={`mt-2 ${PARAGRAPH_CLASS}`}>
                    Protección de datos en reposo mediante tecnologías de
                    cifrado avanzadas
                  </p>
                </li>
                <li className="min-w-0 border-t border-line pt-4">
                  <h3 className={SUBHEADING_CLASS}>Auditorías Regulares</h3>
                  <p className={`mt-2 ${PARAGRAPH_CLASS}`}>
                    Realización de revisiones periódicas de seguridad por
                    expertos
                  </p>
                </li>
              </ul>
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
                04
              </span>
              <h2
                id="derechos-title"
                className="min-w-0 font-display text-2xl font-bold tracking-[-0.03em] text-fg sm:text-3xl"
              >
                Ejercicio de derechos y contacto
              </h2>
            </div>

            <div className="mt-5 grid gap-5">
              <p className={PARAGRAPH_CLASS}>
                De acuerdo con la Ley 1581 de 2012 de Colombia, puedes:
              </p>

              <ul role="list" className={LIST_CLASS}>
                <li>Solicitar acceso a tus datos almacenados</li>
                <li>Pedir corrección de información inexacta</li>
                <li>Solicitar eliminación de datos personales</li>
              </ul>

              <div className="grid min-w-0 gap-3 border-t border-b border-line py-5 sm:py-6">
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
              Esta política aplica para todas las versiones disponibles en
              Google Play Store y futuras actualizaciones.
            </p>
          </footer>
        </div>
      </div>
    </article>
  );
}
