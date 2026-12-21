import { useEffect, useState, type SyntheticEvent } from 'react'
import ItemCard from '../components/common/ItemCard'
import { getItems } from '../services/itemService'
import type { Item, ItemType } from '../types/item'

function BrowseItems() {
  const [items, setItems] = useState<Item[]>([])
  const [keyword, setKeyword] = useState('')
  const [type, setType] = useState<ItemType | ''>('')
  const [category, setCategory] = useState('')
  const [location, setLocation] = useState('')

  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [filters, setFilters] = useState({
    keyword: '',
    type: '' as ItemType | '',
    category: '',
    location: '',
  })

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await getItems({
          ...filters,
          type: filters.type || undefined,
          page,
          size: 6,
          sort: 'createdAt,desc',
        })

        setItems(response.content)
        setTotalPages(response.totalPages)
      } catch {
        setError(
          'Unable to load items. Please check your connection and try again.',
        )
      } finally {
        setLoading(false)
      }
    }

    fetchItems()
  }, [filters, page])

    const handleSearch = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault()

    setPage(0)
    setFilters({
      keyword,
      type,
      category,
      location,
    })
  }

  const handleReset = () => {
    setKeyword('')
    setType('')
    setCategory('')
    setLocation('')
    setPage(0)

    setFilters({
      keyword: '',
      type: '',
      category: '',
      location: '',
    })
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          Find what matters
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          Browse Items
        </h1>

        <p className="mt-3 text-slate-600">
          Search through reported lost and found items.
        </p>
      </div>

      <form
        onSubmit={handleSearch}
        className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <input
            type="text"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="Search by keyword"
            className="rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
          />

          <select
            value={type}
            onChange={(event) =>
              setType(event.target.value as ItemType | '')
            }
            className="rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
          >
            <option value="">All item types</option>
            <option value="LOST">Lost items</option>
            <option value="FOUND">Found items</option>
          </select>

          <input
            type="text"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            placeholder="Category"
            className="rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
          />

          <input
            type="text"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="Location"
            className="rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
          />
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Search Items
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Clear Filters
          </button>
        </div>
      </form>

      {loading ? (
        <div className="py-16 text-center text-slate-500">
          Loading items...
        </div>
      ) : error ? (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-700"
        >
          {error}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
          <h2 className="text-lg font-semibold text-slate-900">
            No items found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Try changing your search or clearing the filters.
          </p>
        </div>
      ) : (
        <>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Reported Items
            </h2>

            <span className="text-sm text-slate-500">
              Page {page + 1} of {totalPages}
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                type="button"
                disabled={page === 0}
                onClick={() => setPage((current) => current - 1)}
                className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <span className="text-sm text-slate-600">
                {page + 1} / {totalPages}
              </span>

              <button
                type="button"
                disabled={page >= totalPages - 1}
                onClick={() => setPage((current) => current + 1)}
                className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default BrowseItems
