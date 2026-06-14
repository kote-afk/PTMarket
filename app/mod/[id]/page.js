import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { createClient } from '../../../utils/supabase/server'
import { getModById } from '../../data/queries'
import { isAdmin } from '../../data/admin'
import DeleteModButton from '../../components/DeleteModButton'

export async function generateMetadata({ params }) {
  const { id } = await params
  const mod = await getModById(id)
  return {
    title: mod ? `${mod.name} — PTMarket` : 'Мод не найден — PTMarket',
    description: mod?.description || undefined,
  }
}

export default async function ModPage({ params }) {
  const { id } = await params
  const mod = await getModById(id)
  if (!mod) notFound()

  const supabase = await createClient()
  let user = null
  try {
    const { data } = await supabase.auth.getUser()
    user = data.user
  } catch {
    // гость
  }
  const canManage = user && (user.id === mod.seller_id || isAdmin(user))

  const photos = mod.photos || []
  const tg = mod.telegram?.replace(/^@/, '').trim()
  const specs = [
    ['Боди', mod.type],
    ['Вес', mod.weight ? `${mod.weight} г` : '—'],
    ['Длина', mod.length ? `${mod.length} см` : '—'],
  ]

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors">
        ← Каталог
      </Link>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Левая колонка */}
        <div className="lg:col-span-2 space-y-8">
          {/* Галерея */}
          <div>
            <div className="relative aspect-[4/3] rounded-2xl border border-white/10 bg-gradient-to-br from-[#1A1730] to-[#13111f] overflow-hidden flex items-center justify-center">
              {photos.length ? (
                <Image src={photos[0]} alt={mod.name} fill sizes="(max-width: 1024px) 100vw, 66vw" className="object-cover" />
              ) : (
                <span className="text-6xl opacity-40">🖊️</span>
              )}
            </div>
            <div className="mt-3 grid grid-cols-4 gap-3">
              {(photos.length ? photos : [0, 1, 2, 3]).slice(0, 4).map((p, i) => (
                <div
                  key={i}
                  className={`relative aspect-square rounded-xl border overflow-hidden bg-gradient-to-br from-[#1A1730] to-[#13111f] flex items-center justify-center ${
                    i === 0 ? 'border-[#7C6EF0]/60' : 'border-white/10'
                  }`}
                >
                  {photos.length ? (
                    <Image src={p} alt="" fill sizes="120px" className="object-cover" />
                  ) : (
                    <span className="text-2xl opacity-30">🖊️</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Характеристики */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-3">Характеристики</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {specs.map(([k, v]) => (
                <div key={k} className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                  <div className="text-xs text-gray-500">{k}</div>
                  <div className="mt-0.5 font-medium text-white">{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Описание */}
          {mod.description && (
            <div>
              <h2 className="text-lg font-semibold text-white mb-2">Описание</h2>
              <p className="text-gray-400 leading-relaxed">{mod.description}</p>
            </div>
          )}

          {/* Теги */}
          {mod.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {mod.tags.map((t) => (
                <span key={t} className="text-sm text-gray-300 bg-white/5 border border-white/10 rounded-full px-3 py-1">
                  #{t}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Боковая панель */}
        <aside>
          <div className="lg:sticky lg:top-24 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-6">
            {mod.status === 'sold' && (
              <span className="inline-block mb-2 text-xs font-medium px-2.5 py-1 rounded-full bg-black/50 text-gray-300 border border-white/10">
                Продано
              </span>
            )}
            <h1 className="text-2xl font-semibold text-white">{mod.name}</h1>
            <p className="mt-1 text-sm text-gray-400">{mod.type}</p>
            <div className="mt-4 text-3xl font-semibold text-white">
              {mod.price.toLocaleString('ru-RU')} ₽
            </div>

            {canManage && (
              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  href={`/mod/${mod.id}/edit`}
                  className="text-xs font-medium px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.03] text-gray-300 hover:text-white hover:border-white/20 transition-colors whitespace-nowrap"
                >
                  Редактировать
                </Link>
                <DeleteModButton modId={mod.id} photos={mod.photos} redirectTo="/" />
              </div>
            )}

            {/* Продавец */}
            <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#534AB7] to-[#7C6EF0] flex items-center justify-center font-semibold text-white">
                {mod.seller[0].toUpperCase()}
              </div>
              <div className="min-w-0">
                <div className="font-medium text-white truncate">@{mod.seller}</div>
                {tg ? (
                  <a
                    href={`https://t.me/${tg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#B9B1FF] hover:text-white transition-colors"
                  >
                    Tg: @{tg}
                  </a>
                ) : (
                  <div className="text-xs text-gray-500">Продавец</div>
                )}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  )
}
