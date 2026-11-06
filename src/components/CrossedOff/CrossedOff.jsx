import { useRef } from 'react'
import { useAnnotation } from '../../hooks/useAnnotation.js'
import './CrossedOff.css'

/**
 * Crosses off its content with a hand-drawn X.
 * Uses rough-notation (`crossed-off` type): it draws two diagonal lines
 * over the text, animated as the page loads.
 *
 * The `.crossed-off` wrapper is not decorative: rough-notation inserts its
 * SVG as a sibling of the annotated element, and since the wrapper is
 * positioned, that SVG lands right next to it. Without the wrapper the X
 * would be misaligned with the text.
 *
 * @param {{
 *   color?: string,
 *   animationDuration?: number,
 *   className?: string,
 *   children?: import('react').ReactNode
 * }} props
 *   - `color`: stroke color. It goes through props because the library
 *     needs it in JS (it cannot read a CSS variable).
 *   - `animationDuration`: stroke duration, in milliseconds.
 *   - `className`: classes for the crossed-off text.
 */
function CrossedOff({
  color = '#a8714e',
  animationDuration = 700,
  className = '',
  children,
}) {
  const targetRef = useRef(null)

  useAnnotation(targetRef, {
    type: 'crossed-off',
    color,
    animationDuration,
  })

  return (
    <span className="crossed-off">
      <span ref={targetRef} className={className}>
        {children}
      </span>
    </span>
  )
}

export default CrossedOff
