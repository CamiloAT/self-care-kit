import { Link } from 'react-router-dom'
import './ActionButton.css'

/**
 * Notebook-styled action button.
 *
 * It renders as a router `Link` when `to` is provided and as a `<button>`
 * otherwise, so the same look works for navigation and form actions.
 * The pastel fill and ink come from `tone`; the default tone (`note`) follows
 * the surrounding note's `--note-dark`, so buttons keep changing color with
 * the note they live in.
 *
 * @param {{
 *   to?: string,
 *   tone?: 'note' | 'pink' | 'green' | 'purple' | 'orange' | 'teal' | 'yellow' | 'coral',
 *   variant?: 'solid' | 'soft',
 *   disabled?: boolean,
 *   onClick?: () => void,
 *   type?: 'button' | 'submit',
 *   className?: string,
 *   children?: import('react').ReactNode
 * }} props
 *   - `to`: route to open. When present the button renders as a link.
 *   - `tone`: pastel color of the button.
 *   - `variant`: filled (`solid`) or paper-colored with colored ink (`soft`).
 *   - `disabled`: blocks the action until a form is complete.
 */
function ActionButton({
  to,
  tone = 'note',
  variant = 'solid',
  disabled = false,
  onClick,
  type = 'button',
  className = '',
  children,
}) {
  const classes = [
    'action-button',
    `action-button--${tone}`,
    `action-button--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (to) {
    return (
      <Link className={classes} to={to} onClick={onClick}>
        <span className="action-button__label">{children}</span>
      </Link>
    )
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
    >
      <span className="action-button__label">{children}</span>
    </button>
  )
}

export default ActionButton
