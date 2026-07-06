import PageHeader from '../components/PageHeader.jsx'
import { products, materials } from '../data/content.js'

export default function Collection() {
  return (
    <>
      <PageHeader
        eyebrow="THE COLLECTION"
        title="筆を選ぶ"
        lede="用途も、手ざわりも、それぞれに。あなたの手に寄り添う一本を見つけてください。"
        tone="ink"
      />

      {/* Products */}
      <section className="bg-ink pb-28 md:pb-36">
        <div className="container-x grid gap-x-10 gap-y-20 sm:grid-cols-2">
          {products.map((p, i) => (
            <article
              key={p.name}
              className="reveal group"
              data-reveal-delay={(i % 2) * 100}
            >
              <div className="relative overflow-hidden bg-charcoal">
                <img
                  src={p.img}
                  alt={p.name}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]"
                  width="1200"
                  height="900"
                  loading="lazy"
                  decoding="async"
                  style={{ transitionTimingFunction: 'var(--ease-slow)' }}
                />
                <span className="absolute right-4 top-4 bg-ink/70 px-3 py-1 text-xs tracking-[0.15em] text-linen backdrop-blur-sm">
                  {p.material}
                </span>
              </div>
              <div className="mt-6 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl md:text-2xl">{p.name}</h2>
                  <p className="mt-1 text-xs tracking-[0.18em] text-ash">{p.reading}</p>
                </div>
                <span className="whitespace-nowrap font-[family-name:var(--font-mincho)] text-lg text-gold">
                  {p.price}
                </span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-loose text-stone">{p.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Materials */}
      <section className="bg-charcoal py-24 md:py-32">
        <div className="container-x">
          <p className="eyebrow reveal">MATERIALS</p>
          <h2 className="reveal mt-6 mb-14 text-3xl md:text-5xl" data-reveal-delay="60">
            素材のこと
          </h2>
          <div className="grid gap-px overflow-hidden border border-umber/40 sm:grid-cols-2 lg:grid-cols-4">
            {materials.map((m, i) => (
              <div
                key={m.title}
                className="reveal bg-ink p-9"
                data-reveal-delay={i * 80}
              >
                <h3 className="text-xl text-gold">{m.title}</h3>
                <p className="mt-4 text-sm leading-loose text-stone">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
