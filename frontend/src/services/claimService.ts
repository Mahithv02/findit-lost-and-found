
import api from './api'
import type { Claim, CreateClaimRequest } from '../types/claim'

export type ClaimDecision = 'APPROVED' | 'REJECTED'

// Submit a claim for a found item
export const submitClaim = async (
  itemId: number,
  request: CreateClaimRequest,
): Promise<Claim> => {
  const response = await api.post<Claim>(
    `/claims/items/${itemId}`,
    request,
  )

  return response.data
}

// Get claims received for your reported items
export const getReceivedClaims = async (): Promise<Claim[]> => {
  const response = await api.get<Claim[]>('/claims/received')
  return response.data
}

// Approve or reject a received claim
export const reviewClaim = async (
  claimId: number,
  decision: ClaimDecision,
): Promise<Claim> => {
  const response = await api.put<Claim>(
    `/claims/${claimId}/review`,
    null,
    { params: { decision } },
  )

  return response.data
}

// Get claims submitted by the logged-in user
export const getMyClaims = async (): Promise<Claim[]> => {
  const response = await api.get<Claim[]>('/claims/my-claims')
  return response.data
}
