import { useRef } from 'react'
import { useAnnotation } from '../../hooks/useAnnotation.js'
import './Underline.css'

/**
 * Underlines its content with a hand-drawn stroke.
 * Uses rough-notation (`underline` type): it draws an irregular line under
 * the text, animated as the page loads.
 *
 * The `.underline` wrapper is not decorative: rough-notation inserts its
 * SVG as a sibling of the annotated element, and since the wrapper is
 * positioned, that SVG lands right next to it. Without the wrapper the
 * stroke would be misaligned with the text.
 *
 * @param {{
 *   color?: string,
 *   animationDuration?: number,
 *   active?: boolean,
 *   className?: string,
 *   children?: import('react').ReactNode
 * }} props
 *   - `color`: stroke color. It goes through props because the library
 *     needs it in JS (it cannot read a CSS variable). Pass `currentColor`
 *     to follow the text color.
 *   - `animationDuration`: stroke duration, in milliseconds.
 *   - `active`: whether the stroke is visible. When `false`, the stroke is
 *     hidden until it becomes active (used for hover and focus effects).
 *   - `className`: classes for the underlined text.
 */
function Underline({
  color = '#e0a269',
  animationDuration = 700,
  active = true,
  className = '',
  children,
}) {
  const targetRef = useRef(null)

  useAnnotation(targetRef, {
    type: 'underline',
    color,
    animationDuration,
    active,
  })

  return (
    <span className="underline">
      <span ref={targetRef} className={className}>
        {children}
      </span>
    </span>
  )
}

export default Underline
