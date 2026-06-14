import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="max-w-xl mx-auto px-4 py-32 text-center">
      <div className="text-6xl font-semibold bg-gradient-to-r from-[#B9B1FF] via-[#7C6EF0] to-[#534AB7] bg-clip-text text-transparent">
        404
      </div>
      <h1 className="mt-4 text-2xl font-semibold text-white">Страница не найдена</h1>
      <p className="mt-2 text-gray-400">Возможно, объявление удалили или ссылка устарела.</p>
      <Link
        href="/"
        className="inline-block mt-8 bg-[#534AB7] hover:bg-[#5f55cc] text-white font-medium px-6 py-3 rounded-xl transition-all shadow-[0_0_24px_-6px_rgba(124,110,240,0.9)]"
      >
        В каталог
      </Link>
    </main>
  )
}
