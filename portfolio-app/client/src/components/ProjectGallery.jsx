import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ExternalLink, Trash2, Code2 } from 'lucide-react';

const ProjectGallery = ({ refreshTrigger }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProjects();
  }, [refreshTrigger]);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:5000/projects');
      setProjects(res.data);
    } catch (err) {
      setError('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    // Optimistic UI updates
    const previousProjects = [...projects];
    setProjects(projects.filter(p => p._id !== id));
    
    try {
      await axios.delete(`http://localhost:5000/projects/${id}`);
    } catch (err) {
      alert('Failed to delete project');
      // Revert if error
      setProjects(previousProjects);
    }
  };

  if (loading) return <div className="text-center py-20 text-[#94a3b8] animate-pulse">Loading projects...</div>;
  if (error) return <div className="text-center py-20 text-red-400">{error}</div>;

  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 border border-dashed border-slate-700 rounded-xl bg-slate-800/20">
        <Code2 size={48} className="text-[#94a3b8] mb-4 opacity-50" />
        <h3 className="text-xl font-bold text-[#f8fafc] mb-2">No Projects Yet</h3>
        <p className="text-[#94a3b8]">Click "Add Project" to build your portfolio gallery.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((project) => (
        <div key={project._id} className="group flex flex-col bg-slate-800/40 border border-slate-700 hover:border-[#25d1f4]/50 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(37,209,244,0.15)] backdrop-blur-sm">
          <div className="h-48 overflow-hidden relative">
            <img 
              src={project.imageURL || 'https://via.placeholder.com/600x400?text=No+Image'} 
              alt={project.title} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              onError={(e) => { e.target.src = 'https://via.placeholder.com/600x400?text=Invalid+Image+URL' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] to-transparent opacity-80" />
          </div>
          
          <div className="p-6 flex-1 flex flex-col">
            <h3 className="text-xl font-bold text-[#f8fafc] mb-2">{project.title}</h3>
            <p className="text-[#94a3b8] text-sm line-clamp-3 mb-4 flex-1">{project.description}</p>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map((tech, idx) => (
                <span key={idx} className="text-xs font-semibold bg-[#25d1f4]/10 text-[#25d1f4] px-2 py-1 rounded">
                  {tech}
                </span>
              ))}
            </div>
            
            <div className="flex items-center justify-between border-t border-slate-700 pt-4 mt-auto">
              <a 
                href={project.liveLink} 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center gap-2 text-sm text-[#f8fafc] hover:text-[#25d1f4] transition-colors font-medium"
              >
                <ExternalLink size={16} /> Live Preview
              </a>
              <button 
                onClick={() => handleDelete(project._id)} 
                className="text-[#94a3b8] hover:text-red-400 transition-colors"
                title="Delete Project"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectGallery;
