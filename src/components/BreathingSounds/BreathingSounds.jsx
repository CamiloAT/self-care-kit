import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

/*
 * Import the pieces directly instead of the `tone` index.
 *
 * The index creates its AudioContext as soon as the module is evaluated,
 * before the visitor has interacted with the page. Browsers then leave it
 * suspended and log the autoplay warning. These submodules only create the
 * context when `getContext()` is called from the start button.
 */
import { Filter } from 'tone/build/esm/component/filter/Filter.js'
import { Limiter } from 'tone/build/esm/component/dynamics/Limiter.js'
import { Volume } from 'tone/build/esm/component/channel/Volume.js'
import { Synth } from 'tone/build/esm/instrument/Synth.js'
import {
  getContext,
  start as startTone,
} from 'tone/build/esm/core/Global.js'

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

/**
 * Minimum gap between two scheduled cues, in seconds.
 *
 * `AudioContext.currentTime` only advances once per render quantum, so two
 * cues triggered within the same quantum get the exact same time. Tone
 * rejects a synth restart when the new start time is not strictly greater
 * than the previous one (the "Start time must be strictly greater than
 * previous start time" error), so every cue is nudged just past the last.
 */
const MIN_CUE_GAP = 0.001

const BreathingSounds = forwardRef(function BreathingSounds(
  { muted = false },
  ref
) {
  const nodesRef = useRef(null)
  const lastStartRef = useRef(0)
  const lastCueRef = useRef(0)
  const mutedRef = useRef(muted)
  const readyRef = useRef(false)

  // Keep the latest mute state and apply it to the graph when it exists.
  useEffect(() => {
    mutedRef.current = muted

    if (nodesRef.current) {
      nodesRef.current.volume.mute = muted
    }
  }, [muted])

  // Dispose the audio graph when leaving the exercise page.
  useEffect(() => {
    return () => {
      const nodes = nodesRef.current
      if (!nodes) return

      nodes.body.dispose()
      nodes.partial.dispose()
      nodes.filter.dispose()
      nodes.limiter.dispose()
      nodes.volume.dispose()

      nodesRef.current = null
      readyRef.current = false
    }
  }, [])

  useImperativeHandle(ref, () => {
    /**
     * Create the Tone.js graph on the first click.
     *
     * Building the synths on mount calls `getContext()`, which creates an
     * AudioContext before any user gesture. Browsers then leave it suspended
     * and log the autoplay warning, so the graph is delayed until the person
     * presses "Iniciar".
     */
    const buildGraph = () => {
      if (nodesRef.current) return nodesRef.current

      // `getContext()` creates the AudioContext. This must happen inside the
      // click handler so the browser treats it as a user gesture.
      const context = getContext()
      context.lookAhead = 0.02

      const limiter = new Limiter(-1)

      // Master output for the mute toggle. The cues keep playing silently
      // when it is muted, so unmuting never shifts their timing.
      const volume = new Volume(0)
      volume.mute = mutedRef.current
      limiter.connect(volume)
      volume.toDestination()

      // Low-pass filter with low Q to avoid guitar-like harmonic resonance
      const filter = new Filter({
        type: 'lowpass',
        frequency: 1800,
        Q: 1.0,
      }).connect(limiter)

      // Primary woodblock body: ultra-fast attack and zero sustain for a
      // dry click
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

      nodesRef.current = { body, partial, filter, limiter, volume }
      return nodesRef.current
    }

    const play = (name) => {
      const nodes = nodesRef.current
      if (!nodes || !readyRef.current) return

      const { body, partial, filter } = nodes
      const { startFreq, endFreq, duration, partial: hasPartial } = CUES[name]
      const context = getContext()

      // Keep cue times strictly increasing, even when two of them land in the
      // same audio render quantum (for example a restart and the first frame).
      const now = Math.max(context.now(), lastCueRef.current + MIN_CUE_GAP)
      lastCueRef.current = now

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

      try {
        trigger(body, 1)
        if (hasPartial) {
          trigger(partial, 1.48) // Non-integer multiplier for a wooden transient
        }
      } catch {
        // A refused cue must never reach React: finish the session in silence.
        readyRef.current = false
      }
    }

    return {
      start: async () => {
        // A very fast double click can schedule two starts at almost the same
        // time, which reads as a doubled hit. Keep only the first one.
        const nowMs = performance.now()
        if (nowMs - lastStartRef.current < START_DEDUPE_MS) return
        lastStartRef.current = nowMs

        try {
          // Runs synchronously inside the click, while the browser still
          // sees the user gesture.
          buildGraph()
          await startTone()

          // If the browser keeps the context suspended, let the exercise run
          // silently instead of scheduling cues against a frozen clock.
          readyRef.current = getContext().state === 'running'

          if (readyRef.current) play('start')
        } catch {
          readyRef.current = false
        }
      },
      tick: () => play('tick'),
      corner: () => play('corner'),
    }
  }, [])

  return null
})

export default BreathingSounds
