import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageHeader from '../components/PageHeader.jsx'
import { steps, images } from '../data/content.js'

export default function Process() {
  const brushRef = useRef(null)

  // gently rotate the sticky brush as the steps scroll past
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !brushRef.current) return
    const st = ScrollTrigger.create({
      trigger: '#process-track',
      start: 'top center',
      end: 'bottom center',
      scrub: true,
      onUpdate: (self) => {
        gsap.set(brushRef.current, { rotate: -6 + self.progress * 14 })
      },
    })
    return () => st.kill()
  }, [])

  return (
    <>
      <PageHeader
        eyebrow="THE CRAFTING PROCESS"
        title="一本が生まれるまで"
        lede="七十以上とも言われる工程。そのすべてを、人の手が担います。主な七つの工程をたどります。"
        tone="brown"
      />

      <section className="bg-brown pb-32">
        <div className="container-x grid gap-16 md:grid-cols-[0.9fr_1.1fr] md:gap-24">
          {/* sticky brush */}
          <div className="hidden md:block">
            <div className="sticky top-32">
              <img
                ref={brushRef}
                src={images.brush}
                alt="仕上げられていく熊野筆"
                className="w-full object-contain will-change-transform"
                width="1400"
                height="933"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          {/* steps */}
          <ol id="process-track" className="flex flex-col">
            {steps.map((s) => (
              <li
                key={s.no}
                className="reveal border-b border-umber/40 py-10 first:pt-0"
              >
                <div className="flex items-baseline gap-6">
                  <span className="font-[family-name:var(--font-mincho)] text-3xl text-gold/70">
                    {s.no}
                  </span>
                  <div>
                    <h2 className="text-2xl md:text-3xl">{s.title}</h2>
                    <p className="mt-3 max-w-md text-sm leading-loose text-linen">
                      {s.body}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
