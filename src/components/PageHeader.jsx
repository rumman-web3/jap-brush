/** Interior-page header: eyebrow (EN) + large JP title + optional lede. */
export default function PageHeader({ eyebrow, title, lede, tone = 'ink' }) {
  const bg = {
    ink: 'bg-ink',
    charcoal: 'bg-charcoal',
    brown: 'bg-brown',
  }[tone]

  return (
    <header className={`${bg} pt-40 pb-20 md:pt-52 md:pb-28`}>
      <div className="container-x">
        {eyebrow && <p className="eyebrow reveal">{eyebrow}</p>}
        <h1
          className="reveal mt-6 text-5xl leading-[1.15] md:text-7xl"
          data-reveal-delay="80"
        >
          {title}
        </h1>
        {lede && (
          <p
            className="reveal mt-8 max-w-xl text-base leading-loose text-linen md:text-lg"
            data-reveal-delay="160"
          >
            {lede}
          </p>
        )}
      </div>
    </header>
  )
}
