import { Link } from 'react-router-dom'
import './IndexTab.css'

/**
 * Index tab shaped like an arrow.
 *
 * Renders a `Link` when `to` is provided (contents list) and a `button`
 * otherwise (in-page options, like the calm-down exercises). The dark
 * frame is a dark shade of the tab color, so the tab keeps the same
 * border language as the notes.
 *
 * @param {{
 *   to?: string,
 *   number?: number | string,
 *   color?: string,
 *   dark?: string,
 *   description?: string,
 *   onClick?: () => void,
 *   className?: string,
 *   children?: import('react').ReactNode
 * }} props
 *   - `to`: section route. Without it the tab renders as a button.
 *   - `number`: handwritten number shown at the left (optional).
 *   - `color`: section color, used to tint the tab and the number.
 *   - `dark`: dark shade of `color` for the frame. Falls back to a mix.
 *   - `description`: small second line under the label.
 */
function IndexTab({
  to,
  number,
  color,
  dark,
  description,
  onClick,
  className = '',
  children,
}) {
  const classes = ['index-tab', className].filter(Boolean).join(' ')
  const style = {
    ...(color ? { '--tab-color': color } : {}),
    ...(dark ? { '--tab-dark': dark } : {}),
  }

  const content = (
    <span className="index-tab__surface">
      {number !== undefined && (
        <span className="index-tab__number handwritten" aria-hidden="true">
          {number}
        </span>
      )}

      <span className="index-tab__body">
        <span className="index-tab__label">{children}</span>
        {description && (
          <span className="index-tab__description">{description}</span>
        )}
      </span>
    </span>
  )

  if (!to) {
    return (
      <button type="button" className={classes} style={style} onClick={onClick}>
        {content}
      </button>
    )
  }

  return (
    <Link to={to} className={classes} style={style}>
      {content}
    </Link>
  )
}

export default IndexTab
