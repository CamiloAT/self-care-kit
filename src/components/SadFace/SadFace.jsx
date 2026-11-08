import './SadFace.css'

/**
 * Minimal sad face drawn only with colored strokes (no fills, so it sits
 * on any paper). On hover it starts to cry: tear trails are drawn down the
 * cheeks, drops fall from the eyes and the whole face trembles.
 *
 * @param {{
 *   className?: string,
 *   crying?: boolean,
 *   label?: string
 * }} props
 *   - `className`: extra classes (size, tilt, position...)
 *   - `crying`: forces the crying animation without hover (useful for
 *     touch screens or for showing it off)
 *   - `label`: accessible name of the drawing
 */
function SadFace({ className = '', crying = false, label = 'Carita triste' }) {
  const classes = ['sad-face', className, crying ? 'sad-face--crying' : '']
    .filter(Boolean)
    .join(' ')

  return (
    <svg
      className={classes}
      viewBox="0 0 120 120"
      role="img"
      aria-label={label}
    >
      {/* Head: two passes, like a sketch that was traced twice */}
      <g className="sad-face__head">
        <path
          className="sad-face__sketch"
          d="M61 12 C90 12 109 33 108 61 C107 90 86 109 59 108 C31 107 12 86 13 58 C14 32 35 13 63 14"
        />
        <path
          className="sad-face__outline"
          d="M60 10 C88 9 111 30 110 60 C109 90 88 111 58 110 C30 109 10 88 11 59 C12 32 33 11 62 10 C66 10 69 11 72 11"
        />
      </g>

      {/* Eyebrows: inner ends raised, they droop a little on hover */}
      <g className="sad-face__brows">
        <path d="M27 45 Q37 41 49 33" />
        <path d="M93 45 Q83 41 71 33" />
      </g>

      {/* Eyes: small ovals that squeeze on hover */}
      <g className="sad-face__eyes">
        <ellipse cx="40" cy="56" rx="4" ry="6" />
        <ellipse cx="80" cy="56" rx="4" ry="6" />
      </g>

      {/* Mouth: a wobbly frown */}
      <path className="sad-face__mouth" d="M45 91 Q60 75 75 91" />

      {/* Blush hatching under the eyes */}
      <g className="sad-face__blush">
        <path d="M24 70 l6 -3" />
        <path d="M25 76 l6 -3" />
        <path d="M96 70 l-6 -3" />
        <path d="M95 76 l-6 -3" />
      </g>

      {/* Tears: a trail drawn on each cheek and a drop that falls */}
      <g className="sad-face__tears">
        <path className="sad-face__trail" d="M40 66 Q35 82 37 98" />
        <path className="sad-face__trail" d="M80 66 Q85 82 83 98" />
        <path
          className="sad-face__drop sad-face__drop--left"
          d="M38 70 C34 76 34 80 38 82 C42 80 42 76 38 70 Z"
        />
        <path
          className="sad-face__drop sad-face__drop--right"
          d="M82 70 C78 76 78 80 82 82 C86 80 86 76 82 70 Z"
        />
      </g>
    </svg>
  )
}

export default SadFace
