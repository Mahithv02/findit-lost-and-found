
import { Link } from 'react-router-dom'
import type { Item } from '../../types/item'

interface ItemCardProps {
  item: Item
}

function ItemCard({ item }: ItemCardProps) {
  const isLost = item.type === 'LOST'

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            isLost
              ? 'bg-amber-50 text-amber-700'
              : 'bg-emerald-50 text-emerald-700'
          }`}
        >
          {item.type}
        </span>

        <span className="text-xs text-slate-500">
          {item.status}
        </span>
      </div>

      <h2 className="mt-4 text-lg font-semibold text-slate-900">
        {item.title}
      </h2>

      <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
        {item.description}
      </p>

      <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-500">
        <p>Category: {item.category}</p>
        <p>Location: {item.location}</p>
        <p>Event date: {item.eventDate || 'Not specified'}</p>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <Link
          to={`/items/${item.id}`}
          className="inline-flex rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          View Details
        </Link>
      </div>
    </article>
  )
}

export default ItemCard
