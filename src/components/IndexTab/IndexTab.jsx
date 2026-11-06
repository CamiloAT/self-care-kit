import { Link } from 'react-router-dom'
import './IndexTab.css'

/**
 * Index tab shaped like an arrow, used as a contents link.
 * The pointed end reads as the notebook index tabs and also marks the
 * direction of the link.
 *
 * @param {{
 *   to: string,
 *   number: number | string,
 *   color?: string,
 *   className?: string,
 *   children?: import('react').ReactNode
 * }} props
 *   - `to`: section route.
 *   - `number`: handwritten number shown at the left.
 *   - `color`: section color, used to tint the tab and the number.
 */
function IndexTab({ to, number, color, className = '', children }) {
  const classes = ['index-tab', className].filter(Boolean).join(' ')

  return (
    <Link to={to} className={classes} style={{ '--tab-color': color }}>
      <span className="index-tab__number handwritten" aria-hidden="true">
        {number}
      </span>
      <span className="index-tab__label">{children}</span>
    </Link>
  )
}

export default IndexTab
