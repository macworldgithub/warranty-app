import { apiClient } from './client';
import type { Hoist, HoistInspection, HoistSummary, SubmitInspectionPayload } from '../types/hoist.types';

function queryString(params: Record<string, string | number | undefined>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) search.append(key, String(value));
  }
  return search.toString() ? `?${search.toString()}` : '';
}

export const hoistApi = {
  getHoists: (facility?: string, siteId?: string) =>
    apiClient.get<Hoist[]>(`/hoists${queryString({ facility, siteId })}`),

  getSummary: (facility?: string, siteId?: string) =>
    apiClient.get<HoistSummary>(`/hoists/summary${queryString({ facility, siteId })}`),

  getHoistById: (id: string) =>
    apiClient.get<Hoist>(`/hoists/${id}`),

  submitInspection: (payload: SubmitInspectionPayload) =>
    apiClient.post<HoistInspection>('/hoists/inspect', payload),

  getInspections: (params?: { hoistId?: string; facility?: string; shiftDate?: string; limit?: number; siteId?: string }) =>
    apiClient.get<HoistInspection[]>(`/hoists/inspections${queryString(params ?? {})}`),

  updateHoist: (id: string, data: Partial<Hoist>) =>
    apiClient.patch<Hoist>(`/hoists/${id}`, data),
};
