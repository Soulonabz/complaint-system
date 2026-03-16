import { apiClient } from './apiClient'
import type { LoginRequest, RegisterRequest, AuthResponse } from '../types/api'

export const authService = {
  register: (data: RegisterRequest) =>
    apiClient.post<AuthResponse>('/auth/register', data),

  login: (data: LoginRequest) =>
    apiClient.post<AuthResponse>('/auth/login', data),
}
