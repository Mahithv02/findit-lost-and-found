export type ItemType = 'LOST' | 'FOUND'

export type ItemStatus =
  | 'OPEN'
  | 'CLAIMED'
  | 'RETURNED'
  | 'CLOSED'

export interface Item {
  id: number
  title: string
  description: string
  category: string
  type: ItemType
  status: ItemStatus
  location: string
  eventDate: string
  color: string
  userId: number
  createdAt: string
}
