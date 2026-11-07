import IndexTab from '../../components/IndexTab/IndexTab.jsx'
import PageTrail from '../../components/PageTrail/PageTrail.jsx'
import PinnedNote from '../../components/PinnedNote/PinnedNote.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import { sectionTrail } from '../../data/pageTrails.js'
import './CalmDownPage.css'

/**
 * Pause options of the calm-down section.
 * Each one carries its own tint and the matching dark tone used by the
 * tab frame, taken from the note palette.
 */
const pauseOptions = [
  {
    label: 'Escucha y respira',
    description: 'Audio guiado',
    to: '/calm-down/listen-and-breathe',
    color: '#7fbf9c',
    dark: '#5f7d5a',
  },
  {
    label: 'Volver al presente',
    description: 'Ejercicio interactivo',
    to: '/calm-down/return-to-present',
    color: '#e0a269',
    dark: '#a8714e',
  },
  {
    label: 'Respiración 4x4',
    description: 'Ejercicio de respiración',
    color: '#a895e0',
    dark: '#6d5f93',
  },
]

/**
 * First section: a short pause with three ways to calm down.
 * The options are index tabs, so they keep the same arrow shape and dark
 * note border as the contents list. The first two link to their pages;
 * the last one is still a button waiting for its exercise.
 */
function CalmDownPage() {
  return (
    <main className="notebook-container">
      {/* Section heading */}
      <StickyNote className="calm-hero-note" tape="green" fold="right">
        <PageTrail items={sectionTrail} />

        <h1 className="page-title handwritten">
          <span className="calm-hero-note__number" aria-hidden="true">
            01
          </span>
          Necesito calmarme
        </h1>
        <p className="page-text">
          Haz una pausa. No tienes que resolverlo todo en este instante.
        </p>
      </StickyNote>

      {/* Why the pause matters */}
      <PinnedNote className="calm-context-note" fold="left">
        <p className="calm-context-note__text handwritten">
          Hay momentos en los que podemos sentirnos abrumados por diferentes
          situaciones de nuestra vida. Una preocupación personal, una dificultad
          familiar, un conflicto, una situación laboral o la acumulación de
          varias circunstancias pueden generar tensión y malestar emocional.
        </p>
      </PinnedNote>

      {/* The three pause options */}
      <StickyNote className="calm-options-note" tape="purple">
        <h2 className="section-title handwritten">
          Elige cómo quieres hacer tu pausa
        </h2>

        <div className="calm-options">
          {pauseOptions.map((option) => (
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

export default CalmDownPage
