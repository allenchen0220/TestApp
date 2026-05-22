type TickCallback = (beatIndex: number) => void

export class MetronomeEngine {
  private audioContext: AudioContext | null = null
  private isRunning = false
  private bpm = 120
  private timeSignature: 3 | 4 = 4
  private nextTickTime = 0
  private currentBeat = 0
  private scheduleAheadTime = 0.1
  private lookaheadId: number | null = null
  private callback: TickCallback | null = null

  private async initAudioContext() {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      await this.audioContext.resume()
    }
    return this.audioContext
  }

  private secondsPerBeat() {
    return 60 / this.bpm
  }

  private scheduleTick(time: number, accent: boolean) {
    if (!this.audioContext) return
    const osc = this.audioContext.createOscillator()
    const gain = this.audioContext.createGain()
    osc.type = 'square'
    osc.frequency.value = accent ? 880 : 440
    gain.gain.value = accent ? 0.35 : 0.18
    gain.gain.setValueAtTime(0, time)
    gain.gain.linearRampToValueAtTime(accent ? 0.35 : 0.18, time + 0.002)
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.05)
    osc.connect(gain).connect(this.audioContext.destination)
    osc.start(time)
    osc.stop(time + 0.05)
  }

  private scheduleLoop = () => {
    if (!this.audioContext || !this.isRunning) return
    const currentTime = this.audioContext.currentTime
    while (this.nextTickTime < currentTime + this.scheduleAheadTime) {
      const isAccent = this.currentBeat === 0
      this.scheduleTick(this.nextTickTime, isAccent)
      if (this.callback) {
        const beatIndex = this.currentBeat
        setTimeout(() => this.callback?.(beatIndex), 0)
      }
      this.nextTickTime += this.secondsPerBeat()
      this.currentBeat = (this.currentBeat + 1) % this.timeSignature
    }
    this.lookaheadId = requestAnimationFrame(this.scheduleLoop)
  }

  async start(bpm: number, timeSignature: 3 | 4, callback: TickCallback) {
    this.bpm = bpm
    this.timeSignature = timeSignature
    this.callback = callback
    const audioContext = await this.initAudioContext()
    this.isRunning = true
    this.currentBeat = 0
    this.nextTickTime = audioContext.currentTime + 0.05
    if (this.lookaheadId != null) {
      cancelAnimationFrame(this.lookaheadId)
    }
    this.lookaheadId = requestAnimationFrame(this.scheduleLoop)
  }

  stop() {
    this.isRunning = false
    if (this.lookaheadId != null) {
      cancelAnimationFrame(this.lookaheadId)
      this.lookaheadId = null
    }
    this.callback = null
  }

  setBpm(bpm: number) {
    this.bpm = bpm
  }

  setTimeSignature(value: 3 | 4) {
    this.timeSignature = value
    if (this.currentBeat >= value) {
      this.currentBeat = 0
    }
  }
}
