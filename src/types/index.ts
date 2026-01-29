export * from './models';
export * from './forms';
export * from './api';

export interface User {
  id: string;
  email: string;
  username?: string;
  name?: string;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  status: 'planning' | 'active' | 'on_hold' | 'completed';
  startDate?: string;
  endDate?: string;
  progress?: number;
  budget?: number;
  team?: string[];
  tasks?: string[];
  notes?: string[];
  tags?: string[];
  owner?: string;
  collaborators?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    refresh_token: string;
    user: User;
  };
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: User;
  };
}
