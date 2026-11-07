import { useEffect, useRef, useState } from 'react'
import NoteButton from '../../components/NoteButton/NoteButton.jsx'
import NoteTextarea from '../../components/NoteTextarea/NoteTextarea.jsx'
import PageTrail from '../../components/PageTrail/PageTrail.jsx'
import PinnedNote from '../../components/PinnedNote/PinnedNote.jsx'
import ReturnLink from '../../components/ReturnLink/ReturnLink.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import { exhaustedExerciseTrail } from '../../data/pageTrails.js'
import './MentalRestPage.css'

/**
 * Questions of the reflection. All of them are required before the
 * closing note appears. Each one gets its own note color and tape.
 */
const reflectionQuestions = [
  {
    id: 'mind',
    title: 'Lo que ocupa mi mente',
    question:
      '¿Qué pensamientos, preocupaciones o responsabilidades están consumiendo mi energía?',
    color: '#7fbf9c',
    dark: '#5f7d5a',
    tape: 'green',
  },
  {
    id: 'attention',
    title: 'Lo que necesita atención',
    question: '¿Qué requiere una acción ahora y qué puede esperar?',
    color: '#e0a269',
    dark: '#a8714e',
    tape: 'orange',
  },
  {
    id: 'let-go',
    title: 'Lo que puedo soltar por hoy',
    question:
      '¿Qué puedo dejar para otro momento sin sentir que debo resolverlo todo?',
    color: '#a895e0',
    dark: '#6d5f93',
    tape: 'purple',
  },
  {
    id: 'needs',
    title: 'Lo que necesito',
    question: '¿Qué me ayudaría a recuperar tranquilidad y claridad?',
    color: '#e48da5',
    dark: '#a06476',
    tape: 'pink',
  },
]

const emptyAnswers = Object.fromEntries(
  reflectionQuestions.map((item) => [item.id, '']),
)

/**
 * First option of the "exhausted" section: a written reflection that helps
 * order what is taking up mental space. The four questions are independent
 * notes in a 2x2 grid, and all of them must be answered before the closing
 * note is revealed.
 */
function MentalRestPage() {
  const [answers, setAnswers] = useState(emptyAnswers)
  const [finished, setFinished] = useState(false)
  const closingRef = useRef(null)

  const allAnswered = reflectionQuestions.every(
    (item) => answers[item.id].trim() !== '',
  )

  const updateAnswer = (id, value) => {
    setAnswers((current) => ({ ...current, [id]: value }))
    setFinished(false)
  }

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
      <StickyNote className="mental-rest-hero-note" tape="purple" fold="right">
        <PageTrail items={exhaustedExerciseTrail} />

        <span className="mental-rest-hero-note__subtitle handwritten">
          Ejercicio de reflexión
        </span>

        <h1 className="page-title handwritten">
          Descanso mental: hacer una pausa también es avanzar
        </h1>

        <p className="page-text">
          Cuando tenemos muchas preocupaciones, pendientes o pensamientos
          acumulados, podemos sentir que nuestra mente no descansa. Esta
          herramienta te invita a hacer una pausa y organizar aquello que está
          ocupando tu atención.
        </p>

        <p className="mental-rest-hero-note__question handwritten">
          Tómate un momento para responder:
        </p>
      </StickyNote>

      {/* The four reflection notes, two per row */}
      <div className="mental-rest-grid">
        {reflectionQuestions.map((item, index) => (
          <div
            className="mental-rest-note-wrap"
            key={item.id}
            style={{
              '--note-dark': item.dark,
              '--note-tint': item.color,
            }}
          >
            <StickyNote
              className="mental-rest-note"
              tape={item.tape}
              fold={index % 2 === 0 ? 'left' : 'right'}
            >
              <h2 className="mental-rest-note__title handwritten">
                {item.title}
              </h2>

              <NoteTextarea
                id={`mental-rest-${item.id}`}
                label={item.question}
                value={answers[item.id]}
                onChange={(event) => updateAnswer(item.id, event.target.value)}
                placeholder="Escribe con tus propias palabras…"
                rows={4}
              />

              <p className="mental-rest-note__caption">
                Puedes escribir para ti.
              </p>

              <p className="mental-rest-note__disclaimer">
                La reflexión no se guarda automáticamente en el botiquín. Si la
                copias, evita conservar información confidencial.
              </p>
            </StickyNote>
          </div>
        ))}
      </div>

      {/* Shared action, once every note has an answer */}
      <div className="mental-rest-actions">
        <NoteButton
          variant="primary"
          disabled={!allAnswered}
          onClick={() => setFinished(true)}
        >
          Listo
        </NoteButton>

        {!allAnswered && (
          <p className="mental-rest-actions__hint">
            Responde las cuatro preguntas para continuar.
          </p>
        )}
      </div>

      {/* Closing note, revealed when every question is answered */}
      {finished && allAnswered && (
        <div
          className="mental-rest-closing"
          ref={closingRef}
          role="status"
          aria-live="polite"
        >
          <PinnedNote className="mental-rest-closing-note" fold="right">
            <h2 className="section-title handwritten">
              No todo necesita resolverse hoy.
            </h2>

            <p className="page-text">
              Darle descanso a tu mente también es una forma de cuidar tu
              bienestar.
            </p>

            <ReturnLink to="/exhausted">Volver a estoy agotado/a</ReturnLink>
          </PinnedNote>
        </div>
      )}
    </main>
  )
}

export default MentalRestPage
