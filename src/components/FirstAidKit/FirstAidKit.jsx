import { useState } from 'react'
import './FirstAidKit.css'

/**
 * Cartoon first aid kit. On hover it wiggles and a shine sweeps across it;
 * on click the lid pops open and a few supplies jump out of the box.
 * Click again to close it.
 *
 * Works both uncontrolled (internal state) and controlled (`open`).
 *
 * Pass `interactive={false}` for a decorative version: it keeps the hover
 * animation but renders as a plain image, without click or keyboard focus.
 *
 * @param {{
 *   className?: string,
 *   open?: boolean,
 *   defaultOpen?: boolean,
 *   onChange?: (open: boolean) => void,
 *   interactive?: boolean,
 *   label?: string
 * }} props
 *   - `className`: extra classes (size, tilt, position...)
 *   - `open`: open state when controlled
 *   - `defaultOpen`: open state on first render when uncontrolled
 *   - `onChange`: called with the new open state after every click
 *   - `interactive`: when `false`, the kit is decorative and cannot be opened
 *   - `label`: accessible name of the kit
 */
function FirstAidKit({
  className = '',
  open,
  defaultOpen = false,
  onChange,
  interactive = true,
  label,
}) {
  const [innerOpen, setInnerOpen] = useState(defaultOpen)
  const isControlled = open !== undefined
  const isOpen = isControlled ? open : innerOpen

  const handleToggle = () => {
    const next = !isOpen
    if (!isControlled) setInnerOpen(next)
    if (onChange) onChange(next)
  }

  const classes = [
    'first-aid-kit',
    className,
    isOpen ? 'first-aid-kit--open' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const staticClasses = [
    'first-aid-kit',
    'first-aid-kit--static',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const kit = (
    <span className="first-aid-kit__box">
      <span className="first-aid-kit__shadow" aria-hidden="true" />

      {/* Dark opening and supplies: they live behind the front wall */}
      <span className="first-aid-kit__inside" aria-hidden="true" />
      <span
        className="first-aid-kit__item first-aid-kit__item--bandage"
        aria-hidden="true"
      />
      <span
        className="first-aid-kit__item first-aid-kit__item--pill"
        aria-hidden="true"
      />
      <span
        className="first-aid-kit__item first-aid-kit__item--bottle"
        aria-hidden="true"
      />

      {/* Lower half of the case */}
      <span className="first-aid-kit__body" aria-hidden="true">
        <span className="first-aid-kit__catch first-aid-kit__catch--left" />
        <span className="first-aid-kit__catch first-aid-kit__catch--right" />
        <svg
          className="first-aid-kit__cross"
          viewBox="0 0 48 48"
          focusable="false"
        >
          <path d="M18 6h12v12h12v12H30v12H18V30H6V18h12z" />
          <path
            className="first-aid-kit__cross-glint"
            d="M21 12v6"
          />
        </svg>
        <span className="first-aid-kit__shine" />
      </span>

      {/* Upper half: this is the part that opens */}
      <span className="first-aid-kit__lid" aria-hidden="true">
        <span className="first-aid-kit__handle" />
        <span className="first-aid-kit__latch first-aid-kit__latch--left" />
        <span className="first-aid-kit__latch first-aid-kit__latch--right" />
        <span className="first-aid-kit__shine" />
      </span>
    </span>
  )

  // Decorative version: same illustration and hover, no click behaviour.
  if (!interactive) {
    return (
      <span
        className={staticClasses}
        role="img"
        aria-label={label ?? 'Botiquín de primeros auxilios'}
      >
        {kit}
      </span>
    )
  }

  return (
    <button
      type="button"
      className={classes}
      aria-expanded={isOpen}
      aria-label={label ?? (isOpen ? 'Cerrar botiquín' : 'Abrir botiquín')}
      onClick={handleToggle}
    >
      {kit}
    </button>
  )
}

export default FirstAidKit
