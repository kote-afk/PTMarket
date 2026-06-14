// Админ определяется по email. Реальная защита — в RLS-политиках Supabase;
// здесь только для показа кнопок модерации в интерфейсе.
export const ADMIN_EMAIL = 'kotetwink@gmail.com'

export const isAdmin = (user) => user?.email === ADMIN_EMAIL
