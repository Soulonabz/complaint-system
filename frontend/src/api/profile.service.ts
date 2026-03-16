import { apiClient } from './apiClient'
import type { UserProfile, UpdateProfileRequest } from '../types/api'

export const profileService = {
  getProfile: () => apiClient.get<UserProfile>('/users/profile'),

  updateProfile: (data: UpdateProfileRequest) =>
    apiClient.put<UserProfile>('/users/profile', data),
}
