import { useState, useCallback } from 'react'

export function useMetronomeState() {
  const [bpm, setBpm] = useState(120)
  const [isPlaying, setIsPlaying] = useState(false)

  const toggle = useCallback(() => setIsPlaying(p => !p), [])

  return {
    bpm,
    setBpm,
    isPlaying,
    toggle
  }
}
