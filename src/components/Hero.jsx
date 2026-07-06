import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import heroImg from '../assets/img/hero.webp'
import Powder from './Powder.jsx'

export default function Hero() {
  const root = useRef(null)
  const bg = useRef(null)
  const content = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      // page-load reveal: rise from black
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from(bg.current, { autoAlpha: 0, scale: 1.12, duration: 2.2 })
        .from(
          '[data-hero-line]',
          { yPercent: 120, opacity: 0, duration: 1.2, stagger: 0.14 },
          '-=1.4',
        )
        .from(
          '[data-hero-fade]',
          { y: 24, opacity: 0, duration: 1, stagger: 0.12 },
          '-=0.9',
        )

      if (reduce) return

      // floating "handheld camera" drift
      gsap.to(bg.current, {
        xPercent: 1.4,
        yPercent: 1.1,
        rotation: 0.4,
        duration: 9,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })

      // scroll: push toward the artwork, fade the type
      gsap.to(bg.current, {
        scale: 1.14,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
      gsap.to(content.current, {
        opacity: 0,
        y: -60,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: '60% top',
          scrub: true,
        },
      })

      // 5-layer parallax on pointer move (rAF-batched via gsap.quickTo)
      const moveBg = gsap.quickTo(bg.current, 'x', { duration: 0.9, ease: 'power2.out' })
      const moveBgY = gsap.quickTo(bg.current, 'y', { duration: 0.9, ease: 'power2.out' })
      const moveTxt = gsap.quickTo(content.current, 'x', { duration: 1.2, ease: 'power2.out' })

      const onMove = (e) => {
        const rx = e.clientX / window.innerWidth - 0.5
        const ry = e.clientY / window.innerHeight - 0.5
        moveBg(rx * -34)
        moveBgY(ry * -22)
        moveTxt(rx * 10)
      }
      window.addEventListener('pointermove', onMove)
      return () => window.removeEventListener('pointermove', onMove)
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={root}
      className="relative h-svh min-h-[640px] w-full overflow-hidden bg-ink"
      aria-label="ヒーロー"
    >
      {/* background artwork */}
      <div ref={bg} className="absolute inset-0 will-change-transform">
        <img
          src={heroImg}
          alt="熊野筆を頬にあてる、静かな佇まいの女性"
          className="h-full w-full object-cover object-[70%_center]"
          width="1920"
          height="1024"
          fetchPriority="high"
          decoding="async"
        />
        {/* warm spotlight + darkening for legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 72% 38%, rgba(179,138,74,0.10) 0%, rgba(13,12,11,0) 52%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/30" />
      </div>

      <Powder />

      {/* copy */}
      <div className="container-x relative z-10 flex h-full items-center">
        <div ref={content} className="max-w-[540px]">
          <p data-hero-fade className="eyebrow mb-8">
            KUMANO FUDE — 手仕事の物語
          </p>

          <h1 className="text-[13vw] leading-[0.98] sm:text-7xl md:text-8xl">
            <span className="block overflow-hidden">
              <span data-hero-line className="block">
                ひと筆に、
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero-line className="block text-gold">
                魂を宿す。
              </span>
            </span>
          </h1>

          <p
            data-hero-fade
            className="mt-9 max-w-md text-base leading-loose text-linen md:text-lg"
          >
            百五十年、広島・熊野の職人が受け継いできた技。
            <br className="hidden sm:block" />
            工業では決して届かない、やわらかな一筆を。
          </p>

          <div data-hero-fade className="mt-11 flex flex-wrap items-center gap-6">
            <Link to="/collection" className="btn-line">
              コレクションを見る
            </Link>
            <Link to="/story" className="link-underline text-sm tracking-[0.2em]">
              物語を読む
            </Link>
          </div>
        </div>
      </div>

      {/* scroll indicator — bottom left */}
      <div
        data-hero-fade
        className="absolute bottom-8 left-6 z-10 flex items-center gap-4 md:left-12"
      >
        <span className="text-[0.65rem] tracking-[0.4em] text-stone">SCROLL</span>
        <span className="relative block h-12 w-px overflow-hidden bg-umber">
          <span className="scroll-bead absolute left-0 top-0 block h-4 w-px bg-gold" />
        </span>
      </div>

      <style>{`
        @keyframes beadFall { 0% { transform: translateY(-100%) } 100% { transform: translateY(300%) } }
        .scroll-bead { animation: beadFall 2.6s var(--ease-slow) infinite; }
        @media (prefers-reduced-motion: reduce) { .scroll-bead { animation: none; } }
      `}</style>
    </section>
  )
}
