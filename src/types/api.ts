import type { User, Project, Ticket, Comment, TimeLog, Notification } from './models';

// API Response Wrapper
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Spring Boot Paginated Response (matches your backend)
export interface PaginatedResponse<T> {
  content: T[];  // Changed from 'items' to 'content'
  pageable: {
    pageNumber: number;
    pageSize: number;
    sort: {
      sorted: boolean;
      unsorted: boolean;
      empty: boolean;
    };
    offset: number;
    paged: boolean;
    unpaged: boolean;
  };
  totalPages: number;
  totalElements: number;  // Changed from 'total'
  last: boolean;
  first: boolean;
  numberOfElements: number;
  size: number;
  number: number;
  sort: {
    sorted: boolean;
    unsorted: boolean;
    empty: boolean;
  };
  empty: boolean;
}

// Auth API Responses
export interface LoginResponse {
  user: User;
  token: string;
  refreshToken?: string;
}

export interface RegisterResponse {
  user: User;
  token: string;
}

// Project API Responses
export interface GetProjectsResponse extends ApiResponse<PaginatedResponse<Project>> {}

export interface GetProjectResponse extends ApiResponse<Project> {}

export interface CreateProjectResponse extends ApiResponse<Project> {}

export interface UpdateProjectResponse extends ApiResponse<Project> {}

// Ticket API Responses
export interface GetTicketsResponse extends ApiResponse<PaginatedResponse<Ticket>> {}

export interface GetTicketResponse extends ApiResponse<Ticket> {}

export interface CreateTicketResponse extends ApiResponse<Ticket> {}

export interface UpdateTicketResponse extends ApiResponse<Ticket> {}

export interface BulkUpdateTicketsResponse extends ApiResponse<Ticket[]> {}

// Comment API Responses
export interface GetCommentsResponse extends ApiResponse<PaginatedResponse<Comment>> {}

export interface CreateCommentResponse extends ApiResponse<Comment> {}

export interface UpdateCommentResponse extends ApiResponse<Comment> {}

// Time Log API Responses
export interface GetTimeLogsResponse extends ApiResponse<PaginatedResponse<TimeLog>> {}

export interface CreateTimeLogResponse extends ApiResponse<TimeLog> {}

export interface TimeLogSummary {
  ticketId: string;
  totalMinutes: number;
  byUser: Array<{
    userId: string;
    minutes: number;
  }>;
}

// Notification API Responses
export interface GetNotificationsResponse extends ApiResponse<PaginatedResponse<Notification>> {}

export interface MarkNotificationAsReadResponse extends ApiResponse<Notification> {}

// Error Response
export interface ErrorResponse {
  error: string;
  message: string;
  statusCode: number;
  timestamp: string;
}
