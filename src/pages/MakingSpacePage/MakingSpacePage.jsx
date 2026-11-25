import { useEffect, useRef, useState } from 'react'
import AudioPlayer from '../../components/AudioPlayer/AudioPlayer.jsx'
import PageTrail from '../../components/PageTrail/PageTrail.jsx'
import ReturnLink from '../../components/ReturnLink/ReturnLink.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import { getGuidedAudio } from '../../data/guidedAudios.js'
import { somethingHappenedExerciseTrail } from '../../data/pageTrails.js'
import './MakingSpacePage.css'

const makingSpaceAudio = getGuidedAudio('making-space', 'something-happened')

/**
 * Third option of the "something happened" section: a guided audio that
 * helps make room for what is still present. It follows the same rhythm as
 * "Escucha y respira", with its own colors and a closing reflection list.
 */
function MakingSpacePage() {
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

  return (
    <main className="notebook-container">
      {/* Title and intro */}
      <StickyNote className="making-space-hero-note" tape="purple" fold="right">
        <PageTrail items={somethingHappenedExerciseTrail} />

        <span className="making-space-hero-note__subtitle handwritten">
          {makingSpaceAudio.subtitle}
        </span>

        <h1 className="page-title handwritten">{makingSpaceAudio.title}</h1>

        <p className="making-space-hero-note__question handwritten">
          {makingSpaceAudio.intro.question}
        </p>

        <p className="page-text">{makingSpaceAudio.intro.body}</p>
        <p className="page-text">{makingSpaceAudio.intro.hint}</p>
      </StickyNote>

      {/* Player and synced transcript */}
      <StickyNote className="making-space-player-note" tape="orange" fold="left">
        <p className="making-space-player-note__prompt handwritten">
          Cuando quieras, dale play.
        </p>

        <AudioPlayer
          src={makingSpaceAudio.src}
          ambientSrc={makingSpaceAudio.ambient}
          segments={makingSpaceAudio.segments}
          onStart={() => setFinished(false)}
          onEnded={() => setFinished(true)}
        />
      </StickyNote>

      {/* Closing reflection, revealed when the audio ends */}
      {finished && (
        <div
          className="making-space-closing"
          ref={closingRef}
          role="status"
          aria-live="polite"
        >
          <StickyNote
            className="making-space-closing-note"
            tape="green"
            fold="right"
          >
            <h2 className="section-title handwritten">
              {makingSpaceAudio.closing.title}
            </h2>

            <ul className="making-space-prompts">
              {makingSpaceAudio.closing.prompts.map((prompt) => (
                <li className="making-space-prompts__item" key={prompt.label}>
                  <span className="making-space-prompts__label handwritten">
                    {prompt.label}:
                  </span>{' '}
                  <span className="making-space-prompts__question">
                    {prompt.text}
                  </span>
                </li>
              ))}
            </ul>

            <p className="page-text">{makingSpaceAudio.closing.body}</p>

            <ReturnLink to="/something-happened">
              Volver a una situación me afectó
            </ReturnLink>
          </StickyNote>
        </div>
      )}
    </main>
  )
}

export default MakingSpacePage
