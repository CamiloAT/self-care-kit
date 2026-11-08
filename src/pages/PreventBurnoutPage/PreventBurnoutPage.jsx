import IndexTab from '../../components/IndexTab/IndexTab.jsx'
import PageTrail from '../../components/PageTrail/PageTrail.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import { sectionTrail } from '../../data/pageTrails.js'
import './PreventBurnoutPage.css'

/**
 * Ways to start taking care of ourselves before reaching exhaustion.
 * Each option carries its own tint and the matching dark tone used by the
 * tab frame. Only the first exercise is available for now.
 */
const careOptions = [
  {
    label: 'Mi semáforo de autocuidado',
    description: 'Tarjetas interactivas',
    to: '/prevent-burnout/self-care-traffic-light',
    color: '#e48da5',
    dark: '#a06476',
  },
  {
    label: 'Construyo mi red de apoyo',
    description: 'Ejercicio interactivo',
    color: '#7fbf9c',
    dark: '#5f7d5a',
  },
]

/**
 * Fourth section: everyday self-care as a way to prevent exhaustion.
 * It follows the same note rhythm as the previous sections: a heading, the
 * context of why small habits matter, and the options as index tabs.
 */
function PreventBurnoutPage() {
  return (
    <main className="notebook-container">
      {/* Section heading */}
      <StickyNote
        className="prevent-hero-note"
        tape="pink"
        fold="right"
      >
        <PageTrail items={sectionTrail} />

        <h1 className="page-title handwritten">
          <span className="prevent-hero-note__number" aria-hidden="true">
            04
          </span>
          Quiero cuidarme antes de llegar al límite
        </h1>

        <p className="prevent-hero-note__subtitle handwritten">
          El autocuidado no tiene que esperar a que aparezca el agotamiento.
        </p>
      </StickyNote>

      {/* Why everyday care matters */}
      <StickyNote
        className="prevent-context-note"
        tape="yellow"
        fold="left"
      >
        <p className="prevent-context-note__text handwritten">
          A veces estamos tan concentrados en atender nuestras
          responsabilidades, resolver situaciones y cuidar de los demás que
          olvidamos prestar atención a nuestras propias necesidades.
        </p>

        <p className="page-text">
          También está en los pequeños hábitos, las pausas, los límites y las
          decisiones cotidianas que nos ayudan a sentirnos bien.
        </p>
      </StickyNote>

      {/* The available ways to start caring for ourselves */}
      <StickyNote className="prevent-options-note" tape="purple">
        <h2 className="section-title handwritten">
          Elige cómo quieres empezar a cuidarte
        </h2>

        <div className="prevent-options">
          {careOptions.map((option) => (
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

export default PreventBurnoutPage
