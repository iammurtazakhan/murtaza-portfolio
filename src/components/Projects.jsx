import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'NoteNest',
      category: 'Smart Notes Website & Android Application',
      description: 'A feature-rich note-taking web and android application designed for seamless organization and sync across devices.',
      link: 'https://notenest-murtaza.netlify.app',
      isConcept: false,
      tags: ['React', 'Vite', 'Supabase', 'Capacitor']
    },
    {
      title: 'PinkCart',
      category: 'E-Commerce Website Concept',
      description: 'A modern, stylish e-commerce frontend concept featuring clean product layouts, smooth cart interaction, and responsive design.',
      link: '#',
      isConcept: true,
      tags: ['React', 'Tailwind / CSS', 'JavaScript']
    }
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-purple-400 font-semibold mb-3">Portfolio</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Featured Projects</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -5 }}
              className="glass-card rounded-3xl p-8 border border-purple-900/30 flex flex-col justify-between transition-all"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 rounded-xl bg-purple-950/50 border border-purple-800/40 text-purple-400">
                    <Code size={24} />
                  </div>
                  {project.isConcept && (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      Project Concept
                    </span>
                  )}
                </div>

                <h4 className="text-2xl font-bold text-white mb-2">{project.title}</h4>
                <p className="text-xs font-semibold text-purple-400 uppercase tracking-wide mb-4">{project.category}</p>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag, tagIdx) => (
                    <span key={tagIdx} className="px-3 py-1 rounded-md text-xs font-medium bg-[#0f0f1a] text-gray-300 border border-purple-900/30">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {!project.isConcept ? (
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full py-3 px-5 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 flex items-center justify-center gap-2 shadow-lg shadow-purple-600/20 transition-all"
                >
                  Visit Project <ExternalLink size={16} />
                </a>
              ) : (
                <div className="w-full py-3 px-5 rounded-xl font-semibold text-gray-400 bg-[#0f0f1a] border border-purple-900/20 text-center text-sm cursor-not-allowed">
                  Concept Build (Live URL Coming Soon)
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}