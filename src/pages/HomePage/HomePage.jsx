import Highlight from '../../components/Highlight/Highlight.jsx'
import KitButton from '../../components/KitButton/KitButton.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import './HomePage.css'

function HomePage() {
  return (
    <main className="notebook-container">
      {/* Nota 1: Botiquín Emocional */}
      <StickyNote className="hero-note">
        <h1 className="hero-title handwritten">Botiquín Emocional</h1>
        <div>
          <span className="handwritten highlight-badge">
            Cuidarme para seguir cuidando
          </span>
        </div>
        <p className="hero-subtitle">
          Una pausa para quienes acompañan, escuchan y protegen
        </p>
        <KitButton targetId="enfoque">Abrir el botiquín</KitButton>
      </StickyNote>

      {/* Nota 2: Enfoque transversal */}
      <StickyNote id="enfoque" className="enfoque-note">
        <h2 className="section-title handwritten">Enfoque transversal</h2>
        <div className="section-subtitle">Modelo ecológico</div>

        {/* Resaltados con rough-notation (tipo highlight) */}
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
      </StickyNote>
    </main>
  )
}

export default HomePage
