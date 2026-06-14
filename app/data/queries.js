import { createClient } from '../../utils/supabase/server'

// Все запросы устойчивы к отсутствию таблицы/бэкенда: при ошибке возвращают пусто.

export async function getMods() {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('mods')
      .select('*')
      .neq('status', 'sold')
      .order('created_at', { ascending: false })
    if (error) throw error
    return data || []
  } catch {
    return []
  }
}

export async function getModById(id) {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase.from('mods').select('*').eq('id', id).maybeSingle()
    if (error) throw error
    return data
  } catch {
    return null
  }
}

export async function getModsBySeller(sellerId) {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('mods')
      .select('*')
      .eq('seller_id', sellerId)
      .order('created_at', { ascending: false })
    if (error) throw error
    return data || []
  } catch {
    return []
  }
}
