import { apiClient } from './apiClient'
import type {
  Complaint,
  CreateComplaintRequest,
  UpdateComplaintStatusRequest,
  AddComplaintResponseRequest,
} from '../types/api'

export const complaintsService = {
  create: (data: CreateComplaintRequest) =>
    apiClient.post<Complaint>('/complaints', data),

  getById: (complaintId: string) =>
    apiClient.get<Complaint>(`/complaints/${complaintId}`),

  getByUserId: (userId: string) =>
    apiClient.get<Complaint[]>(`/complaints/user/${userId}`),

  updateStatus: (complaintId: string, data: UpdateComplaintStatusRequest) =>
    apiClient.put<Complaint>(`/complaints/${complaintId}/status`, data),

  addResponse: (complaintId: string, data: AddComplaintResponseRequest) =>
    apiClient.post<Complaint>(`/complaints/${complaintId}/response`, data),
}
