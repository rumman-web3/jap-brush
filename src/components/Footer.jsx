import { Link } from 'react-router-dom'
import { navLinks, legalLinks } from '../data/nav.js'
import Seal from './Seal.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-umber/40 bg-[#090909] pt-20 pb-10">
      <div className="container-x">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="font-[family-name:var(--font-mincho)] text-3xl tracking-[0.18em] text-ivory">
              熊野筆
            </p>
            <p className="mt-5 text-sm leading-loose text-stone">
              広島・熊野の地で、百五十年。<br />
              ひと筆ひと筆に、職人の時間と祈りを込めて。
            </p>
          </div>

          <nav aria-label="フッターナビゲーション">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-4">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="link-underline text-sm tracking-[0.12em]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-start gap-5">
            <Seal size={54} />
            <div className="text-xs leading-loose text-ash">
              〒731-4214<br />
              広島県安芸郡熊野町<br />
              筆の里 一丁目
            </div>
          </div>
        </div>

        <div className="hairline mt-16" />

        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          {legalLinks.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="link-underline text-xs tracking-[0.14em]">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-3 text-xs tracking-[0.14em] text-ash md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} 熊野筆 KUMANO. 手仕事の物語。</p>
          <p className="tracking-[0.3em]">MADE IN JAPAN — 廣島 熊野</p>
        </div>
      </div>
    </footer>
  )
}
