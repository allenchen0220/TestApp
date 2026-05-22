import React from 'react'

type Props = {
  value: 3 | 4
  onChange: (value: 3 | 4) => void
}

export default function TimeSignatureToggle({ value, onChange }: Props) {
  return (
    <div className="flex items-center gap-3">
      <label className="text-sm font-medium">Time signature</label>
      <div className="flex gap-2">
        {[3, 4].map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option as 3 | 4)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${value === option ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700'}`}
          >
            {option}/4
          </button>
        ))}
      </div>
    </div>
  )
}
