import { z } from 'zod';

// Auth Schemas
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean().optional(),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string().min(6, 'Password confirmation is required'),
  terms: z.boolean().refine(val => val === true, 'You must accept the terms'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export type RegisterFormData = z.infer<typeof registerSchema>;

// Project Schemas
export const projectSchema = z.object({
  name: z.string().min(3, 'Project name must be at least 3 characters'),
  key: z.string().min(2).max(10, 'Project key must be 2-10 characters').regex(/^[A-Z]+$/, 'Project key must be uppercase letters only'),
  description: z.string().optional(),
  icon: z.string().optional(),
  color: z.string().optional(),
});

export type ProjectFormData = z.infer<typeof projectSchema>;

// Ticket Schemas
export const ticketSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().optional(),
  projectId: z.string().min(1, 'Project is required'),
  status: z.enum(['backlog', 'todo', 'in_progress', 'in_review', 'done']),
  priority: z.enum(['low', 'medium', 'high', 'critical']),
  storyPoints: z.number().int().min(0).max(100).optional(),
  assignedToId: z.string().optional(),
  dueDate: z.date().optional(),
  labels: z.array(z.string()).optional(),
});

export type TicketFormData = z.infer<typeof ticketSchema>;

// Time Log Schemas
export const timeLogSchema = z.object({
  minutesLogged: z.number().int().min(1, 'Must log at least 1 minute'),
  description: z.string().optional(),
  loggedDate: z.date(),
});

export type TimeLogFormData = z.infer<typeof timeLogSchema>;

// Comment Schemas
export const commentSchema = z.object({
  content: z.string().min(1, 'Comment cannot be empty').max(5000, 'Comment is too long'),
  parentCommentId: z.string().optional(),
});

export type CommentFormData = z.infer<typeof commentSchema>;
