import { useEffect, useRef, useState } from 'react'
import PageTrail from '../../components/PageTrail/PageTrail.jsx'
import PresentStep from '../../components/PresentStep/PresentStep.jsx'
import ReturnLink from '../../components/ReturnLink/ReturnLink.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import { calmDownExerciseTrail } from '../../data/pageTrails.js'
import './ReturnToPresentPage.css'

/**
 * Four grounding steps of the exercise.
 * Each card has a title, a prompt, and a short example or closing cue.
 */
const steps = [
  {
    title: 'Mira a tu alrededor',
    question: 'Identifica tres cosas que puedas ver.',
    example: 'Una ventana, una planta o un cuaderno.',
    showExampleLabel: true,
  },
  {
    title: 'Escucha',
    question: 'Identifica dos sonidos que puedas percibir.',
    example: 'Pueden ser sonidos cercanos o lejanos.',
    showExampleLabel: true,
  },
  {
    title: 'Siente el contacto',
    question: 'Reconoce una sensación física que notes ahora.',
    example: 'Los pies apoyados en el suelo o la espalda en una silla. No necesitas cambiarla.',
    showExampleLabel: true,
  },
  {
    title: 'Reconoce este momento',
    question: '¿Qué podría ayudarte a continuar?',
    options: [
      { text: 'Continuar con calma', color: '#7fbf9c' },
      { text: 'Tomarse un descanso', color: '#e0a269' },
      { text: 'Hablar con alguien', color: '#a895e0' },
    ],
    needPrompt: 'Identifica tu propia necesidad.',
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
        <PageTrail items={calmDownExerciseTrail} />

        <span className="present-hero-note__subtitle handwritten">
          Ejercicio interactivo
        </span>

        <h1 className="page-title handwritten">Volver al presente</h1>

        <p className="present-hero-note__question handwritten">
          Haz una pausa y observa lo que te rodea.
        </p>

        <p className="page-text">
          No necesitas cerrar los ojos ni cambiar lo que sientes. Solo vamos a explorar el entorno paso a paso. Marca cada paso cuando lo hayas completado.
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
              question={step.question}
              example={step.example}
              showExampleLabel={step.showExampleLabel}
              options={step.options}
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
              <strong>Recuerda:</strong> Si necesitas más tiempo, descanso o
              compañía, puedes buscarlo.
            </p>

            <ReturnLink to="/calm-down">
              Volver a necesito calmarme
            </ReturnLink>
          </StickyNote>
        </div>
      )}
    </main>
  )
}

export default ReturnToPresentPage
