import './styles/globals.css'
import { useState } from 'react'
import { useMetronomeState } from './hooks/useMetronomeState'
import BPMSlider from './components/BPMSlider'
import PlayButton from './components/PlayButton'
import TimeSignatureToggle from './components/TimeSignatureToggle'
import VisualBeat from './components/VisualBeat'
import { MetronomeEngine } from './audio/engine'

const engine = new MetronomeEngine()

function App() {
  const [state, dispatch] = useMetronomeState()
  const [beatIndex, setBeatIndex] = useState(0)
  const [accent, setAccent] = useState(false)

  const handlePlayToggle = async () => {
    if (state.isPlaying) {
      engine.stop()
      dispatch({ type: 'pause' })
      return
    }

    await engine.start(state.bpm, state.timeSignature, (nextBeat) => {
      dispatch({ type: 'setBeat', payload: nextBeat })
      setBeatIndex(nextBeat)
      setAccent(nextBeat === 0)
    })
    dispatch({ type: 'play' })
  }

  const handleBpmChange = (bpm: number) => {
    engine.setBpm(bpm)
    dispatch({ type: 'setBpm', payload: bpm })
  }

  const handleTimeSignatureChange = (timeSignature: 3 | 4) => {
    engine.setTimeSignature(timeSignature)
    dispatch({ type: 'setTimeSignature', payload: timeSignature })
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-3xl p-6">
        <h1 className="text-4xl font-semibold">Metronome Web</h1>
        <p className="mt-2 text-slate-600">
          精準節拍器，使用 AudioContext 排程，避免 setInterval 進行播放。
        </p>

        <section className="mt-8 space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
            <BPMSlider bpm={state.bpm} onChange={handleBpmChange} />
            <PlayButton isPlaying={state.isPlaying} onToggle={handlePlayToggle} />
          </div>

          <TimeSignatureToggle value={state.timeSignature} onChange={handleTimeSignatureChange} />

          <div className="mt-6">
            <VisualBeat beat={beatIndex} accent={accent} timeSignature={state.timeSignature} />
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
