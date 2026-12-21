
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
