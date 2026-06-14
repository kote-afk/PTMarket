'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '../../utils/supabase/client'

// Inline-редактирование поля в user_metadata Supabase (ник, город и т.п.)
export default function EditableMeta({
  field,
  value,
  prefix = '',
  display = 'sub', // 'title' | 'sub'
  placeholder,
  emptyText,
  required = false,
  syncMods = false,
}) {
  const router = useRouter()
  const [editing, setEditing] = useState(false)
  const [val, setVal] = useState(value)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const isTitle = display === 'title'
  const textClass = isTitle ? 'text-2xl font-semibold text-white' : 'text-sm text-gray-400'

  async function save() {
    const v = val.trim()
    if (required && !v) {
      setError('Не может быть пустым')
      return
    }
    setSaving(true)
    setError('')
    const supabase = createClient()
    const { data, error } = await supabase.auth.updateUser({ data: { [field]: v } })
    if (error) {
      setSaving(false)
      setError(error.message)
      return
    }
    // Проставляем значение во все объявления продавца (для контакта-телеграма)
    if (syncMods && data?.user) {
      await supabase.from('mods').update({ [field]: v }).eq('seller_id', data.user.id)
    }
    setSaving(false)
    setEditing(false)
    router.refresh()
  }

  if (!editing) {
    return (
      <div className={`flex items-center gap-2 ${isTitle ? '' : 'mt-1'}`}>
        <span className={value ? textClass : `${textClass} opacity-60`}>
          {prefix}
          {value || emptyText}
        </span>
        <button
          onClick={() => {
            setVal(value)
            setError('')
            setEditing(true)
          }}
          className="text-xs text-gray-400 hover:text-white transition-colors"
          title="Изменить"
        >
          ✏️
        </button>
      </div>
    )
  }

  return (
    <div className={`flex items-center gap-2 flex-wrap ${isTitle ? '' : 'mt-1'}`}>
      <span className={isTitle ? 'text-2xl font-semibold text-gray-500' : 'text-sm text-gray-400'}>
        {prefix}
      </span>
      <input
        value={val}
        onChange={(e) => setVal(e.target.value)}
        autoFocus
        maxLength={40}
        placeholder={placeholder}
        className={`px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-white outline-none transition-all focus:border-[#7C6EF0]/60 ${
          isTitle ? '' : 'text-sm'
        }`}
      />
      <button
        onClick={save}
        disabled={saving}
        className="text-sm font-medium px-3 py-1.5 rounded-lg bg-[#534AB7] hover:bg-[#5f55cc] text-white disabled:opacity-50 transition-colors"
      >
        {saving ? '…' : 'Сохранить'}
      </button>
      <button
        onClick={() => {
          setEditing(false)
          setError('')
        }}
        className="text-sm px-3 py-1.5 rounded-lg text-gray-400 hover:text-white transition-colors"
      >
        Отмена
      </button>
      {error && <span className="w-full text-sm text-red-400">{error}</span>}
    </div>
  )
}
