import clip from '../../assets/svg/clip.svg'
import './CoverSheet.css'

/**
 * Clipboard used by the cover page: a colored board with a paper sheet
 * clipped on top. It keeps a portrait ratio, so it reads like a real sheet
 * of paper instead of a wide note.
 *
 * The paper is a plain container, so each page decides its padding, colors
 * and inner layout through its own class.
 *
 * @param {{
 *   className?: string,
 *   children?: import('react').ReactNode
 * }} props
 *   - `className`: page-specific classes for the clipboard.
 */
function CoverSheet({ className = '', children }) {
  const classes = ['cover-sheet', className].filter(Boolean).join(' ')

  return (
    <section className={classes}>
      <div className="cover-sheet__paper">{children}</div>

      <img
        className="cover-sheet__clip"
        src={clip}
        alt=""
        aria-hidden="true"
        draggable="false"
      />
    </section>
  )
}

export default CoverSheet
