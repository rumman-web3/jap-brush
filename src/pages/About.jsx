import PageHeader from '../components/PageHeader.jsx'
import Seal from '../components/Seal.jsx'
import { images } from '../data/content.js'

const profile = [
  ['商号', '熊野筆株式会社（Kumano Fude Co., Ltd.）'],
  ['創業', '1846年（弘化三年）'],
  ['設立', '1952年（昭和二十七年）'],
  ['代表者', '代表取締役　田中 誠一'],
  ['資本金', '三千万円'],
  ['所在地', '〒731-4214　広島県安芸郡熊野町 筆の里一丁目'],
  ['電話', '082-000-0000（受付 9:00–17:00 / 日祝を除く）'],
  ['事業内容', '化粧筆・書筆・画筆の製造および販売'],
  ['従業員数', '八十四名（うち筆司二十六名）'],
  ['取引銀行', '広島銀行 熊野支店'],
]

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="COMPANY"
        title="会社概要"
        lede="熊野の地に根ざし、手仕事の筆をつくり続ける私たちについて。"
        tone="ink"
      />

      {/* Philosophy */}
      <section className="bg-charcoal py-24 md:py-32">
        <div className="container-x grid gap-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="eyebrow reveal">OUR PHILOSOPHY</p>
            <h2 className="reveal mt-6 text-3xl leading-relaxed md:text-4xl" data-reveal-delay="80">
              道具を超えて、
              <br />
              手の記憶を届ける。
            </h2>
            <p className="reveal mt-8 text-base leading-loose text-linen" data-reveal-delay="140">
              私たちは、筆を単なる道具とは考えていません。
              毛を選ぶ指先、軸を削る手のひら、穂先を整える息づかい。
              そのすべてが一本に宿るからこそ、筆は使う人の所作までも美しくします。
            </p>
            <p className="reveal mt-6 text-base leading-loose text-linen" data-reveal-delay="180">
              百五十年変わらぬ手仕事を守りながら、次の百年へ。
              熊野筆株式会社は、職人の技を未来へ受け継いでいきます。
            </p>
          </div>
          <div className="reveal relative" data-reveal-delay="120">
            <img
              src={images.image3}
              alt="熊野の工房のたたずまい"
              className="w-full object-cover shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
              width="1200"
              height="800"
              loading="lazy"
              decoding="async"
            />
            <Seal size={60} className="absolute -bottom-6 -right-6" />
          </div>
        </div>
      </section>

      {/* Profile table */}
      <section className="bg-ink py-24 md:py-32">
        <div className="container-x max-w-3xl">
          <p className="eyebrow reveal">CORPORATE PROFILE</p>
          <h2 className="reveal mt-6 mb-14 text-3xl md:text-4xl" data-reveal-delay="60">
            会社情報
          </h2>
          <dl className="border-t border-umber/40">
            {profile.map(([k, v], i) => (
              <div
                key={k}
                className="reveal grid gap-2 border-b border-umber/40 py-6 sm:grid-cols-[10rem_1fr] sm:gap-8"
                data-reveal-delay={(i % 4) * 50}
              >
                <dt className="text-sm tracking-[0.15em] text-gold">{k}</dt>
                <dd className="text-sm leading-loose text-linen">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
