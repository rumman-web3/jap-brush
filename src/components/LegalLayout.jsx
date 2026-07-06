import PageHeader from './PageHeader.jsx'

/**
 * Prose layout for legal / policy pages.
 * `sections` = [{ heading, body: string | string[] }]
 */
export default function LegalLayout({ eyebrow, title, lede, updated, sections }) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} lede={lede} tone="ink" />

      <section className="bg-charcoal py-20 md:py-28">
        <div className="container-x max-w-3xl">
          {updated && (
            <p className="reveal mb-14 text-xs tracking-[0.2em] text-ash">
              最終更新日 · {updated}
            </p>
          )}

          <ol className="flex flex-col gap-12">
            {sections.map((s, i) => (
              <li key={s.heading} className="reveal" data-reveal-delay={(i % 3) * 60}>
                <h2 className="flex items-baseline gap-4 text-xl md:text-2xl">
                  <span className="font-[family-name:var(--font-mincho)] text-base text-gold/70">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {s.heading}
                </h2>
                <div className="mt-5 space-y-4 border-l border-umber/50 pl-6 text-sm leading-loose text-linen">
                  {(Array.isArray(s.body) ? s.body : [s.body]).map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
