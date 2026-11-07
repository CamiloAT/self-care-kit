import { useEffect, useRef } from 'react'
import { annotate } from 'rough-notation'

/**
 * Draws a rough-notation annotation over the element behind `ref` and
 * redraws it whenever the configuration changes.
 *
 * On unmount it calls `annotation.remove()`: the library inserts an SVG
 * into the DOM, and without that cleanup it would be left orphaned
 * (important in development, where React mounts components twice).
 *
 * The annotated element must live inside a `position: relative` wrapper
 * that hugs it at the top-left corner; that way the SVG inserted by the
 * library lands right next to it and the stroke stays aligned even when
 * an ancestor is tilted.
 *
 * @param {import('react').RefObject} ref
 * @param {{
 *   type: 'underline' | 'box' | 'circle' | 'highlight' | 'strike-through' | 'crossed-off' | 'bracket',
 *   color?: string,
 *   animationDuration?: number,
 *   padding?: number,
 *   active?: boolean
 * }} config
 */
export function useAnnotation(ref, config) {
  const {
    type,
    color = 'currentColor',
    animationDuration = 700,
    padding,
    active = true,
  } = config

  const annotationRef = useRef(null)
  const activeRef = useRef(active)

  // Show or hide the existing annotation whenever `active` changes. The
  // annotation itself is created once by the effect below.
  useEffect(() => {
    activeRef.current = active

    const annotation = annotationRef.current
    if (!annotation) return

    if (active) {
      annotation.show()
    } else {
      annotation.hide()
    }
  }, [active])

  useEffect(() => {
    const element = ref.current
    if (!element) return

    // Mutable object instead of standalone variables: it avoids
    // reassigning values after render (oxlint's immutability rule).
    const state = { cancelled: false, annotation: null }

    const draw = () => {
      if (state.cancelled) return
      state.annotation = annotate(element, {
        type,
        color,
        animationDuration,
        padding,
      })
      annotationRef.current = state.annotation
      if (activeRef.current) state.annotation.show()
    }

    // IMPORTANT: rough-notation redraws WITHOUT animation if the element
    // resizes while the stroke is in progress (400 ms after the
    // ResizeObserver fires). Google Fonts load after mount and reflow the
    // text, which used to trigger that redraw and left the effect looking
    // "half drawn, then suddenly complete". Wait for the fonts so the
    // element is measured only once.
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(draw)
    } else {
      draw()
    }

    return () => {
      state.cancelled = true
      annotationRef.current = null
      if (state.annotation) state.annotation.remove()
    }
  }, [ref, type, color, animationDuration, padding])
}
