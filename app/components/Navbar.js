import Link from 'next/link'
import Logo from './Logo'
import LogoutButton from './LogoutButton'
import MobileMenu from './MobileMenu'
import { createClient } from '../../utils/supabase/server'

export default async function Navbar() {
  const supabase = await createClient()
  let user = null
  try {
    const { data } = await supabase.auth.getUser()
    user = data.user
  } catch {
    // нет бэкенда/сессии — считаем гостем
  }

  const nick = user && (user.user_metadata?.nick || user.email.split('@')[0])

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0E0D1A]/70 backdrop-blur-xl">
      <div className="w-full px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-xl font-semibold">
          <Logo size={40} className="text-white" />
          <span className="flex items-center">
            <span className="text-[#B9B1FF]">PT</span>
            <span className="text-white">Market</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#7C6EF0] ml-1.5 inline-block shadow-[0_0_10px_2px_rgba(124,110,240,0.7)]" />
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <Link href="/" className="hover:text-white transition-colors">
            Каталог
          </Link>
          <Link href="/sell" className="hover:text-white transition-colors">
            Продать мод
          </Link>
          <Link href="/profile" className="hover:text-white transition-colors">
            Профиль
          </Link>
        </div>

        <div className="flex items-center">
          {/* Десктоп: авторизация */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                <Link
                  href="/profile"
                  className="w-9 h-9 rounded-full bg-gradient-to-br from-[#534AB7] to-[#7C6EF0] flex items-center justify-center text-sm font-semibold text-white shadow-[0_0_16px_-4px_rgba(124,110,240,0.9)]"
                  title={user.email}
                >
                  {nick[0].toUpperCase()}
                </Link>
                <LogoutButton />
              </>
            ) : (
              <Link
                href="/login"
                className="bg-[#534AB7] hover:bg-[#5f55cc] text-white text-sm font-medium px-4 py-2 rounded-lg transition-all shadow-[0_0_20px_-4px_rgba(124,110,240,0.8)] hover:shadow-[0_0_24px_-2px_rgba(124,110,240,0.9)]"
              >
                Войти
              </Link>
            )}
          </div>

          {/* Мобильное: бургер-меню */}
          <MobileMenu loggedIn={Boolean(user)} />
        </div>
      </div>
    </nav>
  )
}
