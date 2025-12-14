// Project List Component - View and manage all projects
import React, { useState, useEffect } from 'react';
import { getUserProjects, deleteProject, searchProjects } from '../utils/api';

const ProjectList = ({ onSelectProject, onCreateNew }) => {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await getUserProjects('default-user');
      if (response.success) {
        setProjects(response.data || []);
      }
    } catch (err) {
      console.error('Error fetching projects:', err);
      setError('Failed to load projects');
      // Use mock data as fallback
      setProjects([
        {
          _id: '1',
          title: 'Sample Project 1',
          targetPlatform: 'INSTAGRAM',
          compliance: { overall: 'PASS' },
          updatedAt: new Date().toISOString()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      fetchProjects();
      return;
    }

    try {
      setIsLoading(true);
      const response = await searchProjects('default-user', searchTerm);
      if (response.success) {
        setProjects(response.data || []);
      }
    } catch (err) {
      console.error('Search error:', err);
      setError('Search failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (projectId) => {
    if (!window.confirm('Are you sure you want to delete this project?')) {
      return;
    }

    try {
      await deleteProject(projectId);
      setProjects(projects.filter(p => p._id !== projectId));
    } catch (err) {
      console.error('Delete error:', err);
      alert('Failed to delete project');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PASS': return 'bg-green-600';
      case 'WARNING': return 'bg-yellow-600';
      case 'FAIL': return 'bg-red-600';
      default: return 'bg-gray-600';
    }
  };

  if (isLoading && projects.length === 0) {
    return (
      <div className="text-center py-20 text-indigo-400">
        <div className="text-3xl animate-pulse">📋 Loading Projects...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-white p-8 bg-gray-900 rounded-2xl">
      <div className="flex justify-between items-center">
        <h2 className="text-4xl font-extrabold">My Projects</h2>
        <button
          onClick={onCreateNew}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
        >
          + New Project
        </button>
      </div>

      {/* Search Bar */}
      <div className="flex space-x-2">
        <input
          type="text"
          placeholder="Search projects..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          className="flex-1 bg-gray-800 border border-gray-700 rounded-lg p-3 text-white"
        />
        <button
          onClick={handleSearch}
          className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-6 rounded-lg transition-colors"
        >
          Search
        </button>
      </div>

      {error && (
        <div className="bg-red-900/50 border border-red-700 rounded-lg p-4 text-red-400">
          {error}
        </div>
      )}

      {/* Projects Grid */}
      {projects.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-xl mb-4">No projects found</p>
          <button
            onClick={onCreateNew}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
          >
            Create Your First Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project._id}
              className="bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow cursor-pointer border border-gray-700"
              onClick={() => onSelectProject && onSelectProject(project._id)}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-white truncate">{project.title}</h3>
                <span className={`px-2 py-1 rounded text-xs font-bold ${getStatusColor(project.compliance?.overall || 'PENDING')}`}>
                  {project.compliance?.overall || 'PENDING'}
                </span>
              </div>
              
              <div className="space-y-2 text-sm text-gray-400">
                <p>Platform: <span className="text-white">{project.targetPlatform}</span></p>
                <p>Updated: <span className="text-white">{new Date(project.updatedAt).toLocaleDateString()}</span></p>
                {project.isTemplate && (
                  <span className="inline-block bg-purple-600 text-white px-2 py-1 rounded text-xs">Template</span>
                )}
              </div>

              <div className="mt-4 flex space-x-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectProject && onSelectProject(project._id);
                  }}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded transition-colors text-sm"
                >
                  Open
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(project._id);
                  }}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition-colors text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectList;

