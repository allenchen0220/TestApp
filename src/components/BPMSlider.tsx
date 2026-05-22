import React from 'react'
import { useMetronomeState } from '../hooks/useMetronomeState'

export default function BPMSlider() {
  const { bpm, setBpm } = useMetronomeState()

  return (
    <div className="flex items-center gap-4">
      <label className="text-sm">BPM</label>
      <input
        type="range"
        min={30}
        max={240}
        value={bpm}
        onChange={(e) => setBpm(Number(e.target.value))}
      />
      <div className="w-12 text-right">{bpm}</div>
    </div>
  )
}
