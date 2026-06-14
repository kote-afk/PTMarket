'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '../../utils/supabase/client'

const FIELD =
  'w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none transition-all focus:border-[#7C6EF0]/60'

const MAX_PHOTOS = 6
const MAX_SIZE = 5 * 1024 * 1024 // 5 МБ

export default function SellForm({ mod }) {
  const router = useRouter()
  const isEdit = Boolean(mod)

  // Фото: { url, file? } — существующие имеют только url, новые — file + превью-url
  const [photos, setPhotos] = useState(() => (mod?.photos || []).map((url) => ({ url })))
  const [form, setForm] = useState({
    name: mod?.name || '',
    type: mod?.type || '',
    weight: mod?.weight ?? '',
    length: mod?.length ?? '',
    price: mod?.price ?? '',
    description: mod?.description || '',
    tags: (mod?.tags || []).join(', '),
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  function addPhotos(e) {
    setError('')
    const incoming = Array.from(e.target.files)
    e.target.value = ''

    const accepted = []
    for (const file of incoming) {
      if (file.size > MAX_SIZE) {
        setError(`Файл «${file.name}» больше 5 МБ`)
        continue
      }
      accepted.push({ file, url: URL.createObjectURL(file) })
    }

    setPhotos((p) => {
      const room = MAX_PHOTOS - p.length
      if (accepted.length > room) {
        setError(`Можно добавить максимум ${MAX_PHOTOS} фото`)
        accepted.slice(Math.max(room, 0)).forEach((a) => URL.revokeObjectURL(a.url))
      }
      return [...p, ...accepted.slice(0, Math.max(room, 0))]
    })
  }

  function removePhoto(i) {
    setPhotos((p) => {
      if (p[i].file) URL.revokeObjectURL(p[i].url)
      return p.filter((_, idx) => idx !== i)
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error('Сессия истекла — войди заново')

      // Существующие фото оставляем как есть, новые — загружаем
      const photoUrls = []
      for (const p of photos) {
        if (!p.file) {
          photoUrls.push(p.url)
          continue
        }
        const ext = p.file.name.split('.').pop()
        const path = `${user.id}/${crypto.randomUUID()}.${ext}`
        const { error: upErr } = await supabase.storage.from('mod-photos').upload(path, p.file)
        if (upErr) throw upErr
        const { data } = supabase.storage.from('mod-photos').getPublicUrl(path)
        photoUrls.push(data.publicUrl)
      }

      const tags = form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)

      // Только содержимое мода — личность продавца при редактировании не трогаем
      const content = {
        name: form.name,
        type: form.type,
        weight: form.weight ? Number(form.weight) : null,
        length: form.length ? Number(form.length) : null,
        price: Number(form.price),
        description: form.description || null,
        tags,
        photos: photoUrls,
      }

      if (isEdit) {
        const { error: updErr } = await supabase.from('mods').update(content).eq('id', mod.id)
        if (updErr) throw updErr
        // Удаляем из Storage фото, которые убрали при редактировании
        const removed = (mod.photos || []).filter((u) => !photoUrls.includes(u))
        const paths = removed.map((u) => u.split('/mod-photos/')[1]).filter(Boolean)
        if (paths.length) await supabase.storage.from('mod-photos').remove(paths)
      } else {
        const nick = user.user_metadata?.nick || user.email.split('@')[0]
        const { error: insErr } = await supabase.from('mods').insert({
          seller_id: user.id,
          seller: nick,
          telegram: user.user_metadata?.telegram || null,
          ...content,
        })
        if (insErr) throw insErr
      }

      router.push('/profile')
      router.refresh()
    } catch (err) {
      setError(err.message || 'Не удалось сохранить')
      setSaving(false)
    }
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold text-white">
        {isEdit ? 'Редактировать объявление' : 'Создать объявление'}
      </h1>
      <p className="mt-1 text-sm text-gray-400">
        {isEdit ? 'Измени данные мода и сохрани' : 'Расскажи о своём моде и выстави его на продажу'}
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        {/* Фото */}
        <div>
          <label className="block text-sm text-gray-400 mb-1.5">Фото</label>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {photos.map((p, i) => (
              <div key={p.url} className="relative aspect-square rounded-xl overflow-hidden border border-white/10">
                <img src={p.url} alt="" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removePhoto(i)}
                  className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/60 text-white text-sm flex items-center justify-center hover:bg-black/80"
                >
                  ✕
                </button>
              </div>
            ))}
            {photos.length < MAX_PHOTOS && (
              <label className="aspect-square rounded-xl border border-dashed border-white/15 bg-white/[0.03] flex flex-col items-center justify-center cursor-pointer text-gray-500 hover:border-[#7C6EF0]/50 hover:text-gray-300 transition-colors">
                <span className="text-2xl leading-none">＋</span>
                <span className="mt-1 text-xs">Добавить</span>
                <input type="file" accept="image/*" multiple onChange={addPhotos} className="hidden" />
              </label>
            )}
          </div>
          <p className="mt-1.5 text-xs text-gray-500">До {MAX_PHOTOS} фото, каждое до 5 МБ</p>
        </div>

        {/* Название */}
        <div>
          <label className="block text-sm text-gray-400 mb-1.5">Название</label>
          <input required type="text" value={form.name} onChange={set('name')} placeholder="Например, Buster CYL" className={FIELD} />
        </div>

        {/* Боди */}
        <div>
          <label className="block text-sm text-gray-400 mb-1.5">Боди</label>
          <input required type="text" value={form.type} onChange={set('type')} placeholder="Например, Comssa" className={FIELD} />
        </div>

        {/* Вес + Длина */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Вес, г</label>
            <input type="number" min="0" value={form.weight} onChange={set('weight')} placeholder="18" className={FIELD} />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Длина, см</label>
            <input type="number" min="0" value={form.length} onChange={set('length')} placeholder="21" className={FIELD} />
          </div>
        </div>

        {/* Цена */}
        <div>
          <label className="block text-sm text-gray-400 mb-1.5">Цена, ₽</label>
          <input required type="number" min="0" value={form.price} onChange={set('price')} placeholder="1290" className={FIELD} />
        </div>

        {/* Описание */}
        <div>
          <label className="block text-sm text-gray-400 mb-1.5">Описание</label>
          <textarea
            rows={4}
            value={form.description}
            onChange={set('description')}
            placeholder="Состояние, особенности, история мода…"
            className={`${FIELD} resize-none`}
          />
        </div>

        {/* Теги */}
        <div>
          <label className="block text-sm text-gray-400 mb-1.5">Теги</label>
          <input type="text" value={form.tags} onChange={set('tags')} placeholder="Новичковый, павер, джеб" className={FIELD} />
          <p className="mt-1.5 text-xs text-gray-500">Через запятую</p>
        </div>

        {error && (
          <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{error}</p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-[#534AB7] hover:bg-[#5f55cc] disabled:opacity-50 text-white font-medium py-3.5 rounded-xl transition-all shadow-[0_0_24px_-6px_rgba(124,110,240,0.9)]"
        >
          {saving ? 'Сохраняем…' : isEdit ? 'Сохранить' : 'Опубликовать'}
        </button>
      </form>
    </main>
  )
}
