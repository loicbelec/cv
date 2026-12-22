// The scene supplies screen positions. Web Audio smooths changes between frames.
function createAmbience(audio) {
  const mix = audio.createGain()
  mix.gain.value = 0
  mix.connect(audio.destination)
  const sources = []
  const start = audio.currentTime
  let nextUpdate = start,
    nextCall = start + 3 + Math.random() * 3
  function voice(source, filter) {
    const gain = audio.createGain()
    gain.gain.value = 0
    const pan = audio.createStereoPanner()
    if (filter) source.connect(filter).connect(gain)
    else source.connect(gain)
    gain.connect(pan).connect(mix)
    sources.push(source)
    source.start()
    return { level: gain.gain, pan: pan.pan }
  }

  // A short, shared bed of stereo noise. The two layers drift independently.
  const noise = audio.createBuffer(2, 48000, 24000)
  for (let channel = 0; channel < 2; channel++) {
    const data = noise.getChannelData(channel)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  }
  function breeze(type, rate) {
    const loop = audio.createBufferSource()
    loop.buffer = noise
    loop.loop = true
    loop.playbackRate.value = rate
    const filter = audio.createBiquadFilter()
    filter.type = type
    filter.Q.value = 0.65
    return { ...voice(loop, filter), cutoff: filter.frequency }
  }
  const sea = breeze("lowpass", 1)
  const wind = breeze("bandpass", 0.73)

  function tone(harmonics) {
    const oscillator = audio.createOscillator()
    const sine = new Float32Array([0, ...harmonics])
    oscillator.setPeriodicWave(audio.createPeriodicWave(new Float32Array(sine.length), sine))
    return { ...voice(oscillator), pitch: oscillator.frequency }
  }
  const engine = tone([0.4, 0.8, 0.23, 0.62, 0.09, 0.16, 0.04, 0.1])
  const gull = tone([1, 0.54, 0.15, 0.08])
  function call(now, pan) {
    gull.pan.setValueAtTime(pan, now)
    const pitch = 680 + Math.random() * 140
    for (const [delay, duration, level] of [
      [0, 0.54, 0.016],
      [0.67, 0.31, 0.009],
    ]) {
      const t = now + delay
      gull.pitch.setValueAtTime(pitch * 0.78, t)
      gull.pitch.exponentialRampToValueAtTime(pitch * 1.21, t + 0.08)
      gull.pitch.exponentialRampToValueAtTime(pitch, t + duration * 0.7)
      gull.pitch.exponentialRampToValueAtTime(pitch * 0.68, t + duration)
      gull.level.setValueAtTime(0, t)
      gull.level.linearRampToValueAtTime(level, t + 0.07)
      gull.level.linearRampToValueAtTime(0, t + duration)
    }
    nextCall = now + 14 + Math.random() * 21
  }

  return {
    update(car, bird, camera, running, night, view, quiet) {
      const now = audio.currentTime
      if (now < nextUpdate) return
      nextUpdate = now + 0.045
      const t = now - start
      const smooth = (param, value, lag = 0.12) => param.setTargetAtTime(value, now, lag)
      const swell = (0.5 + 0.5 * Math.sin(1.21 * t + 0.64 * Math.sin(t * 0.43))) ** 2
      const gust = 0.5 + 0.32 * Math.sin(0.72 * t) + 0.18 * Math.sin(1.91 * t)
      smooth(mix.gain, quiet ? 0.22 : view === "house" ? 0.38 : 1, quiet ? 0.04 : 0.35)
      smooth(sea.cutoff, 460 + 2400 * swell)
      smooth(sea.level, (0.036 + 0.05 * swell) * (view === "beach" ? 1.55 : view ? 0.5 : 1))
      smooth(sea.pan, -0.22 + 0.13 * Math.sin(0.54 * t))
      smooth(wind.cutoff, 210 + 390 * gust)
      smooth(wind.level, 0.038 + 0.045 * gust)
      smooth(wind.pan, 0.32 * Math.sin(0.37 * t))
      const screenX = (obj) => Math.max(-1, Math.min(1, obj.position.clone().project(camera).x))
      if (now >= nextCall && night < 0.5 && !quiet && view !== "house") call(now, screenX(bird))

      // Follow the actual pass, including camera rotations, pauses and tunnel clipping.
      const x = car.position.x
      const approach = 1 / (1 + (x / 2.6) ** 2)
      const audible = running && car.visible && Math.abs(x) < 7.5 && !view
      smooth(engine.level, audible ? 0.046 * approach : 0, 0.055)
      if (audible) {
        const revs = 260 + 13 * x - 44 * Math.tanh(x * 1.7) - 34 * Math.exp(-((x + 2) ** 2) * 7)
        smooth(engine.pitch, revs + 2 * Math.sin(31 * t), 0.033)
        smooth(engine.pan, screenX(car) * 0.9, 0.06)
      }
    },
    stop() {
      const now = audio.currentTime
      mix.gain.setTargetAtTime(0, now, 0.018)
      sources[0].onended = () => mix.disconnect()
      for (const source of sources) source.stop(now + 0.12)
    },
  }
}
