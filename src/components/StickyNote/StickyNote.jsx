import Tape from '../Tape/Tape.jsx'
import './StickyNote.css'

/**
 * Sticky note held to the paper by a strip of tape on top.
 *
 * @param {{
 *   id?: string,
 *   className?: string,
 *   tape?: string | false | null,
 *   fold?: 'none' | 'left' | 'right',
 *   children?: import('react').ReactNode
 * }} props
 *   - `id`: anchor used by links (`/welcome#contents`)
 *   - `className`: extra classes for note variants (hero, focus, ...)
 *   - `tape`: tape tone (see `components/Tape/Tape.css`). Pass `null` or
 *     `false` for notes held by a pin instead of tape.
 *   - `fold`: cuts a folded corner at the bottom-left, bottom-right or
 *     leaves the note square (`none`).
 *   - `children`: note content
 */
function StickyNote({
  id,
  className = '',
  tape = 'pink',
  fold = 'none',
  children,
}) {
  const classes = [
    'sticky-note',
    className,
    fold !== 'none' ? `sticky-note--fold-${fold}` : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section id={id} className={classes}>
      {tape && <Tape tone={tape} />}
      {children}
      {fold !== 'none' && (
        <span className="sticky-note__fold" aria-hidden="true" />
      )}
    </section>
  )
}

export default StickyNote
