
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getItemById } from '../services/itemService'
import { getMyClaims, submitClaim } from '../services/claimService'
import { useAuth } from '../context/AuthContext'
import type { Item } from '../types/item'
import type { Claim } from '../types/claim'

function ItemDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuth()

  const [item, setItem] = useState<Item | null>(null)
  const [claim, setClaim] = useState<Claim | null>(null)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [claimLoading, setClaimLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [claimError, setClaimError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const fetchItem = async () => {
      try {
        if (!id || !Number.isInteger(Number(id)) || Number(id) <= 0) {
          setError('Invalid item ID.')
          return
        }

        const data = await getItemById(Number(id))
        setItem(data)
      } catch {
        setError('Unable to load this item. It may no longer be available.')
      } finally {
        setLoading(false)
      }
    }

    fetchItem()
  }, [id])

  useEffect(() => {
    if (!item || !user) return

    const fetchExistingClaim = async () => {
      setClaimLoading(true)
      setClaimError('')

      try {
        const claims = await getMyClaims()
        const existingClaim = claims.find(
          (existingClaim) => existingClaim.itemId === item.id,
        )

        setClaim(existingClaim ?? null)

        if (existingClaim?.status === 'REJECTED') {
          setMessage(existingClaim.message)
        }
      } catch {
        setClaimError(
          'Unable to check your previous claim. Please refresh the page and try again.',
        )
      } finally {
        setClaimLoading(false)
      }
    }

    fetchExistingClaim()
  }, [item, user])

  const handleSubmitClaim = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!item) return

    if (message.trim().length === 0) {
      setError('Please provide identifying details about this item.')
      return
    }

    try {
      setSubmitting(true)

      const response = await submitClaim(item.id, {
        message: message.trim(),
      })

      setClaim(response)
      setMessage('')
      setSuccess(
        claim?.status === 'REJECTED'
          ? 'Your claim has been resubmitted successfully.'
          : 'Your claim has been submitted successfully.',
      )
    } catch {
      setError(
        'Unable to submit your claim. Please check the details and try again.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-slate-500">Loading item details...</p>
      </div>
    )
  }

  if (error && !item) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-16">
        <p className="rounded-lg bg-red-50 p-4 text-red-700">{error}</p>
        <Link
          to="/items"
          className="mt-5 inline-block text-blue-600 hover:underline"
        >
          Back to Browse Items
        </Link>
      </main>
    )
  }

  if (!item) return null

  const isOwner = user?.userId === item.userId
  const canClaim =
    item.type === 'FOUND' && item.status === 'OPEN' && !isOwner

  const canSubmitClaim =
    canClaim && (!claim || claim.status === 'REJECTED')

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/items"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          ← Back to Browse Items
        </Link>

        <article className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                item.type === 'FOUND'
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-amber-50 text-amber-700'
              }`}
            >
              {item.type}
            </span>
            <span className="text-sm text-slate-500">{item.status}</span>
          </div>

          <h1 className="mt-5 text-3xl font-bold text-slate-900">
            {item.title}
          </h1>

          <p className="mt-4 whitespace-pre-wrap leading-7 text-slate-600">
            {item.description}
          </p>

          <div className="mt-8 grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2">
            <div>
              <p className="text-sm text-slate-500">Category</p>
              <p className="mt-1 font-medium text-slate-900">
                {item.category}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Location</p>
              <p className="mt-1 font-medium text-slate-900">
                {item.location}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Colour</p>
              <p className="mt-1 font-medium text-slate-900">
                {item.color || 'Not specified'}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Event date</p>
              <p className="mt-1 font-medium text-slate-900">
                {item.eventDate || 'Not specified'}
              </p>
            </div>
          </div>
        </article>

        {canSubmitClaim  && (
          <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-slate-900">
              {claim?.status === 'REJECTED'
                ? 'Resubmit Your Claim'
                : 'Claim this item'}
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Describe details that help establish ownership. Include unique
              marks, contents, model information, or other details that are
              not mentioned in the public item description.
            </p>

            {claimLoading ? (
              <p className="mt-5 text-sm text-slate-500">
                Checking your previous claim...
              </p>
            ) : claimError ? (
              <p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {claimError}
              </p>
            ) : claim?.status === 'PENDING' ? (
              <p role="status" className="mt-5 rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
                Your claim is currently under review by the item owner.
              </p>
            ) : claim?.status === 'APPROVED' ? (
              <p role="status" className="mt-5 rounded-lg bg-green-50 p-4 text-sm text-green-800">
                Your claim has been approved by the item owner.
              </p>
            ) : (
              <>
                {claim?.status === 'REJECTED' && (
                  <p className="mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">
                    Your previous claim was rejected. You can provide
                    additional identifying details and resubmit it.
                  </p>
                )}

                <form onSubmit={handleSubmitClaim} className="mt-5">
                  <label
                    htmlFor="claim-message"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    How can you identify this item?
                  </label>

                  <textarea
                    id="claim-message"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    maxLength={1000}
                    rows={5}
                    required
                    placeholder="Describe distinguishing details that only the owner would know..."
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
                  />

                  <p className="mt-1 text-right text-xs text-slate-400">
                    {message.length}/1000 characters
                  </p>

                  {error && (
                    <p role="alert" className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                      {error}
                    </p>
                  )}

                  {success && (
                    <p role="status" className="mt-3 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                      {success}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || message.trim().length === 0}
                    className="mt-5 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {submitting
                      ? 'Submitting...'
                      : claim?.status === 'REJECTED'
                        ? 'Resubmit Claim'
                        : 'Submit Claim'}
                  </button>
                </form>
              </>
            )}
          </section>
        )}

        {isOwner && (
          <p className="mt-6 rounded-lg bg-blue-50 p-4 text-sm text-blue-800">
            This item was reported by your account.
          </p>
        )}

        {!isOwner && !canClaim && (
          <p className="mt-6 rounded-lg bg-slate-100 p-4 text-sm text-slate-600">
            This item is not currently available for claiming.
          </p>
        )}
      </div>
    </main>
  )
}

export default ItemDetailsPage
