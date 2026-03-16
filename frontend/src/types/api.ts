// Auth
export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  name: string
  email: string
  password: string
}

export interface AuthResponse {
  token: string
  user: UserProfile
}

// User & Profile
export interface UserProfile {
  id: string
  name: string
  email: string
  role: 'user' | 'admin'
  createdAt?: string
  updatedAt?: string
}

export interface UpdateProfileRequest {
  name?: string
  email?: string
}

// Complaints
export type ComplaintStatus =
  | 'pending'
  | 'in_progress'
  | 'resolved'
  | 'rejected'
  | 'closed'

export type ComplaintCategory =
  | 'general'
  | 'billing'
  | 'technical'
  | 'service'
  | 'other'

export interface Complaint {
  id: string
  userId: string
  title: string
  description: string
  category: ComplaintCategory
  status: ComplaintStatus
  priority?: 'low' | 'medium' | 'high'
  createdAt: string
  updatedAt?: string
  response?: string
  respondedAt?: string
}

export interface CreateComplaintRequest {
  title: string
  description: string
  category: ComplaintCategory
  priority?: 'low' | 'medium' | 'high'
}

export interface UpdateComplaintStatusRequest {
  status: ComplaintStatus
}

export interface AddComplaintResponseRequest {
  response: string
}

// Admin & Reporting
export interface ComplaintListItem extends Complaint {
  user?: Pick<UserProfile, 'id' | 'name' | 'email'>
}

export interface CategoryReportItem {
  category: ComplaintCategory | string
  count: number
}

export interface ResolutionStatusReportItem {
  status: ComplaintStatus | string
  count: number
}
