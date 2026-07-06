import { useEffect, useRef } from 'react'

/**
 * Drifting ivory powder particles on a canvas. Deliberately sparse (~34
 * particles) and paused when off-screen / for reduced-motion. Reacts gently
 * to the pointer.
 */
export default function Powder() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let w, h, dpr
    let raf
    let running = true
    const pointer = { x: 0.5, y: 0.5 }

    const COUNT = window.innerWidth < 640 ? 18 : 34
    const particles = []

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const seed = () => {
      particles.length = 0
      for (let i = 0; i < COUNT; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.8 + 0.4,
          vx: (Math.random() - 0.5) * 0.15,
          vy: -(Math.random() * 0.18 + 0.05),
          a: Math.random() * 0.35 + 0.08,
        })
      }
    }

    const tick = () => {
      if (!running) return
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        p.x += p.vx + (pointer.x - 0.5) * 0.25
        p.y += p.vy
        if (p.y < -6) {
          p.y = h + 6
          p.x = Math.random() * w
        }
        if (p.x < -6) p.x = w + 6
        if (p.x > w + 6) p.x = -6
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(246,242,235,${p.a})`
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }

    const onMove = (e) => {
      pointer.x = e.clientX / window.innerWidth
      pointer.y = e.clientY / window.innerHeight
    }

    // pause when scrolled out of view
    const io = new IntersectionObserver(
      ([entry]) => {
        running = entry.isIntersecting
        if (running) {
          cancelAnimationFrame(raf)
          raf = requestAnimationFrame(tick)
        } else {
          cancelAnimationFrame(raf)
        }
      },
      { threshold: 0 },
    )

    resize()
    seed()
    io.observe(canvas)
    window.addEventListener('resize', () => {
      resize()
      seed()
    })
    window.addEventListener('pointermove', onMove)
    raf = requestAnimationFrame(tick)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
    />
  )
}
