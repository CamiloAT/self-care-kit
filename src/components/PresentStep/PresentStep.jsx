import './PresentStep.css'

/**
 * One step of the "Volver al presente" exercise.
 * It is a small note-like card with a checkbox to mark the step as done.
 * The prompt appears immediately below its title.
 *
 * @param {{
 *   title: string,
 *   example?: string,
 *   showExampleLabel?: boolean,
 *   question?: string,
 *   options?: string[],
 *   needPrompt?: string,
 *   done?: boolean,
 *   onChange?: () => void,
 *   children?: import('react').ReactNode
 * }} props
 *   - `done`: whether the step is checked.
 *   - `onChange`: called when the checkbox changes.
 */
function PresentStep({
  title,
  example,
  showExampleLabel = false,
  question,
  options,
  needPrompt,
  done = false,
  onChange,
  children,
}) {
  return (
    <article className={done ? 'present-step is-done' : 'present-step'}>
      <label className="present-step__toggle">
        <input
          className="present-step__input"
          type="checkbox"
          checked={done}
          onChange={onChange}
          aria-label={`${done ? 'Desmarcar' : 'Marcar'} paso: ${title}`}
        />
        <span className="present-step__box" aria-hidden="true">
          {done ? '✓' : ''}
        </span>
        <span className="present-step__toggle-label" aria-hidden="true">
          {done ? 'Hecho' : 'Marcar'}
        </span>
      </label>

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
          {options.map((option) => (
            <li key={option}>{option}</li>
          ))}
        </ul>
      )}

      {needPrompt && (
        <p className="present-step__need-prompt handwritten">{needPrompt}</p>
      )}

      {children}
    </article>
  )
}

export default PresentStep
