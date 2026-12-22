
export type ClaimStatus = 'PENDING' | 'APPROVED' | 'REJECTED'

export interface Claim {
  claimId: number
  itemId: number
  itemTitle: string
  claimantId: number
  claimantName: string
  message: string
  status: ClaimStatus
  createdAt: string
}

export interface CreateClaimRequest {
  message: string
}
