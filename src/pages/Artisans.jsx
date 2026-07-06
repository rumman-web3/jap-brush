import PageHeader from '../components/PageHeader.jsx'
import { artisans } from '../data/content.js'

export default function Artisans() {
  return (
    <>
      <PageHeader
        eyebrow="THE ARTISANS"
        title="筆をつくる人々"
        lede="道具は、人がつくる。熊野の筆を支える職人たちの、静かな手仕事をご紹介します。"
        tone="charcoal"
      />

      <section className="bg-charcoal pb-28 md:pb-40">
        <div className="container-x flex flex-col gap-24 md:gap-36">
          {artisans.map((a, i) => (
            <article
              key={a.name}
              className={[
                'grid gap-10 md:grid-cols-2 md:items-center',
                i % 2 === 1 ? 'md:[&>figure]:order-2' : '',
              ].join(' ')}
            >
              <figure className="reveal relative overflow-hidden">
                <img
                  src={a.img}
                  alt={`職人 ${a.name}`}
                  className="w-full object-cover transition-transform duration-[1200ms] hover:scale-[1.03]"
                  width="1200"
                  height="800"
                  loading="lazy"
                  decoding="async"
                  style={{ transitionTimingFunction: 'var(--ease-slow)' }}
                />
              </figure>
              <div className={i % 2 === 1 ? 'md:pr-10' : 'md:pl-10'}>
                <p className="eyebrow reveal">{a.role}</p>
                <h2 className="reveal mt-5 text-4xl md:text-5xl" data-reveal-delay="80">
                  {a.name}
                </h2>
                <p
                  className="reveal mt-8 max-w-md text-base leading-loose text-linen"
                  data-reveal-delay="140"
                >
                  {a.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
