'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '../../utils/supabase/client'

export default function DeleteModButton({ modId, photos = [], redirectTo }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)

  async function handleDelete() {
    if (!confirm('Удалить это объявление?')) return
    setBusy(true)
    const supabase = createClient()

    // Чистим фото из Storage (ошибки не критичны)
    const paths = photos.map((u) => u.split('/mod-photos/')[1]).filter(Boolean)
    if (paths.length) await supabase.storage.from('mod-photos').remove(paths)

    const { error } = await supabase.from('mods').delete().eq('id', modId)
    setBusy(false)
    if (error) {
      alert(error.message)
      return
    }
    if (redirectTo) router.push(redirectTo)
    router.refresh()
  }

  return (
    <button
      onClick={handleDelete}
      disabled={busy}
      className="text-xs font-medium px-3 py-1.5 rounded-lg border border-red-500/25 bg-red-500/10 text-red-400 hover:bg-red-500/20 disabled:opacity-50 transition-colors whitespace-nowrap"
    >
      {busy ? 'Удаляем…' : 'Удалить'}
    </button>
  )
}
