import './Tape.css'

/**
 * Strip of adhesive tape holding a note to the paper.
 * Purely decorative, so it is hidden from screen readers.
 *
 * @param {{ tone?: 'yellow' | 'beige' | 'pink' | 'green' | 'purple' | 'orange' }} props
 *   `tone` sets the tape color (defaults to translucent yellow).
 */
function Tape({ tone = 'yellow' }) {
  return <span className={`tape tape--${tone}`} aria-hidden="true" />
}

export default Tape
