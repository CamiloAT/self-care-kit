import { useState } from 'react'
import { Link } from 'react-router-dom'
import Underline from '../Underline/Underline.jsx'
import './ReturnLink.css'

/**
 * Link back to the section an exercise belongs to.
 *
 * It mirrors the breadcrumb links: a plain text link with a hand-drawn
 * underline that only appears on hover or keyboard focus. The color
 * follows the note's dark tone (`--note-dark`), so it fits every return
 * note without extra color rules.
 *
 * @param {{
 *   to: string,
 *   children?: import('react').ReactNode
 * }} props
 *   - `to`: section route.
 *   - `children`: link label, for example "Volver a necesito calmarme".
 */
function ReturnLink({ to, children }) {
  const [active, setActive] = useState(false)

  return (
    <Link
      className="return-link"
      to={to}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
    >
      <span className="return-link__arrow" aria-hidden="true">
        ←
      </span>

      <Underline color="currentColor" active={active} animationDuration={400}>
        {children}
      </Underline>
    </Link>
  )
}

export default ReturnLink
