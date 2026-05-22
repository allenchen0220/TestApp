import React, { useState } from 'react'

export default function TimeSignatureToggle() {
  const [ts, setTs] = useState(4)

  return (
    <div className="flex items-center gap-2">
      <label className="text-sm">Time Sig</label>
      <select value={ts} onChange={(e) => setTs(Number(e.target.value))}>
        <option value={2}>2/4</option>
        <option value={3}>3/4</option>
        <option value={4}>4/4</option>
        <option value={6}>6/8</option>
      </select>
    </div>
  )
}
