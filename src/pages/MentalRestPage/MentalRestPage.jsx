import { useEffect, useRef, useState } from 'react'
import NoteButton from '../../components/NoteButton/NoteButton.jsx'
import NoteTextarea from '../../components/NoteTextarea/NoteTextarea.jsx'
import PageTrail from '../../components/PageTrail/PageTrail.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import { exhaustedExerciseTrail } from '../../data/pageTrails.js'
import './MentalRestPage.css'

/**
 * Questions of the reflection. All of them are required before the
 * closing note appears.
 */
const reflectionQuestions = [
  {
    id: 'mind',
    title: 'Lo que ocupa mi mente',
    question:
      '¿Qué pensamientos, preocupaciones o responsabilidades están consumiendo mi energía?',
  },
  {
    id: 'attention',
    title: 'Lo que necesita atención',
    question: '¿Qué requiere una acción ahora y qué puede esperar?',
  },
  {
    id: 'let-go',
    title: 'Lo que puedo soltar por hoy',
    question:
      '¿Qué puedo dejar para otro momento sin sentir que debo resolverlo todo?',
  },
  {
    id: 'needs',
    title: 'Lo que necesito',
    question: '¿Qué me ayudaría a recuperar tranquilidad y claridad?',
  },
]

const emptyAnswers = Object.fromEntries(
  reflectionQuestions.map((item) => [item.id, '']),
)

/**
 * First option of the "exhausted" section: a written reflection that helps
 * order what is taking up mental space. The four questions must be answered
 * before the closing note is revealed.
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

      {/* The four reflection questions */}
      <StickyNote className="mental-rest-form-note" tape="yellow" fold="left">
        <div className="mental-rest-form">
          {reflectionQuestions.map((item) => (
            <div className="mental-rest-question" key={item.id}>
              <h2 className="mental-rest-question__title handwritten">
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

              <p className="mental-rest-question__caption">
                Puedes escribir para ti.
              </p>

              <p className="mental-rest-question__disclaimer">
                La reflexión no se guarda automáticamente en el botiquín. Si la
                copias, evita conservar información confidencial.
              </p>
            </div>
          ))}
        </div>

        <div className="mental-rest-form__actions">
          <NoteButton
            variant="primary"
            disabled={!allAnswered}
            onClick={() => setFinished(true)}
          >
            Listo
          </NoteButton>
        </div>

        {!allAnswered && (
          <p className="mental-rest-form__hint">
            Responde las cuatro preguntas para continuar.
          </p>
        )}
      </StickyNote>

      {/* Closing note, revealed when every question is answered */}
      {finished && allAnswered && (
        <div
          className="mental-rest-closing"
          ref={closingRef}
          role="status"
          aria-live="polite"
        >
          <StickyNote
            className="mental-rest-closing-note"
            tape="green"
            fold="right"
          >
            <h2 className="section-title handwritten">
              No todo necesita resolverse hoy.
            </h2>

            <p className="page-text">
              Darle descanso a tu mente también es una forma de cuidar tu
              bienestar.
            </p>
          </StickyNote>
        </div>
      )}
    </main>
  )
}

export default MentalRestPage
