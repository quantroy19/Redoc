import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface Item {
  id: number
  name: string
  type: string
  category: string
  price: number
  image: string | null
  deletedAt: string | null
  createdAt: string
  updatedAt: string
}

export interface CreateItemDto {
  name: string
  type: string
  category: string
  price: number
  image?: string
}

export interface UpdateItemDto {
  name?: string
  type?: string
  category?: string
  price?: number
  image?: string
}

export interface QueryItemsParams {
  page?: number
  limit?: number
  sortBy?: 'name' | 'type' | 'category' | 'price' | 'createdAt' | 'updatedAt'
  sortOrder?: 'asc' | 'desc'
  search?: string
  type?: string
  category?: string
}

export interface PaginatedResponse {
  items: Item[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export const itemsApi = {
  getAll: async (params?: QueryItemsParams): Promise<PaginatedResponse> => {
    const response = await api.get<PaginatedResponse>('/items', { params })
    return response.data
  },

  getOne: async (id: number): Promise<Item> => {
    const response = await api.get<Item>(`/items/${id}`)
    return response.data
  },

  create: async (data: CreateItemDto): Promise<Item> => {
    const response = await api.post<Item>('/items', data)
    return response.data
  },

  update: async (id: number, data: UpdateItemDto): Promise<Item> => {
    const response = await api.patch<Item>(`/items/${id}`, data)
    return response.data
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/items/${id}`)
  },
}

export const uploadApi = {
  uploadImage: async (file: File): Promise<{ url: string; fileName: string }> => {
    const formData = new FormData()
    formData.append('file', file)
    const response = await api.post<{ url: string; fileName: string }>('/upload/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  },
}

export default api
