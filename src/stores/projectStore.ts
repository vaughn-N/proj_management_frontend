import { create } from 'zustand';
import type { Project } from '../types/models';
import { projectService } from '../services/projectService';

interface ProjectFilter {
  search?: string;
  archived?: boolean;
}

interface Pagination {
  totalPages: number;
  totalElements: number;
  currentPage: number;
  pageSize: number;
}

interface ProjectStore {
  // State
  projects: Project[];
  currentProject: Project | null;
  selectedProjectId: string | null;
  loading: boolean;
  error: string | null;
  filter: ProjectFilter;
  pagination: Pagination | null;

  // Actions
  setProjects: (projects: Project[]) => void;
  setCurrentProject: (project: Project | null) => void;
  setSelectedProjectId: (id: string | null) => void;
  addProject: (project: Project) => void;
  updateProject: (id: string, data: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  setFilter: (filter: ProjectFilter) => void;
  setLoading: (loading: boolean) => void;
  clearProjects: () => void;
  fetchProjects: () => Promise<void>;
  getFilteredProjects: () => Project[];
}

export const useProjectStore = create<ProjectStore>((set, get) => ({
  projects: [],
  currentProject: null,
  selectedProjectId: null,
  loading: false,
  error: null,
  filter: {},
  pagination: null,

  setProjects: (projects) => set({ projects: projects || [] }),

  setCurrentProject: (project) => set({ currentProject: project }),

  setSelectedProjectId: (id) => set({ selectedProjectId: id }),

  addProject: (project) =>
    set((state) => ({
      projects: [project, ...(state.projects || [])],
    })),

  updateProject: (id, data) =>
    set((state) => ({
      projects: (state.projects || []).map((p) =>
        p.id === id ? { ...p, ...data } : p
      ),
      currentProject:
        state.currentProject?.id === id
          ? { ...state.currentProject, ...data }
          : state.currentProject,
    })),

  deleteProject: (id) =>
    set((state) => ({
      projects: (state.projects || []).filter((p) => p.id !== id),
      currentProject: state.currentProject?.id === id ? null : state.currentProject,
      selectedProjectId: state.selectedProjectId === id ? null : state.selectedProjectId,
    })),

  setFilter: (filter) => set({ filter }),

  setLoading: (loading) => set({ loading }),

  clearProjects: () =>
    set({
      projects: [],
      currentProject: null,
      selectedProjectId: null,
    }),

  fetchProjects: async () => {
    console.log('🔄 fetchProjects called');
    set({ loading: true, error: null });
    try {
      // Make sure we're calling with page 0
      const response = await projectService.getProjects(0, 20);
      
      console.log('📦 Response:', response.data);
      
      const data = response.data.data;
      const projects = data?.content || [];

      const pagination = data ? {
        totalPages: data.totalPages,
        totalElements: data.totalElements,
        currentPage: data.number,
        pageSize: data.size,
      } : null;

      set({ projects, pagination, loading: false });
    } catch (error: any) {
      console.error('❌ Failed to fetch projects:', error);
      set({
        error: error.response?.data?.message || 'Failed to fetch projects',
        loading: false,
        projects: [],
      });
    }
  },

  // Helper function to safely get filtered projects
  getFilteredProjects: () => {
    const state = get();
    const projects = state.projects || [];
    const filter = state.filter || {};

    return projects.filter((project) => {
      if (filter.search) {
        const searchLower = filter.search.toLowerCase();
        if (!project.name?.toLowerCase().includes(searchLower) &&
            !project.status?.toLowerCase().includes(searchLower)) {
          return false;
        }
      }
      return true;
    });
  },
}));
