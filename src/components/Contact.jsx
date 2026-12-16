import React, { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    setTimeout(() => {
      setIsSubmitting(false);
      setStatus({ type: 'success', message: 'Thank you! Your message has been sent successfully.' });
      setFormData({ name: '', email: '', message: '' });
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-purple-400 font-semibold mb-3">Get In Touch</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Let's Work Together</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h4 className="text-2xl font-bold text-white mb-4">Don't hesitate to reach out!</h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                Whether you have a question, a project proposal, or just want to say hi, my inbox is always open. I'll get back to you as soon as possible.
              </p>

              <div className="space-y-6">
                <a href="mailto:kh626161717@gmail.com" className="flex items-center gap-4 glass-card p-4 rounded-2xl border border-purple-900/30 hover:border-purple-500/50 transition-all">
                  <div className="p-3 rounded-xl bg-purple-950/50 text-purple-400 border border-purple-800/40">
                    <Mail size={22} />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Email Me</span>
                    <span className="text-sm font-medium text-white">kh626161717@gmail.com</span>
                  </div>
                </a>

                <a href="https://wa.me/923251875391" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 glass-card p-4 rounded-2xl border border-purple-900/30 hover:border-purple-500/50 transition-all">
                  <div className="p-3 rounded-xl bg-emerald-950/50 text-emerald-400 border border-emerald-800/40">
                    <MessageSquare size={22} />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">WhatsApp</span>
                    <span className="text-sm font-medium text-white">+92 325 1875391</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="glass-card p-8 rounded-3xl border border-purple-900/30">
              <form onSubmit={handleSubmit} className="space-y-6">
                {status.message && (
                  <div className={`p-4 rounded-xl text-sm flex items-center gap-3 ${status.type === 'success' ? 'bg-emerald-950/50 text-emerald-300 border border-emerald-800/50' : 'bg-red-950/50 text-red-300 border border-red-800/50'}`}>
                    {status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                    <span>{status.message}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Your Name</label>
                  <input 
                    type="text" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    placeholder="John Doe" 
                    className="w-full px-4 py-3.5 rounded-xl bg-[#0b0b14] border border-purple-900/40 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Your Email</label>
                  <input 
                    type="email" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleChange} 
                    placeholder="john@example.com" 
                    className="w-full px-4 py-3.5 rounded-xl bg-[#0b0b14] border border-purple-900/40 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Your Message</label>
                  <textarea 
                    name="message" 
                    rows="4" 
                    value={formData.message} 
                    onChange={handleChange} 
                    placeholder="Write your message here..." 
                    className="w-full px-4 py-3.5 rounded-xl bg-[#0b0b14] border border-purple-900/40 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors text-sm resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 flex items-center justify-center gap-2 shadow-lg shadow-purple-600/25 transition-all disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending...' : <>Send Message <Send size={16} /></>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}