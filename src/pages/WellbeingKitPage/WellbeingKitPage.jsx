import { Link } from 'react-router-dom'
import PageTrail from '../../components/PageTrail/PageTrail.jsx'
import PinnedNote from '../../components/PinnedNote/PinnedNote.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import { sectionTrail } from '../../data/pageTrails.js'
import './WellbeingKitPage.css'

/**
 * Every tool gathered in the wellbeing kit, grouped by the section it comes
 * from and following the same order as the contents list.
 *
 * `color` / `dark` / `tape` are the tones of the section, not of the single
 * exercise, so every card of "Necesito calmarme" is green, every card of
 * "Una situación me afectó" is orange, and so on.
 */
const wellbeingTools = [
  // 01. Necesito calmarme — green
  {
    id: 'listen-and-breathe',
    type: 'Audio guiado',
    title: 'Escucha y respira',
    description:
      'Un momento para conectar con tu respiración y encontrar calma.',
    to: '/calm-down/listen-and-breathe',
    color: '#7fbf9c',
    dark: '#5f7d5a',
    tape: 'green',
  },
  {
    id: 'return-to-present',
    type: 'Ejercicio interactivo',
    title: 'Volver al presente',
    description:
      'Centrarse en el aquí y el ahora para recuperar el equilibrio.',
    to: '/calm-down/return-to-present',
    color: '#7fbf9c',
    dark: '#5f7d5a',
    tape: 'green',
  },
  {
    id: 'breathing-4x4',
    type: 'Ejercicio de respiración',
    title: 'Respiración 4x4',
    description:
      'Respirar en cuatro tiempos para recuperar la calma y volver al momento presente.',
    to: '/calm-down/breathing-4x4',
    color: '#7fbf9c',
    dark: '#5f7d5a',
    tape: 'green',
  },

  // 02. Una situación me afectó — orange
  {
    id: 'name-your-feelings',
    type: 'Ejercicio interactivo',
    title: 'Ponerle nombre a lo que siento',
    description:
      'Identificar emociones para comprender mejor la experiencia personal.',
    to: '/something-happened/name-your-feelings',
    color: '#e0a269',
    dark: '#a8714e',
    tape: 'orange',
  },
  {
    id: 'let-go',
    type: 'Ejercicio interactivo',
    title: 'Soltar el control',
    description: 'Aceptar lo que no depende de mí y reducir la tensión.',
    to: '/something-happened/let-go',
    color: '#e0a269',
    dark: '#a8714e',
    tape: 'orange',
  },
  {
    id: 'making-space',
    type: 'Audio guiado',
    title: 'Dar espacio a lo que me afectó',
    description:
      'Reconocer y validar aquello que ha generado malestar.',
    to: '/something-happened/making-space',
    color: '#e0a269',
    dark: '#a8714e',
    tape: 'orange',
  },

  // 03. Estoy agotado/a — purple
  {
    id: 'body-attention',
    type: 'Video guiado',
    title: 'Mi cuerpo también necesita atención',
    description:
      'Realizar pausas activas para liberar tensiones, activar el cuerpo y promover el bienestar físico.',
    to: '/exhausted/body-attention',
    color: '#a895e0',
    dark: '#6d5f93',
    tape: 'purple',
  },
  {
    id: 'mental-rest',
    type: 'Ejercicio de reflexión',
    title: 'Descanso mental',
    description:
      'Hacer una pausa también es avanzar. Tomar un respiro para recargar energía y continuar con mayor claridad.',
    to: '/exhausted/mental-rest',
    color: '#a895e0',
    dark: '#6d5f93',
    tape: 'purple',
  },
  {
    id: 'rest-commitment',
    type: 'Ejercicio interactivo',
    title: 'Mi compromiso de descanso',
    description: 'Definir acciones concretas para cuidarme.',
    to: '/exhausted/rest-commitment',
    color: '#a895e0',
    dark: '#6d5f93',
    tape: 'purple',
  },
  {
    id: 'puzzle',
    type: 'Rompecabezas interactivo',
    title: 'Pieza a pieza',
    description:
      'Armar una imagen pieza a pieza como una pausa tranquila para la mente.',
    to: '/exhausted/puzzle',
    color: '#a895e0',
    dark: '#6d5f93',
    tape: 'purple',
  },

  // 04. Quiero cuidarme antes de llegar al límite — pink
  {
    id: 'self-care-traffic-light',
    type: 'Tarjetas interactivas',
    title: 'Mi semáforo de autocuidado',
    description:
      'Identificar señales de bienestar, alerta y riesgo para actuar a tiempo.',
    to: '/prevent-burnout/self-care-traffic-light',
    color: '#e48da5',
    dark: '#a06476',
    tape: 'pink',
  },
  {
    id: 'support-network',
    type: 'Ejercicio interactivo',
    title: 'Construyo mi red de apoyo',
    description:
      'Reconocer y fortalecer las personas que brindan apoyo y acompañamiento.',
    to: '/prevent-burnout/support-network',
    color: '#e48da5',
    dark: '#a06476',
    tape: 'pink',
  },
]

/**
 * Fifth section: the whole kit as a gallery. Every card keeps the color,
 * tape and notebook language of the tool it opens. Tools whose page is not
 * ready yet stay visible with a "Próximamente" note instead of a dead link.
 */
function WellbeingKitPage() {
  return (
    <main className="notebook-container">
      {/* Section heading and intro */}
      <StickyNote className="wellbeing-hero-note" tape="beige" fold="right">
        <PageTrail items={sectionTrail} />

        <h1 className="page-title handwritten">
          <span className="wellbeing-hero-note__number" aria-hidden="true">
            05
          </span>
          Mi kit de bienestar
        </h1>

        <h2 className="wellbeing-hero-note__subtitle handwritten">
          Explora tu kit de herramientas
        </h2>

        <p className="page-text">
          En este espacio encontrarás diferentes recursos y actividades
          diseñados para acompañarte en el cuidado de tu bienestar.
        </p>

        <p className="page-text">
          Explora la galería, elige la herramienta que más se ajuste a lo que
          necesitas en este momento y descubre pequeñas acciones que puedes
          incorporar a tu vida cotidiana.
        </p>
      </StickyNote>

      {/* The reminder that stands out before the gallery */}
      <PinnedNote className="wellbeing-reminder-note">
        <span className="wellbeing-reminder__label handwritten">Recuerda</span>

        <p className="wellbeing-reminder__text handwritten">
          No tienes que utilizarlas todas; empieza por aquella que sientas que
          necesitas hoy.
        </p>
      </PinnedNote>

      {/* The gallery: one note per tool */}
      <ul className="wellbeing-gallery">
        {wellbeingTools.map((tool) => {
          const card = (
            <StickyNote
              className="wellbeing-tool__note"
              tape={tool.tape}
              fold="right"
            >
              <span className="wellbeing-tool__type">{tool.type}</span>

              <h3 className="wellbeing-tool__title handwritten">
                {tool.title}
              </h3>

              <p className="wellbeing-tool__description">
                {tool.description}
              </p>

              <span className="wellbeing-tool__cta handwritten">
                {tool.to ? (
                  <>
                    Abrir herramienta{' '}
                    <span className="wellbeing-tool__arrow" aria-hidden="true">
                      →
                    </span>
                  </>
                ) : (
                  'Próximamente'
                )}
              </span>
            </StickyNote>
          )

          return (
            <li className="wellbeing-gallery__item" key={tool.id}>
              {tool.to ? (
                <Link
                  className="wellbeing-tool"
                  to={tool.to}
                  style={{
                    '--tool-tint': tool.color,
                    '--tool-dark': tool.dark,
                  }}
                  aria-label={`${tool.type}: ${tool.title}`}
                >
                  {card}
                </Link>
              ) : (
                <div
                  className="wellbeing-tool wellbeing-tool--pending"
                  style={{
                    '--tool-tint': tool.color,
                    '--tool-dark': tool.dark,
                  }}
                >
                  {card}
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </main>
  )
}

export default WellbeingKitPage
