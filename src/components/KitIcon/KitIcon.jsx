import './KitIcon.css'

/**
 * First-aid kit icon, shared by the kit button and the floating nav.
 * It inherits `currentColor`, so each consumer only sets its size.
 *
 * @param {{ className?: string }} props
 *   - `className`: extra classes for sizing (e.g. `kit-button__icon`).
 */
function KitIcon({ className = '' }) {
  const classes = className ? `kit-icon ${className}` : 'kit-icon'

  return (
    <svg className={classes} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9.2 6.6V5.3A1.8 1.8 0 0 1 11 3.5h2a1.8 1.8 0 0 1 1.8 1.8v1.3" />
      <rect x="3" y="6.6" width="18" height="13.9" rx="3.2" />
      <path d="M12 10.4v6.4M8.8 13.6h6.4" />
    </svg>
  )
}

export default KitIcon
