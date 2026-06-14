'use client'

import { useState } from 'react'
import ModCard from './ModCard'

const FILTERS = [
  { label: 'Все', match: () => true },
  { label: 'до 1000₽', match: (m) => m.price < 1000 },
  { label: '1000–2000₽', match: (m) => m.price >= 1000 && m.price <= 2000 },
  { label: 'от 2000₽', match: (m) => m.price > 2000 },
]

const SORTS = {
  new: { label: 'Сначала новые', fn: (a, b) => new Date(b.created_at) - new Date(a.created_at) },
  cheap: { label: 'Сначала дешёвые', fn: (a, b) => a.price - b.price },
  expensive: { label: 'Сначала дорогие', fn: (a, b) => b.price - a.price },
}

export default function Catalog({ mods }) {
  const [activeFilter, setActiveFilter] = useState('Все')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('new')

  const filter = FILTERS.find((f) => f.label === activeFilter) ?? FILTERS[0]
  const q = query.trim().toLowerCase()

  const list = mods
    .filter(filter.match)
    .filter((m) => {
      if (!q) return true
      return (
        m.name.toLowerCase().includes(q) ||
        m.seller.toLowerCase().includes(q) ||
        m.type.toLowerCase().includes(q)
      )
    })
    .sort(SORTS[sort].fn)

  return (
    <main className="max-w-6xl mx-auto px-4">
      {/* Hero */}
      <section className="pt-20 pb-10 text-center">
        <span className="inline-block mb-5 text-xs font-medium tracking-wide px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300">
          ✦ Свободная площадка для купле-продажи
        </span>
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-white">
          Моды для{' '}
          <span className="bg-gradient-to-r from-[#B9B1FF] via-[#7C6EF0] to-[#534AB7] bg-clip-text text-transparent">
            пенспиннинга
          </span>
        </h1>
        <p className="mt-5 text-lg text-gray-400 max-w-xl mx-auto">
          Покупай и продавай моды, номоды
        </p>

        <div className="mt-9 max-w-xl mx-auto">
          <div className="relative group">
            <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-[#534AB7]/40 to-[#7C6EF0]/40 opacity-0 blur transition-opacity duration-300 group-focus-within:opacity-100" />
            <div className="relative">
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35M11 18a7 7 0 110-14 7 7 0 010 14z"
                />
              </svg>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Найти мод, боди или продавца…"
                className="relative w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none transition-all focus:border-[#7C6EF0]/60"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Фильтры-чипы */}
      <section className="flex flex-wrap gap-2 justify-center pb-8">
        {FILTERS.map((f) => {
          const active = f.label === activeFilter
          return (
            <button
              key={f.label}
              onClick={() => setActiveFilter(f.label)}
              className={`text-sm font-medium px-4 py-2 rounded-full border transition-all ${
                active
                  ? 'bg-[#534AB7] border-[#7C6EF0]/50 text-white shadow-[0_0_20px_-4px_rgba(124,110,240,0.8)]'
                  : 'bg-white/5 border-white/10 text-gray-400 hover:border-[#7C6EF0]/40 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          )
        })}
      </section>

      {/* Сортировка */}
      <div className="flex justify-end pb-5">
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="text-sm bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-gray-300 outline-none transition-all focus:border-[#7C6EF0]/60"
        >
          {Object.entries(SORTS).map(([k, v]) => (
            <option key={k} value={k} className="bg-[#0E0D1A]">
              {v.label}
            </option>
          ))}
        </select>
      </div>

      {/* Сетка карточек */}
      <section className="pb-20">
        {list.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {list.map((mod) => (
              <ModCard key={mod.id} mod={mod} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center text-gray-400">
            <p className="text-lg">{mods.length === 0 ? 'Пока нет объявлений' : 'Ничего не найдено'}</p>
            <p className="mt-1 text-sm">
              {mods.length === 0 ? 'Будь первым — создай объявление' : 'Попробуй изменить фильтр или запрос'}
            </p>
          </div>
        )}
      </section>
    </main>
  )
}
