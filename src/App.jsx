import './App.css'

function App() {
  return (
    <main className="notebook-container">
      {/* Nota 1: Botiquín Emocional */}
      <section className="sticky-note hero-note">
        <div className="tape-top"></div>
        <h1 className="hero-title handwritten">Botiquín Emocional</h1>
        <div>
          <span className="handwritten highlight-badge">
            Cuidarme para seguir cuidando
          </span>
        </div>
        <p className="hero-subtitle">
          Una pausa para quienes acompañan, escuchan y protegen
        </p>
      </section>

      {/* Nota 2: Enfoque transversal */}
      <section className="sticky-note enfoque-note">
        <div className="tape-top"></div>
        <h2 className="section-title handwritten">Enfoque transversal</h2>
        <div className="section-subtitle">Modelo ecológico</div>
        
        <div className="pills-grid">
          <span className="pill pill-1">Persona</span>
          <span className="pill pill-2">Relaciones</span>
          <span className="pill pill-3">Conexión entre entornos</span>
          <span className="pill pill-4">Condiciones institucionales</span>
          <span className="pill pill-5">Cultura del cuidado</span>
        </div>
      </section>
    </main>
  )
}

export default App