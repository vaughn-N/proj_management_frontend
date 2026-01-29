import { api } from './api';
import type { Comment } from '../types';
import type { GetCommentsResponse, CreateCommentResponse } from '../types/api';

export interface CreateCommentRequest {
  content: string;
  parentCommentId?: string;
}

export interface UpdateCommentRequest {
  content: string;
}

export const commentService = {
  getTicketComments: (ticketId: string, page = 1, limit = 20) =>
    api.get<GetCommentsResponse>(`/tickets/${ticketId}/comments`, {
      params: { page, limit },
    }),

  getCommentReplies: (commentId: string) =>
    api.get<GetCommentsResponse>(`/comments/${commentId}/replies`),

  createComment: (ticketId: string, data: CreateCommentRequest) =>
    api.post<CreateCommentResponse>(`/tickets/${ticketId}/comments`, data),

  updateComment: (commentId: string, data: UpdateCommentRequest) =>
    api.patch<Comment>(`/comments/${commentId}`, data),

  deleteComment: (commentId: string) =>
    api.delete(`/comments/${commentId}`),

  likeComment: (commentId: string) =>
    api.post(`/comments/${commentId}/like`, {}),

  unlikeComment: (commentId: string) =>
    api.delete(`/comments/${commentId}/like`),
};
