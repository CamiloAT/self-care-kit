import ActionButton from '../../components/ActionButton/ActionButton.jsx'
import SadFace from '../../components/SadFace/SadFace.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import './NotFoundPage.css'

/**
 * Fallback page for unknown routes, keeping the notebook look.
 */
function NotFoundPage() {
  return (
    <main className="notebook-container not-found-page">
      <StickyNote className="not-found-note" tape="orange">
        <SadFace className="not-found-face" />

        <h1 className="not-found-title handwritten">Esta página no existe</h1>
        <p className="not-found-text">
          Puede que el enlace esté roto o que la nota se haya despegado.
        </p>
        <ActionButton to="/" tone="orange">
          Ir al inicio
        </ActionButton>
      </StickyNote>
    </main>
  )
}

export default NotFoundPage
