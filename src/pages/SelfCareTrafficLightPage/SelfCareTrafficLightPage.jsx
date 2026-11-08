import { useEffect, useRef, useState } from 'react'
import ActionButton from '../../components/ActionButton/ActionButton.jsx'
import PageTrail from '../../components/PageTrail/PageTrail.jsx'
import ReturnLink from '../../components/ReturnLink/ReturnLink.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import TrafficLight from '../../components/Trafficlight/TrafficLight.jsx'
import { preventBurnoutExerciseTrail } from '../../data/pageTrails.js'
import './SelfCareTrafficLightPage.css'

/**
 * Meaning of each traffic-light color. The legend and the result panel use
 * the same copy, so both stay in sync.
 */
const toneMeanings = [
  {
    tone: 'red',
    name: 'Rojo',
    title: 'Necesito priorizar esta área',
    text: 'Estoy dejando de atender necesidades importantes y necesito buscar alternativas de cuidado.',
  },
  {
    tone: 'yellow',
    name: 'Amarillo',
    title: 'Necesito prestarle atención',
    text: 'He descuidado algunos aspectos y necesito incorporar pequeños cambios.',
  },
  {
    tone: 'green',
    name: 'Verde',
    title: 'Estoy cuidando esta área',
    text: 'Reconozco que estoy dedicando tiempo y atención a esta dimensión de mi vida.',
  },
]

/** Short label shown under each card's traffic light. */
const toneLabels = Object.fromEntries(
  toneMeanings.map(({ tone, title }) => [tone, title]),
)

/**
 * Dimensions of self-care reviewed in the exercise. Each card carries its
 * own tint, tape and dark tone, so the six notes feel like a hand-made set.
 */
const dimensions = [
  {
    id: 'physical',
    title: 'Autocuidado físico',
    question: '¿Estoy atendiendo las necesidades de mi cuerpo?',
    examples:
      'Descanso, alimentación, movimiento, sueño y atención a la salud.',
    color: '#7fbf9c',
    dark: '#5f7d5a',
    tape: 'green',
  },
  {
    id: 'emotional',
    title: 'Autocuidado emocional',
    question: '¿Me permito reconocer y expresar lo que siento?',
    examples:
      'Identificar emociones, gestionar preocupaciones, expresar sentimientos y permitirme descansar emocionalmente.',
    color: '#e0a269',
    dark: '#a8714e',
    tape: 'orange',
  },
  {
    id: 'social',
    title: 'Autocuidado social',
    question: '¿Estoy cultivando vínculos que me sostienen y me hacen bien?',
    examples:
      'Amistades, comunicación, apoyo mutuo, pertenencia y tiempo con otras personas.',
    color: '#a895e0',
    dark: '#6d5f93',
    tape: 'purple',
  },
  {
    id: 'personal',
    title: 'Autocuidado personal',
    question: '¿Estoy dedicando tiempo a mí y a lo que disfruto?',
    examples:
      'Pasatiempos, intereses, tiempo libre, proyectos personales y actividades placenteras.',
    color: '#e48da5',
    dark: '#a06476',
    tape: 'pink',
  },
  {
    id: 'family',
    title: 'Autocuidado familiar',
    question: '¿Cómo estoy viviendo mis relaciones y responsabilidades familiares?',
    examples:
      'Comunicación, distribución de responsabilidades, espacios de convivencia y límites saludables.',
    color: '#f2d36b',
    dark: '#9a842f',
    tape: 'yellow',
  },
  {
    id: 'occupational',
    title: 'Autocuidado ocupacional',
    question:
      '¿Estoy encontrando un equilibrio entre mis responsabilidades y mi bienestar?',
    examples:
      'Organización del tiempo, pausas, límites, descanso y equilibrio entre obligaciones y vida personal.',
    color: '#9ccfd8',
    dark: '#4f7f88',
    tape: 'beige',
  },
]

/** Groups of the closing summary, one per traffic-light color. */
const resultGroups = [
  {
    tone: 'red',
    title: 'Áreas que necesitan prioridad',
    placeholder: 'Aquí aparecerán las dimensiones que identificaste en rojo.',
    text: 'Estas áreas pueden estar requiriendo más de tu energía o atención de la que actualmente puedes brindarles. Date permiso de reconocer tus necesidades, establecer límites y buscar apoyo si lo necesitas. No tienes que resolverlo todo a la vez ni hacerlo en soledad.',
  },
  {
    tone: 'yellow',
    title: 'Áreas que necesitan atención',
    placeholder: 'Aquí aparecerán las dimensiones que identificaste en amarillo.',
    text: 'Estas áreas te están invitando a hacer algunos ajustes. No necesitas cambiarlo todo de inmediato; comienza por identificar qué necesitas y qué pequeño hábito puedes incorporar para atenderlas.',
  },
  {
    tone: 'green',
    title: 'Áreas que estoy cuidando',
    placeholder: 'Aquí aparecerán las dimensiones que identificaste en verde.',
    text: '¡Reconoce tus avances! Estas áreas reflejan aspectos a los que estás dedicando atención. Procura mantener esos hábitos y recuerda que cuidarte también implica disfrutar de lo que estás construyendo.',
  },
]

/**
 * First option of the "prevent burnout" section: a traffic-light check-in
 * across six dimensions of self-care. Each card holds its own mini traffic
 * light, and the closing note groups the selected dimensions by color.
 */
function SelfCareTrafficLightPage() {
  const [answers, setAnswers] = useState({})
  const [finished, setFinished] = useState(false)
  const [legendTone, setLegendTone] = useState('red')
  const closingRef = useRef(null)

  const allAnswered = dimensions.every((dimension) => answers[dimension.id])

  const chooseTone = (id, tone) => {
    setAnswers((current) => ({ ...current, [id]: tone }))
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
      <StickyNote className="self-care-hero-note" tape="pink" fold="right">
        <PageTrail items={preventBurnoutExerciseTrail} />

        <span className="self-care-hero-note__subtitle handwritten">
          Tarjetas interactivas
        </span>

        <h1 className="page-title handwritten">Mi semáforo de autocuidado</h1>

        <p className="page-text">
          Todos tenemos diferentes necesidades y no siempre podemos atenderlas
          de la misma manera. Este ejercicio te invita a detenerte un momento y
          reconocer cómo te encuentras actualmente.
        </p>

        <p className="self-care-hero-note__question handwritten">
          Lee cada dimensión del autocuidado y selecciona el color que mejor
          represente cómo te encuentras en ella.
        </p>
      </StickyNote>

      {/* What each color means, explained with the traffic light */}
      <StickyNote className="self-care-legend-note" tape="beige" fold="left">
        <h2 className="section-title handwritten">
          ¿Qué significa cada color?
        </h2>

        <p className="page-text self-care-legend__intro">
          Toca un color del semáforo o una explicación para leer qué significa.
        </p>

        <div className="self-care-legend">
          <TrafficLight
            className="self-care-legend__light"
            label="Semáforo de los colores del autocuidado"
            value={legendTone}
            onChange={(tone) => {
              if (tone) setLegendTone(tone)
            }}
          />

          <div className="self-care-legend__items">
            {toneMeanings.map((meaning) => {
              const isActive = legendTone === meaning.tone

              return (
                <button
                  key={meaning.tone}
                  type="button"
                  className={[
                    'self-care-legend__item',
                    `self-care-legend__item--${meaning.tone}`,
                    isActive ? 'is-active' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  aria-pressed={isActive}
                  onClick={() => setLegendTone(meaning.tone)}
                >
                  <span className="self-care-legend__heading">
                    <span
                      className="self-care-legend__dot"
                      aria-hidden="true"
                    />
                    <span className="self-care-legend__name handwritten">
                      {meaning.name}
                    </span>
                    <span className="self-care-legend__title">
                      {meaning.title}
                    </span>
                  </span>

                  <span className="self-care-legend__text">
                    {meaning.text}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </StickyNote>

      {/* The six dimensions, each with its own traffic light */}
      <div className="self-care-grid">
        {dimensions.map((dimension, index) => {
          const value = answers[dimension.id] ?? null

          return (
            <div
              className="self-care-note-wrap"
              key={dimension.id}
              style={{
                '--note-dark': dimension.dark,
                '--note-tint': dimension.color,
              }}
            >
              <StickyNote
                className="self-care-note"
                tape={dimension.tape}
                fold={index % 2 === 0 ? 'left' : 'right'}
              >
                <div className="self-care-note__body">
                  <div className="self-care-note__text">
                    <h2 className="self-care-note__title handwritten">
                      <span className="self-care-note__number">
                        {index + 1}.
                      </span>{' '}
                      {dimension.title}
                    </h2>

                    <p className="self-care-note__question">
                      {dimension.question}
                    </p>

                    <p className="self-care-note__examples">
                      <span className="self-care-note__examples-label">
                        Ejemplos:
                      </span>{' '}
                      {dimension.examples}
                    </p>
                  </div>

                  <div className="self-care-note__selector">
                    <TrafficLight
                      className="self-care-note__light"
                      label={`Semáforo de ${dimension.title.toLowerCase()}`}
                      value={value}
                      onChange={(tone) => chooseTone(dimension.id, tone)}
                    />

                    <p
                      className={[
                        'self-care-note__status',
                        value ? `self-care-note__status--${value}` : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      aria-live="polite"
                    >
                      {value ? toneLabels[value] : 'Elige un color'}
                    </p>
                  </div>
                </div>
              </StickyNote>
            </div>
          )
        })}
      </div>

      {/* Shared action, once every dimension has a color */}
      <div className="self-care-actions">
        <ActionButton
          disabled={!allAnswered}
          onClick={() => setFinished(true)}
        >
          Ver mi semáforo
        </ActionButton>

        {!allAnswered && (
          <p className="self-care-actions__hint">
            Selecciona un color en las seis dimensiones para continuar.
          </p>
        )}
      </div>

      {/* Closing summary, grouped by color */}
      {finished && allAnswered && (
        <div
          className="self-care-closing"
          ref={closingRef}
          role="status"
          aria-live="polite"
        >
          <StickyNote
            className="self-care-closing-note"
            tape="green"
            fold="right"
          >
            <h2 className="section-title handwritten">
              Así se encuentra mi autocuidado
            </h2>

            <div className="self-care-result">
              {resultGroups.map((group) => {
                const groupDimensions = dimensions.filter(
                  (dimension) => answers[dimension.id] === group.tone,
                )

                return (
                  <section
                    key={group.tone}
                    className={`self-care-result__group self-care-result__group--${group.tone}`}
                  >
                    <span
                      className="self-care-result__bar"
                      aria-hidden="true"
                    />

                    <div className="self-care-result__content">
                      <h3 className="self-care-result__title">
                        {group.title}
                      </h3>

                      {groupDimensions.length > 0 ? (
                        <ul className="self-care-result__tags">
                          {groupDimensions.map((dimension) => (
                            <li
                              key={dimension.id}
                              className="self-care-result__tag"
                            >
                              {dimension.title}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="self-care-result__empty">
                          {group.placeholder}
                        </p>
                      )}

                      <p className="self-care-result__text">{group.text}</p>
                    </div>
                  </section>
                )
              })}
            </div>

            <ReturnLink to="/prevent-burnout">
              Volver a quiero cuidarme antes de llegar al límite
            </ReturnLink>
          </StickyNote>
        </div>
      )}
    </main>
  )
}

export default SelfCareTrafficLightPage
