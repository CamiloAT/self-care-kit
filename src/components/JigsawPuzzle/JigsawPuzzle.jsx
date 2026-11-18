import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { animate, motion, useMotionValue } from 'framer-motion'
import Tape from '../Tape/Tape.jsx'
import './JigsawPuzzle.css'

/* ==========================================================================
   Jigsaw geometry
   --------------------------------------------------------------------------
   Every piece is an SVG whose outline is a closed path made of four edges
   (top -> right -> bottom -> left, clockwise). Each edge is either:
     - flat   (sign 0)  -> border of the picture
     - a tab  (sign 1)  -> bulges OUT of the piece
     - a hole (sign -1) -> bulges INTO the piece
   Two neighbours share an edge and always get opposite signs, so they
   interlock. The path is then used as a `clipPath` over the picture.
   ========================================================================== */

// Share of the table width taken by the picture; the rest is the margin
// where the loose pieces are scattered.
const BOARD_FRACTION = 0.72

// Optional tray under the picture, where the loose pieces wait. These are
// shares of the table width: the gap between picture and tray, the padding
// inside the tray and how much room each piece slot gets.
const TRAY_GAP = 0.035
const TRAY_PAD = 0.022
const TRAY_SPACING = 1.3

// Fallback while the image is still loading
const FALLBACK_ASPECT = 4 / 3

// Below this table width (phones) the picture grows to use almost the whole
// sheet, the outline gets a little thinner and the tray slots sit closer
// together, so the pieces stay big enough for a finger.
const COMPACT_WIDTH = 520
const COMPACT_BOARD_FRACTION = 0.92
const COMPACT_TRAY_SPACING = 1.2
const COMPACT_STROKE = 2

// Wide screens: the picture sits on the left and the loose pieces in a
// column on the right, so the whole sheet fits on screen at once. The tray
// is a little taller than the picture to spread the pieces over more rows.
const SIDE_MIN_WIDTH = 700
const SIDE_BOARD_FRACTION = 0.44
const SIDE_MARGIN = 0.02
const SIDE_GAP = 0.035
const SIDE_TRAY_GROWTH = 1.7

// Thickness of the cartoon outline (px)
const STROKE = 2.2

// How deep a tab sticks out, relative to the piece's smallest side
const TAB_DEPTH = 0.28

// Spring used when a piece snaps into its slot
const SNAP_SPRING = { type: 'spring', stiffness: 520, damping: 28 }

/**
 * One tab, described in a normalized space:
 *   u = position along the edge (0.5 is the middle of the edge)
 *   v = distance away from the edge (0.28 is the tip of the tab)
 * It is drawn as 6 cubic Bezier curves: neck, bulb, tip, bulb, neck.
 * Each row is [c1u, c1v, c2u, c2v, endU, endV].
 */
const TAB_START = [0.38, 0]
const TAB_CURVES = [
  [0.43, 0, 0.46, 0.04, 0.45, 0.08], // left side of the neck
  [0.44, 0.12, 0.38, 0.13, 0.38, 0.19], // left side of the bulb
  [0.38, 0.25, 0.43, 0.28, 0.5, 0.28], // up to the tip
  [0.57, 0.28, 0.62, 0.25, 0.62, 0.19], // right side of the bulb
  [0.62, 0.13, 0.56, 0.12, 0.55, 0.08], // right side of the neck
  [0.54, 0.04, 0.57, 0, 0.62, 0], // back to the edge
]

/**
 * Picks the tab direction of every inner edge once.
 * Border edges stay flat (0).
 *
 * - `horizontal[r][c]`: edge between row r-1 and row r, seen from above
 * - `vertical[r][c]`: edge between column c-1 and column c, seen from the left
 */
function buildEdges(rows, cols) {
  const flip = () => (Math.random() < 0.5 ? 1 : -1)

  const horizontal = Array.from({ length: rows + 1 }, (_, r) =>
    Array.from({ length: cols }, () => (r === 0 || r === rows ? 0 : flip())),
  )
  const vertical = Array.from({ length: rows }, () =>
    Array.from({ length: cols + 1 }, (_, c) =>
      c === 0 || c === cols ? 0 : flip(),
    ),
  )

  return { horizontal, vertical }
}

/**
 * SVG path commands for one edge, going from `from` to `to`.
 * The tab is centered on the edge and sized by `unit` (not by the edge
 * length), so tabs look the same on wide and tall pieces.
 */
function edgePath([x0, y0], [x1, y1], sign, unit) {
  if (!sign) return ` L ${x1} ${y1}`

  const length = Math.hypot(x1 - x0, y1 - y0)
  // Unit vector along the edge and its normal. Walking clockwise, this
  // normal always points out of the piece.
  const dx = (x1 - x0) / length
  const dy = (y1 - y0) / length
  const nx = dy
  const ny = -dx

  const point = (u, v) => {
    const along = length / 2 + (u - 0.5) * unit
    const out = v * unit * sign
    const x = x0 + dx * along + nx * out
    const y = y0 + dy * along + ny * out
    return `${x.toFixed(2)} ${y.toFixed(2)}`
  }

  let path = ` L ${point(...TAB_START)}`
  for (const [a, b, c, d, e, f] of TAB_CURVES) {
    path += ` C ${point(a, b)}, ${point(c, d)}, ${point(e, f)}`
  }
  return `${path} L ${x1} ${y1}`
}

/** Full outline of one piece, with its top-left corner at (0, 0). */
function piecePath(row, col, w, h, unit, edges) {
  // The neighbour on the other side sees the same edge with the opposite sign
  const top = -edges.horizontal[row][col]
  const bottom = edges.horizontal[row + 1][col]
  const left = -edges.vertical[row][col]
  const right = edges.vertical[row][col + 1]

  return (
    'M 0 0' +
    edgePath([0, 0], [w, 0], top, unit) +
    edgePath([w, 0], [w, h], right, unit) +
    edgePath([w, h], [0, h], bottom, unit) +
    edgePath([0, h], [0, 0], left, unit) +
    ' Z'
  )
}

/** Keeps a number inside a range. */
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

/** Random order of 0..length-1 (Fisher-Yates, does not repeat slots). */
function shuffledIndices(length) {
  const items = Array.from({ length }, (_, index) => index)

  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const swap = items[i]
    items[i] = items[j]
    items[j] = swap
  }

  return items
}

/* ==========================================================================
   Piece: a draggable, snappable chunk of the picture
   ========================================================================== */

/**
 * @param {{
 *   piece: { id: string, row: number, col: number, path: string },
 *   clipId: string,
 *   image: string,
 *   cellW: number,
 *   cellH: number,
 *   pad: number,
 *   boardW: number,
 *   boardH: number,
 *   tableW: number,
 *   stroke: number,
 *   home: { left: number, top: number },
 *   start: { fx: number, fy: number },
 *   snapDistance: number,
 *   tableRef: import('react').RefObject<HTMLElement>,
 *   nextZ: () => number,
 *   onPlace: () => void
 * }} props
 *   - `home`: where the piece lives when solved (px, inside the table)
 *   - `start`: scattered offset from home, as a fraction of the table width
 *     (fractions survive window resizes; pixels would not)
 */
function Piece({
  piece,
  clipId,
  image,
  cellW,
  cellH,
  pad,
  boardW,
  boardH,
  tableW,
  stroke,
  home,
  start,
  snapDistance,
  tableRef,
  nextZ,
  onPlace,
}) {
  // x / y are offsets from `home`; (0, 0) means "in the right slot"
  const x = useMotionValue(start.fx * tableW)
  const y = useMotionValue(start.fy * tableW)
  const offset = useRef(start)
  const [placed, setPlaced] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [z, setZ] = useState(2)

  // Keep the piece in the same relative spot when the table is resized
  useEffect(() => {
    if (placed) return
    x.set(offset.current.fx * tableW)
    y.set(offset.current.fy * tableW)
  }, [tableW, placed, x, y])

  const handleDragEnd = () => {
    setDragging(false)
    const distance = Math.hypot(x.get(), y.get())

    if (distance <= snapDistance) {
      // Close enough: magnet it into the slot and lock it
      offset.current = { fx: 0, fy: 0 }
      animate(x, 0, SNAP_SPRING)
      animate(y, 0, SNAP_SPRING)
      setPlaced(true)
      onPlace()
    } else {
      offset.current = { fx: x.get() / tableW, fy: y.get() / tableW }
    }
  }

  const width = cellW + pad * 2
  const height = cellH + pad * 2
  const classes = [
    'puzzle-piece',
    dragging ? 'puzzle-piece--dragging' : '',
    placed ? 'puzzle-piece--placed' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <motion.div
      className={classes}
      role="img"
      aria-label={`Pieza del rompecabezas, fila ${piece.row + 1}, columna ${piece.col + 1}`}
      style={{
        left: home.left - pad,
        top: home.top - pad,
        width,
        height,
        x,
        y,
        // Loose pieces float above locked ones; the last grabbed is on top
        zIndex: placed ? 1 : z,
      }}
      drag={!placed}
      dragConstraints={tableRef}
      dragElastic={0}
      dragMomentum={false}
      whileDrag={{ scale: 1.06, rotate: 2 }}
      // Little "pop" when the piece clicks into place
      animate={placed ? { scale: [1.12, 1] } : { scale: 1 }}
      transition={{ type: 'spring', stiffness: 420, damping: 16 }}
      onDragStart={() => {
        setDragging(true)
        setZ(nextZ())
      }}
      onDragEnd={handleDragEnd}
    >
      <svg
        className="puzzle-piece__svg"
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <path d={piece.path} transform={`translate(${pad} ${pad})`} />
          </clipPath>
        </defs>

        {/* The whole picture, shifted so only this piece's part is visible */}
        <image
          className="puzzle-piece__image"
          href={image}
          x={pad - piece.col * cellW}
          y={pad - piece.row * cellH}
          width={boardW}
          height={boardH}
          preserveAspectRatio="none"
          clipPath={`url(#${clipId})`}
        />

        {/* Ink outline, drawn on top like a marker */}
        <path
          className="puzzle-piece__outline"
          d={piece.path}
          transform={`translate(${pad} ${pad})`}
          fill="none"
          strokeWidth={stroke}
        />
      </svg>
    </motion.div>
  )
}

/* ==========================================================================
   JigsawPuzzle: the board, the scattered pieces and the progress bar
   ========================================================================== */

/**
 * Jigsaw puzzle drawn on a sheet of graph paper. Drag the pieces onto the
 * dashed slots; when one gets close enough it snaps in and locks.
 *
 * @param {{
 *   image: string,
 *   rows?: number,
 *   cols?: number,
 *   id?: string,
 *   className?: string,
 *   label?: string,
 *   tape?: string | false | null,
 *   snap?: number,
 *   hint?: boolean,
 *   tray?: boolean,
 *   aspectRatio?: number,
 *   onComplete?: () => void,
 *   onReset?: () => void,
 * }} props
 *   - `image`: picture to cut (URL, imported asset or data URI)
 *   - `rows` / `cols`: size of the grid
 *   - `id`: anchor used by links (`/welcome#puzzle`)
 *   - `className`: extra classes for puzzle variants
 *   - `label`: accessible name for the puzzle region
 *   - `tape`: tape tone (see `components/Tape/Tape.css`). Pass `null` or
 *     `false` to hide the tape.
 *   - `snap`: how close (as a share of the smallest piece side) a piece must
 *     be to its slot to snap in. Bigger = easier.
 *   - `hint`: shows a faint copy of the picture under the slots
 *   - `tray`: adds a tray for the loose pieces (under the picture on narrow
 *     screens, on the right when the sheet is wide enough) and starts every
 *     loose piece there, in a different random order each time the puzzle is
 *     opened
 *   - `aspectRatio`: width / height of the image. Optional, it is detected
 *     from the file when omitted.
 *   - `onComplete`: called once every piece is in place
 *   - `onReset`: called when the puzzle is mixed again (or restarted)
 */
function JigsawPuzzle({
  image,
  rows = 3,
  cols = 4,
  id,
  className = '',
  label = 'Rompecabezas',
  tape = 'pink',
  snap = 0.35,
  hint = true,
  tray = false,
  aspectRatio,
  onComplete,
  onReset,
}) {
  const tableRef = useRef(null)
  const zCounter = useRef(10)
  // `useId` returns ids with colons, which are awkward inside `url(#...)`
  const uid = useId().replace(/:/g, '')

  const [tableW, setTableW] = useState(0)
  const [detectedAspect, setDetectedAspect] = useState(null)
  const [placedCount, setPlacedCount] = useState(0)
  const [round, setRound] = useState(0) // bumped by "Mezclar"
  const [confirmOpen, setConfirmOpen] = useState(false)
  const cancelRef = useRef(null)

  const aspect = aspectRatio ?? detectedAspect
  const total = rows * cols
  const solved = placedCount === total

  // Confirmation dialog: focus "Cancelar" on open, close with Escape and
  // give focus back to the button that opened it.
  useEffect(() => {
    if (!confirmOpen) return undefined

    const opener = document.activeElement
    cancelRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setConfirmOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      if (opener instanceof HTMLElement) opener.focus()
    }
  }, [confirmOpen])

  // Detect the image proportions so the pieces are never stretched
  useEffect(() => {
    if (aspectRatio) return undefined
    const img = new Image()
    img.onload = () => setDetectedAspect(img.naturalWidth / img.naturalHeight)
    img.src = image
    return () => {
      img.onload = null
    }
  }, [image, aspectRatio])

  // Follow the table width; every size below is derived from it
  useEffect(() => {
    const el = tableRef.current
    if (!el) return undefined
    setTableW(el.clientWidth)
    const observer = new ResizeObserver(([entry]) =>
      setTableW(entry.contentRect.width),
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Any new puzzle starts from zero
  useEffect(() => {
    setPlacedCount(0)
    onReset?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [image, rows, cols, round])

  useEffect(() => {
    if (solved && total > 0) onComplete?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [solved])

  const nextZ = useCallback(() => {
    zCounter.current += 1
    return zCounter.current
  }, [])
  const handlePlace = useCallback(() => setPlacedCount((n) => n + 1), [])

  // "Mezclar" always asks first: restarting throws away the placed pieces.
  const handleShuffle = () => setConfirmOpen(true)
  const handleConfirmShuffle = () => {
    setConfirmOpen(false)
    setRound((n) => n + 1)
  }

  // Tab directions: re-rolled on every shuffle so each puzzle is unique
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const edges = useMemo(() => buildEdges(rows, cols), [rows, cols, round])

  // ----- Layout: everything is a fraction of the table width -----
  const safeAspect = aspect ?? FALLBACK_ASPECT
  // Phones get a wider picture and a tighter tray, so the puzzle does not
  // shrink into a tiny stamp on a narrow screen.
  const compact = tableW > 0 && tableW < COMPACT_WIDTH
  // Wide screens put the picture on the left and the pieces on the right.
  // Phones and narrow windows keep the tray under the picture.
  const sideBySide = tray && tableW >= SIDE_MIN_WIDTH

  const boardFraction = sideBySide
    ? SIDE_BOARD_FRACTION
    : compact
      ? COMPACT_BOARD_FRACTION
      : BOARD_FRACTION
  const traySpacing = compact ? COMPACT_TRAY_SPACING : TRAY_SPACING
  const stroke = compact ? COMPACT_STROKE : STROKE

  const boardHeight = boardFraction / safeAspect
  const cellWf = boardFraction / cols
  const cellHf = boardHeight / rows

  // Even frame around the picture. With a tray, the picture no longer needs
  // room around it in the vertical layout, so it can sit close to the top.
  const margin = sideBySide ? SIDE_MARGIN : (1 - boardFraction) / 2
  const topMargin = tray ? TRAY_PAD : margin

  // Tray grid: under the picture it is a wide band, on the side a tall
  // column. Both are sized from the piece, so any grid works.
  const belowTrayCols = Math.max(
    1,
    Math.floor((1 - TRAY_PAD * 2) / (cellWf * traySpacing)),
  )
  const belowTrayRows = Math.ceil(total / belowTrayCols)
  const belowTrayHeight =
    TRAY_PAD * 2 + (belowTrayRows - 1) * cellHf * traySpacing + cellHf

  const trayLeft = sideBySide ? margin + boardFraction + SIDE_GAP : TRAY_PAD
  const trayWidth = sideBySide ? 1 - margin - trayLeft : 1 - TRAY_PAD * 2
  const trayHeight = sideBySide
    ? boardHeight * SIDE_TRAY_GROWTH
    : belowTrayHeight

  // Columns of the tray grid: close to a square grid so every piece gets the
  // most room available, whatever the picture proportions are.
  const trayCols = sideBySide
    ? clamp(
        Math.round(
          Math.sqrt((total * trayWidth * cellHf) / (trayHeight * cellWf)),
        ),
        1,
        total,
      )
    : belowTrayCols
  const trayRows = Math.ceil(total / trayCols)
  const trayTop = sideBySide ? margin : topMargin + boardHeight + TRAY_GAP

  const tableHeightRatio = !tray
    ? boardHeight + margin * 2
    : sideBySide
      ? Math.max(boardHeight, trayHeight) + margin * 2
      : trayTop + trayHeight + TRAY_PAD

  // On the side the picture is centered against the taller tray column
  const boardTopFrac = sideBySide
    ? margin + Math.max(0, (trayHeight - boardHeight) / 2)
    : topMargin

  const boardW = tableW * boardFraction
  const boardH = boardW / safeAspect
  const cellW = boardW / cols
  const cellH = boardH / rows
  const unit = Math.min(cellW, cellH)
  const pad = Math.ceil(unit * TAB_DEPTH) + stroke
  const boardLeft = tableW * margin
  const boardTop = tableW * boardTopFrac

  const ready = Boolean(aspect) && tableW > 0

  const pieces = useMemo(() => {
    if (!ready) return []
    return Array.from({ length: total }, (_, i) => {
      const row = Math.floor(i / cols)
      const col = i % cols
      return {
        id: `${row}-${col}`,
        row,
        col,
        path: piecePath(row, col, cellW, cellH, unit, edges),
      }
    })
  }, [ready, total, cols, cellW, cellH, unit, edges])

  // Where every piece starts. With a tray, each piece gets a random slot in
  // it, so the loose pieces never hint at where they belong; without one,
  // they are scattered anywhere on the table.
  const starts = useMemo(() => {
    if (tray) {
      const slots = shuffledIndices(trayCols * trayRows)

      // Inner area of the tray: the whole side column, or the band under the
      // picture with its small inset.
      const areaLeft = sideBySide ? trayLeft : TRAY_PAD
      const areaTop = sideBySide ? trayTop : trayTop + TRAY_PAD
      const areaWidth = sideBySide ? trayWidth : 1 - TRAY_PAD * 2
      const areaHeight = sideBySide
        ? trayHeight
        : trayHeight - TRAY_PAD * 2
      const slotW = areaWidth / trayCols
      const slotH = sideBySide ? areaHeight / trayRows : cellHf * traySpacing

      // Tabs stick out of the cell: the side column keeps that room at its
      // edges so no piece spills past the dashed box.
      const edge = sideBySide && tableW > 0 ? pad / tableW : 0

      return Array.from({ length: total }, (_, i) => {
        const row = Math.floor(i / cols)
        const col = i % cols
        const homeLeft = margin + col * cellWf
        const homeTop = boardTopFrac + row * cellHf

        const slot = slots[i]
        const slotCol = slot % trayCols
        const slotRow = Math.floor(slot / trayCols)

        // Center the piece in its slot, then let it drift a little so the
        // tray looks hand-made while every piece stays reachable. Drift is
        // smaller on phones and on the narrow side column, or pieces would
        // cover each other.
        const jitterX =
          (Math.random() - 0.5) *
          cellWf *
          (sideBySide ? 0.22 : compact ? 0.35 : 0.9)
        const jitterY =
          (Math.random() - 0.5) *
          cellHf *
          (sideBySide ? 0.18 : compact ? 0.3 : 0.6)

        const left = clamp(
          areaLeft + slotCol * slotW + (slotW - cellWf) / 2 + jitterX,
          areaLeft + edge,
          areaLeft + areaWidth - cellWf - edge,
        )
        const top = clamp(
          areaTop + slotRow * slotH + (slotH - cellHf) / 2 + jitterY,
          areaTop + edge,
          areaTop + areaHeight - cellHf - edge,
        )

        return { fx: left - homeLeft, fy: top - homeTop }
      })
    }

    return Array.from({ length: total }, (_, i) => {
      const row = Math.floor(i / cols)
      const col = i % cols
      const homeLeft = margin + col * cellWf
      const homeTop = boardTopFrac + row * cellHf
      return {
        fx: Math.random() * (1 - cellWf) - homeLeft,
        fy: Math.random() * (tableHeightRatio - cellHf) - homeTop,
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    rows,
    cols,
    safeAspect,
    round,
    image,
    tray,
    boardFraction,
    traySpacing,
    sideBySide,
    trayCols,
    trayRows,
    trayLeft,
    trayTop,
    trayWidth,
    trayHeight,
    pad,
    compact,
    boardTopFrac,
  ])

  const classes = ['puzzle', className, solved ? 'puzzle--solved' : '']
    .filter(Boolean)
    .join(' ')

  return (
    <section id={id} className={classes} aria-label={label}>
      {tape && <Tape tone={tape} />}

      <header className="puzzle__bar">
        <span className="puzzle__counter" aria-live="polite">
          {placedCount} / {total} piezas
        </span>
        <button
          type="button"
          className="puzzle__button"
          onClick={handleShuffle}
        >
          Mezclar
        </button>
      </header>

      <div
        ref={tableRef}
        className="puzzle__table"
        style={{ aspectRatio: `1 / ${tableHeightRatio}` }}
      >
        {ready && (
          <>
            {hint && (
              <img
                className="puzzle__hint"
                src={image}
                alt=""
                draggable={false}
                style={{
                  left: boardLeft,
                  top: boardTop,
                  width: boardW,
                  height: boardH,
                }}
              />
            )}

            {/* Dashed slots: they show where every piece goes */}
            <svg
              className="puzzle__slots"
              width={boardW}
              height={boardH}
              viewBox={`0 0 ${boardW} ${boardH}`}
              style={{ left: boardLeft, top: boardTop }}
              aria-hidden="true"
            >
              {pieces.map((piece) => (
                <path
                  key={piece.id}
                  d={piece.path}
                  transform={`translate(${piece.col * cellW} ${piece.row * cellH})`}
                  fill="none"
                />
              ))}
            </svg>

            {/* The tray: a hand-drawn band where the loose pieces wait */}
            {tray && (
              <div
                className="puzzle__tray"
                aria-hidden="true"
                style={{
                  left: trayLeft * tableW,
                  top: trayTop * tableW,
                  width: trayWidth * tableW,
                  height: trayHeight * tableW,
                }}
              />
            )}

            {/* `key` remounts the pieces (new scatter) on every shuffle */}
            {pieces.map((piece, i) => (
              <Piece
                key={`${round}-${piece.id}`}
                piece={piece}
                clipId={`${uid}-${piece.id}`}
                image={image}
                cellW={cellW}
                cellH={cellH}
                pad={pad}
                boardW={boardW}
                boardH={boardH}
                tableW={tableW}
                stroke={stroke}
                home={{
                  left: boardLeft + piece.col * cellW,
                  top: boardTop + piece.row * cellH,
                }}
                start={starts[i]}
                snapDistance={snap * unit}
                tableRef={tableRef}
                nextZ={nextZ}
                onPlace={handlePlace}
              />
            ))}
          </>
        )}

        {solved && (
          <motion.div
            className="puzzle__stamp"
            style={{
              // Land in the empty tray, so the finished picture stays clear.
              top: tray
                ? (trayTop + trayHeight / 2) * tableW
                : boardTop + boardH / 2,
              left: tray
                ? (trayLeft + trayWidth / 2) * tableW
                : boardLeft + boardW / 2,
            }}
            initial={{ scale: 1.8, opacity: 0, rotate: -22 }}
            animate={{ scale: 1, opacity: 1, rotate: -8 }}
            transition={{ type: 'spring', stiffness: 260, damping: 14 }}
          >
            ¡Completado!
          </motion.div>
        )}
      </div>

      {/* Confirmation before mixing: placed pieces are lost */}
      {confirmOpen && (
        <div
          className="puzzle__overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setConfirmOpen(false)
          }}
        >
          <div
            className="puzzle__confirm"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${uid}-confirm-title`}
            aria-describedby={`${uid}-confirm-text`}
          >
            {tape && <Tape tone={tape} />}

            <h2
              className="puzzle__confirm-title"
              id={`${uid}-confirm-title`}
            >
              ¿Mezclar de nuevo?
            </h2>

            <p className="puzzle__confirm-text" id={`${uid}-confirm-text`}>
              Si confirmas, el rompecabezas se reiniciará desde cero. Las
              piezas que ya colocaste no se conservarán.
            </p>

            <div className="puzzle__confirm-actions">
              <button
                ref={cancelRef}
                type="button"
                className="puzzle__button"
                onClick={() => setConfirmOpen(false)}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="puzzle__button puzzle__button--primary"
                onClick={handleConfirmShuffle}
              >
                Sí, mezclar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default JigsawPuzzle
