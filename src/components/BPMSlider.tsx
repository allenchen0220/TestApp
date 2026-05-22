import React from 'react'

type Props = {
  bpm: number
  onChange: (value: number) => void
}

export default function BPMSlider({ bpm, onChange }: Props) {
  return (
    <div className="flex items-center gap-4">
      <label className="text-sm font-medium">BPM</label>
      <input
        type="range"
        min={30}
        max={240}
        value={bpm}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
      />
      <div className="w-14 text-right font-semibold">{bpm}</div>
    </div>
  )
}
