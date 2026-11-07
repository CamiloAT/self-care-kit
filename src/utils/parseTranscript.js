/**
 * Parses the time marks used by the guided-audio transcripts.
 *
 * A mark starts a new segment:
 *
 *   [mm:ss:d] Text spoken from that moment on.
 *
 * - `mm` minutes, `ss` seconds, `d` tenths of a second.
 * - Example: `[01:12:4]` is 1 minute, 12 seconds and 4 tenths.
 * - `[mm:ss]` and `[ss]` are also accepted.
 * - A line without a mark continues the previous segment.
 * - Keep the marks in ascending time order.
 */

// Accepts [mm:ss:d], [mm:ss] and [ss].
const TIME_MARK = /^\[(\d{1,3}(?::\d{1,2})?(?::\d)?)\]\s*/

/**
 * Turns a time mark into seconds. The third part is tenths of a second.
 *
 * @param {string} mark
 * @returns {number}
 */
function toSeconds(mark) {
  const parts = mark.split(':').map(Number)

  if (parts.length === 3) {
    const [minutes, seconds, tenths] = parts
    return minutes * 60 + seconds + tenths / 10
  }

  if (parts.length === 2) {
    const [minutes, seconds] = parts
    return minutes * 60 + seconds
  }

  return parts[0]
}

/**
 * Parses the marked text into the segments used by the audio player.
 *
 * @param {string} source
 * @returns {{ time: number, text: string }[]}
 */
export function parseTranscript(source = '') {
  const segments = []

  source.split('\n').forEach((rawLine) => {
    const line = rawLine.trim()
    if (!line) return

    const mark = line.match(TIME_MARK)

    if (mark) {
      segments.push({
        time: toSeconds(mark[1]),
        text: line.slice(mark[0].length).trim(),
      })
      return
    }

    // No mark: the line continues the previous segment.
    const previous = segments[segments.length - 1]
    if (previous) previous.text = `${previous.text} ${line}`.trim()
  })

  return segments
    .filter((segment) => segment.text)
    .sort((first, second) => first.time - second.time)
}
