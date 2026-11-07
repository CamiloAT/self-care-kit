import IndexTab from '../../components/IndexTab/IndexTab.jsx'
import PageTrail from '../../components/PageTrail/PageTrail.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import { sectionTrail } from '../../data/pageTrails.js'
import './SomethingHappenedPage.css'

/**
 * Ways to accompany what the person is feeling. Each option opens its own
 * page: an interactive exercise or a guided audio.
 */
const feelingOptions = [
  {
    label: 'Ponerle nombre a lo que siento',
    description: 'Ejercicio interactivo',
    to: '/something-happened/name-your-feelings',
    color: '#e0a269',
    dark: '#a8714e',
  },
  {
    label: 'Soltar el control',
    description: 'Ejercicio interactivo',
    to: '/something-happened/let-go',
    color: '#e48da5',
    dark: '#a06476',
  },
  {
    label: 'Dar espacio a lo que me afectó',
    description: 'Audio guiado',
    to: '/something-happened/making-space',
    color: '#a895e0',
    dark: '#6d5f93',
  },
]

/**
 * Second section: what to do when a situation has affected us.
 * It follows the same note rhythm as the calm-down section: a heading,
 * the context of what overwhelm feels like, and the options as index tabs.
 */
function SomethingHappenedPage() {
  return (
    <main className="notebook-container">
      {/* Section heading */}
      <StickyNote className="encounter-hero-note" tape="orange" fold="right">
        <PageTrail items={sectionTrail} />

        <h1 className="page-title handwritten">
          <span className="encounter-hero-note__number" aria-hidden="true">
            02
          </span>
          Una situación me afectó
        </h1>

        <p className="encounter-hero-note__subtitle handwritten">
          Reconocer lo que me pasa también es una forma de cuidarme.
        </p>
      </StickyNote>

      {/* Why this moment matters */}
      <StickyNote className="encounter-context-note" tape="yellow" fold="left">
        <p className="encounter-context-note__text handwritten">
          Hay situaciones de nuestra vida personal, familiar, social o laboral
          que pueden movilizar nuestras emociones y dejarnos preocupados,
          tristes, frustrados o con pensamientos difíciles de manejar.
        </p>

        <p className="page-text">
          Date un momento para reconocer lo que estás sintiendo, comprender qué
          puede estar influyendo en tu bienestar e identificar qué necesitas.
        </p>
      </StickyNote>

      {/* The available ways to accompany the feeling */}
      <StickyNote className="encounter-options-note" tape="purple">
        <h2 className="section-title handwritten">
          Elige cómo acompañar lo que estás sintiendo
        </h2>

        <div className="encounter-options">
          {feelingOptions.map((option) => (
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

export default SomethingHappenedPage
