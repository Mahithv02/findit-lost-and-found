
export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  message: string
  userId: number
  name: string
  email: string
  token: string
}

export interface AuthUser {
  userId: number
  name: string
  email: string
}
export interface RegisterRequest {
  name: string
  email: string
  password: string
}

export interface RegisterResponse {
  id: number
  name: string
  email: string
}