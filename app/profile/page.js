import { redirect } from 'next/navigation'
import { createClient } from '../../utils/supabase/server'
import Link from 'next/link'
import { getModsBySeller } from '../data/queries'
import ModCard from '../components/ModCard'
import EditableMeta from '../components/EditableMeta'
import DeleteModButton from '../components/DeleteModButton'
import MarkSoldButton from '../components/MarkSoldButton'

export default async function ProfilePage() {
  const supabase = await createClient()
  let user = null
  try {
    const { data } = await supabase.auth.getUser()
    user = data.user
  } catch {
    // нет сессии/бэкенда
  }
  if (!user) redirect('/login')

  const nick = user.user_metadata?.nick || user.email.split('@')[0]
  const city = user.user_metadata?.city || ''
  const telegram = user.user_metadata?.telegram || ''
  const listings = await getModsBySeller(user.id)
  const stats = [
    { label: 'Объявления', value: listings.length },
    { label: 'Продажи', value: listings.filter((m) => m.status === 'sold').length },
  ]

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      {/* Шапка профиля */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#534AB7] to-[#7C6EF0] flex items-center justify-center text-3xl font-semibold text-white shadow-[0_0_30px_-6px_rgba(124,110,240,0.9)]">
            {nick[0].toUpperCase()}
          </div>

          <div className="flex-1">
            <EditableMeta field="nick" value={nick} prefix="@" display="title" required />
            <EditableMeta field="city" value={city} prefix="📍 " placeholder="Москва" emptyText="Город не указан" />
            <EditableMeta field="telegram" value={telegram} prefix="Tg: @" placeholder="username" emptyText="Телеграм не указан" syncMods />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 min-w-20">
                <div className="text-xl font-semibold text-white">{s.value}</div>
                <div className="mt-0.5 text-xs text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Свои объявления */}
      <div className="mt-10 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Мои объявления</h2>
        <span className="text-sm text-gray-500">{listings.length} шт.</span>
      </div>

      {listings.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {listings.map((mod) => (
            <div key={mod.id} className="space-y-2">
              <ModCard mod={mod} />
              <div className="flex flex-wrap gap-2 px-1">
                <Link
                  href={`/mod/${mod.id}/edit`}
                  className="text-xs font-medium px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.03] text-gray-300 hover:text-white hover:border-white/20 transition-colors whitespace-nowrap"
                >
                  Редактировать
                </Link>
                <MarkSoldButton modId={mod.id} sold={mod.status === 'sold'} />
                <DeleteModButton modId={mod.id} photos={mod.photos} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-5 py-16 text-center text-gray-400">
          <p className="text-lg">Пока нет объявлений</p>
          <p className="mt-1 text-sm">Создай первое на странице «Продать мод»</p>
        </div>
      )}
    </main>
  )
}
