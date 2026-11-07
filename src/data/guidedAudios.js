import calmDownAudio from '../assets/audio/1-calm-down.mp3'

/**
 * Guided audios of the "Escucha y respira" section.
 *
 * Each entry is a full audio page: title, intro, audio file, transcript
 * and closing message. The first entry is the default for
 * `/calm-down/listen-and-breathe`; the rest are reached through
 * `/calm-down/listen-and-breathe/<slug>`.
 *
 * TO ADD A NEW AUDIO
 * ------------------
 * 1. Copy the file to `src/assets/audio/` and import it at the top.
 * 2. Add an entry with a unique `slug` and its own copy.
 * 3. Write the transcript with time marks in the form `[mm:ss:d]`.
 *
 * TRANSCRIPT MARKS
 * ----------------
 * A mark starts a new segment:
 *
 *   [mm:ss:d] Text spoken from that moment on.
 *
 * - `mm` minutes, `ss` seconds, `d` tenths of a second.
 * - Example: `[01:12:4]` is 1 minute, 12 seconds and 4 tenths.
 * - `[mm:ss]` and `[ss]` are also accepted, but the three-part form
 *   gives the most control.
 * - A line without a mark continues the previous segment.
 * - Keep the marks in ascending time order.
 */
const guidedAudioSources = [
  {
    slug: 'initial-pause',
    title: 'Escucha y respira',
    subtitle: 'Audio guiado',
    src: calmDownAudio,
    intro: {
      question: '¿Sientes que necesitas detenerte un momento?',
      body: 'Busca una posición cómoda, suelta un poco los hombros y regálate unos minutos. No necesitas hacer nada perfecto ni resolver lo que está pasando ahora mismo.',
    },
    closing: {
      title: 'Gracias por regalarte este momento.',
      body: 'No tienes que sentirte completamente bien para reconocer que necesitabas una pausa. Escúchate y decide qué necesitas ahora.',
    },
    transcript: `
[00:00:0] Esta es una prueba
[00:02:1] para ver cómo se harán los subtítulos
[00:05:0] para la web de la Comisaría.
[00:07:5] Entonces, para ver cómo sería
[00:10:4] como el tema de la transcripción.
`,
  },
]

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
 * Parses the marked text into the segments used by the player.
 *
 * @param {string} source
 * @returns {{ time: number, text: string }[]}
 */
function parseTranscript(source = '') {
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

/**
 * Audios with their transcript already parsed into segments.
 */
export const guidedAudios = guidedAudioSources.map((audio) => ({
  ...audio,
  segments: parseTranscript(audio.transcript),
}))

/**
 * Returns the audio matching `slug`, falling back to the first one when
 * the slug is missing or unknown.
 *
 * @param {string | undefined} slug
 */
export function getGuidedAudio(slug) {
  if (!slug) return guidedAudios[0]
  return guidedAudios.find((audio) => audio.slug === slug) ?? guidedAudios[0]
}
