
import { useEffect, useState } from 'react'
import {
  getReceivedClaims,
  reviewClaim,
} from '../services/claimService'
import type { Claim, ClaimStatus } from '../types/claim'

function ReceivedClaimsPage() {
  const [claims, setClaims] = useState<Claim[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [processingClaimId, setProcessingClaimId] = useState<number | null>(null)

  useEffect(() => {
    let isActive = true

    const loadClaims = async () => {
      try {
        const data = await getReceivedClaims()

        if (isActive) {
          setClaims(data)
        }
      } catch {
        if (isActive) {
          setError('Unable to load received claims. Please try again.')
        }
      } finally {
        if (isActive) {
          setLoading(false)
        }
      }
    }

    void loadClaims()

    return () => {
      isActive = false
    }
  }, [])

  const handleReview = async (
    claimId: number,
    decision: 'APPROVED' | 'REJECTED',
  ) => {
    const action = decision === 'APPROVED' ? 'approve' : 'reject'

    if (!window.confirm(`Are you sure you want to ${action} this claim?`)) {
      return
    }

    try {
      setProcessingClaimId(claimId)
      setError('')

      const updatedClaim = await reviewClaim(claimId, decision)

      setClaims((currentClaims) =>
        currentClaims.map((claim) =>
          claim.claimId === claimId ? updatedClaim : claim,
        ),
      )
    } catch {
      setError('Unable to review this claim. Please try again.')
    } finally {
      setProcessingClaimId(null)
    }
  }

  const getStatusStyle = (status: ClaimStatus) => {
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
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-gray-500">Loading received claims...</p>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold text-blue-600">
            OWNER DASHBOARD
          </p>
          <h1 className="text-3xl font-bold text-gray-900">
            Received Claims
          </h1>
          <p className="mt-2 text-gray-600">
            Review people claiming items that you have reported as found.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {claims.length === 0 && !error && (
          <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
            <h2 className="text-xl font-semibold text-gray-900">
              No claims received yet
            </h2>
            <p className="mt-2 text-gray-600">
              Claims submitted for your found items will appear here.
            </p>
          </div>
        )}

        <div className="space-y-5">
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
                  <p className="mt-2 text-sm text-gray-600">
                    Claimed by: {claim.claimantName}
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
                  Claimant's identifying details
                </p>
                <p className="mt-2 whitespace-pre-wrap text-gray-600">
                  {claim.message}
                </p>

                <p className="mt-4 text-xs text-gray-400">
                  Submitted: {new Date(claim.createdAt).toLocaleString()}
                </p>
              </div>

              {claim.status === 'PENDING' && (
                <div className="mt-5 flex flex-wrap gap-3 border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    disabled={processingClaimId === claim.claimId}
                    onClick={() => handleReview(claim.claimId, 'APPROVED')}
                    className="rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {processingClaimId === claim.claimId
                      ? 'Processing...'
                      : 'Approve Claim'}
                  </button>

                  <button
                    type="button"
                    disabled={processingClaimId === claim.claimId}
                    onClick={() => handleReview(claim.claimId, 'REJECTED')}
                    className="rounded-lg border border-red-300 px-5 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Reject Claim
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}

export default ReceivedClaimsPage
