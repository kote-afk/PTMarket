'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '../../utils/supabase/client'

export default function MarkSoldButton({ modId, sold }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)

  async function toggle() {
    setBusy(true)
    const { error } = await createClient()
      .from('mods')
      .update({ status: sold ? 'new' : 'sold' })
      .eq('id', modId)
    setBusy(false)
    if (error) {
      alert(error.message)
      return
    }
    router.refresh()
  }

  return (
    <button
      onClick={toggle}
      disabled={busy}
      className="text-xs font-medium px-3 py-1.5 rounded-lg border border-[#7C6EF0]/30 bg-[#534AB7]/15 text-[#B9B1FF] hover:bg-[#534AB7]/25 disabled:opacity-50 transition-colors whitespace-nowrap"
    >
      {busy ? '…' : sold ? 'Вернуть в продажу' : 'Отметить проданным'}
    </button>
  )
}
