/**
 * Formats a number of seconds as `mm:ss`.
 * Used by the audio controls and by the transcript time marks.
 *
 * @param {number} seconds
 * @returns {string}
 */
export function formatTime(seconds) {
  const safe = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0
  const minutes = Math.floor(safe / 60)
  const rest = safe % 60

  return `${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`
}
