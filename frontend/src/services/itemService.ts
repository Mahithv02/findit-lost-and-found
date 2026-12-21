import api from './api'
import type { Item, ItemType } from '../types/item'

export interface ItemSearchParams {
  keyword?: string
  type?: ItemType
  category?: string
  location?: string
  page?: number
  size?: number
  sort?: string
}

export interface ItemPage {
  content: Item[]
  totalElements: number
  totalPages: number
  number: number
  size: number
  first: boolean
  last: boolean
  empty: boolean
}

export const getItems = async (
  params: ItemSearchParams = {},
): Promise<ItemPage> => {
  const response = await api.get<ItemPage>('/items/search', {
    params,
  })

  return response.data
}
