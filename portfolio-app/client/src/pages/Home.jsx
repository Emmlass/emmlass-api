import React, { useState } from 'react';
import ProjectGallery from '../components/ProjectGallery';
import AddProjectModal from '../components/AddProjectModal';
import { Plus } from 'lucide-react';

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleProjectAdded = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="max-w-7xl mx-auto px-8 w-full">
      {/* Hero Section */}
      <section className="py-24 text-center sm:text-left flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6">
          <h1 className="text-5xl md:text-7xl font-extrabold text-[#f8fafc] leading-tight">
            Full-Stack Engineer <br /> & Digital <span className="text-[#25d1f4]">Architect</span>
          </h1>
          <p className="text-lg text-[#94a3b8] max-w-xl leading-relaxed">
            Architecting robust scalable systems and crafting immersive digital experiences with cutting-edge technology stacks. Focused on performance, accessibility, and clean code.
          </p>
          
          <div className="flex gap-8 pt-6 border-t border-slate-800 w-max">
            <div>
              <p className="text-3xl font-bold text-[#f8fafc]">3+</p>
              <p className="text-sm text-[#94a3b8]">YEARS EXPERIENCE</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#f8fafc]">100+</p>
              <p className="text-sm text-[#94a3b8]">PROJECTS COMPLETED</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#f8fafc]">15</p>
              <p className="text-sm text-[#94a3b8]">GLOBAL CLIENTS</p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Gallery Section */}
      <section className="py-16">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold text-[#f8fafc]">Featured <span className="text-[#25d1f4]">Work</span></h2>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-[#25d1f4]/10 text-[#25d1f4] hover:bg-[#25d1f4] hover:text-[#0f172a] transition-all px-4 py-2 rounded-lg font-semibold"
          >
            <Plus size={18} /> Add Project
          </button>
        </div>
        
        <ProjectGallery refreshTrigger={refreshTrigger} />
      </section>

      <AddProjectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onProjectAdded={handleProjectAdded}
      />
    </div>
  );
};

export default Home;
