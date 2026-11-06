import Tape from '../Tape/Tape.jsx'
import './StickyNote.css'

/**
 * Sticky note held to the paper by a strip of tape on top.
 *
 * @param {{ id?: string, className?: string, tape?: string, children?: import('react').ReactNode }} props
 *   - `id`: anchor used by links (`/welcome#contents`)
 *   - `className`: extra classes for note variants (hero, focus, ...)
 *   - `tape`: tape tone (see `components/Tape/Tape.css`)
 *   - `children`: note content
 */
function StickyNote({ id, className = '', tape = 'pink', children }) {
  const classes = className ? `sticky-note ${className}` : 'sticky-note'

  return (
    <section id={id} className={classes}>
      <Tape tone={tape} />
      {children}
    </section>
  )
}

export default StickyNote
