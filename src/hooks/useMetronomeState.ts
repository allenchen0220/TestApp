import { useReducer } from 'react'

export type MetronomeState = {
  bpm: number
  isPlaying: boolean
  timeSignature: 3 | 4
  currentBeat: number
}

type Action =
  | { type: 'play' }
  | { type: 'pause' }
  | { type: 'setBpm'; payload: number }
  | { type: 'setTimeSignature'; payload: 3 | 4 }
  | { type: 'setBeat'; payload: number }

function reducer(state: MetronomeState, action: Action): MetronomeState {
  switch (action.type) {
    case 'play':
      return { ...state, isPlaying: true }
    case 'pause':
      return { ...state, isPlaying: false }
    case 'setBpm':
      return { ...state, bpm: action.payload }
    case 'setTimeSignature':
      return { ...state, timeSignature: action.payload }
    case 'setBeat':
      return { ...state, currentBeat: action.payload }
    default:
      return state
  }
}

const initialState: MetronomeState = {
  bpm: 120,
  isPlaying: false,
  timeSignature: 4,
  currentBeat: 0
}

export function useMetronomeState() {
  return useReducer(reducer, initialState)
}
