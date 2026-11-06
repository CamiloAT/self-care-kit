import { Link } from 'react-router-dom'
import './BackLink.css'

/**
 * Small margin link back to the parent section.
 * The color follows the note's dark tone (`--note-dark`), so it fits
 * every subpage without extra color rules.
 *
 * @param {{
 *   to: string,
 *   className?: string,
 *   children?: import('react').ReactNode
 * }} props
 *   - `to`: section route.
 *   - `className`: extra classes for page-specific placement.
 */
function BackLink({ to, className = '', children }) {
  const classes = ['back-link', className].filter(Boolean).join(' ')

  return (
    <Link className={classes} to={to}>
      <span aria-hidden="true">←</span> {children}
    </Link>
  )
}

export default BackLink
