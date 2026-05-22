import React from 'react'

type Props = {
  beat: number
  timeSignature: number
  accent: boolean
}

export default function VisualBeat({ beat, timeSignature, accent }: Props) {
  return (
    <div className="space-y-2">
      <div className="flex gap-3">
        {Array.from({ length: timeSignature }).map((_, index) => (
          <div
            key={index}
            className={`h-4 w-4 rounded-full ${index === beat ? accent ? 'bg-sky-600' : 'bg-sky-400' : 'bg-slate-200'}`}
          />
        ))}
      </div>
      <p className="text-sm text-slate-500">Current beat: {beat + 1} / {timeSignature}</p>
    </div>
  )
}
