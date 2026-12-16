import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Smartphone, Monitor, UserCheck } from 'lucide-react';

export default function Services() {
  const servicesList = [
    {
      icon: <Globe className="text-purple-400" size={28} />,
      title: 'Website Development',
      description: 'Custom, high-performing websites built using modern React and Vite frameworks tailored to your business needs.'
    },
    {
      icon: <Smartphone className="text-purple-400" size={28} />,
      title: 'Android App Development',
      description: 'Transforming web technologies into native Android apps using Capacitor with smooth performance.'
    },
    {
      icon: <Monitor className="text-purple-400" size={28} />,
      title: 'Responsive UI Design',
      description: 'Designing pixel-perfect, mobile-friendly layouts that look stunning on phones, tablets, and desktop displays.'
    },
    {
      icon: <UserCheck className="text-purple-400" size={28} />,
      title: 'Personal Portfolio Websites',
      description: 'Stand out from the crowd with custom, professionally designed developer or creative portfolios.'
    }
  ];

  return (
    <section id="services" className="py-24 relative bg-[#07070f]/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-purple-400 font-semibold mb-3">What I Offer</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Professional Services</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesList.map((service, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -5 }}
              className="glass-card p-8 rounded-3xl border border-purple-900/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="p-4 w-fit rounded-2xl bg-purple-950/50 border border-purple-800/40 mb-6">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{service.title}</h4>
                <p className="text-sm text-gray-400 leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}