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


export interface CreateItemRequest {
  title: string
  description: string
  category: string
  type: ItemType
  location: string
  eventDate?: string
  color?: string
}

export const createItem = async (
  item: CreateItemRequest,
): Promise<Item> => {
  const response = await api.post<Item>('/items', item)
  return response.data
}

export const getMyItems = async (): Promise<Item[]> => {
  const response = await api.get<Item[]>('/items/my-items')
  return response.data
}

export const getItemById = async (id: number): Promise<Item> => {
  const response = await api.get<Item>(`/items/${id}`)
  return response.data
}



export interface UpdateItemRequest {
  title: string
  description: string
  category: string
  location: string
  eventDate?: string
  color?: string
}

export const updateItem = async (
  id: number,
  item: UpdateItemRequest,
): Promise<Item> => {
  const response = await api.put<Item>(`/items/${id}`, item)
  return response.data
}

export const deleteItem = async (id: number): Promise<void> => {
  await api.delete(`/items/${id}`)
}
