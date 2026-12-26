
import { useEffect, useState, type SyntheticEvent } from 'react'
import { Link } from 'react-router-dom'

import {
  getMyItems,
  updateItem,
  deleteItem,
  type UpdateItemRequest,
} from '../services/itemService'

import type { Item } from '../types/item'

function MyItemsPage() {
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const [editingItem, setEditingItem] = useState<Item | null>(null)
  const [formData, setFormData] = useState<UpdateItemRequest>({
    title: '',
    description: '',
    category: '',
    location: '',
    eventDate: '',
    color: '',
  })

  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState<number | null>(null)

 useEffect(() => {
  let isActive = true

  const loadItems = async () => {
    try {
      const data = await getMyItems()

      if (isActive) {
        setItems(data)
      }
    } catch (err) {
      console.error('Failed to fetch my items:', err)

      if (isActive) {
        setError('Unable to load your items. Please try again.')
      }
    } finally {
      if (isActive) {
        setLoading(false)
      }
    }
  }

  void loadItems()

  return () => {
    isActive = false
  }
}, [])

  const handleEdit = (item: Item) => {
    setEditingItem(item)

    setFormData({
      title: item.title,
      description: item.description,
      category: item.category,
      location: item.location,
      eventDate: item.eventDate || '',
      color: item.color || '',
    })

    setMessage('')
    setError('')
  }

  const handleChange = (
    event: SyntheticEvent<
      HTMLInputElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = event.currentTarget

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleUpdate = async (
    event: SyntheticEvent<HTMLFormElement>,
  ) => {
    event.preventDefault()

    if (!editingItem) return

    try {
      setSaving(true)
      setError('')
      setMessage('')

      const payload: UpdateItemRequest = {
        ...formData,
        eventDate: formData.eventDate || undefined,
        color: formData.color?.trim() || undefined,
      }

      const updatedItem = await updateItem(
        editingItem.id,
        payload,
      )

      setItems((previous) =>
        previous.map((item) =>
          item.id === updatedItem.id ? updatedItem : item,
        ),
      )

      setEditingItem(null)
      setMessage('Item updated successfully.')
    } catch (err) {
      console.error('Failed to update item:', err)
      setError('Unable to update the item. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (item: Item) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${item.title}"? This action cannot be undone.`,
    )

    if (!confirmed) return

    try {
      setDeletingId(item.id)
      setError('')
      setMessage('')

      await deleteItem(item.id)

      setItems((previous) =>
        previous.filter((existing) => existing.id !== item.id),
      )

      setMessage('Item deleted successfully.')

      if (editingItem?.id === item.id) {
        setEditingItem(null)
      }
    } catch (err) {
      console.error('Failed to delete item:', err)
      setError('Unable to delete the item. Please try again.')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-6xl">

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
              Your activity
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              My Items
            </h1>

            <p className="mt-2 text-slate-600">
              Manage the lost and found items you have reported.
            </p>
          </div>

          <Link
            to="/report"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            + Report an Item
          </Link>
        </div>

        {message && (
          <div
            role="status"
            className="mb-5 rounded-lg bg-green-50 p-4 text-sm text-green-700"
          >
            {message}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-5 rounded-lg bg-red-50 p-4 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {loading && (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-slate-600">
            Loading your items...
          </div>
        )}

        {!loading && !error && items.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
            <h2 className="text-xl font-semibold text-slate-900">
              You haven't reported any items yet.
            </h2>

            <p className="mt-2 text-slate-600">
              Report a lost or found item to get started.
            </p>

            <Link
              to="/report"
              className="mt-6 inline-flex rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Report Your First Item
            </Link>
          </div>
        )}

        {!loading && items.length > 0 && (
          <>
            <p className="mb-5 text-sm text-slate-600">
              You have reported{' '}
              <span className="font-semibold text-slate-900">
                {items.length}
              </span>{' '}
              item(s).
            </p>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        item.type === 'LOST'
                          ? 'bg-red-50 text-red-700'
                          : 'bg-green-50 text-green-700'
                      }`}
                    >
                      {item.type}
                    </span>

                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                      {item.status}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-slate-900">
                    {item.title}
                  </h2>

                  <p className="mt-2 line-clamp-3 text-sm text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                    <p>
                      <strong className="text-slate-800">Category:</strong>{' '}
                      {item.category}
                    </p>

                    <p>
                      <strong className="text-slate-800">Location:</strong>{' '}
                      {item.location}
                    </p>

                    <p>
                      <strong className="text-slate-800">Date:</strong>{' '}
                      {item.eventDate || 'Not specified'}
                    </p>

                    {item.color && (
                      <p>
                        <strong className="text-slate-800">Colour:</strong>{' '}
                        {item.color}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 flex gap-3 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => handleEdit(item)}
                      className="flex-1 rounded-lg border border-blue-200 px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      disabled={deletingId === item.id}
                      className="flex-1 rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-50"
                    >
                      {deletingId === item.id ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {editingItem && (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">
                Edit Item
              </h2>

              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="text-sm font-semibold text-slate-500 hover:text-slate-900"
              >
                Cancel
              </button>
            </div>

            <p className="mb-6 text-sm text-slate-500">
              Editing: {editingItem.title} ({editingItem.type})
            </p>

            <form onSubmit={handleUpdate} className="space-y-5">
              <div>
                <label
                  htmlFor="edit-title"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Item title *
                </label>

                <input
                  id="edit-title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  maxLength={150}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-description"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Description *
                </label>

                <textarea
                  id="edit-description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  maxLength={1000}
                  rows={4}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="edit-category"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Category *
                  </label>

                  <input
                    id="edit-category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-color"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Colour
                  </label>

                  <input
                    id="edit-color"
                    name="color"
                    value={formData.color || ''}
                    onChange={handleChange}
                    maxLength={100}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="edit-location"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Location *
                </label>

                <input
                  id="edit-location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  maxLength={150}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-eventDate"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Date lost or found
                </label>

                <input
                  id="edit-eventDate"
                  name="eventDate"
                  type="date"
                  value={formData.eventDate || ''}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>
        )}
      </div>
    </main>
  )
}

export default MyItemsPage
