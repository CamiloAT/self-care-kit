import notePin from '../../assets/svg/note-pin.svg'
import StickyNote from '../StickyNote/StickyNote.jsx'
import './PinnedNote.css'

/**
 * Note held to the paper with a pushpin instead of tape.
 * Reuses `StickyNote`, so it also supports the folded corner and the
 * hover lift for free.
 *
 * @param {{
 *   id?: string,
 *   className?: string,
 *   fold?: 'none' | 'left' | 'right',
 *   children?: import('react').ReactNode
 * }} props
 *   - `fold`: folded corner (see `StickyNote`).
 */
function PinnedNote({ id, className = '', fold = 'none', children }) {
  return (
    <StickyNote
      id={id}
      className={className ? `pinned-note ${className}` : 'pinned-note'}
      tape={null}
      fold={fold}
    >
      <img
        className="pinned-note__pin"
        src={notePin}
        alt=""
        aria-hidden="true"
        draggable="false"
      />
      {children}
    </StickyNote>
  )
}

export default PinnedNote
