import { useEffect, useRef, useState } from 'react'
import ActionButton from '../../components/ActionButton/ActionButton.jsx'
import PageTrail from '../../components/PageTrail/PageTrail.jsx'
import PinnedNote from '../../components/PinnedNote/PinnedNote.jsx'
import ReturnLink from '../../components/ReturnLink/ReturnLink.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import { exhaustedExerciseTrail } from '../../data/pageTrails.js'
import './BodyAttentionPage.css'

/**
 * Guided video: a short active break to move the body and release tension.
 * `rel=0` keeps the player from suggesting unrelated videos at the end.
 */
const VIDEO_URL = 'https://www.youtube.com/embed/476DRQ3HCAE?rel=0'

/** Title of the video, used as the accessible name of the iframe. */
const VIDEO_TITLE = 'Pausa activa sentado | Power Up'

/**
 * First option of the "exhausted" section: a guided video.
 *
 * It keeps the same heading as the other exercises. The video sits inside a
 * paper frame pasted on the note, and the closing note (with the way back)
 * is revealed when the person marks that their break is done.
 */
function BodyAttentionPage() {
  const [finished, setFinished] = useState(false)
  const closingRef = useRef(null)

  // When the closing note appears, bring it into view smoothly.
  useEffect(() => {
    if (!finished) return

    const closing = closingRef.current
    if (!closing) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    closing.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'center',
    })
  }, [finished])

  return (
    <main className="notebook-container">
      {/* Title and intro */}
      <StickyNote
        className="body-attention-hero-note"
        tape="purple"
        fold="right"
      >
        <PageTrail items={exhaustedExerciseTrail} />

        <span className="body-attention-hero-note__subtitle handwritten">
          Video guiado
        </span>

        <h1 className="page-title handwritten">
          Mi cuerpo también necesita atención
        </h1>

        <p className="page-text">
          Permanecer durante mucho tiempo en una misma posición, realizar
          actividades repetitivas o acumular tensión puede generar molestias
          físicas y afectar nuestro bienestar.
        </p>

        <p className="page-text">
          Regálate unos minutos para mover el cuerpo, liberar tensión y
          recuperar energía. Puedes realizar esta pausa en casa, en el trabajo
          o en cualquier espacio donde te sientas cómodo/a.
        </p>
      </StickyNote>

      {/* The video, framed like a photo pasted on the note */}
      <StickyNote
        className="body-attention-video-note"
        tape="purple"
        fold="left"
      >
        <p className="body-attention-video-note__prompt handwritten">
          Cuando quieras, dale play.
        </p>

        <div className="body-attention-screen">
          <iframe
            src={VIDEO_URL}
            title={VIDEO_TITLE}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>

        <p className="body-attention-video-note__hint">
          Puedes moverte a tu ritmo y detenerte cuando lo necesites. El video
          se reproduce desde YouTube. Tomado de Trainers - Virtual Gym:
          “Seated Active Break | Power Up”.
        </p>
      </StickyNote>

      {/* Mark the break as done to reveal the closing note */}
      <div className="body-attention-actions">
        <ActionButton tone="purple" onClick={() => setFinished(true)}>
          Ya hice mi pausa activa
        </ActionButton>

        {!finished && (
          <p className="body-attention-actions__hint">
            Marca el botón cuando termines el video para cerrar el ejercicio.
          </p>
        )}
      </div>

      {/* Closing note, revealed once the pause is marked as done */}
      {finished && (
        <div
          className="body-attention-closing"
          ref={closingRef}
          role="status"
          aria-live="polite"
        >
          <PinnedNote className="body-attention-closing-note" fold="right">
            <h2 className="section-title handwritten">
              ¡Tu cuerpo agradece esta pausa!
            </h2>

            <p className="page-text">
              Has dedicado unos minutos a moverte, liberar tensión y prestar
              atención a tu cuerpo.
            </p>

            <p className="page-text">
              Recuerda que no necesitas esperar a sentirte agotado/a para hacer
              una pausa. Pequeños espacios de movimiento y descanso también
              contribuyen a tu bienestar.
            </p>

            <ReturnLink to="/exhausted">Volver a estoy agotado/a</ReturnLink>
          </PinnedNote>
        </div>
      )}
    </main>
  )
}

export default BodyAttentionPage
