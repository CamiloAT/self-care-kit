import { useEffect, useRef, useState } from 'react'
import NoteButton from '../../components/NoteButton/NoteButton.jsx'
import NoteTextarea from '../../components/NoteTextarea/NoteTextarea.jsx'
import PageTrail from '../../components/PageTrail/PageTrail.jsx'
import ReturnLink from '../../components/ReturnLink/ReturnLink.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import { somethingHappenedExerciseTrail } from '../../data/pageTrails.js'
import './LetGoPage.css'

/**
 * What can weigh on us when a situation asks too much of us.
 * The four cards are a single-choice group; the fourth one opens a field
 * for naming a different weight and reveals the control areas.
 */
const weights = [
  {
    id: 'should-have-done-more',
    quote: 'Siento que debería haber hecho más.',
  },
  {
    id: 'worry-about-later',
    quote: 'Me preocupa lo que pueda pasar después.',
  },
  {
    id: 'frustrated-cant-change',
    quote: 'Me frustra no poder cambiar la situación.',
  },
  {
    id: 'other',
    quote: 'Otra',
    isOther: true,
  },
]

/**
 * The three places where a situation can sit: what we can act on, what
 * needs support, and what is outside our control. Each one keeps its own
 * color and its own reflection question.
 */
const controlAreas = [
  {
    id: 'in-my-hands',
    number: 1,
    title: 'Está en mis manos',
    description:
      'Son acciones, decisiones o cambios que puedo realizar desde mis posibilidades.',
    examples: [
      'Expresar lo que siento y necesito.',
      'Tomar decisiones sobre aquello que está a mi alcance.',
      'Establecer límites cuando sea necesario.',
      'Organizar mis prioridades.',
      'Buscar alternativas para afrontar la situación.',
    ],
    question: '¿Qué acción concreta sí puedo realizar?',
    color: '#7fbf9c',
    dark: '#5f7d5a',
  },
  {
    id: 'needs-support',
    number: 2,
    title: 'Requiere apoyo o trabajo conjunto',
    description:
      'Son situaciones que necesitan la participación de otras personas, redes de apoyo o recursos externos.',
    examples: [
      'Conversar con alguien de confianza.',
      'Buscar orientación o acompañamiento profesional.',
      'Pedir colaboración ante una responsabilidad que me sobrepasa.',
      'Dialogar para resolver un conflicto.',
      'Solicitar apoyo familiar, social o institucional.',
    ],
    question: '¿Con quién puedo revisar o gestionar esto?',
    color: '#e0a269',
    dark: '#a8714e',
  },
  {
    id: 'not-up-to-me',
    number: 3,
    title: 'No depende exclusivamente de mí',
    description:
      'Son circunstancias, decisiones o resultados que no puedo controlar por completo.',
    examples: [
      'Las decisiones y reacciones de otras personas.',
      'Los acontecimientos que ya ocurrieron.',
      'Que una situación se resuelva inmediatamente.',
      'Las circunstancias externas que están fuera de mis posibilidades.',
      'Las expectativas que otras personas tienen sobre mí.',
    ],
    question:
      '¿Qué necesito aceptar como un límite, sin dejar de cumplir mis responsabilidades?',
    color: '#a895e0',
    dark: '#6d5f93',
  },
]

/**
 * Second option of the "something happened" section: letting go of control.
 *
 * The person first picks what weighs on them. Choosing one of the first
 * three options is enough to finish. Choosing "Otra" opens a field for
 * naming it and reveals the three control areas; there the person picks
 * one area, writes inside that card and then finishes.
 */
function LetGoPage() {
  const [selectedWeightId, setSelectedWeightId] = useState(null)
  const [selectedAreaId, setSelectedAreaId] = useState(null)
  const [areaAnswers, setAreaAnswers] = useState({})
  const [finished, setFinished] = useState(false)
  const closingRef = useRef(null)

  const isOtherWeight = selectedWeightId === 'other'
  const canFinishWeight = selectedWeightId !== null && !isOtherWeight
  const canFinishArea = selectedAreaId !== null
  const canFinish = isOtherWeight ? canFinishArea : canFinishWeight

  const chooseWeight = (id) => {
    setSelectedWeightId(id)
    setFinished(false)
  }

  const chooseArea = (id) => {
    setSelectedAreaId(id)
    setFinished(false)
  }

  const updateAreaAnswer = (id, value) => {
    setAreaAnswers((previous) => ({ ...previous, [id]: value }))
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
      <StickyNote className="let-go-hero-note" tape="pink" fold="right">
        <PageTrail items={somethingHappenedExerciseTrail} />

        <span className="let-go-hero-note__subtitle handwritten">
          Ejercicio interactivo
        </span>

        <h1 className="page-title handwritten">Soltar el control</h1>

        <p className="page-text">
          Algunas situaciones de nuestra vida pueden hacernos sentir que
          debemos hacer más, encontrar una solución inmediata o garantizar que
          todo salga bien. Esto puede ocurrir ante una dificultad personal, un
          conflicto familiar, una preocupación económica o una situación
          laboral.
        </p>

        <p className="page-text">
          Sin embargo, no todo depende de nosotros ni podemos controlar cada
          circunstancia. Este ejercicio te invita a reconocer aquello en lo que
          puedes actuar, aquello que requiere apoyo y aquello que está fuera de
          tu control.
        </p>
      </StickyNote>

      {/* Step 1: name what weighs on the person */}
      <StickyNote className="let-go-weights-note" tape="yellow" fold="left">
        <h2 className="section-title handwritten">
          ¿Qué te está pesando más de esta atención?
        </h2>

        <p className="let-go-weights-note__hint handwritten">
          Elige solo una opción.
        </p>

        <div className="let-go-weights">
          {weights.map((weight) => {
            const isSelected = selectedWeightId === weight.id

            return (
              <button
                key={weight.id}
                type="button"
                className={[
                  'let-go-weight-card',
                  weight.isOther ? 'let-go-weight-card--other' : '',
                  isSelected ? 'is-selected' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-pressed={isSelected}
                onClick={() => chooseWeight(weight.id)}
              >
                <span className="let-go-weight-card__quote">
                  {weight.isOther ? weight.quote : `“${weight.quote}”`}
                </span>

                {isSelected && (
                  <span className="let-go-weight-card__check" aria-hidden="true">
                    ✓
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {canFinishWeight && (
          <div className="let-go-weights-note__actions">
            <NoteButton variant="primary" onClick={() => setFinished(true)}>
              Listo
            </NoteButton>
          </div>
        )}
      </StickyNote>

      {/* Step 2: only for "Otra", choose where that weight sits */}
      {isOtherWeight && (
        <StickyNote className="let-go-areas-note" tape="purple" fold="right">
          <h2 className="section-title handwritten">¿Cuál otra?</h2>

          <p className="let-go-areas-note__hint handwritten">
            Elige solo una de las tres opciones.
          </p>

          <div className="let-go-areas">
            {controlAreas.map((area) => {
              const isSelected = selectedAreaId === area.id

              return (
                <div
                  key={area.id}
                  className={
                    isSelected
                      ? 'let-go-area-card is-selected'
                      : 'let-go-area-card'
                  }
                  style={{
                    '--area-color': area.color,
                    '--area-dark': area.dark,
                  }}
                >
                  <button
                    type="button"
                    className="let-go-area-card__select"
                    aria-pressed={isSelected}
                    onClick={() => chooseArea(area.id)}
                  >
                    <span className="let-go-area-card__header">
                      <span className="let-go-area-card__title handwritten">
                        {area.number}. {area.title}
                      </span>

                      {isSelected && (
                        <span
                          className="let-go-area-card__check"
                          aria-hidden="true"
                        >
                          ✓
                        </span>
                      )}
                    </span>

                    <span className="let-go-area-card__description">
                      {area.description}
                    </span>

                    <span className="let-go-area-card__examples-label">
                      Ejemplos:
                    </span>

                    <span className="let-go-area-card__examples">
                      {area.examples.map((example) => (
                        <span
                          className="let-go-area-card__example"
                          key={example}
                        >
                          {example}
                        </span>
                      ))}
                    </span>
                  </button>

                  {isSelected && (
                    <div className="let-go-area-card__answer">
                      <p className="let-go-area-card__question">
                        {area.question}
                      </p>

                      <NoteTextarea
                        id={`area-answer-${area.id}`}
                        label="Puedes escribir para ti."
                        value={areaAnswers[area.id] ?? ''}
                        onChange={(event) =>
                          updateAreaAnswer(area.id, event.target.value)
                        }
                        placeholder="Escribe con tus propias palabras…"
                        rows={4}
                      />

                      <p className="let-go-area-card__disclaimer">
                        La reflexión no se guarda automáticamente en el
                        botiquín. Si la copias, evita conservar información
                        confidencial.
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {canFinishArea && (
            <div className="let-go-areas-note__actions">
              <NoteButton variant="primary" onClick={() => setFinished(true)}>
                Listo
              </NoteButton>
            </div>
          )}
        </StickyNote>
      )}

      {/* Closing note, revealed when the flow is complete */}
      {finished && canFinish && (
        <div
          className="let-go-closing"
          ref={closingRef}
          role="status"
          aria-live="polite"
        >
          <StickyNote className="let-go-closing-note" tape="green" fold="right">
            <h2 className="section-title handwritten">
              Soltar el control también es una forma de cuidarte.
            </h2>

            <p className="page-text">
              No todo está en tus manos, y no tienes que cargarlo todo en
              soledad. Reconocer lo que puedes hacer, lo que necesitas compartir
              y lo que no depende de ti te ayuda a cuidar tu energía y a pedir
              apoyo cuando lo necesitas.
            </p>

            <p className="page-text">
              Date permiso para soltar lo que no depende de ti y para buscar
              compañía en lo que sí.
            </p>

            <ReturnLink to="/something-happened">
              Volver a una situación me afectó
            </ReturnLink>
          </StickyNote>
        </div>
      )}
    </main>
  )
}

export default LetGoPage
