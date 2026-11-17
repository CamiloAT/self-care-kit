import Highlight from '../../components/Highlight/Highlight.jsx'
import IndexTab from '../../components/IndexTab/IndexTab.jsx'
import PageTrail from '../../components/PageTrail/PageTrail.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import { welcomeTrail } from '../../data/pageTrails.js'
import { sections } from '../../data/sections.js'
import './WelcomePage.css'

/**
 * Second page: welcome, purpose, levels of care and contents.
 * Mixes the note styles (tape, folded corners and index tabs) so the
 * notebook keeps the handmade look while feeling varied.
 */
function WelcomePage() {
  return (
    <main className="notebook-container">
      {/* Row 1: welcome */}
      <StickyNote className="welcome-note" tape="yellow" fold="right">
        <PageTrail items={welcomeTrail} />

        <h1 className="page-title handwritten">
          Bienvenido/a a tu espacio de cuidado
        </h1>
        <p className="page-text">
          Acompañar a otras personas también implica reconocer nuestras propias
          necesidades. Este botiquín reúne herramientas sencillas para hacer una
          pausa, reconocer emociones, afrontar el cansancio y encontrar apoyo
          cuando lo necesites.
        </p>
      </StickyNote>

      {/* Row 2: environment (left) + purpose and quote stacked (right) */}
      <div className="welcome-split">
        <StickyNote className="environment-note" tape="pink">
          <h2 className="section-title handwritten">
            Mi bienestar también depende de mi entorno
          </h2>
          <p className="page-text">
            El autocuidado no es solo individual, mis relaciones, los entornos en
            los que participo, las condiciones que me rodean y la cultura en la
            que vivo también influyen en mi bienestar.
          </p>
          <p className="page-text">
            Este botiquín me invita a cuidarme en diferentes niveles:
          </p>

          <ul className="levels-list">
            <li>
              <Highlight className="pill" color="#A8E6C1">
                Personal
              </Highlight>
              <span>Reconocer lo que siento y lo que necesito.</span>
            </li>
            <li>
              <Highlight className="pill" color="#FFD3A6">
                Relacional
              </Highlight>
              <span>Apoyarme en otras personas y construir redes de confianza.</span>
            </li>
            <li>
              <Highlight className="pill" color="#D9CCFA">
                Contextual
              </Highlight>
              <span>
                Identificar las condiciones de mi entorno que pueden favorecer o
                afectar mi bienestar, y buscar recursos o apoyos cuando los necesite.
              </span>
            </li>
            <li>
              <Highlight className="pill" color="#FFC2D1">
                Cultura del cuidado
              </Highlight>
              <span>Pedir ayuda y descansar también son formas legítimas de cuidado.</span>
            </li>
          </ul>
        </StickyNote>

        <div className="welcome-aside">
          <StickyNote className="purpose-note" tape="purple">
            <h2 className="section-title handwritten">¿Cuál es su propósito?</h2>
            <p className="page-text">
              Promover el autocuidado y el bienestar emocional del equipo de la
              Comisaría de Familia mediante recursos sencillos e interactivos.
            </p>

            <div className="pills-grid">
              <Highlight className="pill" color="#A8E6C1">
                Reconocer emociones
              </Highlight>
              <Highlight className="pill" color="#FFD3A6">
                Regular el malestar
              </Highlight>
              <Highlight className="pill" color="#D9CCFA">
                Prevenir el agotamiento
              </Highlight>
              <Highlight className="pill" color="#FFC2D1">
                Buscar apoyo
              </Highlight>
            </div>
          </StickyNote>

          <StickyNote className="quote-note" tape="orange" fold="left">
            <p className="quote-text handwritten">
              Cuidarme es importante; construir entornos que permitan cuidarnos
              también lo es.
            </p>
          </StickyNote>
        </div>
      </div>

      {/* Row 3: contents */}
      <StickyNote id="contents" className="contents-note" tape="green">
        <h2 className="section-title handwritten">Contenidos</h2>
        <ol className="contents-list">
          {sections.map((section, index) => (
            <li key={section.slug}>
              <IndexTab
                to={`/${section.slug}`}
                number={index + 1}
                color={section.color}
              >
                {section.title}
              </IndexTab>
            </li>
          ))}
        </ol>
      </StickyNote>
    </main>
  )
}

export default WelcomePage
