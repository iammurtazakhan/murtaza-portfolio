import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Code, Terminal } from 'lucide-react';
import profileImg from '../assets/profile.png';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center pt-24 pb-16 overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-700/15 rounded-full blur-[130px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-indigo-700/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-purple-400 text-xs font-semibold tracking-wide uppercase mb-6 border border-purple-500/30">
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
            Available for Freelance & Full-time Roles
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Hi, I'm <span className="bg-gradient-to-r from-purple-400 via-purple-500 to-indigo-400 bg-clip-text text-transparent">Murtaza Khan</span>
          </h1>

          <h2 className="text-xl sm:text-2xl font-semibold text-gray-300 mb-6">
            Web & App Developer
          </h2>

          <p className="text-base sm:text-lg text-gray-400 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
            Turning Ideas Into Powerful Digital Experiences. I specialize in building high-performing, elegant, and user-centric websites and mobile applications.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10">
            <a href="#projects" className="px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-lg shadow-purple-600/30 flex items-center gap-2 transition-all transform hover:-translate-y-0.5">
              View My Work <ArrowRight size={18} />
            </a>
            <a href="#contact" className="px-7 py-3.5 rounded-xl font-semibold text-gray-300 glass-card hover:text-white hover:border-purple-500/50 transition-all">
              Contact Me
            </a>
          </div>

          <div className="flex items-center justify-center lg:justify-start gap-4 text-gray-400">
            <span className="text-xs uppercase tracking-wider font-semibold text-gray-500">Specialties:</span>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg glass-card text-purple-400 flex items-center gap-1 text-xs"><Code size={14} /> React</span>
              <span className="p-2 rounded-lg glass-card text-purple-400 flex items-center gap-1 text-xs"><Globe size={14} /> Web</span>
              <span className="p-2 rounded-lg glass-card text-purple-400 flex items-center gap-1 text-xs"><Terminal size={14} /> Apps</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-500 rotate-6 opacity-40 blur-xl"></div>
            <div className="relative w-full h-full rounded-full glass-card overflow-hidden border-4 border-purple-500/40 shadow-2xl flex items-center justify-center bg-[#0b0b14]">
              <img 
                src={profileImg} 
                alt="Murtaza Khan" 
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}