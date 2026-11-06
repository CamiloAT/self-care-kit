import { useRef } from 'react'
import { useAnnotation } from '../../hooks/useAnnotation.js'
import './Highlight.css'

/**
 * Highlights its content with a hand-drawn marker stroke.
 * Uses rough-notation (`highlight` type): it paints an irregular band
 * behind the text and draws it as the page loads.
 *
 * The `.highlight` wrapper is not decorative: rough-notation inserts its
 * SVG as a sibling of the annotated element, and since the wrapper is
 * positioned, that SVG lands right next to it. Without the wrapper, inside
 * a tilted note the stroke would be misaligned with the text.
 *
 * @param {{
 *   color?: string,
 *   animationDuration?: number,
 *   className?: string,
 *   children?: import('react').ReactNode
 * }} props
 *   - `color`: marker color. It goes through props because the library
 *     needs it in JS (it cannot read a CSS variable).
 *   - `animationDuration`: stroke duration, in milliseconds.
 *   - `className`: classes for the highlighted text. Spacing is controlled
 *     with that class's padding, since the library's `padding` option does
 *     not apply to `highlight`.
 */
function Highlight({
  color = '#A8E6C1',
  animationDuration = 700,
  className = '',
  children,
}) {
  const targetRef = useRef(null)

  useAnnotation(targetRef, {
    type: 'highlight',
    color,
    animationDuration,
  })

  return (
    <span className="highlight">
      <span ref={targetRef} className={className}>
        {children}
      </span>
    </span>
  )
}

export default Highlight
