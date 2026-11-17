import { useCallback, useEffect, useRef, useState } from 'react'
import JigsawPuzzle from '../../components/JigsawPuzzle/JigsawPuzzle.jsx'
import PageTrail from '../../components/PageTrail/PageTrail.jsx'
import ReturnLink from '../../components/ReturnLink/ReturnLink.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import { exhaustedExerciseTrail } from '../../data/pageTrails.js'
import puzzleImage from '../../assets/image/jigsaw-puzzle-image.jpg'
import './ExhaustedPuzzlePage.css'

/**
 * Fourth option of the "exhausted" section: a quiet jigsaw puzzle.
 *
 * It keeps the same heading as the other exercises. When the last piece
 * lands, the closing note appears with the way back to the section, which
 * also plays the completion chime.
 */
function ExhaustedPuzzlePage() {
  const [solved, setSolved] = useState(false)
  const closingRef = useRef(null)

  const handleComplete = useCallback(() => setSolved(true), [])
  const handleReset = useCallback(() => setSolved(false), [])

  // Bring the closing note into view when the puzzle is finished.
  useEffect(() => {
    if (!solved) return

    const closing = closingRef.current
    if (!closing) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    closing.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'center',
    })
  }, [solved])

  return (
    <main className="notebook-container exhausted-puzzle-page">
      {/* Title and intro */}
      <StickyNote
        className="exhausted-puzzle-hero-note"
        tape="purple"
        fold="right"
      >
        <PageTrail items={exhaustedExerciseTrail} />

        <span className="exhausted-puzzle-hero-note__subtitle handwritten">
          Ejercicio interactivo
        </span>

        <h1 className="page-title handwritten">
          Rompecabezas para descansar la mente
        </h1>

        <p className="page-text">
          Cuando la mente está cansada, a veces lo que más ayuda es una tarea
          sencilla que no exija decidir nada. Armar una imagen pieza a pieza
          puede ser una pausa amable: el foco se posa en una sola cosa y el
          resto descansa un momento.
        </p>

        <p className="page-text">
          No hay prisa ni tiempo límite. Las piezas te esperan mezcladas en la
          bandeja de abajo; puedes armar solo unas cuantas, dejarlo aquí y
          volver cuando quieras.
        </p>

        <p className="exhausted-puzzle-hero-note__question handwritten">
          Arrastra cada pieza hasta su lugar.
        </p>
      </StickyNote>

      <JigsawPuzzle
        id="exhausted-puzzle"
        className="exhausted-puzzle"
        label="Rompecabezas para descansar la mente"
        image={puzzleImage}
        rows={4}
        cols={5}
        tape="purple"
        snap={0.5}
        tray
        onComplete={handleComplete}
        onReset={handleReset}
      />

      {/* Closing note, revealed when the picture is complete */}
      {solved && (
        <div
          className="exhausted-puzzle-closing"
          ref={closingRef}
          role="status"
          aria-live="polite"
        >
          <StickyNote
            className="exhausted-puzzle-closing-note"
            tape="green"
            fold="right"
          >
            <h2 className="section-title handwritten">
              Lo lograste, pieza a pieza.
            </h2>

            <p className="page-text">
              Terminar algo pequeño también cuenta. Mientras armabas la imagen,
              tu mente encontró un lugar tranquilo donde descansar.
            </p>

            <p className="page-text">
              Puedes volver a este rompecabezas cuando necesites una pausa
              simple.
            </p>

            <ReturnLink to="/exhausted">Volver a estoy agotado/a</ReturnLink>
          </StickyNote>
        </div>
      )}
    </main>
  )
}

export default ExhaustedPuzzlePage
