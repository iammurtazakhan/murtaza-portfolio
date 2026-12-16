import React from 'react';
import { motion } from 'framer-motion';
import { Code, Smartphone, Layout, Cpu } from 'lucide-react';
import profileImg from '../assets/profile.png';

export default function About() {
  const highlights = [
    { icon: <Code className="text-purple-400" size={24} />, title: 'Web Development', desc: 'Building responsive, high-speed websites with modern frameworks.' },
    { icon: <Smartphone className="text-purple-400" size={24} />, title: 'Mobile Apps', desc: 'Developing cross-platform Android & iOS applications seamlessly.' },
    { icon: <Layout className="text-purple-400" size={24} />, title: 'UI/UX Design', desc: 'Creating clean interfaces focused on exceptional user experience.' },
    { icon: <Cpu className="text-purple-400" size={24} />, title: 'Backend & APIs', desc: 'Integrating reliable cloud databases like Supabase & secure backends.' },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-purple-400 font-semibold mb-3">About Me</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Passionate Developer & Creator</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden glass-card p-2 border border-purple-500/30 shadow-2xl">
              <img 
                src={profileImg} 
                alt="Murtaza Khan Portrait" 
                className="w-full h-full object-cover rounded-xl object-center"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h4 className="text-2xl font-bold text-white mb-4">Who is Murtaza Khan?</h4>
            <p className="text-gray-400 leading-relaxed mb-6">
              I am a dedicated Web and App Developer who loves turning complex challenges into simple, clean, and intuitive digital solutions. With a strong foundation in modern JavaScript frameworks, I build full-scale web applications and mobile apps that perform smoothly across all devices.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              Whether it's crafting a dynamic e-commerce concept, building smart productivity notes apps, or engineering responsive landing pages, my goal is to deliver top-notch quality that exceeds expectations.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="glass-card p-4 rounded-xl border border-purple-900/30">
                <span className="block text-2xl font-extrabold text-purple-400 mb-1">10+</span>
                <span className="text-sm text-gray-400">Completed Projects</span>
              </div>
              <div className="glass-card p-4 rounded-xl border border-purple-900/30">
                <span className="block text-2xl font-extrabold text-purple-400 mb-1">100%</span>
                <span className="text-sm text-gray-400">Client Commitment</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -5 }}
              className="glass-card p-6 rounded-2xl border border-purple-900/30 transition-all"
            >
              <div className="p-3 w-fit rounded-xl bg-purple-950/50 border border-purple-800/40 mb-4">
                {item.icon}
              </div>
              <h5 className="text-lg font-bold text-white mb-2">{item.title}</h5>
              <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}