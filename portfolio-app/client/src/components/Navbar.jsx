import React from 'react';
import { Link } from 'react-router-dom';
import { Code, User, Mail } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full">
      <div className="text-2xl font-extrabold text-[#f8fafc] tracking-tighter">
        <Link to="/">digital<span className="text-[#25d1f4]">Architect.</span></Link>
      </div>
      <div className="hidden md:flex gap-8 text-[#94a3b8] font-medium">
        <Link to="/" className="hover:text-[#25d1f4] transition-colors">Work</Link>
        <Link to="/" className="hover:text-[#25d1f4] transition-colors">About</Link>
        <Link to="/" className="hover:text-[#25d1f4] transition-colors">Skills</Link>
        <Link to="/" className="hover:text-[#25d1f4] transition-colors">Contact</Link>
      </div>
      <div className="flex gap-4">
        <a href="#" className="text-[#94a3b8] hover:text-[#25d1f4] transition-colors">
          <Code size={20} />
        </a>
        <a href="#" className="text-[#94a3b8] hover:text-[#25d1f4] transition-colors">
          <User size={20} />
        </a>
        <a href="#" className="text-[#94a3b8] hover:text-[#25d1f4] transition-colors">
          <Mail size={20} />
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
