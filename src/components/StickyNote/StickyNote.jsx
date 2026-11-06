import Tape from '../Tape/Tape.jsx'
import './StickyNote.css'

/**
 * Nota adhesiva (post-it) con una cinta que la sujeta por arriba.
 *
 * @param {{ id?: string, className?: string, tape?: string, children?: import('react').ReactNode }} props
 *   - `id`: ancla para navegar hasta la nota (scroll)
 *   - `className`: clases extra para variaciones de la nota (hero, enfoque, ...)
 *   - `tape`: tono de la cinta (ver `components/Tape/Tape.css`)
 *   - `children`: contenido de la nota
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
