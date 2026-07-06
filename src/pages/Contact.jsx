import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import { values } from '../data/content.js'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <PageHeader
        eyebrow="WHY KUMANO / CONTACT"
        title="お問い合わせ"
        lede="一本の筆のこと、贈り物のこと、工房見学のこと。どうぞお気軽にお声がけください。"
        tone="ink"
      />

      {/* Why Kumano values */}
      <section className="bg-charcoal py-24 md:py-28">
        <div className="container-x grid gap-px overflow-hidden border border-umber/40 md:grid-cols-3">
          {values.map((v, i) => (
            <div key={v.title} className="reveal bg-ink p-10" data-reveal-delay={i * 90}>
              <h2 className="text-2xl text-gold">{v.title}</h2>
              <p className="mt-5 text-sm leading-loose text-stone">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Form */}
      <section className="bg-ink py-24 md:py-32">
        <div className="container-x grid gap-16 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="reveal text-3xl md:text-4xl">工房より</h2>
            <div className="reveal mt-8 space-y-6 text-sm leading-loose text-linen" data-reveal-delay="80">
              <p>
                〒731-4214<br />
                広島県安芸郡熊野町 筆の里 一丁目
              </p>
              <p>
                電話 · 082-000-0000<br />
                受付 · 9:00 – 17:00（日祝を除く）
              </p>
              <p>
                メール · info@kumano-fude.jp
              </p>
            </div>
          </div>

          {sent ? (
            <div className="reveal is-in flex min-h-[280px] flex-col items-start justify-center border border-umber/50 p-10">
              <p className="font-[family-name:var(--font-mincho)] text-3xl text-ivory">
                ありがとうございます。
              </p>
              <p className="mt-5 max-w-md text-sm leading-loose text-linen">
                お問い合わせを承りました。担当者より、数日のうちにご返信いたします。
                熊野の一筆が、あなたの元へ届きますように。
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="link-underline mt-8 text-sm tracking-[0.2em]"
              >
                もう一度送る
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="reveal grid gap-7" data-reveal-delay="60">
              <Field id="name" label="お名前" type="text" autoComplete="name" required />
              <Field id="email" label="メールアドレス" type="email" autoComplete="email" required />
              <div className="grid gap-3">
                <label htmlFor="message" className="text-xs tracking-[0.2em] text-stone">
                  ご用件
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="resize-none border-b border-umber bg-transparent py-3 text-base text-ivory outline-none transition-colors focus:border-gold"
                />
              </div>
              <button type="submit" className="btn-line mt-2 justify-center sm:w-max">
                送信する
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}

function Field({ id, label, type, autoComplete, required }) {
  return (
    <div className="grid gap-3">
      <label htmlFor={id} className="text-xs tracking-[0.2em] text-stone">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className="border-b border-umber bg-transparent py-3 text-base text-ivory outline-none transition-colors focus:border-gold"
      />
    </div>
  )
}
