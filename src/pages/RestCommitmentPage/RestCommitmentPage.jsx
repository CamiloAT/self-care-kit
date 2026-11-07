import { useEffect, useRef, useState } from 'react'
import CrossedOff from '../../components/CrossedOff/CrossedOff.jsx'
import NoteButton from '../../components/NoteButton/NoteButton.jsx'
import PageTrail from '../../components/PageTrail/PageTrail.jsx'
import ReturnLink from '../../components/ReturnLink/ReturnLink.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import { exhaustedExerciseTrail } from '../../data/pageTrails.js'
import './RestCommitmentPage.css'

/**
 * Questions of the commitment. Each one is a single-choice group and gets
 * its own note color and tape.
 */
const commitmentQuestions = [
  {
    id: 'attend',
    title: '¿Qué sientes que necesitas atender más en este momento?',
    options: [
      'Mi descanso físico',
      'Mi tranquilidad mental',
      'Mi bienestar emocional',
      'El equilibrio entre mis responsabilidades y mi vida personal',
    ],
    color: '#7fbf9c',
    dark: '#5f7d5a',
    tape: 'green',
  },
  {
    id: 'action',
    title: '¿Qué pequeña acción puedes realizar para cuidarte?',
    options: [
      'Hacer pausas durante el día',
      'Dedicar tiempo a una actividad que disfruto',
      'Dormir y descansar lo suficiente',
      'Establecer límites cuando lo necesite',
      'Pedir ayuda o compartir responsabilidades',
      'Desconectarme un momento de las preocupaciones',
    ],
    color: '#e0a269',
    dark: '#a8714e',
    tape: 'orange',
  },
  {
    id: 'when',
    title: '¿Cuándo puedes comenzar?',
    options: [
      'Hoy',
      'Mañana',
      'Durante esta semana',
      'Necesito organizarme primero',
    ],
    color: '#a895e0',
    dark: '#6d5f93',
    tape: 'purple',
  },
  {
    id: 'support',
    title: '¿Qué podría ayudarte a cumplir este compromiso?',
    options: [
      'Organizar mejor mis tiempos',
      'Contar con el apoyo de alguien',
      'Reorganizar algunas responsabilidades',
      'Reservar un espacio para mí',
      'Reconocer que necesito priorizar mi bienestar',
    ],
    color: '#e48da5',
    dark: '#a06476',
    tape: 'pink',
  },
]

/**
 * Third option of the "exhausted" section: build a small rest commitment.
 * The four questions are independent notes in a 2x2 grid, each with a
 * single-choice list. The chosen option is crossed off with the hand-drawn
 * X, and the closing note appears once the four questions are answered.
 */
function RestCommitmentPage() {
  const [answers, setAnswers] = useState({})
  const [finished, setFinished] = useState(false)
  const closingRef = useRef(null)

  const allAnswered = commitmentQuestions.every(
    (question) => answers[question.id] !== undefined,
  )

  const chooseOption = (questionId, option) => {
    setAnswers((current) => ({ ...current, [questionId]: option }))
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
      <StickyNote
        className="rest-commitment-hero-note"
        tape="purple"
        fold="right"
      >
        <PageTrail items={exhaustedExerciseTrail} />

        <span className="rest-commitment-hero-note__subtitle handwritten">
          Ejercicio interactivo
        </span>

        <h1 className="page-title handwritten">Mi compromiso de descanso</h1>

        <p className="page-text">
          A veces esperamos tener tiempo libre para descansar, pero podemos
          comenzar con pequeños espacios de cuidado.
        </p>

        <p className="rest-commitment-hero-note__question handwritten">
          Construir mi compromiso
        </p>
      </StickyNote>

      {/* The four commitment questions, two per row */}
      <div className="rest-commitment-grid">
        {commitmentQuestions.map((question, index) => (
          <div
            className="rest-commitment-note-wrap"
            key={question.id}
            style={{
              '--note-dark': question.dark,
              '--note-tint': question.color,
            }}
          >
            <StickyNote
              className="rest-commitment-note"
              tape={question.tape}
              fold={index % 2 === 0 ? 'left' : 'right'}
            >
              <h2 className="rest-commitment-note__title handwritten">
                <span className="rest-commitment-note__number">
                  {index + 1}.
                </span>{' '}
                {question.title}
              </h2>

              <div
                className="rest-commitment-options"
                role="group"
                aria-label={question.title}
              >
                {question.options.map((option) => {
                  const isSelected = answers[question.id] === option

                  return (
                    <button
                      key={option}
                      type="button"
                      className={
                        isSelected
                          ? 'rest-commitment-option is-selected'
                          : 'rest-commitment-option'
                      }
                      aria-pressed={isSelected}
                      onClick={() => chooseOption(question.id, option)}
                    >
                      {isSelected ? (
                        <CrossedOff
                          color={question.dark}
                          animationDuration={500}
                          className="rest-commitment-option__text"
                        >
                          {option}
                        </CrossedOff>
                      ) : (
                        <span className="rest-commitment-option__text">
                          {option}
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </StickyNote>
          </div>
        ))}
      </div>

      {/* Shared action, once every question has an answer */}
      <div className="rest-commitment-actions">
        <NoteButton
          variant="primary"
          disabled={!allAnswered}
          onClick={() => setFinished(true)}
        >
          Construir mi compromiso
        </NoteButton>

        {!allAnswered && (
          <p className="rest-commitment-actions__hint">
            Responde las cuatro preguntas para construir tu compromiso.
          </p>
        )}
      </div>

      {/* Closing note, revealed when every question is answered */}
      {finished && allAnswered && (
        <div
          className="rest-commitment-closing"
          ref={closingRef}
          role="status"
          aria-live="polite"
        >
          <StickyNote
            className="rest-commitment-closing-note"
            tape="green"
            fold="right"
          >
            <h2 className="section-title handwritten">
              Un compromiso conmigo
            </h2>

            <p className="page-text">
              Mi bienestar también merece tiempo y atención.
            </p>

            <p className="page-text">
              <strong>Me comprometo a:</strong> Dedicar un espacio para cuidar
              mi bienestar, comenzando por una pequeña acción que pueda
              incorporar a mi vida cotidiana.
            </p>

            <p className="page-text">
              <strong>Mi recordatorio:</strong> No necesito hacerlo todo hoy.
              Puedo comenzar con pequeños cambios y pedir apoyo cuando lo
              necesite.
            </p>

            <ReturnLink to="/exhausted">Volver a estoy agotado/a</ReturnLink>
          </StickyNote>
        </div>
      )}
    </main>
  )
}

export default RestCommitmentPage
