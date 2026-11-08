import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import emotionalKit from '../../assets/image/emotional-kit.png'
import { sections } from '../../data/sections.js'
import Tape from '../Tape/Tape.jsx'
import './KitNav.css'

/**
 * Floating navigation, pinned to the top-left corner.
 * The toggle shows the same kit illustration as the cover, and opens a
 * note-shaped menu that works as a notebook index: "Bienvenida" holds the
 * kit sections as nested sub-sections.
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
        <img
          className="kit-nav__image"
          src={emotionalKit}
          alt=""
          aria-hidden="true"
          draggable="false"
        />
      </button>

      {open && (
        <nav id="kit-nav-menu" className="kit-nav__menu" aria-label="Navegación">
          <Tape tone="beige" />

          <NavLink className="kit-nav__link" to="/" end onClick={close}>
            Inicio
          </NavLink>

          <div className="kit-nav__group">
            <NavLink className="kit-nav__link" to="/welcome" onClick={close}>
              Bienvenida
            </NavLink>

            <p className="kit-nav__sublabel handwritten" aria-hidden="true">
              secciones
            </p>

            <ul className="kit-nav__sublist">
              {sections.map((section, index) => (
                <li key={section.slug}>
                  <NavLink
                    className="kit-nav__sublink"
                    to={`/${section.slug}`}
                    onClick={close}
                  >
                    <span
                      className="kit-nav__number"
                      style={{ color: section.color }}
                      aria-hidden="true"
                    >
                      {index + 1}
                    </span>
                    {section.title}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}
    </div>
  )
}

export default KitNav
