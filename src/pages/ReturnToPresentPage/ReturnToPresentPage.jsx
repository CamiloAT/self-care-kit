import { useEffect, useRef, useState } from 'react'
import BackLink from '../../components/BackLink/BackLink.jsx'
import PresentStep from '../../components/PresentStep/PresentStep.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import './ReturnToPresentPage.css'

/**
 * Four grounding steps of the exercise.
 * Only the titles are shown on the cards; the instructions and examples
 * guide the pause without turning it into a task list.
 */
const steps = [
  {
    title: 'Mira a tu alrededor',
    question: '¿Qué necesidad reconoces en este momento?',
    examples: [
      'Necesito respirar y hacer una pausa.',
      'Necesito tomar agua y estirarme.',
      'Necesito pedir apoyo o compañía.',
    ],
    needPrompt: 'Identifica tu propia necesidad.',
  },
  {
    title: 'Escucha',
    instruction: 'Identifica dos sonidos que puedas escuchar en este momento.',
    example: 'un reloj, el viento, tu respiración.',
  },
  {
    title: 'Siente el contacto',
    instruction: 'Nota en qué partes de tu cuerpo sientes apoyo.',
    example: 'tus pies en el suelo, la silla en tu espalda.',
  },
  {
    title: 'Reconoce este momento',
    instruction: 'Repite para ti una frase que te ancle al momento.',
    example: '«Estoy aquí. Esto es suficiente por ahora.»',
  },
]

/**
 * Second pause option: a short grounding exercise.
 * The four steps are cards that can be checked off, and the return note
 * appears, with a smooth scroll, once all of them are done.
 */
function ReturnToPresentPage() {
  const [doneSteps, setDoneSteps] = useState(() => steps.map(() => false))
  const returnRef = useRef(null)

  const completedCount = doneSteps.filter(Boolean).length
  const allDone = completedCount === steps.length
  const progress = (completedCount / steps.length) * 100

  const toggleStep = (index) => {
    setDoneSteps((current) =>
      current.map((done, stepIndex) =>
        stepIndex === index ? !done : done,
      ),
    )
  }

  // When the last step is checked, bring the return note into view.
  useEffect(() => {
    if (!allDone) return

    const returnNote = returnRef.current
    if (!returnNote) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    returnNote.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'center',
    })
  }, [allDone])

  return (
    <main className="notebook-container">
      {/* Title and intro */}
      <StickyNote className="present-hero-note" tape="orange" fold="right">
        <BackLink to="/calm-down">Necesito calmarme</BackLink>

        <span className="present-hero-note__subtitle handwritten">
          Ejercicio interactivo
        </span>

        <h1 className="page-title handwritten">Volver al presente</h1>

        <p className="present-hero-note__question handwritten">
          Haz una pausa y observa lo que te rodea.
        </p>

        <p className="page-text">
          Puedes hacerlo a tu ritmo. Marca cada paso cuando lo hayas completado.
        </p>
      </StickyNote>

      {/* The four steps */}
      <StickyNote className="present-exercise-note" tape="yellow" fold="left">
        <h2 className="section-title handwritten">Tus cuatro pasos</h2>

        <div
          className="present-progress"
          role="group"
          aria-live="polite"
          aria-label={`${completedCount} de ${steps.length} pasos completados`}
        >
          <span className="present-progress__text handwritten" aria-hidden="true">
            {completedCount} de {steps.length} pasos
          </span>

          <span className="present-progress__track" aria-hidden="true">
            <span
              className="present-progress__fill"
              style={{ width: `${progress}%` }}
            />
          </span>
        </div>

        <div className="present-grid">
          {steps.map((step, index) => (
            <PresentStep
              key={step.title}
              title={step.title}
              instruction={step.instruction}
              example={step.example}
              question={step.question}
              examples={step.examples}
              needPrompt={step.needPrompt}
              done={doneSteps[index]}
              onChange={() => toggleStep(index)}
            />
          ))}
        </div>

        {!allDone && (
          <p className="present-exercise-note__hint handwritten">
            Completa los cuatro pasos para cerrar el ejercicio.
          </p>
        )}
      </StickyNote>

      {/* Return note, revealed when every step is checked */}
      {allDone && (
        <div
          className="present-return"
          ref={returnRef}
          role="status"
          aria-live="polite"
        >
          <StickyNote
            className="present-return-note"
            tape="green"
            fold="right"
          >
            <h2 className="section-title handwritten">
              Ya estás aquí. Date permiso para ir paso a paso.
            </h2>

            <p className="page-text">
              No siempre podemos cambiar lo que nos rodea, pero sí podemos
              elegir cómo estar en este momento. Respira, mira, escucha. Estás
              aquí.
            </p>

            <p className="present-return-note__reminder">
              Recuerda: si necesitas más tiempo, descanso o compañía, puedes
              buscarlo.
            </p>
          </StickyNote>
        </div>
      )}
    </main>
  )
}

export default ReturnToPresentPage
