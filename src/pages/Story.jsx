import PageHeader from '../components/PageHeader.jsx'
import { timeline, images } from '../data/content.js'

export default function Story() {
  return (
    <>
      <PageHeader
        eyebrow="THE STORY OF KUMANO"
        title={
          <>
            熊野の物語
          </>
        }
        lede="広島の小さな町に、なぜ日本一の筆が生まれたのか。百五十年の時をさかのぼります。"
        tone="ink"
      />

      {/* Intro image + text */}
      <section className="bg-charcoal py-24 md:py-32">
        <div className="container-x grid gap-14 md:grid-cols-2 md:items-center">
          <div className="reveal">
            <img
              src={images.image2}
              alt="熊野の町並みと筆づくりの風景"
              className="w-full object-cover"
              width="1200"
              height="800"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <h2 className="reveal text-3xl md:text-4xl">筆の里、熊野</h2>
            <p className="reveal mt-7 text-base leading-loose text-linen" data-reveal-delay="80">
              広島県の南、山あいに抱かれた熊野町。
              農地に乏しいこの地の人々は、生活の糧を求めて筆づくりの技を学びました。
              やがてその技は磨かれ、いまや日本の筆の約八割が、この町で生まれています。
            </p>
            <p className="reveal mt-6 text-base leading-loose text-linen" data-reveal-delay="140">
              書の筆、絵の筆、そして化粧の筆。
              時代とともに姿を変えながらも、変わらぬのは「手で仕上げる」という一点です。
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-ink py-24 md:py-32">
        <div className="container-x">
          <p className="eyebrow reveal">HISTORY</p>
          <h2 className="reveal mt-6 mb-16 text-3xl md:text-5xl" data-reveal-delay="60">
            受け継がれた時
          </h2>

          <ol className="relative border-l border-umber/50">
            {timeline.map((t, i) => (
              <li
                key={t.year}
                className="reveal relative ml-8 pb-14 last:pb-0"
                data-reveal-delay={i * 90}
              >
                <span className="absolute -left-[41px] top-1 flex h-4 w-4 items-center justify-center rounded-full border border-gold bg-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                </span>
                <div className="flex flex-wrap items-baseline gap-4">
                  <span className="font-[family-name:var(--font-mincho)] text-4xl text-ivory md:text-5xl">
                    {t.year}
                  </span>
                  <span className="text-sm tracking-[0.2em] text-gold">{t.era}</span>
                </div>
                <h3 className="mt-4 text-xl">{t.title}</h3>
                <p className="mt-3 max-w-xl text-sm leading-loose text-stone">{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
