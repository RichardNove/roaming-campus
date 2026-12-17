// Shared by the exhibition and both current walks. Use the game's existing audio bus.
(() => {
  'use strict'
  const root = new URL('./sounds/', document.currentScript.src)
  const levels = {lake:.49, garden:.59, ginkgo:.42, H01:1.98, B07:1.45}
  const cache = new Map()
  let ctx, output, unit, accent, bed, shot, generation = 0
  const path = key => new URL(key + '.mp3', root).href
  async function load(key) {
    if (!cache.has(key)) {
      cache.set(key, (async () => {
        // file:// forbids fetching adjacent files. The offline package carries the same bytes.
        let bytes
        if (location.protocol === 'file:' && window.localSoundBytes) {
          bytes = Uint8Array.from(atob(window.localSoundBytes[key]), c=>c.charCodeAt(0)).buffer
        } else {
          const r = await fetch(path(key))
          if (!r.ok) throw Error(String(r.status))
          bytes = await r.arrayBuffer()
        }
        const buffer = await ctx.decodeAudioData(bytes)
        if (key === 'H01' || key === 'B07') return buffer
        // Blend only the loop seam. Exhibition players keep the full original recording.
        const n = Math.round(.48 * buffer.sampleRate)
        const len = buffer.length - n
        const loop = ctx.createBuffer(buffer.numberOfChannels, len, buffer.sampleRate)
        for (let ch=0; ch<buffer.numberOfChannels; ch++) {
          const a=buffer.getChannelData(ch), b=loop.getChannelData(ch)
          b.set(a.subarray(n))
          for (let i=0; i<n; i++) {
            const angle=(i+.5)*Math.PI/(2*n)
            b[len-n+i]=a[len+i]*Math.cos(angle)+a[i]*Math.sin(angle)
          }
        }
        return loop
      })().catch(() => { cache.delete(key); return null }))
    }
    return cache.get(key)
  }
  function fade(track, seconds) {
    if (!track) return
    const t = ctx.currentTime, g = track.bus.gain
    const initial = g.value
    g.cancelScheduledValues(t)
    g.setValueAtTime(initial, t)
    g.linearRampToValueAtTime(0, t+seconds)
    track.source.stop(t+seconds+.01)
  }
  function play(key, buffer, loop) {
    const source = ctx.createBufferSource(), bus = ctx.createGain()
    const now = ctx.currentTime
    source.buffer=buffer
    source.loop=loop
    source.connect(bus)
    bus.connect(output)
    bus.gain.setValueAtTime(0, now)
    bus.gain.linearRampToValueAtTime(levels[key], now+(loop ? .76 : .035))
    if (!loop) {
      bus.gain.setValueAtTime(levels[key], now + buffer.duration - .16)
      bus.gain.linearRampToValueAtTime(0, now + buffer.duration)
    }
    const track = {source, bus, key}
    source.onended = () => {
      source.disconnect()
      bus.disconnect()
      if (shot === track) shot = null
    }
    source.start()
    return track
  }
  function stopEffect() {
    ++generation
    fade(shot,.09)
    shot = null
  }
  async function change() {
    if (!ctx) return
    if (accent) load(accent)
    if (bed?.key === unit) return
    const next = unit
    const buffer = await load(next)
    if (unit !== next || bed?.key === next) return
    fade(bed, .82)
    bed = buffer ? play(next, buffer, true) : null
  }
  function select(next, effect=null) {
    if (unit === next && accent === effect) return
    stopEffect()
    unit=next
    accent=effect
    change()
  }
  async function effect(key) {
    stopEffect()
    const token = generation, t = ctx.currentTime
    const buffer = await load(key)
    if (token !== generation || !buffer || ctx.currentTime - t > 1.4) return
    shot = play(key, buffer, false)
  }
  window.CampusAudio = {select, path, effect, stopEffect, get playing(){return !!bed},
    attach(context, destination) {
      ctx=context; output=destination
      if (unit) change()
    }
  }
})()
