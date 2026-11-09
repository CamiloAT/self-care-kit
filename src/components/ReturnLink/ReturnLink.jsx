import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { playSound, preloadSounds } from 'react-sounds'
import Underline from '../Underline/Underline.jsx'
import './ReturnLink.css'

/** Completion chime played when an exercise reveals its way back. */
const COMPLETION_SOUND = 'notification/completed'

/**
 * Soft volume: the chime marks the end of the exercise without startling
 * someone who is winding down.
 */
const COMPLETION_SOUND_OPTIONS = { volume: 0.55 }

// Fetch the sound once at start-up so the first exercise does not have to
// wait for the CDN. Failures are ignored: the chime is a nice-to-have.
preloadSounds([COMPLETION_SOUND]).catch(() => {})

/**
 * Link back to the section an exercise belongs to.
 *
 * It mirrors the breadcrumb links: a plain text link with a hand-drawn
 * underline that only appears on hover or keyboard focus. The color
 * follows the note's dark tone (`--note-dark`), so it fits every return
 * note without extra color rules.
 *
 * Mounting this link means an exercise has just finished, so the component
 * also plays a short completion chime. The ref guard keeps React StrictMode
 * from playing it twice; using the imperative `playSound` (instead of a
 * hook) keeps the chime alive even if StrictMode simulates an unmount.
 *
 * @param {{
 *   to: string,
 *   children?: import('react').ReactNode
 * }} props
 *   - `to`: section route.
 *   - `children`: link label, for example "Volver a necesito calmarme".
 */
function ReturnLink({ to, children }) {
  const [active, setActive] = useState(false)
  const playedRef = useRef(false)

  useEffect(() => {
    if (playedRef.current) return

    playedRef.current = true
    playSound(COMPLETION_SOUND, COMPLETION_SOUND_OPTIONS).catch(() => {})
  }, [])

  return (
    <Link
      className="return-link"
      to={to}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
    >
      <span className="return-link__arrow" aria-hidden="true">
        ←
      </span>

      <Underline color="currentColor" active={active} animationDuration={400}>
        {children}
      </Underline>
    </Link>
  )
}

export default ReturnLink
