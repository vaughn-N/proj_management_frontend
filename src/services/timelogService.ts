import api from './api';
import type { TimeLog, Ticket } from '../types';
import type { GetTimeLogsResponse, CreateTimeLogResponse, TimeLogSummary } from '../types/api';

export interface CreateTimeLogRequest {
  ticketId: string;
  minutesLogged: number;
  description?: string;
  loggedDate: string;
}

export interface UpdateTimeLogRequest extends Partial<CreateTimeLogRequest> {}

export const timelogService = {
  getTicketTimeLogs: (ticketId: string, page = 1, limit = 20) =>
    api.get<GetTimeLogsResponse>(`/tickets/${ticketId}/timelogs`, {
      params: { page, limit },
    }),

  getUserTimeLogs: (userId: string, page = 1, limit = 20) =>
    api.get<GetTimeLogsResponse>(`/users/${userId}/timelogs`, {
      params: { page, limit },
    }),

  getProjectTimeLogs: (projectId: string, page = 1, limit = 20) =>
    api.get<GetTimeLogsResponse>(`/projects/${projectId}/timelogs`, {
      params: { page, limit },
    }),

  createTimeLog: (data: CreateTimeLogRequest) =>
    api.post<CreateTimeLogResponse>('/timelogs', data),

  updateTimeLog: (id: string, data: UpdateTimeLogRequest) =>
    api.patch<TimeLog>(`/timelogs/${id}`, data),

  deleteTimeLog: (id: string) =>
    api.delete(`/timelogs/${id}`),

  getTimeLogSummary: (ticketId: string) =>
    api.get<TimeLogSummary>(`/tickets/${ticketId}/timelogs/summary`),

  getProjectTimeLogSummary: (projectId: string, startDate?: string, endDate?: string) =>
    api.get<TimeLogSummary>(`/projects/${projectId}/timelogs/summary`, {
      params: { startDate, endDate },
    }),
};
