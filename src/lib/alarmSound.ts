let ctx: AudioContext | null = null
let timer: number | null = null

/** Måste anropas från en användargest (iOS blockerar ljud annars). */
export function unlockAudio() {
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
  } catch {
    /* ignore */
  }
}

function beep(freq: number, start: number, dur: number) {
  if (!ctx) return
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  o.type = 'sine'
  o.frequency.value = freq
  g.gain.setValueAtTime(0.0001, ctx.currentTime + start)
  g.gain.exponentialRampToValueAtTime(0.5, ctx.currentTime + start + 0.03)
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + dur)
  o.connect(g).connect(ctx.destination)
  o.start(ctx.currentTime + start)
  o.stop(ctx.currentTime + start + dur + 0.05)
}

function pattern() {
  beep(660, 0, 0.35)
  beep(880, 0.45, 0.35)
  beep(660, 0.9, 0.35)
  beep(880, 1.35, 0.35)
  navigator.vibrate?.([300, 150, 300, 150, 300])
}

export function startAlarmSound() {
  unlockAudio()
  stopAlarmSound()
  pattern()
  timer = window.setInterval(pattern, 3000)
}

export function stopAlarmSound() {
  if (timer !== null) clearInterval(timer)
  timer = null
  navigator.vibrate?.(0)
}
