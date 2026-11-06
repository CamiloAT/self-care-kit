import './PresentStep.css'

/**
 * One step of the "Volver al presente" exercise.
 * It is a small note-like card with a checkbox to mark the step as done.
 * Extra content (like the need options of the last step) goes as children.
 *
 * @param {{
 *   title: string,
 *   instruction?: string,
 *   example?: string,
 *   question?: string,
 *   examples?: string[],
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
  instruction,
  example,
  question,
  examples,
  needPrompt,
  done = false,
  onChange,
  children,
}) {
  const hasPromptLayout = Boolean(
    question && Array.isArray(examples) && examples.length > 0,
  )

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

      {hasPromptLayout && <p className="present-step__question">{question}</p>}
      <h3 className="present-step__title handwritten">{title}</h3>

      {hasPromptLayout ? (
        <>
          <ul className="present-step__examples">
            {examples.map((exampleItem) => (
              <li key={exampleItem}>{exampleItem}</li>
            ))}
          </ul>

          {needPrompt && (
            <p className="present-step__need-prompt handwritten">{needPrompt}</p>
          )}
        </>
      ) : (
        <>
          {instruction && <p className="present-step__instruction">{instruction}</p>}

          {example && (
            <p className="present-step__example">
              <span className="present-step__example-label">Por ejemplo:</span>{' '}
              {example}
            </p>
          )}
        </>
      )}

      {children}
    </article>
  )
}

export default PresentStep
