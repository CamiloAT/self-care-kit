import { useEffect, useRef, useState } from 'react'
import ActionButton from '../../components/ActionButton/ActionButton.jsx'
import NoteTextarea from '../../components/NoteTextarea/NoteTextarea.jsx'
import PageTrail from '../../components/PageTrail/PageTrail.jsx'
import PinnedNote from '../../components/PinnedNote/PinnedNote.jsx'
import ReturnLink from '../../components/ReturnLink/ReturnLink.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import { somethingHappenedExerciseTrail } from '../../data/pageTrails.js'
import sadImage from '../../assets/image/emotions/sad.png'
import angryImage from '../../assets/image/emotions/angry.png'
import worriedImage from '../../assets/image/emotions/worried.png'
import helplessnessImage from '../../assets/image/emotions/impotence.png'
import exhaustionImage from '../../assets/image/emotions/exhaustion.png'
import confusedImage from '../../assets/image/emotions/confused.png'
import otherImage from '../../assets/image/emotions/identify.png'
import unsureImage from '../../assets/image/emotions/i-dont-know.png'
import './NameYourFeelingsPage.css'

/**
 * Emotions offered by the exercise. Each card shows its own illustration,
 * name and the phrase that helps name the feeling. The reminder only
 * appears once the card is selected, as a small validating note.
 */
const emotions = [
  {
    id: 'sadness',
    label: 'Tristeza',
    quote: 'Hay algo que estoy viviendo o recordando que me genera tristeza.',
    reminder:
      'Está bien sentir tristeza. No necesitas ocultarla ni exigirte estar bien todo el tiempo.',
    image: sadImage,
  },
  {
    id: 'anger',
    label: 'Enojo o frustración',
    quote:
      'Me molesta lo que está pasando y quisiera que las cosas fueran diferentes.',
    reminder:
      'Puedes reconocer tu enojo sin juzgarte. Identificarlo puede ayudarte a comprender qué necesitas.',
    image: angryImage,
  },
  {
    id: 'worry',
    label: 'Preocupación',
    quote:
      'Hay situaciones que ocupan mis pensamientos y me cuesta dejar de pensar en ellas.',
    reminder:
      'Reconoce tus preocupaciones e identifica cuáles requieren atención, cuáles puedes abordar y en cuáles necesitas apoyo.',
    image: worriedImage,
  },
  {
    id: 'helplessness',
    label: 'Impotencia',
    quote:
      'Quisiera cambiar o resolver algo, pero siento que no está completamente en mis manos.',
    reminder:
      'No todo depende de ti. Reconocer tus límites también es una forma de cuidarte.',
    image: helplessnessImage,
  },
  {
    id: 'exhaustion',
    label: 'Agotamiento',
    quote:
      'Siento que las responsabilidades y situaciones que estoy viviendo han superado mi energía.',
    reminder:
      'El cansancio merece atención. Descansar, establecer límites y buscar apoyo también son formas de cuidado.',
    image: exhaustionImage,
  },
  {
    id: 'confusion',
    label: 'Confusión o incertidumbre',
    quote:
      'No tengo claridad sobre lo que siento o sobre cómo afrontar lo que está pasando.',
    reminder:
      'No siempre es posible comprender nuestras emociones de inmediato. Puedes darte tiempo para reconocerlas.',
    image: confusedImage,
  },
  {
    id: 'other',
    label: 'Identifiqué otra emoción',
    quote:
      'Estoy sintiendo algo diferente y no encuentro mi emoción entre estas opciones.',
    reminder:
      'Todas las emociones merecen ser reconocidas. Puedes nombrarla con tus propias palabras.',
    image: otherImage,
  },
  {
    id: 'unsure',
    label: 'Aún no sé cómo me siento',
    quote:
      'Sé que algo me está afectando, pero todavía no logro identificar qué siento.',
    reminder:
      'No tienes que ponerle nombre a todo de inmediato. Puedes darte tiempo y observar cómo te sientes.',
    image: unsureImage,
  },
]

/**
 * First option of the "something happened" section: naming what we feel.
 * The emotion cards can be selected in any combination. Once at least one
 * is selected, the reflection form appears; after answering or skipping it,
 * the closing note is revealed.
 */
function NameYourFeelingsPage() {
  const [selectedIds, setSelectedIds] = useState([])
  const [answers, setAnswers] = useState({ affected: '', needs: '' })
  const [finished, setFinished] = useState(false)
  const closingRef = useRef(null)

  const hasSelection = selectedIds.length > 0
  const bothAnswered =
    answers.affected.trim() !== '' && answers.needs.trim() !== ''

  const toggleEmotion = (id) => {
    const isSelected = selectedIds.includes(id)
    const nextIds = isSelected
      ? selectedIds.filter((selectedId) => selectedId !== id)
      : [...selectedIds, id]

    setSelectedIds(nextIds)

    // Without a selected emotion there is nothing to reflect on yet.
    if (nextIds.length === 0) setFinished(false)
  }

  const updateAnswer = (field, value) => {
    setAnswers((current) => ({ ...current, [field]: value }))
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
        className="name-feelings-hero-note"
        tape="orange"
        fold="right"
      >
        <PageTrail items={somethingHappenedExerciseTrail} />

        <span className="name-feelings-hero-note__subtitle handwritten">
          Ejercicio interactivo
        </span>

        <h1 className="page-title handwritten">
          Ponerle nombre a lo que siento
        </h1>

        <p className="name-feelings-hero-note__question handwritten">
          ¿Qué emoción se acerca más a lo que estás sintiendo?
        </p>

        <p className="page-text">
          Después de experimentar una situación difícil, es posible que
          experimentes emociones que no esperabas o que te cueste identificar
          lo que te pasa.
        </p>

        <p className="page-text">
          No necesitas encontrar una respuesta perfecta. El primer paso es darte
          permiso para reconocer cómo te sientes, sin juzgarte por ello.
        </p>
      </StickyNote>

      {/* Selectable emotion cards */}
      <StickyNote className="emotion-picker-note" tape="yellow" fold="left">
        <h2 className="section-title handwritten">
          Selecciona una o varias tarjetas
        </h2>

        <p className="emotion-picker-note__hint handwritten">
          Puedes elegir más de una si varias emociones se acercan a lo que
          sientes.
        </p>

        <div className="emotion-grid">
          {emotions.map((emotion) => {
            const isSelected = selectedIds.includes(emotion.id)

            return (
              <button
                key={emotion.id}
                type="button"
                className={
                  isSelected ? 'emotion-card is-selected' : 'emotion-card'
                }
                aria-pressed={isSelected}
                onClick={() => toggleEmotion(emotion.id)}
              >
                <span className="emotion-card__media" aria-hidden="true">
                  <img
                    className="emotion-card__image"
                    src={emotion.image}
                    alt=""
                  />
                </span>

                <span className="emotion-card__name handwritten">
                  {emotion.label}
                </span>

                <span className="emotion-card__quote">
                  “{emotion.quote}”
                </span>

                {isSelected && (
                  <span className="emotion-card__reminder">
                    <span className="emotion-card__reminder-label">
                      Recordatorio:
                    </span>{' '}
                    {emotion.reminder}
                  </span>
                )}

                {isSelected && (
                  <span className="emotion-card__check" aria-hidden="true">
                    ✓
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </StickyNote>

      {/* First part of the closing: reflect on the situation */}
      {hasSelection && (
        <div className="name-feelings-return">
          <StickyNote
            className="name-feelings-form-note"
            tape="green"
            fold="left"
          >
            <h2 className="section-title handwritten">
              Ahora que reconoces un poco más lo que sientes…
            </h2>

            <div className="name-feelings-form">
              <NoteTextarea
                id="affected-part"
                label="¿Qué parte de esta situación pudo haberte afectado más?"
                value={answers.affected}
                onChange={(event) =>
                  updateAnswer('affected', event.target.value)
                }
                placeholder="Escribe lo que se te venga a la mente…"
              />

              <NoteTextarea
                id="current-need"
                label="¿Qué necesitas en este momento: una pausa, hablar con alguien, organizar una acción pendiente o simplemente darte tiempo?"
                value={answers.needs}
                onChange={(event) => updateAnswer('needs', event.target.value)}
                placeholder="Una pausa, hablar con alguien, ordenar algo pendiente…"
              />

              <div className="name-feelings-form__actions">
                <ActionButton
                  disabled={!bothAnswered}
                  onClick={() => setFinished(true)}
                >
                  Listo
                </ActionButton>

                <ActionButton
                  variant="soft"
                  onClick={() => setFinished(true)}
                >
                  No tengo claro cómo responder
                </ActionButton>
              </div>

              {!bothAnswered && (
                <p className="name-feelings-form__hint">
                  Responde las dos preguntas para continuar.
                </p>
              )}
            </div>
          </StickyNote>
        </div>
      )}

      {/* Last part of the closing: validate what was felt */}
      {finished && hasSelection && (
        <div
          className="name-feelings-closing"
          ref={closingRef}
          role="status"
          aria-live="polite"
        >
          <PinnedNote className="name-feelings-closing-note" fold="right">
            <h2 className="section-title handwritten">
              Reconocer lo que sientes también es parte del cuidado.
            </h2>

            <p className="page-text">
              No necesitas juzgarte por haberte sentido afectado/a. Puedes
              reconocer tu emoción, atender lo que necesitas y decidir cuál
              será tu siguiente paso.
            </p>

            <ReturnLink to="/something-happened">
              Volver a una situación me afectó
            </ReturnLink>
          </PinnedNote>
        </div>
      )}
    </main>
  )
}

export default NameYourFeelingsPage
