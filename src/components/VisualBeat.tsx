import React from 'react'

export default function VisualBeat({ active = false }: { active?: boolean }) {
  return (
    <div className={"w-6 h-6 rounded-full " + (active ? 'bg-sky-500' : 'bg-gray-300')}></div>
  )
}
