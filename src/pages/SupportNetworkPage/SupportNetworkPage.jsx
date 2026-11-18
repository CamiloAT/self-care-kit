import { useEffect, useRef, useState } from 'react'
import communitySupport from '../../assets/image/support-network/community-support.png'
import family from '../../assets/image/support-network/family.png'
import friendships from '../../assets/image/support-network/friendships.png'
import me from '../../assets/image/support-network/me.png'
import professionalSupport from '../../assets/image/support-network/professional-support.png'
import ActionButton from '../../components/ActionButton/ActionButton.jsx'
import CrossedOff from '../../components/CrossedOff/CrossedOff.jsx'
import NoteTextarea from '../../components/NoteTextarea/NoteTextarea.jsx'
import PageTrail from '../../components/PageTrail/PageTrail.jsx'
import PinnedNote from '../../components/PinnedNote/PinnedNote.jsx'
import ReturnLink from '../../components/ReturnLink/ReturnLink.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import { preventBurnoutExerciseTrail } from '../../data/pageTrails.js'
import './SupportNetworkPage.css'

/**
 * Categories around the central "Yo" card. Each one carries its own image,
 * tint and tape, so the cross reads like a hand-made set of notes.
 */
const supportCategories = [
  {
    id: 'family',
    title: 'Familia y personas cercanas',
    description: 'Familiares, pareja, personas de confianza.',
    image: family,
    color: '#e0a269',
    dark: '#a8714e',
    tape: 'orange',
  },
  {
    id: 'friendships',
    title: 'Amistades y relaciones sociales',
    description: 'Amigos, compañeros, vecinos.',
    image: friendships,
    color: '#7fbf9c',
    dark: '#5f7d5a',
    tape: 'green',
  },
  {
    id: 'community',
    title: 'Apoyo comunitario e institucional',
    description: 'Organizaciones, servicios e instituciones.',
    image: communitySupport,
    color: '#f2d36b',
    dark: '#9a842f',
    tape: 'yellow',
  },
  {
    id: 'professional',
    title: 'Apoyo profesional',
    description: 'Psicólogos, profesionales de salud, orientadores y demás.',
    image: professionalSupport,
    color: '#a895e0',
    dark: '#6d5f93',
    tape: 'purple',
  },
]

/** Aspects of the support network that can be strengthened (multi-select). */
const strengthenOptions = [
  'Me cuesta pedir ayuda',
  'Necesito conocer más recursos de apoyo',
  'Quiero fortalecer mis relaciones',
  'Necesito identificar personas de confianza',
  'Quiero aprender a expresar cuando necesito apoyo',
]

/**
 * Short hint next to the progress counter, pointing at the first missing
 * answer. Keeping it in one function avoids nesting several ternaries in
 * the JSX.
 */
function getHint(allNamesWritten, missingNames, selectedAspects, step) {
  if (!allNamesWritten) {
    return missingNames === 1
      ? 'Falta un nombre en las cuatro categorías.'
      : `Faltan ${missingNames} nombres en las cuatro categorías.`
  }

  if (selectedAspects.length === 0) {
    return 'Elige al menos un aspecto que quieras fortalecer.'
  }

  if (step.trim().length === 0) {
    return 'Escribe el pequeño paso que quieres dar.'
  }

  return ''
}

/**
 * Second option of the "prevent burnout" section: recognize the people and
 * spaces that make up the support network. The page has three moments:
 * names around a central "Yo", the aspects to strengthen, and one small step.
 * The closing note appears only when the three moments are answered.
 */
function SupportNetworkPage() {
  const [names, setNames] = useState({})
  const [selectedAspects, setSelectedAspects] = useState([])
  const [step, setStep] = useState('')
  const [finished, setFinished] = useState(false)
  const closingRef = useRef(null)

  const namedCategories = supportCategories.filter(
    (category) => (names[category.id] ?? '').trim().length > 0,
  ).length
  const allNamesWritten = namedCategories === supportCategories.length

  // One check per moment of the exercise: names, aspects and small step.
  const momentsDone = [
    allNamesWritten,
    selectedAspects.length > 0,
    step.trim().length > 0,
  ]
  const completedMoments = momentsDone.filter(Boolean).length
  const canFinish = completedMoments === momentsDone.length

  const hint = getHint(
    allNamesWritten,
    supportCategories.length - namedCategories,
    selectedAspects,
    step,
  )

  const updateName = (id, value) => {
    setNames((current) => ({ ...current, [id]: value }))
    setFinished(false)
  }

  const toggleAspect = (aspect) => {
    setSelectedAspects((current) =>
      current.includes(aspect)
        ? current.filter((item) => item !== aspect)
        : [...current, aspect],
    )
    setFinished(false)
  }

  const updateStep = (event) => {
    setStep(event.target.value)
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
      <StickyNote className="support-hero-note" tape="pink" fold="right">
        <PageTrail items={preventBurnoutExerciseTrail} />

        <span className="support-hero-note__subtitle handwritten">
          Ejercicio interactivo
        </span>

        <h1 className="page-title handwritten">Construyo mi red de apoyo</h1>

        <p className="page-text">
          Reconocer quiénes nos acompañan y a quiénes podemos acudir en
          momentos difíciles es parte del autocuidado. En este ejercicio podrás
          identificar las personas y espacios que hacen parte de tu red de
          apoyo y reconocer cómo pueden acompañarte en diferentes momentos de
          tu vida.
        </p>
      </StickyNote>

      {/* Moment 1: the network, drawn as a cross around "Yo" */}
      <PinnedNote className="support-moment-note support-moment-note--first">
        <span className="support-moment__label">Momento 1</span>

        <h2 className="section-title handwritten">¿Con quién puedo contar?</h2>

        <p className="page-text">
          Selecciona cada categoría y escribe el nombre de una persona,
          profesional o institución a la que podrías acudir.
        </p>
      </PinnedNote>

      <div className="support-cross">
        <div className="support-cross__slot support-cross__slot--me">
          <StickyNote
            className="support-card support-card--me"
            tape="pink"
            fold="right"
          >
            <span className="support-card__image-wrap support-card__image-wrap--me">
              <img
                className="support-card__image support-card__image--me"
                src={me}
                alt=""
                draggable="false"
              />
            </span>

            <div className="support-card__me-text">
              <h3 className="support-card__title handwritten">Yo</h3>

              <p className="support-card__description">
                Tú también haces parte de tu red.
              </p>

              <p className="support-card__quote handwritten">
                Reconocer lo que necesito también es cuidarme.
              </p>
            </div>
          </StickyNote>
        </div>

        {supportCategories.map((category, index) => (
          <div
            className={`support-cross__slot support-cross__slot--${category.id}`}
            key={category.id}
            style={{
              '--note-dark': category.dark,
              '--note-tint': category.color,
            }}
          >
            <StickyNote
              className="support-card"
              tape={category.tape}
              fold={index % 2 === 0 ? 'left' : 'right'}
            >
              <img
                className="support-card__image"
                src={category.image}
                alt=""
                draggable="false"
              />

              <h3 className="support-card__title handwritten">
                {category.title}
              </h3>

              <p className="support-card__description">
                {category.description}
              </p>

              <label
                className="support-card__field"
                htmlFor={`support-name-${category.id}`}
              >
                <span className="support-card__field-label handwritten">
                  Puedes escribir para ti.
                </span>

                <input
                  id={`support-name-${category.id}`}
                  className="support-card__input"
                  type="text"
                  value={names[category.id] ?? ''}
                  onChange={(event) =>
                    updateName(category.id, event.target.value)
                  }
                  placeholder="Escribe un nombre"
                  autoComplete="off"
                />
              </label>
            </StickyNote>
          </div>
        ))}
      </div>

      {/* Moment 2: aspects of the network to strengthen */}
      <StickyNote
        className="support-moment-note support-moment-note--second"
        tape="purple"
        fold="left"
      >
        <span className="support-moment__label">Momento 2</span>

        <h2 className="section-title handwritten">
          ¿Qué aspectos de mi red de apoyo quiero fortalecer?
        </h2>

        <p className="page-text">
          Selecciona las opciones que se relacionen contigo.
        </p>

        <div
          className="support-options"
          role="group"
          aria-label="Aspectos de mi red de apoyo que quiero fortalecer"
        >
          {strengthenOptions.map((option) => {
            const isSelected = selectedAspects.includes(option)

            return (
              <button
                key={option}
                type="button"
                className={
                  isSelected
                    ? 'support-option is-selected'
                    : 'support-option'
                }
                aria-pressed={isSelected}
                onClick={() => toggleAspect(option)}
              >
                {isSelected ? (
                  <CrossedOff
                    color="#6d5f93"
                    animationDuration={500}
                    className="support-option__text"
                  >
                    {option}
                  </CrossedOff>
                ) : (
                  <span className="support-option__text">{option}</span>
                )}
              </button>
            )
          })}
        </div>
      </StickyNote>

      {/* Moment 3: one small step */}
      <StickyNote
        className="support-moment-note support-moment-note--third"
        tape="green"
        fold="right"
      >
        <span className="support-moment__label">Momento 3</span>

        <h2 className="section-title handwritten">
          ¿Qué pequeño paso puedo dar para fortalecer mi red de apoyo?
        </h2>

        <p className="support-step__example">
          <span className="support-step__example-label handwritten">
            Ejemplo:
          </span>{' '}
          Voy a retomar el contacto con una persona de confianza y expresarle
          cómo me siento.
        </p>

        <NoteTextarea
          id="support-step"
          label="Puedes escribir para ti."
          value={step}
          onChange={updateStep}
          placeholder="Escribe aquí el pequeño paso que quieres dar."
          rows={4}
        />
      </StickyNote>

      {/* Shared action, once the three moments are answered */}
      <div className="support-actions">
        <p className="support-actions__progress handwritten">
          {completedMoments} / {momentsDone.length} completados
        </p>

        {hint && <p className="support-actions__hint">{hint}</p>}

        <ActionButton
          tone="green"
          disabled={!canFinish}
          onClick={() => setFinished(true)}
        >
          Reconocer mi red de apoyo
        </ActionButton>
      </div>

      {/* Closing note, revealed when every moment is answered */}
      {finished && canFinish && (
        <div
          className="support-closing"
          ref={closingRef}
          role="status"
          aria-live="polite"
        >
          <StickyNote
            className="support-closing-note"
            tape="green"
            fold="right"
          >
            <h2 className="section-title handwritten">
              ¡Has dado un paso para reconocer tu red de apoyo!
            </h2>

            <p className="page-text">
              Identificar a las personas y espacios que hacen parte de tu red te
              permite reconocer que no estás solo/a y que cuentas con diferentes
              formas de acompañamiento.
            </p>

            <p className="page-text">
              Recuerda que tu red de apoyo puede estar conformada por
              familiares, amistades, profesionales o instituciones. También
              puedes fortalecerla poco a poco, acercándote a personas de
              confianza y construyendo nuevos vínculos.
            </p>

            <p className="page-text">
              No tienes que afrontar todo por tu cuenta. Pedir ayuda no es una
              señal de debilidad, sino una forma de reconocer tus necesidades y
              cuidar de tu bienestar.
            </p>

            <ReturnLink to="/prevent-burnout">
              Volver a quiero cuidarme antes de llegar al límite
            </ReturnLink>
          </StickyNote>
        </div>
      )}
    </main>
  )
}

export default SupportNetworkPage
