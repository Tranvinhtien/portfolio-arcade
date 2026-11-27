let ctx

const PATTERNS = {
  click: [[660, 0.05]],
  open: [[440, 0.06], [880, 0.09]],
  close: [[880, 0.05], [440, 0.08]],
  swap: [[520, 0.04], [620, 0.04]],
  start: [[392, 0.07], [523, 0.07], [784, 0.14]],
}

/** Phát âm thanh 8-bit ngắn bằng Web Audio API (sóng vuông). */
export function beep(name = 'click') {
  try {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    ctx = ctx || new AC()
    if (ctx.state === 'suspended') ctx.resume()
    let t = ctx.currentTime
    for (const [freq, dur] of PATTERNS[name] || PATTERNS.click) {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'square'
      osc.frequency.setValueAtTime(freq, t)
      gain.gain.setValueAtTime(0.0001, t)
      gain.gain.exponentialRampToValueAtTime(0.045, t + 0.01)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur)
      osc.connect(gain).connect(ctx.destination)
      osc.start(t)
      osc.stop(t + dur + 0.02)
      t += dur
    }
  } catch {
    /* âm thanh không bắt buộc */
  }
}
