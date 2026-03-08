import React, { useState } from 'react';
import axios from 'axios';
import { X } from 'lucide-react';

const AddProjectModal = ({ isOpen, onClose, onProjectAdded }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageURL: '',
    techStack: '',
    liveLink: ''
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // TechStack should be an array
      const payload = {
        ...formData,
        techStack: formData.techStack.split(',').map(tech => tech.trim())
      };
      
      await axios.post('http://localhost:5000/projects', payload);
      onProjectAdded();
      
      // Reset and close
      setFormData({ title: '', description: '', imageURL: '', techStack: '', liveLink: '' });
      onClose();
    } catch (error) {
      alert('Error adding project. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-[#0f172a] border border-slate-700 rounded-xl w-full max-w-lg shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        <div className="flex justify-between items-center p-6 border-b border-slate-800 bg-slate-900/50">
          <h2 className="text-xl font-bold text-[#f8fafc]">Add New Project</h2>
          <button onClick={onClose} className="text-[#94a3b8] hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#94a3b8] mb-1">Project Title</label>
            <input 
              required
              type="text" 
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full bg-[#1e293b] border border-slate-700 text-[#f8fafc] rounded-lg px-4 py-2 focus:outline-none focus:border-[#25d1f4] transition-colors"
              placeholder="e.g. MERN E-Commerce Platform"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-[#94a3b8] mb-1">Description</label>
            <textarea 
              required
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              className="w-full bg-[#1e293b] border border-slate-700 text-[#f8fafc] rounded-lg px-4 py-2 focus:outline-none focus:border-[#25d1f4] transition-colors resize-none"
              placeholder="Brief description of the project"
            ></textarea>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-[#94a3b8] mb-1">Image URL</label>
            <input 
              required
              type="url" 
              name="imageURL"
              value={formData.imageURL}
              onChange={handleChange}
              className="w-full bg-[#1e293b] border border-slate-700 text-[#f8fafc] rounded-lg px-4 py-2 focus:outline-none focus:border-[#25d1f4] transition-colors"
              placeholder="https://example.com/image.jpg"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-[#94a3b8] mb-1">Tech Stack (comma separated)</label>
            <input 
              required
              type="text" 
              name="techStack"
              value={formData.techStack}
              onChange={handleChange}
              className="w-full bg-[#1e293b] border border-slate-700 text-[#f8fafc] rounded-lg px-4 py-2 focus:outline-none focus:border-[#25d1f4] transition-colors"
              placeholder="React, Node.js, MongoDB"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-[#94a3b8] mb-1">Live Link</label>
            <input 
              required
              type="url" 
              name="liveLink"
              value={formData.liveLink}
              onChange={handleChange}
              className="w-full bg-[#1e293b] border border-slate-700 text-[#f8fafc] rounded-lg px-4 py-2 focus:outline-none focus:border-[#25d1f4] transition-colors"
              placeholder="https://myapp.com"
            />
          </div>
          
          <div className="pt-4 flex justify-end gap-4">
            <button 
              type="button" 
              onClick={onClose}
              className="px-5 py-2 rounded-lg text-[#94a3b8] hover:text-[#f8fafc] transition-colors font-medium"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={loading}
              className="bg-[#25d1f4] text-[#0f172a] px-6 py-2 rounded-lg font-bold hover:bg-[#1bb8d9] transition-colors disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save Project'}
            </button>
          </div>
        </form>
        
      </div>
    </div>
  );
};

export default AddProjectModal;
