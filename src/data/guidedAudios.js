import calmDownAudio from '../assets/audio/1-calm-down.mp3'
import makingSpaceAudio from '../assets/audio/2-making-space.mp3'
import { parseTranscript } from '../utils/parseTranscript.js'

/**
 * Guided audios of the kit.
 *
 * All guided audios live in this file, whatever their section. Each entry
 * is a full audio page: title, intro, audio file, transcript and closing
 * message. `section` tells the page that lists audios where it belongs.
 *
 * TO ADD A NEW AUDIO
 * ------------------
 * 1. Copy the file to `src/assets/audio/` and import it at the top.
 * 2. Add an entry with a unique `slug`, its `section` and its own copy.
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
    section: 'calm-down',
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
  {
    slug: 'making-space',
    section: 'something-happened',
    title: 'Dar espacio a lo que me afectó',
    subtitle: 'Audio guiado',
    src: makingSpaceAudio,
    intro: {
      question: '¿Sientes que lo que pasó sigue ocupando tus pensamientos?',
      body: 'Hay situaciones personales, familiares, sociales o laborales que pueden quedarse en nuestros pensamientos y emociones incluso después de que han terminado. Este audio te invita a hacer una pausa, reconocer lo que estás sintiendo y recuperar la conexión con el presente.',
      hint: 'Busca una posición cómoda. No necesitas olvidar lo ocurrido ni dejar de sentir. Solo vamos a regalarnos unos minutos para atender cómo estás.',
    },
    closing: {
      title: 'Antes de continuar, pregúntate…',
      prompts: [
        {
          label: 'Reconozco',
          text: '¿Qué estoy sintiendo después de esta situación?',
        },
        {
          label: 'Identifico',
          text: '¿Qué pudo influir en cómo me siento?',
        },
        {
          label: 'Distingo',
          text: '¿Hay algo que pueda hacer o necesito aceptar que no depende de mí?',
        },
        {
          label: 'Me cuido',
          text: '¿Qué necesito en este momento: descanso, tranquilidad, espacio o compañía?',
        },
        {
          label: 'Busco apoyo',
          text: '¿Hay alguien con quien pueda conversar o a quien pueda acudir?',
        },
      ],
      body: 'No tienes que resolverlo todo ni cargar en soledad con aquello que te afecta. Reconocer lo que sientes y atender tus necesidades también es parte de cuidarte.',
    },
    // The current recording is a placeholder copy of the first audio, so
    // this is the same test transcript. Replace both when the final
    // recording arrives.
    transcript: `
[00:00:0] Esta es una prueba
[00:02:1] para ver cómo se harán los subtítulos
[00:05:0] para la web de la Comisaría.
[00:07:5] Entonces, para ver cómo sería
[00:10:4] como el tema de la transcripción.
`,
  },
]

/**
 * Audios with their transcript already parsed into segments.
 */
export const guidedAudios = guidedAudioSources.map((audio) => ({
  ...audio,
  segments: parseTranscript(audio.transcript),
}))

/**
 * Returns the audio matching `slug`, falling back to the first one of the
 * requested section when the slug is missing or unknown.
 *
 * @param {string | undefined} slug
 * @param {string} [section] Restricts the search to one section.
 */
export function getGuidedAudio(slug, section) {
  const pool = section
    ? guidedAudios.filter((audio) => audio.section === section)
    : guidedAudios

  if (!slug) return pool[0] ?? guidedAudios[0]
  return pool.find((audio) => audio.slug === slug) ?? pool[0] ?? guidedAudios[0]
}
