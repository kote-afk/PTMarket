import { Suspense } from 'react'
import { getMods } from './data/queries'
import Catalog from './components/Catalog'

function Loader() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-40">
      <div className="w-10 h-10 rounded-full border-2 border-white/10 border-t-[#7C6EF0] animate-spin" />
      <p className="text-sm text-gray-500">Загрузка каталога…</p>
    </div>
  )
}

async function CatalogData() {
  const mods = await getMods()
  return <Catalog mods={mods} />
}

export default function Home() {
  return (
    <Suspense fallback={<Loader />}>
      <CatalogData />
    </Suspense>
  )
}
