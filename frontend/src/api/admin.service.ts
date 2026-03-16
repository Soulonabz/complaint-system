import { apiClient } from './apiClient'
import type {
  ComplaintListItem,
  CategoryReportItem,
  ResolutionStatusReportItem,
} from '../types/api'

export const adminService = {
  getAllComplaints: () =>
    apiClient.get<ComplaintListItem[]>('/admin/complaints'),

  getComplaintCategoryReport: () =>
    apiClient.get<CategoryReportItem[]>('/reports/complaint-category'),

  getResolutionStatusReport: () =>
    apiClient.get<ResolutionStatusReportItem[]>('/reports/resolution-status'),
}
