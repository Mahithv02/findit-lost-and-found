
import { useEffect, useState } from 'react'
import { getMyClaims } from '../services/claimService'
import type { Claim } from '../types/claim'

function MyClaimsPage() {
  const [claims, setClaims] = useState<Claim[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchClaims = async () => {
      try {
        setError('')
        const data = await getMyClaims()
        setClaims(data)
      } catch {
        setError('Unable to load your claims. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchClaims()
  }, [])

  const getStatusStyle = (status: Claim['status']) => {
    switch (status) {
      case 'PENDING':
        return 'bg-amber-100 text-amber-800'
      case 'APPROVED':
        return 'bg-green-100 text-green-800'
      case 'REJECTED':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-gray-500">Loading your claims...</p>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-600 mb-2">
            CLAIM ACTIVITY
          </p>
          <h1 className="text-3xl font-bold text-gray-900">
            My Claims
          </h1>
          <p className="text-gray-600 mt-2">
            Track the items you have submitted claims for.
          </p>
        </div>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {!error && claims.length === 0 && (
          <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
            <h2 className="text-xl font-semibold text-gray-900">
              No claims submitted yet
            </h2>
            <p className="mt-2 text-gray-600">
              When you submit a claim for a found item, it will appear here.
            </p>
          </div>
        )}

        <div className="space-y-4">
          {claims.map((claim) => (
            <article
              key={claim.claimId}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    Claim #{claim.claimId}
                  </p>
                  <h2 className="mt-1 text-xl font-semibold text-gray-900">
                    {claim.itemTitle}
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Item ID: {claim.itemId}
                  </p>
                </div>

                <span
                  className={`w-fit rounded-full px-3 py-1 text-sm font-semibold ${getStatusStyle(claim.status)}`}
                >
                  {claim.status}
                </span>
              </div>

              <div className="mt-5 border-t border-gray-100 pt-4">
                <p className="text-sm font-semibold text-gray-700">
                  Your claim message
                </p>
                <p className="mt-2 whitespace-pre-wrap text-gray-600">
                  {claim.message}
                </p>

                <p className="mt-4 text-xs text-gray-400">
                  Submitted: {new Date(claim.createdAt).toLocaleString()}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}

export default MyClaimsPage
