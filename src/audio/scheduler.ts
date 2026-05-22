// Simple scheduler stub
export interface ScheduledEvent {
  time: number
  callback: () => void
}

export class Scheduler {
  events: ScheduledEvent[] = []

  schedule(time: number, callback: () => void) {
    this.events.push({ time, callback })
  }

  flush(now: number) {
    const ready = this.events.filter(e => e.time <= now)
    this.events = this.events.filter(e => e.time > now)
    ready.forEach(e => e.callback())
  }
}

export const scheduler = new Scheduler()
