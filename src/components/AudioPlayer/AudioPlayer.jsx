import { useEffect, useRef, useState } from 'react'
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

// The ambient music sits far below the voice: it should be felt, not heard.
const AMBIENT_VOLUME = 0.1

// How far (in seconds) the music may drift from the narration before it is
// pulled back in line.
const AMBIENT_MAX_DRIFT = 0.4

/**
 * Notebook-styled audio player with a synced transcript.
 *
 * The native `<audio>` element is hidden; the custom controls drive it.
 * `segments` comes from `data/guidedAudios.js`, where each segment has a
 * time mark and the text spoken from that moment on.
 *
 * When `ambientSrc` is given, a second, looping track plays under the voice
 * at a very low volume. It follows the same play, pause and seek gestures,
 * and drifts back to the narrated moment whenever the two part ways.
 *
 * @param {{
 *   src: string,
 *   ambientSrc?: string | null,
 *   segments?: { time: number, text: string }[],
 *   onStart?: () => void,
 *   onEnded?: () => void
 * }} props
 *   - `src`: audio file URL.
 *   - `ambientSrc`: optional background music URL.
 *   - `segments`: marked transcript.
 *   - `onStart`: fired when playback starts (used to hide the closing note).
 *   - `onEnded`: fired when the audio reaches the end.
 */
function AudioPlayer({ src, ambientSrc, segments = [], onStart, onEnded }) {
  const audioRef = useRef(null)
  const ambientRef = useRef(null)
  const audioContextRef = useRef(null)
  const ambientGainRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [hasEnded, setHasEnded] = useState(false)

  // Release the audio graph when the page goes away.
  useEffect(
    () => () => {
      audioContextRef.current?.close().catch(() => {})
    },
    [],
  )

  /**
   * Position the music should be at for a given moment of the narration.
   * The track loops, so the narrated time is wrapped into its length.
   */
  const ambientTimeFor = (time) => {
    const music = ambientRef.current
    const length =
      music && Number.isFinite(music.duration) ? music.duration : 0
    return length > 0 ? time % length : time
  }

  const syncAmbient = (time) => {
    const music = ambientRef.current
    if (!music) return

    try {
      music.currentTime = ambientTimeFor(time)
    } catch {
      // The file may not be readable yet; the metadata handler syncs again.
    }
  }

  /**
   * Volume of `<audio>` is ignored on iOS, so the music is routed through a
   * gain node: that keeps it truly low on every browser. Returns the gain
   * when the graph is ready, or `null` to fall back to `music.volume`.
   */
  const ensureAmbientGain = () => {
    if (ambientGainRef.current) return ambientGainRef.current

    const music = ambientRef.current
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext
    if (!music || !AudioContextClass) return null

    try {
      const context = new AudioContextClass()
      const source = context.createMediaElementSource(music)
      const gain = context.createGain()

      gain.gain.value = AMBIENT_VOLUME
      source.connect(gain)
      gain.connect(context.destination)

      audioContextRef.current = context
      ambientGainRef.current = gain
      return gain
    } catch {
      return null
    }
  }

  const playAmbient = () => {
    const music = ambientRef.current
    if (!music) return

    const gain = ensureAmbientGain()
    if (gain) {
      // The graph owns the output now: the element stays at full level and
      // the gain node lowers it.
      music.volume = 1
      audioContextRef.current?.resume().catch(() => {})
    } else {
      music.volume = AMBIENT_VOLUME
    }

    syncAmbient(audioRef.current?.currentTime ?? 0)
    // A blocked track is not an error: the voice still plays on its own.
    music.play().catch(() => {})
  }

  const pauseAmbient = () => {
    ambientRef.current?.pause()
  }

  const togglePlayback = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        // Start both in the same gesture, so the browser allows the music.
        playAmbient()
        await audio.play()
      } catch {
        setIsPlaying(false)
        pauseAmbient()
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
    // Rewinding the voice rewinds the music to the same narrated moment.
    syncAmbient(time)

    // Coming back from the end: hide the closing note again.
    if (wasEnded) {
      setHasEnded(false)
      onStart?.()
    }
  }

  const handleTimeUpdate = () => {
    const audio = audioRef.current
    if (!audio) return

    setCurrentTime(audio.currentTime)

    // Keep the music glued to the narration: buffering, a seek or a loop
    // can leave the two a fraction of a second apart.
    const music = ambientRef.current
    if (music && !music.paused) {
      const drift = Math.abs(
        music.currentTime - ambientTimeFor(audio.currentTime),
      )
      if (drift > AMBIENT_MAX_DRIFT) syncAmbient(audio.currentTime)
    }
  }

  const handleLoadedMetadata = () => {
    const audio = audioRef.current
    if (audio && Number.isFinite(audio.duration)) setDuration(audio.duration)
  }

  const handleAmbientMetadata = () => {
    // By now the track length is known, so the music can jump to the
    // narrated moment. Its level is set when playback starts.
    syncAmbient(audioRef.current?.currentTime ?? 0)
  }

  const handlePlay = () => {
    setIsPlaying(true)
    setHasEnded(false)
    onStart?.()
    playAmbient()
  }

  const handlePause = () => {
    setIsPlaying(false)
    pauseAmbient()
  }

  const handleEnded = () => {
    setIsPlaying(false)
    setHasEnded(true)
    pauseAmbient()
    onEnded?.()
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
        onPause={handlePause}
        onEnded={handleEnded}
      />

      {/* Background music: hidden, looping, and always under the voice */}
      {ambientSrc && (
        <audio
          ref={ambientRef}
          className="audio-player__audio"
          src={ambientSrc}
          preload="metadata"
          loop
          aria-hidden="true"
          tabIndex={-1}
          onLoadedMetadata={handleAmbientMetadata}
          onDurationChange={handleAmbientMetadata}
        />
      )}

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
