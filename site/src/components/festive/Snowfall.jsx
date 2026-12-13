import { useEffect, useRef } from 'react'

const MOBILE_QUERY = '(max-width: 767px)'
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

/** Pre-rendered soft flake: white core with a faint cool rim so it still reads on the cream sections. */
function makeSoftFlakeSprite(size) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')
  const r = size / 2
  const grad = g.createRadialGradient(r, r, 0, r, r, r)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.42, 'rgba(255,255,255,0.92)')
  grad.addColorStop(0.68, 'rgba(206,216,226,0.5)')
  grad.addColorStop(1, 'rgba(196,208,220,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, size, size)
  return c
}

/** Pre-rendered six-armed crystal with a soft shadow stroke underneath for contrast on light backgrounds. */
function makeCrystalSprite(size) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')
  const r = size / 2
  const arm = r * 0.86
  const drawArms = () => {
    for (let i = 0; i < 6; i++) {
      g.save()
      g.translate(r, r)
      g.rotate((i * Math.PI) / 3)
      g.beginPath()
      g.moveTo(0, 0)
      g.lineTo(0, -arm)
      for (const [at, len] of [
        [0.42, 0.26],
        [0.68, 0.18],
      ]) {
        g.moveTo(0, -arm * at)
        g.lineTo(-arm * len, -arm * (at + len * 0.9))
        g.moveTo(0, -arm * at)
        g.lineTo(arm * len, -arm * (at + len * 0.9))
      }
      g.stroke()
      g.restore()
    }
  }
  g.lineCap = 'round'
  g.strokeStyle = 'rgba(120,138,156,0.32)'
  g.lineWidth = size * 0.085
  drawArms()
  g.strokeStyle = 'rgba(255,255,255,0.95)'
  g.lineWidth = size * 0.045
  drawArms()
  g.fillStyle = '#fff'
  g.beginPath()
  g.arc(r, r, size * 0.06, 0, Math.PI * 2)
  g.fill()
  return c
}

const rand = (min, max) => min + Math.random() * (max - min)

function makeFlake(w, h, anywhere) {
  const depth = Math.random() // 0 = far, 1 = near
  return {
    x: Math.random() * w,
    y: anywhere ? Math.random() * h : rand(-20, -4),
    size: 2.2 + depth * 4.6,
    vy: 18 + depth * 42, // px/s
    drift: 0.35 + depth * 0.65, // how much wind moves it
    swayAmp: rand(4, 14),
    swayFreq: rand(0.4, 1.1),
    phase: Math.random() * Math.PI * 2,
    alpha: 0.45 + depth * 0.5,
  }
}

function makeCrystal(w, h, anywhere) {
  return {
    x: Math.random() * w,
    y: anywhere ? Math.random() * h : rand(-30, -14),
    size: rand(13, 20),
    vy: rand(22, 34),
    drift: 0.8,
    swayAmp: rand(10, 20),
    swayFreq: rand(0.25, 0.5),
    phase: Math.random() * Math.PI * 2,
    alpha: rand(0.75, 0.95),
    rot: Math.random() * Math.PI,
    spin: rand(0.25, 0.6) * (Math.random() < 0.5 ? -1 : 1), // rad/s
  }
}

/**
 * Full-screen falling snow: soft flakes plus a few rotating crystals and a gentle, slowly changing wind.
 * Never intercepts pointer events. Pauses while the tab is hidden; fewer flakes on mobile;
 * a single still frame when the user prefers reduced motion.
 */
export default function Snowfall() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!ctx) return undefined

    const mobileMq = window.matchMedia(MOBILE_QUERY)
    const motionMq = window.matchMedia(REDUCED_MOTION_QUERY)
    const softSprite = makeSoftFlakeSprite(64)
    const crystalSprite = makeCrystalSprite(64)

    let w = 0
    let h = 0
    let flakes = []
    let crystals = []
    let raf = 0
    let last = 0
    let time = 0

    const populate = () => {
      const mobile = mobileMq.matches
      const reduced = motionMq.matches
      const area = (w * h) / (1440 * 900)
      let flakeCount = Math.round((mobile ? 42 : 120) * Math.min(1.4, Math.max(0.6, area)))
      let crystalCount = mobile ? 3 : 6
      if (reduced) {
        flakeCount = Math.round(flakeCount * 0.45)
        crystalCount = Math.min(crystalCount, 3)
      }
      // keep existing particles where possible so resizing doesn't reset the scene
      flakes = flakes.slice(0, flakeCount)
      while (flakes.length < flakeCount) flakes.push(makeFlake(w, h, true))
      crystals = crystals.slice(0, crystalCount)
      while (crystals.length < crystalCount) crystals.push(makeCrystal(w, h, true))
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, mobileMq.matches ? 1.5 : 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      populate()
    }

    /** Gentle wind in px/s: two slow sine waves so gusts drift in and out. */
    const windAt = (t) => Math.sin(t * 0.13) * 14 + Math.sin(t * 0.41 + 1.3) * 6 + 4

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const f of flakes) {
        const x = f.x + Math.sin(time * f.swayFreq + f.phase) * f.swayAmp
        ctx.globalAlpha = f.alpha
        ctx.drawImage(softSprite, x - f.size / 2, f.y - f.size / 2, f.size, f.size)
      }
      for (const c of crystals) {
        const x = c.x + Math.sin(time * c.swayFreq + c.phase) * c.swayAmp
        ctx.globalAlpha = c.alpha
        ctx.save()
        ctx.translate(x, c.y)
        ctx.rotate(c.rot)
        ctx.drawImage(crystalSprite, -c.size / 2, -c.size / 2, c.size, c.size)
        ctx.restore()
      }
      ctx.globalAlpha = 1
    }

    const step = (dt) => {
      time += dt
      const wind = windAt(time)
      const advance = (p, respawn) => {
        p.y += p.vy * dt
        p.x += wind * p.drift * dt
        if (p.rot !== undefined) p.rot += p.spin * dt
        if (p.y - p.size > h) Object.assign(p, respawn(w, h, false))
        const margin = p.swayAmp + p.size
        if (p.x < -margin) p.x += w + margin * 2
        else if (p.x > w + margin) p.x -= w + margin * 2
      }
      for (const f of flakes) advance(f, makeFlake)
      for (const c of crystals) advance(c, makeCrystal)
    }

    const frame = (now) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0
      last = now
      step(dt)
      draw()
      raf = requestAnimationFrame(frame)
    }

    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
      last = 0
    }

    const start = () => {
      if (raf || document.hidden) return
      if (motionMq.matches) {
        draw() // reduced motion: one still frame, no animation loop
        return
      }
      raf = requestAnimationFrame(frame)
    }

    const onVisibility = () => (document.hidden ? stop() : start())
    const onMotionChange = () => {
      stop()
      populate()
      start()
    }
    let resizeTimer = 0
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        resize()
        if (!raf) start()
      }, 120)
    }

    resize()
    start()
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('resize', onResize)
    motionMq.addEventListener('change', onMotionChange)
    mobileMq.addEventListener('change', onResize)

    return () => {
      stop()
      clearTimeout(resizeTimer)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', onResize)
      motionMq.removeEventListener('change', onMotionChange)
      mobileMq.removeEventListener('change', onResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[55] h-full w-full"
      aria-hidden="true"
    />
  )
}
