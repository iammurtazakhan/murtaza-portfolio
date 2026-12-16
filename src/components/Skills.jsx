import React from 'react';
import { motion } from 'framer-motion';

export default function Skills() {
  const skillsList = [
    { name: 'HTML5', level: '95%', icon: '🌐' },
    { name: 'CSS3', level: '90%', icon: '🎨' },
    { name: 'JavaScript', level: '85%', icon: '⚡' },
    { name: 'React', level: '88%', icon: '⚛️' },
    { name: 'Vite', level: '85%', icon: '🚀' },
    { name: 'Supabase', level: '80%', icon: '🔥' },
    { name: 'Capacitor', level: '75%', icon: '📱' },
    { name: 'Responsive Web Design', level: '95%', icon: '📐' },
  ];

  return (
    <section id="skills" className="py-24 relative bg-[#07070f]/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-purple-400 font-semibold mb-3">Expertise</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Skills & Technologies</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillsList.map((skill, index) => (
            <motion.div 
              key={index}
              whileHover={{ scale: 1.02 }}
              className="glass-card p-6 rounded-2xl border border-purple-900/30 flex items-center gap-4 transition-all"
            >
              <span className="text-3xl p-3 rounded-xl bg-purple-950/40 border border-purple-900/40">{skill.icon}</span>
              <div>
                <h4 className="text-base font-bold text-white mb-1">{skill.name}</h4>
                <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider">Proficiency: {skill.level}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}