
import { useState, type SyntheticEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  createItem,
  type CreateItemRequest,
} from '../services/itemService'

function ReportItemPage() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState<CreateItemRequest>({
    title: '',
    description: '',
    category: '',
    type: 'LOST',
    location: '',
    eventDate: '',
    color: '',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (
    event: SyntheticEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.currentTarget

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = async (
    event: SyntheticEvent<HTMLFormElement>,
  ) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    setLoading(true)

    try {
      const payload: CreateItemRequest = {
        ...formData,
        eventDate: formData.eventDate || undefined,
        color: formData.color?.trim() || undefined,
      }

      await createItem(payload)

      setSuccess('Your item has been reported successfully.')

      setTimeout(() => {
        navigate('/items')
      }, 1200)
    } catch (err) {
      console.error('Failed to report item:', err)
      setError(
        'Unable to report your item. Please check your details and try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
            Help the community
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Report an Item
          </h1>

          <p className="mt-3 text-slate-600">
            Share the details of a lost or found item to help
            reunite people with their belongings.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          {error && (
            <div
              role="alert"
              className="rounded-lg bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {success && (
            <div
              role="status"
              className="rounded-lg bg-green-50 p-4 text-sm text-green-700"
            >
              {success}
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              What are you reporting?
            </label>

            <div className="grid grid-cols-2 gap-3">
              {(['LOST', 'FOUND'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() =>
                    setFormData((previous) => ({
                      ...previous,
                      type,
                    }))
                  }
                  className={`rounded-xl border px-4 py-3 font-semibold transition ${
                    formData.type === type
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-slate-200 text-slate-600 hover:border-slate-400'
                  }`}
                >
                  {type === 'LOST' ? 'I Lost Something' : 'I Found Something'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="title"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Item title *
            </label>

            <input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              maxLength={150}
              placeholder="e.g. Black leather wallet"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Description *
            </label>

            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              maxLength={1000}
              rows={4}
              placeholder="Describe the item and any identifying details..."
              className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <p className="mt-1 text-right text-xs text-slate-400">
              {formData.description.length}/1000 characters
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="category"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Category *
              </label>

              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select category</option>
                <option value="Electronics">Electronics</option>
                <option value="Documents">Documents</option>
                <option value="Bags">Bags</option>
                <option value="Clothing">Clothing</option>
                <option value="Accessories">Accessories</option>
                <option value="Keys">Keys</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="color"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Colour
              </label>

              <input
                id="color"
                name="color"
                value={formData.color}
                onChange={handleChange}
                maxLength={100}
                placeholder="e.g. Black"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="location"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Location *
            </label>

            <input
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              maxLength={150}
              placeholder="e.g. MG Road, Bengaluru"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor="eventDate"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Date lost or found
            </label>

            <input
              id="eventDate"
              name="eventDate"
              type="date"
              value={formData.eventDate}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="border-t border-slate-200 pt-6">
            <p className="mb-4 text-xs text-slate-500">
              Fields marked with * are required.
            </p>

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => navigate('/items')}
                className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Submitting...' : 'Submit Report'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ReportItemPage
