'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '../../utils/supabase/client'

export default function MobileMenu({ loggedIn }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)

  async function logout() {
    await createClient().auth.signOut()
    setOpen(false)
    router.push('/')
    router.refresh()
  }

  const linkClass =
    'block px-4 py-3 text-sm text-gray-200 hover:bg-white/5 hover:text-white transition-colors'

  return (
    <div className="relative md:hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Меню"
        className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-gray-200 hover:text-white transition-colors"
      >
        {open ? '✕' : '☰'}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 top-16 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-3 z-50 w-52 rounded-xl border border-white/10 bg-[#0E0D1A] overflow-hidden shadow-xl shadow-black/40">
            <Link href="/" className={linkClass} onClick={() => setOpen(false)}>
              Каталог
            </Link>
            <Link href="/sell" className={linkClass} onClick={() => setOpen(false)}>
              Продать мод
            </Link>
            <Link href="/profile" className={linkClass} onClick={() => setOpen(false)}>
              Профиль
            </Link>
            <div className="border-t border-white/10">
              {loggedIn ? (
                <button onClick={logout} className={`${linkClass} w-full text-left text-gray-400`}>
                  Выйти
                </button>
              ) : (
                <Link href="/login" className={`${linkClass} text-[#B9B1FF]`} onClick={() => setOpen(false)}>
                  Войти
                </Link>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
