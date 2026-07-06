import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navLinks } from '../data/nav.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-ink/70 backdrop-blur-md border-b border-umber/40 py-3'
          : 'bg-transparent py-6',
      ].join(' ')}
      style={{ transitionTimingFunction: 'var(--ease-slow)' }}
    >
      <nav className="container-x flex items-center justify-between">
        <Link
          to="/"
          className="flex items-baseline gap-2 leading-none"
          aria-label="熊野筆 ホーム"
        >
          <span
            className={[
              'font-[family-name:var(--font-mincho)] tracking-[0.18em] text-ivory transition-all duration-500',
              scrolled ? 'text-xl' : 'text-2xl',
            ].join(' ')}
          >
            熊野筆
          </span>
          <span className="eyebrow text-[0.6rem]">KUMANO</span>
        </Link>

        {/* desktop menu */}
        <ul className="hidden items-center gap-9 md:flex">
          {navLinks.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  [
                    'text-sm tracking-[0.16em] transition-colors duration-300',
                    isActive ? 'text-gold' : 'text-linen hover:text-ivory',
                  ].join(' ')
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* mobile toggle */}
        <button
          type="button"
          className="md:hidden flex flex-col gap-[6px] p-2"
          aria-label={open ? 'メニューを閉じる' : 'メニューを開く'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={[
              'block h-px w-7 bg-ivory transition-transform duration-300',
              open ? 'translate-y-[7px] rotate-45' : '',
            ].join(' ')}
          />
          <span
            className={[
              'block h-px w-7 bg-ivory transition-opacity duration-300',
              open ? 'opacity-0' : '',
            ].join(' ')}
          />
          <span
            className={[
              'block h-px w-7 bg-ivory transition-transform duration-300',
              open ? '-translate-y-[7px] -rotate-45' : '',
            ].join(' ')}
          />
        </button>
      </nav>

      {/* mobile drawer */}
      <div
        className={[
          'md:hidden fixed inset-0 top-0 z-40 flex flex-col items-center justify-center gap-8 bg-ink/97 backdrop-blur-lg transition-opacity duration-500',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        ].join(' ')}
      >
        {navLinks.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            onClick={() => setOpen(false)}
            className="font-[family-name:var(--font-mincho)] text-3xl tracking-[0.2em] text-ivory"
          >
            {l.label}
          </NavLink>
        ))}
      </div>
    </header>
  )
}
