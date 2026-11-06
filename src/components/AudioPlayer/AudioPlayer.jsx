import { useRef, useState } from 'react'
import { formatTime } from '../../utils/formatTime.js'
import AudioTranscript from '../AudioTranscript/AudioTranscript.jsx'
import './AudioPlayer.css'

/** Play triangle drawn with the same ink as the rest of the player. */
function PlayIcon() {
  return (
    <svg className="audio-player__icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5.4v13.2L18.2 12 8 5.4Z" />
    </svg>
  )
}

/** Pause bars. */
function PauseIcon() {
  return (
    <svg className="audio-player__icon" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="7" y="5.4" width="3.6" height="13.2" />
      <rect x="13.4" y="5.4" width="3.6" height="13.2" />
    </svg>
  )
}

/** Small handwritten label under the progress line. */
function getStateLabel(isPlaying, hasEnded, currentTime) {
  if (isPlaying) return 'Sonando…'
  if (hasEnded) return 'Fin del audio'
  if (currentTime > 0) return 'En pausa'
  return 'Listo'
}

/**
 * Notebook-styled audio player with a synced transcript.
 *
 * The native `<audio>` element is hidden; the custom controls drive it.
 * `segments` comes from `data/guidedAudios.js`, where each segment has a
 * time mark and the text spoken from that moment on.
 *
 * @param {{
 *   src: string,
 *   segments?: { time: number, text: string }[],
 *   onStart?: () => void,
 *   onEnded?: () => void
 * }} props
 *   - `src`: audio file URL.
 *   - `segments`: marked transcript.
 *   - `onStart`: fired when playback starts (used to hide the closing note).
 *   - `onEnded`: fired when the audio reaches the end.
 */
function AudioPlayer({ src, segments = [], onStart, onEnded }) {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [hasEnded, setHasEnded] = useState(false)

  const togglePlayback = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        await audio.play()
      } catch {
        setIsPlaying(false)
      }
    } else {
      audio.pause()
    }
  }

  const seekTo = (time) => {
    const audio = audioRef.current
    if (!audio) return

    const wasEnded = audio.ended
    audio.currentTime = time
    setCurrentTime(time)

    // Coming back from the end: hide the closing note again.
    if (wasEnded) {
      setHasEnded(false)
      onStart?.()
    }
  }

  const handleTimeUpdate = () => {
    const audio = audioRef.current
    if (audio) setCurrentTime(audio.currentTime)
  }

  const handleLoadedMetadata = () => {
    const audio = audioRef.current
    if (audio && Number.isFinite(audio.duration)) setDuration(audio.duration)
  }

  const handlePlay = () => {
    setIsPlaying(true)
    setHasEnded(false)
    onStart?.()
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  const stateLabel = getStateLabel(isPlaying, hasEnded, currentTime)

  return (
    <div className="audio-player">
      <audio
        ref={audioRef}
        className="audio-player__audio"
        src={src}
        preload="metadata"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onDurationChange={handleLoadedMetadata}
        onPlay={handlePlay}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false)
          setHasEnded(true)
          onEnded?.()
        }}
      />

      <div className="audio-player__controls">
        <button
          type="button"
          className="audio-player__toggle"
          onClick={togglePlayback}
          aria-label={isPlaying ? 'Pausar audio' : 'Reproducir audio'}
        >
          {isPlaying ? <PauseIcon /> : <PlayIcon />}
        </button>

        <div className="audio-player__track-area">
          <input
            className="audio-player__seek"
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={currentTime}
            onChange={(event) => seekTo(Number(event.target.value))}
            style={{ '--progress': `${progress}%` }}
            aria-label="Progreso del audio"
          />

          <div className="audio-player__meta">
            <span
              className="audio-player__state handwritten"
              aria-hidden="true"
            >
              {stateLabel}
            </span>
            <span className="audio-player__time">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>
        </div>
      </div>

      <AudioTranscript
        segments={segments}
        currentTime={currentTime}
        onSeek={seekTo}
      />
    </div>
  )
}

export default AudioPlayer
