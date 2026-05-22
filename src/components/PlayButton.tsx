import React from 'react'
import Button from './ui/Button'

type Props = {
  isPlaying: boolean
  onToggle: () => void
}

export default function PlayButton({ isPlaying, onToggle }: Props) {
  return (
    <Button onClick={onToggle} className="rounded-full bg-sky-600 px-6 py-3 text-white hover:bg-sky-700">
      {isPlaying ? 'Stop' : 'Play'}
    </Button>
  )
}
