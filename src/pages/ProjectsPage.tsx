import { useEffect } from 'react';
import { useProjectStore } from '../stores/projectStore';

export const ProjectsPage = () => {
  const { 
    projects, 
    loading, 
    error, 
    fetchProjects
  } = useProjectStore();

  useEffect(() => {
    console.log('🚀 Fetching projects...');
    fetchProjects();
  }, []); // Empty dependency array - run only on mount

  console.log('📊 Projects state:', { projects, loading, error, length: projects?.length });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div>Loading projects...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-red-500">Error: {error}</div>
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div>No projects found</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Projects</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div key={project.id} className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
            <p className="text-gray-600 mb-3">{project.description}</p>
            <div className="flex justify-between text-sm text-gray-500">
              <span>Status: {project.status}</span>
              <span>Progress: {project.progress}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};