import React from 'react';
import { Code2 } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-purple-900/20 bg-[#040408]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#home" className="flex items-center gap-2 text-lg font-bold tracking-wider text-white">
          <div className="p-1.5 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 text-white">
            <Code2 size={18} />
          </div>
          <span>MURTAZA KHAN<span className="text-purple-500">.</span></span>
        </a>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
          <a href="#home" className="hover:text-purple-400 transition-colors">Home</a>
          <a href="#about" className="hover:text-purple-400 transition-colors">About</a>
          <a href="#projects" className="hover:text-purple-400 transition-colors">Projects</a>
          <a href="#services" className="hover:text-purple-400 transition-colors">Services</a>
          <a href="#contact" className="hover:text-purple-400 transition-colors">Contact</a>
        </div>

        <p className="text-xs text-gray-500">
          © {currentYear} Murtaza Khan. All rights reserved.
        </p>
      </div>
    </footer>
  );
}