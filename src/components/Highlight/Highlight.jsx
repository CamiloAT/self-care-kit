import { useRef } from 'react'
import { useAnnotation } from '../../hooks/useAnnotation.js'
import './Highlight.css'

/**
 * Resalta el contenido con un trazo de marcador dibujado a mano.
 * Usa la librería rough-notation (tipo `highlight`): pinta una banda
 * por detrás del texto con bordes irregulares y la "dibuja" al cargar
 * la página.
 *
 * El wrapper `.highlight` no es decorativo: rough-notation inserta su
 * SVG como hermano del elemento anotado, y al estar el wrapper
 * posicionado ese SVG queda justo al lado. Sin él, dentro de una nota
 * inclinada el trazo quedaría desalineado respecto al texto.
 *
 * @param {{
 *   color?: string,
 *   animationDuration?: number,
 *   className?: string,
 *   children?: import('react').ReactNode
 * }} props
 *   - `color`: color del marcador. Va por prop porque la librería lo
 *     necesita en JS (no se puede leer desde CSS).
 *   - `animationDuration`: duración del trazo, en milisegundos.
 *   - `className`: clases para el texto que queda resaltado.
 *     El espacio alrededor se controla con el padding de esa clase,
 *     ya que la opción `padding` de la librería no aplica a `highlight`.
 */
function Highlight({
  color = '#A8E6C1',
  animationDuration = 700,
  className = '',
  children,
}) {
  const targetRef = useRef(null)

  useAnnotation(targetRef, {
    type: 'highlight',
    color,
    animationDuration,
  })

  return (
    <span className="highlight">
      <span ref={targetRef} className={className}>
        {children}
      </span>
    </span>
  )
}

export default Highlight
