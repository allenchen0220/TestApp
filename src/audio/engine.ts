// Audio engine scaffold
export class AudioEngine {
  audioContext: AudioContext | null = null

  async init() {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    }
  }

  getContext() {
    return this.audioContext
  }
}

export const engine = new AudioEngine()
