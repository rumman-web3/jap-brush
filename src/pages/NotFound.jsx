import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="flex min-h-svh flex-col items-center justify-center bg-ink text-center">
      <p className="font-[family-name:var(--font-mincho)] text-7xl text-gold">四〇四</p>
      <h1 className="mt-6 text-2xl">お探しのページは見つかりませんでした</h1>
      <p className="mt-4 text-sm text-stone">
        筆先が、少し道を逸れたようです。
      </p>
      <Link to="/" className="btn-line mt-10">
        ホームへ戻る
      </Link>
    </section>
  )
}
