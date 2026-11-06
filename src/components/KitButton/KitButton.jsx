import { Link } from 'react-router-dom'
import KitIcon from '../KitIcon/KitIcon.jsx'
import './KitButton.css'

/**
 * Call-to-action that looks like a first-aid kit.
 * It always navigates to another route; the kit icon wiggles and the
 * arrow bounces to hint that there is somewhere else to go.
 *
 * @param {{
 *   to: string,
 *   showArrow?: boolean,
 *   children?: import('react').ReactNode
 * }} props
 *   - `to`: route to open (e.g. `/welcome`).
 *   - `showArrow`: shows the bouncing arrow (default `true`).
 *   - `children`: button label.
 */
function KitButton({ to, showArrow = true, children = 'Abrir el botiquín' }) {
  return (
    <Link className="kit-button" to={to}>
      <KitIcon className="kit-button__icon" />

      <span className="kit-button__label">{children}</span>

      {showArrow && (
        <svg className="kit-button__arrow" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 10l5 5 5-5" />
        </svg>
      )}
    </Link>
  )
}

export default KitButton
