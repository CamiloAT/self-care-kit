import ActionButton from '../../components/ActionButton/ActionButton.jsx'
import CoverSheet from '../../components/CoverSheet/CoverSheet.jsx'
import FirstAidKit from '../../components/FirstAidKit/FirstAidKit.jsx'
import Highlight from '../../components/Highlight/Highlight.jsx'
import PinnedNote from '../../components/PinnedNote/PinnedNote.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import Underline from '../../components/Underline/Underline.jsx'
import './HomePage.css'

/**
 * Home page (cover): three columns. The clipboard holds the cover title, the
 * kit illustration and the button that opens the notebook. Two notes sit on
 * the sides, vertically centered: what the kit offers on the left and the
 * transversal approach on the right.
 */
function HomePage() {
  return (
    <main className="notebook-container home-page">
      {/* Left note: what the kit offers */}
      <StickyNote
        className="home-side-note home-side-note--left"
        tape="pink"
        fold="right"
      >
        <h2 className="section-title handwritten">Cuidado colectivo</h2>

        <ul className="home-side-note__list">
          <li>
            <Underline color="#f2a6bc">Un espacio para ti</Underline>
          </li>
          <li>
            <Underline color="#f4dc86">Acompañar con empatía</Underline>
          </li>
          <li>
            <Underline color="#c9b6ee">
              Notas de apoyo y recursos
            </Underline>
          </li>
        </ul>
      </StickyNote>

      {/* Center: cover clipboard */}
      <CoverSheet className="home-sheet">
        <div className="home-sheet__content">
          <div className="home-sheet__hero">
            <h1 className="hero-title handwritten">Botiquín Emocional</h1>

            <div>
              <span className="handwritten highlight-badge">
                Cuidarme para seguir cuidando
              </span>
            </div>

            <p className="hero-subtitle">
              Una pausa para quienes acompañan, escuchan y protegen
            </p>
          </div>

          {/* Decorative: hover only, the CTA below opens the kit */}
          <div className="home-kit" aria-hidden="true">
            <FirstAidKit
              className="home-kit__illustration"
              interactive={false}
            />
          </div>

          <ActionButton to="/welcome" tone="coral">
            Comenzar
          </ActionButton>
        </div>
      </CoverSheet>

      {/* Right note: transversal approach */}
      <PinnedNote
        className="home-side-note home-side-note--right"
        fold="right"
      >
        <h2 className="section-title handwritten">Enfoque transversal</h2>
        <div className="section-subtitle">Modelo ecológico</div>

        {/* rough-notation highlights (highlight type) */}
        <div className="pills-grid">
          <Highlight className="pill" color="#A8E6C1">
            Persona
          </Highlight>
          <Highlight className="pill" color="#FFD3A6">
            Relaciones
          </Highlight>
          <Highlight className="pill" color="#D9CCFA">
            Conexión entre entornos
          </Highlight>
          <Highlight className="pill" color="#FFC2D1">
            Condiciones institucionales
          </Highlight>
          <Highlight className="pill" color="#E3F2A8">
            Cultura del cuidado
          </Highlight>
        </div>
      </PinnedNote>
    </main>
  )
}

export default HomePage
