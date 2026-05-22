import React from 'react'
import { useMetronomeState } from '../hooks/useMetronomeState'
import Button from './ui/Button'

export default function PlayButton() {
  const { isPlaying, toggle } = useMetronomeState()

  return (
    <Button onClick={toggle} className="btn">
      {isPlaying ? 'Stop' : 'Play'}
    </Button>
  )
}
