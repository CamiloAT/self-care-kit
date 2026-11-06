import './Tape.css'

/**
 * Cinta adhesiva que sujeta una nota al papel.
 * Es puramente decorativa, por eso queda oculta para los lectores de pantalla.
 *
 * @param {{ tone?: 'yellow' | 'beige' | 'pink' | 'green' | 'purple' | 'orange' }} props
 *   `tone` define el color de la cinta (por defecto: amarilla translúcida).
 */
function Tape({ tone = 'yellow' }) {
  return <span className={`tape tape--${tone}`} aria-hidden="true" />
}

export default Tape
