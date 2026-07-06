import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import Seal from '../components/Seal.jsx'
import { highlights, images } from '../data/content.js'

export default function Home() {
  return (
    <>
      <Hero />

      {/* Introduction — 一筆入魂 */}
      <section className="bg-charcoal py-28 md:py-40">
        <div className="container-x grid gap-16 md:grid-cols-2 md:items-center">
          <div>
            <p className="eyebrow reveal">EVERY STROKE HAS A SOUL</p>
            <h2
              className="reveal mt-7 text-4xl leading-[1.3] md:text-6xl"
              data-reveal-delay="80"
            >
              一筆に、
              <br />
              魂を込めて。
            </h2>
            <p
              className="reveal mt-9 max-w-md text-base leading-loose text-linen md:text-lg"
              data-reveal-delay="160"
            >
              熊野筆は、道具である前に、ひとつの手仕事の結晶です。
              毛を選び、揉み、束ね、軸に据える。
              そのすべてに、職人の指先の記憶が宿ります。
            </p>
            <Link
              to="/story"
              className="link-underline reveal mt-10 inline-block text-sm tracking-[0.2em]"
              data-reveal-delay="220"
            >
              熊野の物語へ →
            </Link>
          </div>

          <div className="reveal relative" data-reveal-delay="120">
            <img
              src={images.brush}
              alt="職人が仕上げた熊野筆の穂先"
              className="w-full object-cover shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
              width="1400"
              height="933"
              loading="lazy"
              decoding="async"
            />
            <Seal size={64} className="absolute -bottom-6 -left-6" />
          </div>
        </div>
      </section>

      {/* Highlights — 三つの約束 */}
      <section className="bg-ink py-28 md:py-36">
        <div className="container-x">
          <div className="reveal mb-16 flex items-end justify-between">
            <h2 className="text-3xl md:text-5xl">三つの約束</h2>
            <span className="eyebrow hidden md:block">OUR PROMISE</span>
          </div>

          <div className="grid gap-px overflow-hidden border border-umber/40 md:grid-cols-3">
            {highlights.map((h, i) => (
              <article
                key={h.no}
                className="reveal group bg-charcoal p-10 transition-colors duration-500 hover:bg-brown md:p-12"
                data-reveal-delay={i * 100}
              >
                <span className="font-[family-name:var(--font-mincho)] text-5xl text-gold/70">
                  {h.no}
                </span>
                <h3 className="mt-8 text-2xl">{h.title}</h3>
                <p className="mt-5 text-sm leading-loose text-linen">{h.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Full-bleed image band */}
      <section className="relative h-[60vh] min-h-[420px] overflow-hidden">
        <img
          src={images.image1}
          alt="熊野の工房で筆と向き合う職人の手元"
          className="h-full w-full object-cover"
          width="1200"
          height="800"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-ink/40" />
        <div className="container-x absolute inset-0 flex items-center">
          <blockquote className="reveal max-w-xl font-[family-name:var(--font-mincho)] text-2xl leading-relaxed text-ivory md:text-4xl">
            「良い筆は、<br />
            使う人の所作まで美しくする。」
          </blockquote>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brown py-28 text-center md:py-40">
        <div className="container-x">
          <p className="eyebrow reveal">DISCOVER THE COLLECTION</p>
          <h2
            className="reveal mx-auto mt-7 max-w-2xl text-4xl leading-tight md:text-6xl"
            data-reveal-delay="80"
          >
            あなたの手に、
            <br />
            熊野の一筆を。
          </h2>
          <Link
            to="/collection"
            className="btn-line reveal mt-12 inline-flex"
            data-reveal-delay="160"
          >
            コレクションを見る
          </Link>
        </div>
      </section>
    </>
  )
}
