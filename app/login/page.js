'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '../../utils/supabase/client'

export default function LoginPage() {
  const router = useRouter()
  const [mode, setMode] = useState('login') // 'login' | 'register' | 'forgot'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [loading, setLoading] = useState(false)

  const isLogin = mode === 'login'
  const isForgot = mode === 'forgot'

  function switchMode(next) {
    setMode(next)
    setError('')
    setInfo('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setInfo('')
    setLoading(true)
    const supabase = createClient()

    try {
      if (isForgot) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        })
        if (error) throw error
        setInfo('Письмо со ссылкой для сброса отправлено — проверь почту.')
      } else if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        router.push('/profile')
        router.refresh()
      } else {
        const { error } = await supabase.auth.signUp({ email, password })
        if (error) throw error
        setInfo('Готово! Проверь почту для подтверждения, затем войди.')
        setMode('login')
      }
    } catch (err) {
      setError(err.message || 'Что-то пошло не так')
    } finally {
      setLoading(false)
    }
  }

  const heading = isForgot ? 'Сброс пароля' : isLogin ? 'Вход' : 'Регистрация'
  const subtitle = isForgot
    ? 'Введи email — пришлём ссылку для сброса'
    : isLogin
      ? 'Войди, чтобы продавать моды'
      : 'Создай аккаунт продавца'
  const submitText = isForgot ? 'Отправить ссылку' : isLogin ? 'Войти' : 'Зарегистрироваться'

  return (
    <main className="max-w-md mx-auto px-4 py-20">
      <div className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-8">
        <h1 className="text-2xl font-semibold text-white text-center">{heading}</h1>
        <p className="mt-2 text-sm text-gray-400 text-center">{subtitle}</p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none transition-all focus:border-[#7C6EF0]/60"
            />
          </div>

          {!isForgot && (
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
              <div className="mt-2 flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={showPassword}
                    onChange={(e) => setShowPassword(e.target.checked)}
                    className="accent-[#534AB7] w-4 h-4"
                  />
                  Показать пароль
                </label>
                {isLogin && (
                  <button
                    type="button"
                    onClick={() => switchMode('forgot')}
                    className="text-sm text-[#B9B1FF] hover:text-white transition-colors"
                  >
                    Забыли пароль?
                  </button>
                )}
              </div>
            </div>
          )}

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
            {loading ? 'Подождите…' : submitText}
          </button>
        </form>

        <p className="mt-6 text-sm text-gray-400 text-center">
          {isForgot ? (
            <button
              onClick={() => switchMode('login')}
              className="text-[#B9B1FF] hover:text-white transition-colors font-medium"
            >
              Назад ко входу
            </button>
          ) : (
            <>
              {isLogin ? 'Нет аккаунта?' : 'Уже есть аккаунт?'}{' '}
              <button
                onClick={() => switchMode(isLogin ? 'register' : 'login')}
                className="text-[#B9B1FF] hover:text-white transition-colors font-medium"
              >
                {isLogin ? 'Зарегистрироваться' : 'Войти'}
              </button>
            </>
          )}
        </p>
      </div>
    </main>
  )
}
