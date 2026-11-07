import './NoteButton.css'

/**
 * Notebook-styled action button used by the reflection forms.
 * The color follows the note's dark tone (`--note-dark`), so the same button
 * fits the different reflection notes without extra rules.
 *
 * @param {{
 *   variant?: 'primary' | 'secondary',
 *   disabled?: boolean,
 *   onClick?: () => void,
 *   type?: 'button' | 'submit',
 *   children?: import('react').ReactNode
 * }} props
 *   - `variant`: filled primary action or outlined secondary action.
 *   - `disabled`: blocks the action until the form is complete.
 */
function NoteButton({
  variant = 'secondary',
  disabled = false,
  onClick,
  type = 'button',
  children,
}) {
  const classes = ['note-button', `note-button--${variant}`].join(' ')

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export default NoteButton
