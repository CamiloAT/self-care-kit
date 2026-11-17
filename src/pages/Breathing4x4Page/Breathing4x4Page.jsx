import { useEffect, useRef, useState } from 'react'
import ActionButton from '../../components/ActionButton/ActionButton.jsx'
import BreathingSounds from '../../components/BreathingSounds/BreathingSounds.jsx'
import PageTrail from '../../components/PageTrail/PageTrail.jsx'
import ReturnLink from '../../components/ReturnLink/ReturnLink.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import { calmDownExerciseTrail } from '../../data/pageTrails.js'
import './Breathing4x4Page.css'

/**
 * The four sides of the square, in the order the dot travels them.
 * The dot starts at the bottom-left corner and goes clockwise: up the left
 * side while inhaling, across the top while holding the air, down the right
 * side while exhaling and back along the bottom while holding the pause.
 */
const phases = [
  {
    id: 'inhale',
    label: 'Inhala',
    arrow: '↑',
    color: '#7fbf9c',
    dark: '#5f7d5a',
  },
  {
    id: 'hold-full',
    label: 'Mantén',
    arrow: '→',
    color: '#e0a269',
    dark: '#a8714e',
  },
  {
    id: 'exhale',
    label: 'Exhala',
    arrow: '↓',
    color: '#a895e0',
    dark: '#6d5f93',
  },
  {
    id: 'hold-empty',
    label: 'Sostén',
    arrow: '←',
    color: '#e48da5',
    dark: '#a06476',
  },
]

/** Each side of the square lasts four seconds. */
const PHASE_SECONDS = 4

/** One full turn around the square. */
const CYCLE_SECONDS = PHASE_SECONDS * phases.length

/**
 * Short line under the controls. It follows the state of the exercise so
 * the page always says what to do next without adding extra buttons.
 */
function getHint(status) {
  if (status === 'running') {
    return 'Sigue el punto con la mirada y respira a su ritmo.'
  }

  if (status === 'finished') {
    return 'El ejercicio ha terminado.'
  }

  return 'Pulsa «Iniciar» cuando estés listo/a para comenzar.'
}

/** Small speaker icon for the mute toggle. */
function SoundIcon({ muted }) {
  return (
    <svg
      className="breathing-sound-toggle__icon"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4 9h3l4-3v12l-4-3H4z" />

      {muted ? (
        <>
          <line x1="16" y1="9" x2="21" y2="15" />
          <line x1="21" y1="9" x2="16" y2="15" />
        </>
      ) : (
        <>
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M18.5 6a9 9 0 0 1 0 12" />
        </>
      )}
    </svg>
  )
}

/**
 * Third calm-down option: box breathing guided by a dot that walks the four
 * sides of a hand-drawn square. Each side lasts four seconds and the cycle
 * repeats until the person stops it. Stopping ends the exercise and reveals
 * the closing note with the way back to the section.
 */
function Breathing4x4Page() {
  const [status, setStatus] = useState('idle')
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(PHASE_SECONDS)
  const [muted, setMuted] = useState(false)

  const dotRef = useRef(null)
  const closingRef = useRef(null)
  const rafRef = useRef(null)
  const soundsRef = useRef(null)
  const startTimeRef = useRef(0)
  const lastPhaseRef = useRef(0)
  const lastSecondsRef = useRef(PHASE_SECONDS)

  // Fall back to the first phase if the index ever lands out of range, so a
  // bad frame can never render `undefined.color` and blank the page.
  const phase = phases[phaseIndex] ?? phases[0]
  const isRunning = status === 'running'
  const isFinished = status === 'finished'

  // Place the dot on the perimeter at a given point of the cycle.
  // Side 0 is the left edge (bottom to top), then top, right and bottom.
  const placeDot = (cycleTime) => {
    const dot = dotRef.current
    if (!dot) return

    const side = Math.floor(cycleTime / PHASE_SECONDS) % phases.length
    const sideProgress = (cycleTime % PHASE_SECONDS) / PHASE_SECONDS

    let x = 0
    let y = 1

    if (side === 0) {
      y = 1 - sideProgress
    } else if (side === 1) {
      x = sideProgress
      y = 0
    } else if (side === 2) {
      x = 1
      y = sideProgress
    } else {
      x = 1 - sideProgress
      y = 1
    }

    dot.style.left = `${x * 100}%`
    dot.style.top = `${y * 100}%`
  }

  // The animation runs outside React so the dot moves smoothly; only the
  // phase name and the countdown update the component (once per second).
  const tick = (now) => {
    // Browsers can hand requestAnimationFrame a timestamp that is a few
    // milliseconds earlier than the performance.now() captured in the click
    // handler. Without clamping that makes the elapsed time negative, the
    // phase index becomes -1 and `phases[-1]` is undefined. Clamping keeps
    // the cycle inside its real range on both desktop and mobile.
    const elapsed = Math.max(0, now - startTimeRef.current) / 1000
    const cycleTime = elapsed % CYCLE_SECONDS
    const nextPhase = Math.floor(cycleTime / PHASE_SECONDS) % phases.length
    const nextSeconds =
      PHASE_SECONDS - Math.floor(cycleTime % PHASE_SECONDS)

    placeDot(cycleTime)

    const phaseChanged = nextPhase !== lastPhaseRef.current
    const secondsChanged = nextSeconds !== lastSecondsRef.current

    if (phaseChanged) {
      lastPhaseRef.current = nextPhase
      setPhaseIndex(nextPhase)
    }

    if (secondsChanged) {
      lastSecondsRef.current = nextSeconds
      setSecondsLeft(nextSeconds)
    }

    // Queue the next frame before touching audio: a sound problem must never
    // freeze the dot or the exercise.
    rafRef.current = requestAnimationFrame(tick)

    // One cue per second: the corner tone when the dot reaches a corner,
    // otherwise the regular tick.
    try {
      if (phaseChanged) {
        soundsRef.current?.corner()
      } else if (secondsChanged) {
        soundsRef.current?.tick()
      }
    } catch {
      // Play the rest of the session silently instead of breaking the page.
    }
  }

  const start = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
    }

    // Reset the board before the first frame so it always starts at the
    // bottom-left corner with a full countdown.
    placeDot(0)
    lastPhaseRef.current = 0
    lastSecondsRef.current = PHASE_SECONDS
    setPhaseIndex(0)
    setSecondsLeft(PHASE_SECONDS)
    setStatus('running')

    // The click is the user gesture that lets the browser start audio.
    soundsRef.current?.start()

    startTimeRef.current = performance.now()
    rafRef.current = requestAnimationFrame(tick)
  }

  const stop = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }

    setStatus('finished')
  }

  // Stop the animation if the page is left while the exercise is running.
  // The Tone.js context and synths are disposed by <BreathingSounds />.
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  // Bring the closing note into view when the exercise stops.
  useEffect(() => {
    if (!isFinished) return

    const closing = closingRef.current
    if (!closing) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    closing.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'center',
    })
  }, [isFinished])

  return (
    <main className="notebook-container">
      <BreathingSounds ref={soundsRef} muted={muted} />

      {/* Title and intro */}
      <StickyNote className="breathing-hero-note" tape="purple" fold="right">
        <PageTrail items={calmDownExerciseTrail} />

        <span className="breathing-hero-note__subtitle handwritten">
          Ejercicio de respiración
        </span>

        <h1 className="page-title handwritten">Respiración 4x4</h1>

        <p className="breathing-hero-note__question handwritten">
          Cuatro segundos para inhalar, cuatro para mantener, cuatro para
          exhalar y cuatro para sostener.
        </p>

        <p className="page-text">
          Sigue el punto con la mirada y acompáñalo con la respiración. Un
          sonido suave marcará cada segundo y otro más claro te avisará cuando
          cambies de lado.
        </p>

        <p className="page-text">
          El punto recorrerá los cuatro lados del cuadrado y volverá a empezar
          las veces que necesites. Si tu mente se distrae, vuelve al punto y
          continúa.
        </p>
      </StickyNote>

      {/* The breathing square and its controls */}
      <StickyNote className="breathing-exercise-note" tape="yellow" fold="left">
        <div className="breathing-exercise-header">
          <h2 className="section-title handwritten">
            Tu cuadrado de respiración
          </h2>

          <button
            type="button"
            className={
              muted
                ? 'breathing-sound-toggle handwritten breathing-sound-toggle--muted'
                : 'breathing-sound-toggle handwritten'
            }
            onClick={() => setMuted((value) => !value)}
            aria-label={muted ? 'Activar sonido' : 'Silenciar sonido'}
            title={muted ? 'Activar sonido' : 'Silenciar sonido'}
          >
            <SoundIcon muted={muted} />
            <span className="breathing-sound-toggle__label">
              {muted ? 'Activar sonido' : 'Silenciar'}
            </span>
          </button>
        </div>

        <div
          className={
            isRunning
              ? 'breathing-board breathing-board--running'
              : 'breathing-board'
          }
          style={{
            '--phase-color': phase.color,
            '--phase-dark': phase.dark,
          }}
        >
          <span className="breathing-frame" aria-hidden="true" />

          <span
            ref={dotRef}
            className="breathing-runner"
            aria-hidden="true"
          />

          <div className="breathing-center">
            <span
              className="breathing-center__phase handwritten"
              aria-live="polite"
            >
              {phase.label}
            </span>

            <span
              className="breathing-center__count handwritten"
              aria-hidden="true"
            >
              {secondsLeft}
            </span>
          </div>
        </div>

        <ol
          className="breathing-legend"
          aria-label="Recorrido de la respiración"
        >
          {phases.map((item, index) => {
            const isActive = !isFinished && index === phaseIndex

            return (
              <li
                key={item.id}
                className={
                  isActive
                    ? 'breathing-legend__item breathing-legend__item--active'
                    : 'breathing-legend__item'
                }
                style={{
                  '--phase-color': item.color,
                  '--phase-dark': item.dark,
                }}
                aria-current={isActive ? 'step' : undefined}
              >
                <span className="breathing-legend__arrow" aria-hidden="true">
                  {item.arrow}
                </span>

                <span className="breathing-legend__label handwritten">
                  {item.label}
                </span>
              </li>
            )
          })}
        </ol>

        <p className="breathing-hint handwritten">{getHint(status)}</p>

        <div className="breathing-controls">
          <ActionButton
            tone="purple"
            onClick={start}
            disabled={isRunning}
          >
            Iniciar
          </ActionButton>

          <ActionButton
            tone="purple"
            variant="soft"
            onClick={stop}
            disabled={!isRunning}
          >
            Detener
          </ActionButton>
        </div>

        {!isFinished && (
          <p className="breathing-warning">
            <span
              className="breathing-warning__icon handwritten"
              aria-hidden="true"
            >
              !
            </span>

            <span className="breathing-warning__text handwritten">
              Si detienes el ejercicio, terminará y aparecerá el enlace para
              volver.
            </span>
          </p>
        )}
      </StickyNote>

      {/* Closing note, revealed when the exercise stops */}
      {isFinished && (
        <div
          className="breathing-closing"
          ref={closingRef}
          role="status"
          aria-live="polite"
        >
          <StickyNote
            className="breathing-closing-note"
            tape="green"
            fold="right"
          >
            <h2 className="section-title handwritten">
              Gracias por darte esta pausa
            </h2>

            <p className="page-text">
              Detener también es escucharte. No importa cuánto tiempo hayas
              dedicado a este ejercicio, el simple hecho de haberte regalado
              este momento cuenta.
            </p>

            <p className="page-text">
              Puedes volver a este ejercicio cuando necesites bajar el ritmo.
              La respiración 4x4 es una herramienta sencilla que puedes llevar
              contigo a cualquier lugar.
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

export default Breathing4x4Page
