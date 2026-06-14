'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '../../utils/supabase/client'

export default function ResetPasswordPage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setInfo('')
    setLoading(true)
    const { error } = await createClient().auth.updateUser({ password })
    setLoading(false)
    if (error) {
      setError(
        error.message?.includes('Auth session')
          ? 'Ссылка недействительна или устарела. Запроси сброс заново.'
          : error.message
      )
      return
    }
    setInfo('Пароль обновлён! Перенаправляем…')
    setTimeout(() => {
      router.push('/profile')
      router.refresh()
    }, 1200)
  }

  return (
    <main className="max-w-md mx-auto px-4 py-20">
      <div className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-8">
        <h1 className="text-2xl font-semibold text-white text-center">Новый пароль</h1>
        <p className="mt-2 text-sm text-gray-400 text-center">Придумай новый пароль для входа</p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Пароль</label>
            <input
              type={showPassword ? 'text' : 'password'}
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Минимум 6 символов"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none transition-all focus:border-[#7C6EF0]/60"
            />
            <label className="mt-2 flex items-center gap-2 text-sm text-gray-400 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={(e) => setShowPassword(e.target.checked)}
                className="accent-[#534AB7] w-4 h-4"
              />
              Показать пароль
            </label>
          </div>

          {error && (
            <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
              {error}
            </p>
          )}
          {info && (
            <p className="text-sm text-[#B9B1FF] bg-[#534AB7]/15 border border-[#7C6EF0]/30 rounded-lg px-3 py-2">
              {info}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#534AB7] hover:bg-[#5f55cc] disabled:opacity-50 text-white font-medium py-3 rounded-xl transition-all shadow-[0_0_24px_-6px_rgba(124,110,240,0.9)]"
          >
            {loading ? 'Сохраняем…' : 'Сохранить пароль'}
          </button>
        </form>
      </div>
    </main>
  )
}
