import Link from 'next/link'
import Image from 'next/image'

export default function ModCard({ mod }) {
  return (
    <Link
      href={`/mod/${mod.id}`}
      className="group block bg-white/[0.04] border border-white/10 rounded-2xl overflow-hidden backdrop-blur-sm transition-all duration-300 hover:border-[#7C6EF0]/50 hover:bg-white/[0.06] hover:shadow-[0_8px_40px_-12px_rgba(124,110,240,0.5)] hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] bg-gradient-to-br from-[#1A1730] to-[#13111f] flex items-center justify-center">
        {mod.photos?.length ? (
          <Image
            src={mod.photos[0]}
            alt={mod.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover"
          />
        ) : (
          <span className="text-4xl opacity-40 transition-transform duration-300 group-hover:scale-110">
            🖊️
          </span>
        )}
        {mod.status === 'sold' && (
          <span className="absolute top-3 left-3 text-xs font-medium px-2.5 py-1 rounded-full bg-black/60 text-gray-200 border border-white/15 backdrop-blur-sm">
            Продано
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-white truncate group-hover:text-[#B9B1FF] transition-colors">
          {mod.name}
        </h3>
        <p className="mt-1 text-sm text-gray-400">{mod.type}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-semibold text-white">
            {mod.price.toLocaleString('ru-RU')} ₽
          </span>
          <span className="text-xs text-gray-500">@{mod.seller}</span>
        </div>
      </div>
    </Link>
  )
}
