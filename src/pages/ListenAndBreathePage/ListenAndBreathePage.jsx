import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import AudioPlayer from '../../components/AudioPlayer/AudioPlayer.jsx'
import IndexTab from '../../components/IndexTab/IndexTab.jsx'
import PageTrail from '../../components/PageTrail/PageTrail.jsx'
import ReturnLink from '../../components/ReturnLink/ReturnLink.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import { getGuidedAudio, guidedAudios } from '../../data/guidedAudios.js'
import { calmDownExerciseTrail } from '../../data/pageTrails.js'
import './ListenAndBreathePage.css'

/**
 * Route entry: picks the guided audio from the URL.
 * The key remounts the content when the audio changes, so the player and
 * the closing note always start from zero.
 */
function ListenAndBreathePage() {
  const { audioSlug } = useParams()
  const audio = getGuidedAudio(audioSlug, 'calm-down')

  return <GuidedAudio key={audio.slug} audio={audio} />
}

/**
 * One guided audio: title and intro, player with transcript, and the
 * closing note that appears when the audio ends.
 *
 * @param {{ audio: object }} props
 */
function GuidedAudio({ audio }) {
  const [finished, setFinished] = useState(false)
  const closingRef = useRef(null)

  // When the audio ends, bring the closing note into view smoothly.
  useEffect(() => {
    if (!finished) return

    const closing = closingRef.current
    if (!closing) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    closing.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'center',
    })
  }, [finished])

  const otherAudios = guidedAudios.filter(
    (item) => item.section === 'calm-down' && item.slug !== audio.slug,
  )

  return (
    <main className="notebook-container">
      {/* Title and intro */}
      <StickyNote className="listen-hero-note" tape="green" fold="right">
        <PageTrail items={calmDownExerciseTrail} />

        <span className="listen-hero-note__subtitle handwritten">
          {audio.subtitle}
        </span>

        <h1 className="page-title handwritten">{audio.title}</h1>

        <p className="listen-hero-note__question handwritten">
          {audio.intro.question}
        </p>

        <p className="page-text">{audio.intro.body}</p>
      </StickyNote>

      {/* Player, synced transcript and the rest of the audio library */}
      <StickyNote className="listen-player-note" tape="yellow" fold="left">
        <p className="listen-player-note__prompt handwritten">
          Cuando quieras, dale play.
        </p>

        <AudioPlayer
          src={audio.src}
          ambientSrc={audio.ambient}
          segments={audio.segments}
          onStart={() => setFinished(false)}
          onEnded={() => setFinished(true)}
        />

        {otherAudios.length > 0 && (
          <div className="listen-more">
            <h2 className="section-title handwritten">Más audios</h2>

            <div className="listen-more-list">
              {otherAudios.map((item) => (
                <IndexTab
                  key={item.slug}
                  to={`/calm-down/listen-and-breathe/${item.slug}`}
                  color="#7fbf9c"
                  dark="#5f7d5a"
                  description={item.subtitle}
                >
                  {item.title}
                </IndexTab>
              ))}
            </div>
          </div>
        )}
      </StickyNote>

      {/* Closing note, revealed when the audio ends */}
      {finished && (
        <div
          className="listen-closing"
          ref={closingRef}
          role="status"
          aria-live="polite"
        >
          <StickyNote
            className="listen-closing-note"
            tape="orange"
            fold="right"
          >
            <h2 className="section-title handwritten">
              {audio.closing.title}
            </h2>
            <p className="page-text">{audio.closing.body}</p>

            <ReturnLink to="/calm-down">
              Volver a necesito calmarme
            </ReturnLink>
          </StickyNote>
        </div>
      )}
    </main>
  )
}

export default ListenAndBreathePage
