import { useEffect, useRef } from 'react'
import { formatTime } from '../../utils/formatTime.js'
import './AudioTranscript.css'

/**
 * Transcript synced with the audio.
 *
 * Each segment highlights while the audio is between its time mark and
 * the next one, like subtitles. Clicking a line seeks to that moment.
 *
 * @param {{
 *   segments: { time: number, text: string }[],
 *   currentTime: number,
 *   onSeek: (time: number) => void
 * }} props
 *   - `segments`: marked transcript (see `data/guidedAudios.js`).
 *   - `currentTime`: audio position, in seconds.
 *   - `onSeek`: seeks the audio to a given second.
 */
function AudioTranscript({ segments, currentTime, onSeek }) {
  const listRef = useRef(null)
  const activeLineRef = useRef(null)

  const activeIndex = segments.reduce(
    (index, segment, segmentIndex) =>
      currentTime >= segment.time ? segmentIndex : index,
    -1,
  )

  // Keep the active line inside the transcript box. Scrolling the list
  // itself (instead of `scrollIntoView`) avoids moving the whole page.
  useEffect(() => {
    const list = listRef.current
    const line = activeLineRef.current
    if (!list || !line) return

    const listBox = list.getBoundingClientRect()
    const lineBox = line.getBoundingClientRect()
    const isAbove = lineBox.top < listBox.top
    const isBelow = lineBox.bottom > listBox.bottom
    if (!isAbove && !isBelow) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    list.scrollTo({
      top: list.scrollTop + (lineBox.top - listBox.top) - 8,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }, [activeIndex])

  return (
    <section className="audio-transcript" aria-label="Transcripción del audio">
      <h2 className="audio-transcript__title handwritten">Transcripción</h2>

      {segments.length === 0 ? (
        <p className="audio-transcript__hint">
          La transcripción estará disponible pronto.
        </p>
      ) : (
        <>
          <p className="audio-transcript__hint">
            Toca una línea para escuchar desde ese momento.
          </p>

          <ol className="audio-transcript__list" ref={listRef}>
            {segments.map((segment, index) => {
              const isActive = index === activeIndex

              return (
                <li key={`${segment.time}-${index}`}>
                  <button
                    ref={isActive ? activeLineRef : null}
                    type="button"
                    className={
                      isActive
                        ? 'audio-transcript__line is-active'
                        : 'audio-transcript__line'
                    }
                    onClick={() => onSeek(segment.time)}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    <span
                      className="audio-transcript__time"
                      aria-hidden="true"
                    >
                      {formatTime(segment.time)}
                    </span>
                    <span className="audio-transcript__text">
                      {segment.text}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </>
      )}
    </section>
  )
}

export default AudioTranscript
