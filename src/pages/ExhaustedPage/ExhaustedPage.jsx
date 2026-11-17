import IndexTab from '../../components/IndexTab/IndexTab.jsx'
import PageTrail from '../../components/PageTrail/PageTrail.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import { sectionTrail } from '../../data/pageTrails.js'
import './ExhaustedPage.css'

/**
 * Ways to recover energy after exhaustion.
 * Each option carries its own tint and the matching dark tone used by the
 * tab frame. Only the guided video is still waiting for its content.
 */
const reactivationOptions = [
  {
    label: 'Mi cuerpo también necesita atención',
    description: 'Video guiado',
    color: '#7fbf9c',
    dark: '#5f7d5a',
  },
  {
    label: 'Descanso mental: hacer una pausa también es avanzar',
    description: 'Ejercicio de reflexión',
    to: '/exhausted/mental-rest',
    color: '#a895e0',
    dark: '#6d5f93',
  },
  {
    label: 'Mi compromiso de descanso',
    description: 'Ejercicio interactivo',
    to: '/exhausted/rest-commitment',
    color: '#e48da5',
    dark: '#a06476',
  },
  {
    label: 'Rompecabezas para descansar la mente',
    description: 'Ejercicio interactivo',
    to: '/exhausted/puzzle',
    color: '#7fbf9c',
    dark: '#5f7d5a',
  },
]

/**
 * Third section: recognizing exhaustion and choosing a way to recover.
 * It follows the same note rhythm as the previous sections: a heading, the
 * context of accumulated tiredness, and the options as index tabs.
 */
function ExhaustedPage() {
  return (
    <main className="notebook-container">
      {/* Section heading */}
      <StickyNote className="exhausted-hero-note" tape="purple" fold="right">
        <PageTrail items={sectionTrail} />

        <h1 className="page-title handwritten">
          <span className="exhausted-hero-note__number" aria-hidden="true">
            03
          </span>
          Estoy agotado/a
        </h1>

        <p className="exhausted-hero-note__subtitle handwritten">
          No tienes que llegar al límite para reconocer que necesitas descansar.
        </p>
      </StickyNote>

      {/* Why exhaustion shows up */}
      <StickyNote className="exhausted-context-note" tape="yellow" fold="left">
        <p className="exhausted-context-note__text handwritten">
          A veces, las responsabilidades, preocupaciones, dificultades
          personales, situaciones familiares o exigencias laborales pueden
          acumularse y afectar nuestra energía física y mental.
        </p>

        <p className="page-text">
          El agotamiento puede manifestarse de distintas maneras. Por eso, te
          invitamos a reconocer cómo estás.
        </p>
      </StickyNote>

      {/* The available ways to recover energy */}
      <StickyNote className="exhausted-options-note" tape="orange">
        <h2 className="section-title handwritten">
          Elige cómo quieres volver a activarte.
        </h2>

        <div className="exhausted-options">
          {reactivationOptions.map((option) => (
            <IndexTab
              key={option.label}
              to={option.to}
              color={option.color}
              dark={option.dark}
              description={option.description}
            >
              {option.label}
            </IndexTab>
          ))}
        </div>
      </StickyNote>
    </main>
  )
}

export default ExhaustedPage
