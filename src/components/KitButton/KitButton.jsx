import './KitButton.css'

/**
 * Botón que lleva a otra sección de la página (por `targetId`).
 *
 * Se ve como un botiquín: forma de maletín redondeado, icono de
 * botiquín que se mece y flecha que rebota para indicar que la
 * página sigue.
 *
 * @param {{
 *   targetId: string,
 *   children?: import('react').ReactNode
 * }} props
 *   - `targetId`: `id` de la sección a la que lleva el scroll.
 *   - `children`: texto del botón.
 */
function KitButton({ targetId, children = 'Abrir el botiquín' }) {
  const handleClick = () => {
    const target = document.getElementById(targetId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <button type="button" className="kit-button" onClick={handleClick}>
      {/* Icono de botiquín */}
      <svg className="kit-button__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9.2 6.6V5.3A1.8 1.8 0 0 1 11 3.5h2a1.8 1.8 0 0 1 1.8 1.8v1.3" />
        <rect x="3" y="6.6" width="18" height="13.9" rx="3.2" />
        <path d="M12 10.4v6.4M8.8 13.6h6.4" />
      </svg>

      <span className="kit-button__label">{children}</span>

      {/* Flecha: indica que baja a la siguiente sección */}
      <svg className="kit-button__arrow" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 10l5 5 5-5" />
      </svg>
    </button>
  )
}

export default KitButton
