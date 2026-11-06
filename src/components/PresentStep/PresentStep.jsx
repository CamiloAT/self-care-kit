import CrossedOff from '../CrossedOff/CrossedOff.jsx'
import Underline from '../Underline/Underline.jsx'
import './PresentStep.css'

/**
 * Colors used for the underlined options, so every example gets its own
 * tone when the caller does not pick one.
 */
const OPTION_COLORS = ['#7fbf9c', '#e0a269', '#a895e0', '#e48da5']

/**
 * Options can be plain strings or objects with a custom color.
 */
function getOptionText(option) {
  return typeof option === 'string' ? option : option.text
}

function getOptionColor(option, index) {
  if (typeof option !== 'string' && option.color) return option.color
  return OPTION_COLORS[index % OPTION_COLORS.length]
}

/**
 * One step of the "Volver al presente" exercise.
 * It is a small note-like card with a "Marcar" button. There is no
 * checkmark and no box: once the step is marked, the title is crossed off
 * with a hand-drawn X (rough-notation, `crossed-off` type).
 *
 * @param {{
 *   title: string,
 *   example?: string,
 *   showExampleLabel?: boolean,
 *   question?: string,
 *   options?: (string | { text: string, color?: string })[],
 *   needPrompt?: string,
 *   crossedColor?: string,
 *   done?: boolean,
 *   onChange?: () => void,
 *   children?: import('react').ReactNode
 * }} props
 *   - `done`: whether the step is marked.
 *   - `onChange`: called when the button changes.
 *   - `crossedColor`: stroke color of the X drawn when marked.
 */
function PresentStep({
  title,
  example,
  showExampleLabel = false,
  question,
  options,
  needPrompt,
  crossedColor = '#a8714e',
  done = false,
  onChange,
  children,
}) {
  const bodyContent = (
    <>
      <h3 className="present-step__title handwritten">{title}</h3>

      {question && <p className="present-step__question">{question}</p>}

      {example && (
        <p className="present-step__example">
          {showExampleLabel && (
            <><span className="present-step__example-label">Por ejemplo:</span>{' '}</>
          )}
          {example}
        </p>
      )}

      {Array.isArray(options) && options.length > 0 && (
        <ul className="present-step__options">
          {options.map((option, index) => (
            <li key={getOptionText(option)} className="present-step__option">
              <Underline color={getOptionColor(option, index)}>
                {getOptionText(option)}
              </Underline>
            </li>
          ))}
        </ul>
      )}

      {needPrompt && (
        <p className="present-step__need-prompt handwritten">{needPrompt}</p>
      )}

      {children}
    </>
  )

  return (
    <article className={done ? 'present-step is-done' : 'present-step'}>
      {/* The native input stays hidden for keyboard and screen readers,
          and the label is the button the user clicks. */}
      <label className="present-step__toggle">
        <input
          className="present-step__input"
          type="checkbox"
          checked={done}
          onChange={onChange}
          aria-label={`${done ? 'Desmarcar' : 'Marcar'} paso: ${title}`}
        />
        <span className="present-step__toggle-label" aria-hidden="true">
          {done ? 'Hecho' : 'Marcar'}
        </span>
      </label>

      {/* The body is centered inside the card, so tall cards keep their
          content in the middle instead of piling it at the top. */}
      <div className="present-step__body">
        {done ? (
          <CrossedOff color={crossedColor} className="present-step__text">
            {bodyContent}
          </CrossedOff>
        ) : (
          bodyContent
        )}
      </div>
    </article>
  )
}

export default PresentStep
