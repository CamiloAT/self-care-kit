import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import KitIcon from '../KitIcon/KitIcon.jsx'
import './KitNav.css'

/**
 * Floating navigation, always pinned to the top-right corner.
 * It looks like a small first-aid kit and opens a note-shaped menu with
 * the site routes, so it works as the global "go to" control.
 *
 * The menu closes when a link is clicked, when clicking outside, or on Escape.
 */
function KitNav() {
  const [open, setOpen] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event) => {
      if (!navRef.current?.contains(event.target)) setOpen(false)
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <div className="kit-nav" ref={navRef}>
      <button
        type="button"
        className="kit-nav__toggle"
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={open}
        aria-controls="kit-nav-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <KitIcon className="kit-nav__icon" />
      </button>

      {open && (
        <nav id="kit-nav-menu" className="kit-nav__menu" aria-label="Navegación">
          <NavLink className="kit-nav__link" to="/" end onClick={close}>
            Inicio
          </NavLink>
          <NavLink className="kit-nav__link" to="/welcome" onClick={close}>
            Bienvenida
          </NavLink>
          <NavLink className="kit-nav__link" to="/welcome#contents" onClick={close}>
            Contenidos
          </NavLink>
        </nav>
      )}
    </div>
  )
}

export default KitNav
