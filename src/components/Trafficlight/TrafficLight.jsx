import { useState } from 'react'
import './TrafficLight.css'

/** Lights from top to bottom, exactly like a real traffic light. */
const LIGHTS = [
  { tone: 'red', label: 'Luz roja' },
  { tone: 'yellow', label: 'Luz amarilla' },
  { tone: 'green', label: 'Luz verde' },
]

/** Number of little "shine" lines drawn around a lit lamp. */
const RAY_COUNT = 8

/**
 * Cartoon traffic light. Click a lamp to turn it on: it brightens, glows
 * and sprouts little shine lines around it. Click it again to turn it off.
 * Only one lamp can be lit at a time.
 *
 * Works both uncontrolled (internal state) and controlled (`value`).
 *
 * @param {{
 *   className?: string,
 *   value?: 'red' | 'yellow' | 'green' | null,
 *   defaultValue?: 'red' | 'yellow' | 'green' | null,
 *   onChange?: (tone: 'red' | 'yellow' | 'green' | null) => void,
 *   label?: string
 * }} props
 *   - `className`: extra classes (size, tilt, position...)
 *   - `value`: lit lamp when controlled. `null` means every lamp is off.
 *   - `defaultValue`: lit lamp on first render when uncontrolled.
 *   - `onChange`: called with the new lit lamp (or `null` when switched off)
 *   - `label`: accessible name of the whole group.
 */
function TrafficLight({
  className = '',
  value,
  defaultValue = null,
  onChange,
  label = 'Semáforo',
}) {
  const [innerValue, setInnerValue] = useState(defaultValue)
  const isControlled = value !== undefined
  const active = isControlled ? value : innerValue

  // Clicking the lit lamp switches it off; clicking another one swaps them
  const handleToggle = (tone) => {
    const next = active === tone ? null : tone
    if (!isControlled) setInnerValue(next)
    if (onChange) onChange(next)
  }

  const classes = ['traffic-light', className].filter(Boolean).join(' ')

  return (
    <div
      className={classes}
      role="group"
      aria-label={label}
      aria-roledescription="semáforo"
    >
      <div className="traffic-light__housing">
        {LIGHTS.map(({ tone, label }) => {
          const isOn = active === tone

          return (
            <div key={tone} className="traffic-light__slot">
              <button
                type="button"
                className={[
                  'traffic-light__lamp',
                  `traffic-light__lamp--${tone}`,
                  isOn ? 'traffic-light__lamp--on' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-pressed={isOn}
                aria-label={label}
                onClick={() => handleToggle(tone)}
              >
                {/* Shine lines: each one is rotated by its index (--i) */}
                {Array.from({ length: RAY_COUNT }, (_, i) => (
                  <span
                    key={i}
                    className="traffic-light__ray"
                    style={{ '--i': i }}
                    aria-hidden="true"
                  />
                ))}
              </button>
            </div>
          )
        })}
      </div>

      <div className="traffic-light__pole" aria-hidden="true" />
      <div className="traffic-light__base" aria-hidden="true" />
    </div>
  )
}

export default TrafficLight
