import { api } from './api';
import type { Project, ProjectMember } from '../types';
import type { GetProjectsResponse, CreateProjectResponse, UpdateProjectResponse } from '../types/api';

export interface CreateProjectRequest {
  name: string;
  key: string;
  description?: string;
  icon?: string;
  color?: string;
}

export interface UpdateProjectRequest extends Partial<CreateProjectRequest> {}

export const projectService = {
  getProjects: (page: number = 0, size: number = 20) => {
    console.log('📡 projectService.getProjects called with:', { page, size });
    
    return api.get<GetProjectsResponse>('/projects', {
      params: {
        page,
        size,
      },
    });
  },

  getProjectById: (id: string) =>
    api.get<Project>(`/projects/${id}`),

  createProject: (data: CreateProjectRequest) =>
    api.post<CreateProjectResponse>('/projects', data),

  updateProject: (id: string, data: UpdateProjectRequest) =>
    api.patch<UpdateProjectResponse>(`/projects/${id}`, data),

  deleteProject: (id: string) =>
    api.delete(`/projects/${id}`),

  archiveProject: (id: string) =>
    api.post(`/projects/${id}/archive`, {}),

  unarchiveProject: (id: string) =>
    api.post(`/projects/${id}/unarchive`, {}),

  getProjectMembers: (projectId: string) =>
    api.get<ProjectMember[]>(`/projects/${projectId}/members`),

  addProjectMember: (projectId: string, userId: string, roleId: string) =>
    api.post<ProjectMember>(`/projects/${projectId}/members`, { userId, roleId }),

  removeProjectMember: (projectId: string, memberId: string) =>
    api.delete(`/projects/${projectId}/members/${memberId}`),

  updateProjectMemberRole: (projectId: string, memberId: string, roleId: string) =>
    api.patch(`/projects/${projectId}/members/${memberId}`, { roleId }),
};
