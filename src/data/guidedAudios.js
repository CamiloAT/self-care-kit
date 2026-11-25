import calmDownAudio from '../assets/audio/1-calm-down.m4a'
import makingSpaceAudio from '../assets/audio/2-making-space.m4a'
import ambientMusic from '../assets/audio/ambient-music.mp3'
import { parseTranscript } from '../utils/parseTranscript.js'

/**
 * Guided audios of the kit.
 *
 * All guided audios live in this file, whatever their section. Each entry
 * is a full audio page: title, intro, audio file, transcript and closing
 * message. `section` tells the page that lists audios where it belongs.
 *
 * Every guided audio plays over the same ambient music, kept at a very low
 * volume under the voice. An entry can point at another track with `ambient`,
 * or set `ambient: null` to leave it without music.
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
[00:00:5] Te doy la bienvenida a este espacio de pausa y cuidado.
[00:06:9] Durante los próximos minutos, te invito a dejar de lado
[00:11:9] por un momento tus preocupaciones y responsabilidades
[00:15:8] para conectar contigo y con tu cuerpo.
[00:19:9] Busca una posición cómoda.
[00:23:0] Permite que tu cuerpo descanse y, si lo deseas,
[00:27:2] cierra suavemente los ojos.
[00:32:7] Regálate este momento.
[00:35:2] No tienes que hacer nada más que respirar,
[00:38:4] escuchar y permitirte relajarte.
[00:46:4] Comencemos llevando nuestra atención hacia los pies.
[00:50:4] Inhala profundamente y tensiona suavemente los dedos,
[00:56:2] como si quisieras encogerlos.
[01:01:9] Mantén la tensión.
[01:06:6] Y ahora suelta lentamente mientras exhalas.
[01:17:9] Continúa con las piernas.
[01:20:8] Tensiona suavemente los muslos y las pantorrillas.
[01:29:7] Tensiona.
[01:33:5] Y ahora libera.
[01:35:7] Permite que tus piernas descansen
[01:38:4] y reconoce la sensación de haberlas soltado.
[01:46:5] Lleva ahora tu atención hacia la cadera y el abdomen.
[01:51:5] Mientras inhalas, contrae suavemente
[01:55:1] los músculos de esta zona.
[02:02:4] Mantén.
[02:06:7] Y al exhalar, libera la tensión.
[02:13:9] Permite que tu abdomen se relaje.
[02:17:7] No necesitas controlar tu respiración.
[02:22:1] Simplemente deja que fluya de manera natural.
[02:28:9] Ahora dirige tu atención hacia las manos.
[02:32:9] Cierra suavemente los puños.
[02:36:2] Siente la tensión y mantén unos segundos.
[02:45:2] Y ahora suelta.
[02:47:7] Deja que tus manos descansen.
[02:53:5] Continúa con los brazos.
[02:56:6] Tensiona suavemente sus músculos.
[03:02:2] Mantén la tensión.
[03:08:0] Y ahora, libera.
[03:12:3] Continúa elevando ligeramente los hombros.
[03:17:1] Acercándolos lo más posible hacia tus orejas.
[03:24:4] Mantén.
[03:29:4] Y ahora, al exhalar,
[03:31:6] déjalos caer.
[03:33:8] Suelta el peso que llevas sobre ellos.
[03:43:9] Ahora, concéntrate en el cuello.
[03:49:9] Sin realizar movimientos bruscos,
[03:53:8] tensiona suavemente esta zona.
[03:58:8] Tensiona.
[04:01:5] Y relaja.
[04:04:5] Continuando con tu rostro.
[04:07:5] Aprieta suavemente los ojos.
[04:10:5] Frunce un poco el entrecejo.
[04:17:5] Y ahora, relaja.
[04:20:9] Suelta la mandíbula, las mejillas y la frente.
[04:28:3] Permite que todo tu rostro descanse.
[04:35:5] Ahora que hemos recorrido nuestro cuerpo,
[04:39:1] realiza una inhalación profunda.
[04:44:3] Mantén.
[04:48:2] Y exhala lentamente.
[04:55:1] Lleva tu atención nuevamente desde los pies hasta la cabeza.
[05:00:4] Reconoce cómo se siente tu cuerpo
[05:04:4] después de liberar la tensión.
[05:10:4] Recuerda que cuidarte también implica reconocer
[05:15:4] cuándo necesitas detenerte, descansar
[05:19:4] y darte un momento para ti.
[05:26:3] Gracias por regalarte este espacio.
[05:29:1] Cuando estés listo, comienza a mover suavemente
[05:33:8] tus manos, tus pies
[05:37:1] y, por último, abre tus ojos.
[05:43:7] Espero que continúes tu día recordando
[05:47:0] que tu bienestar también merece un lugar importante.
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
[00:00:5] Hay situaciones personales, familiares,
[00:05:5] sociales o laborales que pueden quedarse
[00:09:0] en nuestros pensamientos y emociones,
[00:12:7] incluso después de que han terminado.
[00:17:0] Este espacio es una invitación a hacer una pausa,
[00:21:7] reconocer lo que estás sintiendo
[00:25:0] y darte un momento para atenderte.
[00:29:4] Busca una posición cómoda.
[00:32:1] Puedes cerrar los ojos si así lo deseas.
[00:36:3] Recuerda que no necesitas olvidar lo ocurrido
[00:40:8] ni dejar de sentir.
[00:42:9] Solo vamos a permitirnos reconocer
[00:45:9] aquello que nos ha afectado.
[00:51:5] Ahora imagina que frente a ti hay una silla vacía.
[00:56:2] En ella puedes representar simbólicamente
[01:00:9] una situación, una preocupación o una emoción
[01:05:5] que haya estado ocupando tus pensamientos.
[01:11:0] No necesitas elegir un recuerdo doloroso
[01:15:1] ni profundizar en algo que te haga sentir incómodo.
[01:19:8] Puedes trabajar con una situación cotidiana
[01:22:7] que simplemente quieras expresar.
[01:30:1] Pregúntate: ¿qué fue lo que me afectó?
[01:35:2] ¿Qué sentí en ese momento?
[01:44:8] ¿Hay algo que quisiera expresar
[01:47:7] y que quizás he guardado para mí?
[01:53:5] Si lo deseas, imagina que puedes decir
[01:57:2] aquello que no dijiste,
[02:00:0] expresar lo que te molestó,
[02:03:5] lo que necesitabas
[02:06:7] o lo que te hubiera gustado que fuera diferente.
[02:14:3] No busques las palabras perfectas.
[02:17:6] Tampoco necesitas encontrar una solución ahora.
[02:21:8] Permítete reconocer lo que está presente en ti.
[02:34:5] Ahora imagina que esa silla se encuentra
[02:37:9] un poco más lejos.
[02:41:3] Reconoce que lo ocurrido forma parte de una experiencia,
[02:46:0] pero que en este momento puedes tomar distancia
[02:49:6] y volver a ti.
[02:54:9] Lleva tu atención a la respiración.
[02:59:1] Siente tus pies apoyados en el suelo
[03:06:4] y observa algún objeto que se encuentre cerca.
[03:15:4] Y pregúntate:
[03:17:7] ¿qué necesito ahora para sentirme un poco mejor?
[03:23:2] Tal vez descansar,
[03:26:5] conversar con alguien,
[03:29:4] establecer un límite
[03:32:6] o pedir acompañamiento.
[03:37:4] Recuerda que no tienes que resolverlo todo
[03:40:3] por tu cuenta.
[03:42:9] Reconocer lo que te afecta y buscar apoyo
[03:46:8] también son formas de cuidarte.
[03:54:5] Tómate unos minutos para respirar tranquilamente.
[04:01:2] Date permiso de sentir, de expresarte
[04:05:7] y de avanzar a tu propio ritmo.
[04:15:5] Cuando estés listo, puedes abrir los ojos.
[04:24:5] Gracias por regalarte este momento de cuidado.
`,
  },
]

/**
 * Audios with their transcript already parsed into segments.
 *
 * The ambient track is the default for every guided audio; the player loops
 * it under the voice and keeps it locked to the narration.
 */
export const guidedAudios = guidedAudioSources.map((audio) => ({
  ...audio,
  ambient: audio.ambient === undefined ? ambientMusic : audio.ambient,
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
