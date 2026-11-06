import { useEffect } from 'react'
import { annotate } from 'rough-notation'

/**
 * Dibuja una anotación de rough-notation sobre el elemento del `ref`
 * y la vuelve a dibujar si cambia la configuración.
 *
 * Al desmontar llama a `annotation.remove()`: la librería inserta un
 * SVG en el DOM y sin esa limpieza quedaría huérfano (importante en
 * desarrollo, donde React monta los componentes dos veces).
 *
 * El elemento anotado debe vivir dentro de un contenedor con
 * `position: relative` que lo envuelva pegado arriba-izquierda; así el
 * SVG que inserta la librería queda justo al lado y el trazo se mantiene
 * alineado aunque el ancestro esté inclinado.
 *
 * @param {import('react').RefObject} ref
 * @param {{
 *   type: 'underline' | 'box' | 'circle' | 'highlight' | 'strike-through' | 'crossed-off' | 'bracket',
 *   color?: string,
 *   animationDuration?: number,
 *   padding?: number
 * }} config
 */
export function useAnnotation(ref, config) {
  const {
    type,
    color = 'currentColor',
    animationDuration = 700,
    padding,
  } = config

  useEffect(() => {
    const element = ref.current
    if (!element) return

    // Objeto mutable en lugar de variables sueltas: evita reasignar
    // valores tras terminar el render (regla de inmutabilidad de oxlint).
    const state = { cancelled: false, annotation: null }

    const draw = () => {
      if (state.cancelled) return
      state.annotation = annotate(element, { type, color, animationDuration, padding })
      state.annotation.show()
    }

    // IMPORTANTE: rough-notation redibuja SIN animación si el elemento
    // cambia de tamaño mientras el trazo va en curso (lo hace a los
    // 400ms de notificar el ResizeObserver). Las fuentes de Google
    // cargan después del montaje y reacomodan el texto: eso disparaba
    // ese redibujado y dejaba el efecto "a medio dibujar y de golpe
    // completo". Esperamos a que estén listas para medir una sola vez.
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(draw)
    } else {
      draw()
    }

    return () => {
      state.cancelled = true
      if (state.annotation) state.annotation.remove()
    }
  }, [ref, type, color, animationDuration, padding])
}
