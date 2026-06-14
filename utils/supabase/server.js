import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

// Клиент Supabase для сервера (серверные компоненты, экшены)
export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // setAll вызван из серверного компонента — игнорируем, сессию обновит middleware
          }
        },
      },
    }
  )
}
