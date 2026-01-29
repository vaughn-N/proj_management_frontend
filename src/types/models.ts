// User & Auth Types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  roleId: string;
  role?: Role;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Role {
  id: string;
  name: string;
  description?: string;
  permissions: Permission[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Permission {
  id: string;
  name: string;
  description?: string;
  resource: string;
  action: string;
}

// Project Types
export interface Project {
  id: string;
  key: string;
  name: string;
  description?: string;
  icon?: string;
  color?: string;
  ownerId: string;
  owner?: User;
  members: ProjectMember[];
  ticketCount: number;
  completedTicketCount: number;
  progress: number;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectMember {
  id: string;
  userId: string;
  user?: User;
  projectId: string;
  roleId: string;
  role?: Role;
  joinedAt: string;
}

// Ticket Types
export type TicketStatus = 'backlog' | 'todo' | 'in_progress' | 'in_review' | 'done';
export type TicketPriority = 'low' | 'medium' | 'high' | 'critical';

export interface Ticket {
  id: string;
  key: string;
  projectId: string;
  project?: Project;
  title: string;
  description?: string;
  status: TicketStatus;
  priority: TicketPriority;
  storyPoints?: number;
  assignedToId?: string;
  assignedTo?: User;
  createdById: string;
  createdBy?: User;
  labels: Label[];
  dueDate?: string;
  parentTicketId?: string;
  relatedTickets: Ticket[];
  commentCount: number;
  timeLogsCount: number;
  totalTimeLogged?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Label {
  id: string;
  name: string;
  color: string;
  description?: string;
}

// Comment Types
export interface Comment {
  id: string;
  ticketId: string;
  content: string;
  userId: string;
  user?: User;
  parentCommentId?: string;
  replies?: Comment[];
  createdAt: string;
  updatedAt: string;
}

// Time Log Types
export interface TimeLog {
  id: string;
  ticketId: string;
  ticket?: Ticket;
  userId: string;
  user?: User;
  minutesLogged: number;
  description?: string;
  loggedDate: string;
  createdAt: string;
  updatedAt: string;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: 'comment' | 'assignment' | 'status_change' | 'mention';
  title: string;
  message: string;
  relatedId?: string;
  relatedType?: 'ticket' | 'project' | 'comment';
  isRead: boolean;
  createdAt: string;
}

// Activity Types
export interface Activity {
  id: string;
  userId: string;
  user?: User;
  action: string;
  targetType: 'ticket' | 'project' | 'comment';
  targetId: string;
  changes?: Record<string, unknown>;
  createdAt: string;
}
