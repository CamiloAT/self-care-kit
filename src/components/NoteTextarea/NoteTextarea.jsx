import './NoteTextarea.css'

/**
 * Notebook-style text area for open answers.
 * The label sits like a handwritten note, and the field keeps the ruled
 * paper look so long answers remain easy to read.
 *
 * @param {{
 *   id: string,
 *   label: string,
 *   value: string,
 *   onChange: (event: import('react').ChangeEvent<HTMLTextAreaElement>) => void,
 *   placeholder?: string,
 *   rows?: number
 * }} props
 *   - `id`: links the label with the text area.
 *   - `label`: question or prompt shown above the field.
 *   - `value` / `onChange`: controlled text.
 *   - `placeholder`: short example of what to write.
 *   - `rows`: initial height.
 */
function NoteTextarea({
  id,
  label,
  value,
  onChange,
  placeholder = '',
  rows = 4,
}) {
  return (
    <div className="note-textarea">
      <label className="note-textarea__label handwritten" htmlFor={id}>
        {label}
      </label>

      <textarea
        id={id}
        className="note-textarea__field"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
      />
    </div>
  )
}

export default NoteTextarea
