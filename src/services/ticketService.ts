import api from './api';
import type { Ticket, TicketStatus, TicketPriority } from '../types';
import type { GetTicketsResponse, CreateTicketResponse, UpdateTicketResponse } from '../types/api';

export interface CreateTicketRequest {
  projectId: string;
  title: string;
  description?: string;
  status?: TicketStatus;
  priority?: TicketPriority;
  storyPoints?: number;
  assignedToId?: string;
  dueDate?: string;
  labels?: string[];
}

export interface UpdateTicketRequest extends Partial<CreateTicketRequest> {}

export interface TicketFilters {
  projectId?: string;
  status?: TicketStatus;
  priority?: TicketPriority;
  assignedToId?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export const ticketService = {
  getTickets: (filters: TicketFilters) =>
    api.get<GetTicketsResponse>('/tickets', { params: filters }),

  getTicketById: (id: string) =>
    api.get<Ticket>(`/tickets/${id}`),

  getProjectTickets: (projectId: string, filters?: Omit<TicketFilters, 'projectId'>) =>
    api.get<GetTicketsResponse>(`/projects/${projectId}/tickets`, {
      params: { ...filters, projectId },
    }),

  createTicket: (data: CreateTicketRequest) =>
    api.post<CreateTicketResponse>('/tickets', data),

  updateTicket: (id: string, data: UpdateTicketRequest) =>
    api.patch<UpdateTicketResponse>(`/tickets/${id}`, data),

  deleteTicket: (id: string) =>
    api.delete(`/tickets/${id}`),

  bulkUpdateTickets: (updates: Array<{ id: string; data: UpdateTicketRequest }>) =>
    api.post('/tickets/bulk-update', { updates }),

  changeTicketStatus: (id: string, status: TicketStatus) =>
    api.patch<Ticket>(`/tickets/${id}/status`, { status }),

  assignTicket: (id: string, userId: string) =>
    api.patch<Ticket>(`/tickets/${id}/assign`, { assignedToId: userId }),

  addLabel: (id: string, labelId: string) =>
    api.post(`/tickets/${id}/labels`, { labelId }),

  removeLabel: (id: string, labelId: string) =>
    api.delete(`/tickets/${id}/labels/${labelId}`),
};
