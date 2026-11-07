import { useState } from 'react'
import { Link } from 'react-router-dom'
import Underline from '../Underline/Underline.jsx'
import './PageTrail.css'

/**
 * One step of the trail. The route is a `Link`, and the hand-drawn
 * underline is drawn on hover or keyboard focus.
 *
 * @param {{
 *   item: { label: string, to: string },
 *   showArrow: boolean
 * }} props
 */
function TrailLink({ item, showArrow }) {
  const [active, setActive] = useState(false)

  return (
    <Link
      className="page-trail__link"
      to={item.to}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
    >
      {showArrow && (
        <span className="page-trail__arrow" aria-hidden="true">
          ←
        </span>
      )}

      <Underline color="currentColor" active={active} animationDuration={400}>
        {item.label}
      </Underline>
    </Link>
  )
}

/**
 * Breadcrumb trail shown above a page title.
 *
 * Each item is an ancestor of the current page, outermost first, so the
 * current page never links to itself and every step keeps a way back to
 * the main pages. The color follows the note's dark tone (`--note-dark`),
 * so the trail fits every subpage without extra color rules. The leftmost
 * step carries a back arrow, the same cue the old back link used.
 *
 * @param {{
 *   items: Array<{ label: string, to: string }>,
 *   className?: string
 * }} props
 *   - `items`: trail steps, from the outermost page to the closest parent.
 *   - `className`: extra classes for page-specific placement.
 */
function PageTrail({ items, className = '' }) {
  const classes = ['page-trail', className].filter(Boolean).join(' ')

  return (
    <nav className={classes} aria-label="Ruta de navegación">
      <ol className="page-trail__list">
        {items.map((item, index) => (
          <li className="page-trail__item" key={item.to}>
            <TrailLink item={item} showArrow={index === 0} />
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default PageTrail
