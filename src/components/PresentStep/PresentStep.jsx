import './PresentStep.css'

/**
 * One step of the "Volver al presente" exercise.
 * It is a small note-like card with a checkbox to mark the step as done.
 * Extra content (like the need options of the last step) goes as children.
 *
 * @param {{
 *   title: string,
 *   instruction: string,
 *   example?: string,
 *   done?: boolean,
 *   onChange?: () => void,
 *   children?: import('react').ReactNode
 * }} props
 *   - `done`: whether the step is checked.
 *   - `onChange`: called when the checkbox changes.
 */
function PresentStep({
  title,
  instruction,
  example,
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
      <p className="present-step__instruction">{instruction}</p>

      {example && (
        <p className="present-step__example">
          <span className="present-step__example-label">Por ejemplo:</span>{' '}
          {example}
        </p>
      )}

      {children}
    </article>
  )
}

export default PresentStep
