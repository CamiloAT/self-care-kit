import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import {
  Filter,
  Limiter,
  Synth,
  Volume,
  getContext,
  now as getNow,
  start as startTone,
} from 'tone'

/**
 * Frequencies in the 600Hz - 1100Hz range with very tight pitch drops
 * to synthesize a dry woodblock / clave click.
 *
 * The opening cue uses a single voice: playing the body and the inharmonic
 * transient together at the very start reads as two hits, so the first
 * click stays clean. The regular tick and corner keep both voices.
 */
const CUES = {
  start: { startFreq: 880, endFreq: 600, duration: 0.08, partial: false },
  tick: { startFreq: 750, endFreq: 500, duration: 0.05, partial: true },
  corner: { startFreq: 1100, endFreq: 750, duration: 0.1, partial: true },
}

/** Pitch drop duration for the transient attack (12ms). */
const PITCH_DROP_SECONDS = 0.012

/** Ignore a repeated start triggered by the same click (ms). */
const START_DEDUPE_MS = 250

const BreathingSounds = forwardRef(function BreathingSounds(
  { muted = false },
  ref
) {
  const bodyRef = useRef(null)
  const partialRef = useRef(null)
  const filterRef = useRef(null)
  const volumeRef = useRef(null)
  const lastStartRef = useRef(0)

  useEffect(() => {
    // Schedule cues a hair in the future. Triggering exactly at
    // `currentTime` makes the transient land on the current render quantum,
    // so the 12ms pitch drop sometimes gets clipped and the click changes
    // timbre from one cue to the next. 20ms is imperceptible.
    getContext().lookAhead = 0.02

    const limiter = new Limiter(-1)

    // Master output for the mute toggle. The cues keep playing silently when
    // it is muted, so unmuting never shifts their timing.
    const volume = new Volume(0)
    limiter.connect(volume)
    volume.toDestination()

    // Low-pass filter with low Q to avoid guitar-like harmonic resonance
    const filter = new Filter({
      type: 'lowpass',
      frequency: 1800,
      Q: 1.0,
    }).connect(limiter)

    // Primary woodblock body: ultra-fast attack and zero sustain for a dry click
    const body = new Synth({
      oscillator: { type: 'sine' },
      envelope: {
        attack: 0.001,
        decay: 0.045,
        sustain: 0,
        release: 0.01,
      },
      volume: 2,
    }).connect(filter)

    // Inharmonic transient click to reinforce the stick impact
    const partial = new Synth({
      oscillator: { type: 'triangle' },
      envelope: {
        attack: 0.001,
        decay: 0.015,
        sustain: 0,
        release: 0.005,
      },
      volume: -4,
    }).connect(filter)

    bodyRef.current = body
    partialRef.current = partial
    filterRef.current = filter
    volumeRef.current = volume

    return () => {
      body.dispose()
      partial.dispose()
      filter.dispose()
      limiter.dispose()
      volume.dispose()

      bodyRef.current = null
      partialRef.current = null
      filterRef.current = null
      volumeRef.current = null
    }
  }, [])

  // Apply the mute toggle to the master output.
  useEffect(() => {
    if (volumeRef.current) {
      volumeRef.current.mute = muted
    }
  }, [muted])

  useImperativeHandle(ref, () => {
    const play = (name) => {
      const body = bodyRef.current
      const partial = partialRef.current
      const filter = filterRef.current
      if (!body || !partial || !filter) return

      const { startFreq, endFreq, duration, partial: hasPartial } = CUES[name]
      const now = getNow()

      // Reset static filter cutoff without long ramps to prevent tail decay
      filter.frequency.cancelScheduledValues(now)
      filter.frequency.setValueAtTime(1800, now)

      const trigger = (synth, ratio) => {
        // Drop any ramp left from the previous cue before the new attack.
        synth.frequency.cancelScheduledValues(now)
        // Trigger attack and schedule pitch drop
        synth.triggerAttack(startFreq * ratio, now, 1)
        synth.frequency.exponentialRampToValueAtTime(
          endFreq * ratio,
          now + PITCH_DROP_SECONDS
        )
        // Hard release to keep the sound dry and short
        synth.triggerRelease(now + duration)
      }

      trigger(body, 1)
      if (hasPartial) {
        trigger(partial, 1.48) // Non-integer multiplier for a wooden transient
      }
    }

    return {
      start: () => {
        // A very fast double click can schedule two starts at almost the same
        // time, which reads as a doubled hit. Keep only the first one.
        const nowMs = performance.now()
        if (nowMs - lastStartRef.current < START_DEDUPE_MS) return
        lastStartRef.current = nowMs

        startTone()
          .then(() => play('start'))
          .catch(() => {})
      },
      tick: () => play('tick'),
      corner: () => play('corner'),
    }
  }, [])

  return null
})

export default BreathingSounds