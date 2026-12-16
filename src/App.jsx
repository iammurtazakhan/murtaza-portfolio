import React, { useState } from 'react';
import { 
  Code2, Menu, X, ArrowRight, ExternalLink, Mail, MessageSquare, 
  Send, CheckCircle, AlertCircle, Sparkles, Smartphone, 
  Globe, Layout, Cpu, Play, Disc, Volume2, Music, Download, FileText, Layers,
  Github, Linkedin, Twitter
} from 'lucide-react';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null);

  // Contact Form State
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStatus({ type: 'success', message: 'Thank you! Your message has been sent successfully.' });
      setFormData({ name: '', email: '', message: '' });
    }, 1200);
  };

  const handleDownloadResume = () => {
    alert("Resume download started! (Aap apni real PDF file 'public' folder mein rakh kar iska path update kar sakte hain).");
  };

  return (
    <div style={{ backgroundColor: '#07070a', color: '#f3f4f6', minHeight: '100vh', fontFamily: 'Inter, sans-serif', overflowX: 'hidden' }}>
      
      {/* NAVBAR */}
      <nav style={{ position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 1000, backgroundColor: 'rgba(7, 7, 10, 0.9)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(255, 255, 255, 0.06)', padding: '18px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#fff', fontSize: '18px', fontWeight: '800', letterSpacing: '-0.5px' }}>
          <div style={{ padding: '7px', borderRadius: '10px', background: 'linear-gradient(135deg, #f4b69c, #c69cf4)', color: '#07070a' }}>
            <Code2 size={18} />
          </div>
          <span>MURTAZA<span style={{ color: '#c69cf4' }}>.</span></span>
        </a>

        {/* Desktop Links & Socials */}
        <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }} className="desktop-nav">
          <style>{`
            @media(max-width: 768px) {
              .desktop-nav { display: none !important; }
              .mobile-menu-btn { display: block !important; }
            }
            @media(min-width: 769px) {
              .mobile-menu-btn { display: none !important; }
            }
          `}</style>
          <a href="#home" style={{ color: '#9ca3af', textDecoration: 'none', fontSize: '14px', fontWeight: '500' }}>Discover</a>
          <a href="#about" style={{ color: '#9ca3af', textDecoration: 'none', fontSize: '14px', fontWeight: '500' }}>About</a>
          <a href="#skills" style={{ color: '#9ca3af', textDecoration: 'none', fontSize: '14px', fontWeight: '500' }}>Expertise</a>
          <a href="#projects" style={{ color: '#9ca3af', textDecoration: 'none', fontSize: '14px', fontWeight: '500' }}>Projects</a>
          <a href="#services" style={{ color: '#9ca3af', textDecoration: 'none', fontSize: '14px', fontWeight: '500' }}>Services</a>
          <a href="#contact" style={{ color: '#9ca3af', textDecoration: 'none', fontSize: '14px', fontWeight: '500' }}>Contact</a>
          
          <div style={{ display: 'flex', gap: '12px', marginLeft: '10px', borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: '20px' }}>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={{ color: '#9ca3af' }}><Github size={18} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: '#9ca3af' }}><Linkedin size={18} /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: '#9ca3af' }}><Twitter size={18} /></a>
          </div>

          <button onClick={handleDownloadResume} style={{ padding: '9px 18px', borderRadius: '50px', fontSize: '13px', fontWeight: '700', color: '#fff', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Download size={14} /> Resume
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        {/* Mobile Dropdown Drawer */}
        {isOpen && (
          <div style={{ position: 'absolute', top: '100%', left: 0, width: '100%', backgroundColor: '#0d0d12', borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '25px', display: 'flex', flexDirection: 'column', gap: '15px', boxShadow: '0 20px 40px rgba(0,0,0,0.8)' }}>
            <a href="#home" onClick={() => setIsOpen(false)} style={{ color: '#fff', textDecoration: 'none', fontWeight: '600' }}>Discover</a>
            <a href="#about" onClick={() => setIsOpen(false)} style={{ color: '#fff', textDecoration: 'none', fontWeight: '600' }}>About</a>
            <a href="#skills" onClick={() => setIsOpen(false)} style={{ color: '#fff', textDecoration: 'none', fontWeight: '600' }}>Expertise</a>
            <a href="#projects" onClick={() => setIsOpen(false)} style={{ color: '#fff', textDecoration: 'none', fontWeight: '600' }}>Projects</a>
            <a href="#services" onClick={() => setIsOpen(false)} style={{ color: '#fff', textDecoration: 'none', fontWeight: '600' }}>Services</a>
            <a href="#contact" onClick={() => setIsOpen(false)} style={{ color: '#fff', textDecoration: 'none', fontWeight: '600' }}>Contact</a>
            
            <div style={{ display: 'flex', gap: '20px', padding: '10px 0' }}>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={{ color: '#fff' }}><Github size={20} /></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: '#fff' }}><Linkedin size={20} /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: '#fff' }}><Twitter size={20} /></a>
            </div>

            <button onClick={() => { setIsOpen(false); handleDownloadResume(); }} style={{ padding: '12px', borderRadius: '12px', fontSize: '14px', fontWeight: '700', color: '#fff', background: 'rgba(255,255,255,0.1)', border: 'none', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
              <Download size={16} /> Download Resume
            </button>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '130px 20px 60px 20px', maxWidth: '1280px', margin: '0 auto', gap: '40px', flexWrap: 'wrap' }}>
        
        <div style={{ flex: '1', minWidth: '280px', textAlign: window.innerWidth < 768 ? 'center' : 'left' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', backgroundColor: 'rgba(198, 156, 244, 0.1)', border: '1px solid rgba(198, 156, 244, 0.25)', padding: '8px 18px', borderRadius: '50px', color: '#c69cf4', fontSize: '12px', fontWeight: '700', marginBottom: '25px', textTransform: 'uppercase' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#c69cf4' }}></span>
            <span>Available for Freelance & Full-time</span>
          </div>

          <h1 style={{ fontSize: 'clamp(36px, 5vw, 58px)', fontWeight: '900', color: '#fff', lineHeight: '1.1', marginBottom: '20px', letterSpacing: '-1.5px' }}>
            Turning Ideas Into <span style={{ background: 'linear-gradient(135deg, #f4b69c, #c69cf4, #66eece)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Powerful Apps</span>
          </h1>

          <p style={{ fontSize: '16px', color: '#9ca3af', lineHeight: '1.6', marginBottom: '35px', maxWidth: '540px', margin: window.innerWidth < 768 ? '0 auto 35px auto' : '0 0 35px 0' }}>
            Hi, I'm <strong style={{ color: '#fff' }}>Murtaza Khan</strong> — Web & App Developer. I build high-performance websites and modern cross-platform Android applications.
          </p>

          <div style={{ display: 'flex', gap: '15px', marginBottom: '40px', flexWrap: 'wrap', justifyContent: window.innerWidth < 768 ? 'center' : 'flex-start' }}>
            <a href="#projects" style={{ background: '#ffffff', color: '#07070a', padding: '15px 28px', borderRadius: '16px', textDecoration: 'none', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', boxShadow: '0 10px 30px rgba(255,255,255,0.1)' }}>
              Explore Works <ArrowRight size={16} />
            </a>
            <button onClick={handleDownloadResume} style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff', padding: '15px 28px', borderRadius: '16px', fontWeight: '700', fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileText size={16} /> Resume
            </button>
          </div>

          <div style={{ display: 'flex', gap: '30px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '25px', justifyContent: window.innerWidth < 768 ? 'center' : 'flex-start' }}>
            <div>
              <h3 style={{ fontSize: '26px', fontWeight: '900', color: '#fff', marginBottom: '2px' }}>10+</h3>
              <p style={{ fontSize: '11px', color: '#6b7280', textTransform: 'uppercase', fontWeight: '700' }}>Apps & Web</p>
            </div>
            <div>
              <h3 style={{ fontSize: '26px', fontWeight: '900', color: '#fff', marginBottom: '2px' }}>React</h3>
              <p style={{ fontSize: '11px', color: '#6b7280', textTransform: 'uppercase', fontWeight: '700' }}>& Capacitor</p>
            </div>
            <div>
              <h3 style={{ fontSize: '26px', fontWeight: '900', color: '#fff', marginBottom: '2px' }}>100%</h3>
              <p style={{ fontSize: '11px', color: '#6b7280', textTransform: 'uppercase', fontWeight: '700' }}>Responsive</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE INTERACTIVE STREAMING VIBE CARD */}
        <div style={{ flex: '1', display: 'flex', justifyContent: 'center', minWidth: '280px', width: '100%' }}>
          <div style={{ width: '100%', maxWidth: '380px', borderRadius: '32px', background: 'linear-gradient(145deg, #121218, #181824)', border: '1px solid rgba(255, 255, 255, 0.1)', boxShadow: '0 30px 60px rgba(0, 0, 0, 0.6)', padding: '25px', position: 'relative', overflow: 'hidden' }}>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#66eece' }}></div>
                <span style={{ fontSize: '11px', fontWeight: '700', color: '#9ca3af', letterSpacing: '1px', textTransform: 'uppercase' }}>Studio Interface</span>
              </div>
              <Disc size={18} style={{ color: '#c69cf4' }} />
            </div>

            <div style={{ width: '100%', height: '150px', borderRadius: '16px', background: 'linear-gradient(135deg, #252336, #1a1829)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginBottom: '15px', border: '1px solid rgba(255,255,255,0.06)' }}>
              <Smartphone size={32} style={{ color: '#f4b69c', marginBottom: '8px' }} />
              <h4 style={{ color: '#fff', fontSize: '15px', fontWeight: '800' }}>Murtaza Khan</h4>
              <p style={{ color: '#9ca3af', fontSize: '11px' }}>Full Stack & Android Dev</p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '3px', marginBottom: '20px', padding: '0 5px' }}>
              {[40, 70, 30, 90, 60, 100, 45, 80, 50, 85, 35, 95, 65].map((h, i) => (
                <div key={i} style={{ width: '3px', height: `${h * 0.7}px`, backgroundColor: i % 2 === 0 ? '#c69cf4' : '#f4b69c', borderRadius: '3px' }}></div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.3)', padding: '12px 16px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#07070a' }}>
                  <Play size={16} fill="#07070a" />
                </div>
                <div>
                  <h5 style={{ color: '#fff', fontSize: '12px', fontWeight: '700' }}>NoteNest App & Web</h5>
                  <p style={{ color: '#6b7280', fontSize: '10px' }}>Active System</p>
                </div>
              </div>
              <Volume2 size={16} style={{ color: '#9ca3af' }} />
            </div>

          </div>
        </div>

      </section>

      {/* ABOUT ME */}
      <section id="about" style={{ padding: '100px 20px', maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
        <span style={{ fontSize: '12px', textTransform: 'uppercase', color: '#c69cf4', fontWeight: '800', letterSpacing: '2px', display: 'block', marginBottom: '10px' }}>About The Developer</span>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: '900', color: '#fff', marginBottom: '20px' }}>Building Seamless Web & Mobile Apps</h2>
        <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '16px', maxWidth: '800px', margin: '0 auto' }}>
          I am Murtaza Khan, a dedicated Web & App Developer. I build modern websites and cross-platform Android applications with clean UI, robust backend integration, and lightning-fast performance.
        </p>
      </section>

      {/* EXPERTISE / SKILLS */}
      <section id="skills" style={{ padding: '100px 20px', backgroundColor: 'rgba(12, 12, 18, 0.5)', borderTop: '1px solid rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <span style={{ fontSize: '12px', textTransform: 'uppercase', color: '#c69cf4', fontWeight: '800', letterSpacing: '2px', display: 'block', marginBottom: '10px' }}>Capabilities</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: '900', color: '#fff' }}>Tools & Technologies</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            {[
              { name: 'HTML5 & CSS3', desc: 'Semantic layouts & responsive design', tag: 'Frontend' },
              { name: 'JavaScript', desc: 'Modern ES6+ application logic', tag: 'Core' },
              { name: 'React & Vite', desc: 'High-speed component architecture', tag: 'Framework' },
              { name: 'Supabase & Capacitor', desc: 'Cloud backend & Android mobile apps', tag: 'Fullstack & Mobile' },
            ].map((skill, index) => (
              <div key={index} style={{ backgroundColor: '#121218', border: '1px solid rgba(255,255,255,0.06)', padding: '30px', borderRadius: '20px' }}>
                <span style={{ fontSize: '11px', fontWeight: '700', color: '#f4b69c', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '10px' }}>{skill.tag}</span>
                <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#fff', marginBottom: '8px' }}>{skill.name}</h3>
                <p style={{ fontSize: '13px', color: '#9ca3af', lineHeight: '1.5' }}>{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: '100px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <span style={{ fontSize: '12px', textTransform: 'uppercase', color: '#c69cf4', fontWeight: '800', letterSpacing: '2px', display: 'block', marginBottom: '10px' }}>Featured Works</span>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: '900', color: '#fff' }}>Projects I'm Proud Of</h2>
          <p style={{ color: '#6b7280', fontSize: '13px', marginTop: '5px' }}>Click on any project card to view complete interactive details</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px' }}>
          
          {/* NoteNest Project Card */}
          <div onClick={() => setActiveModal('notenest')} style={{ backgroundColor: '#121218', border: '1px solid rgba(255,255,255,0.08)', padding: '30px', borderRadius: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', cursor: 'pointer', transition: 'transform 0.2s, border-color 0.2s' }} onMouseEnter={e => e.currentTarget.style.borderColor = '#c69cf4'} onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}>
            <div>
              <span style={{ color: '#66eece', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>Smart Notes Web & Android App</span>
              <h3 style={{ fontSize: '22px', fontWeight: '900', color: '#fff', margin: '10px 0' }}>NoteNest</h3>
              <p style={{ color: '#9ca3af', fontSize: '14px', lineHeight: '1.6', marginBottom: '20px' }}>A feature-rich note-taking web and mobile application designed for seamless organization and multi-device sync.</p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '15px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
              <span style={{ fontSize: '13px', fontWeight: '700', color: '#c69cf4', display: 'flex', alignItems: 'center', gap: '5px' }}>View Details <Layers size={14} /></span>
              <a href="https://notenest-murtaza.netlify.app" target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} style={{ background: '#ffffff', color: '#07070a', padding: '8px 16px', borderRadius: '10px', textDecoration: 'none', fontWeight: '700', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                Live <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* PinkCart Project Card */}
          <div onClick={() => setActiveModal('pinkcart')} style={{ backgroundColor: '#121218', border: '1px solid rgba(255,255,255,0.08)', padding: '30px', borderRadius: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', cursor: 'pointer', transition: 'transform 0.2s, border-color 0.2s' }} onMouseEnter={e => e.currentTarget.style.borderColor = '#f4b69c'} onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}>
            <div>
              <span style={{ color: '#f4b69c', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>E-Commerce Concept</span>
              <h3 style={{ fontSize: '22px', fontWeight: '900', color: '#fff', margin: '10px 0' }}>PinkCart</h3>
              <p style={{ color: '#9ca3af', fontSize: '14px', lineHeight: '1.6', marginBottom: '20px' }}>Modern e-commerce frontend concept featuring clean product layouts, smooth cart management, and fully responsive design.</p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '15px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
              <span style={{ fontSize: '13px', fontWeight: '700', color: '#f4b69c', display: 'flex', alignItems: 'center', gap: '5px' }}>View Details <Layers size={14} /></span>
              <span style={{ backgroundColor: '#181824', color: '#6b7280', padding: '6px 12px', borderRadius: '8px', fontWeight: '700', fontSize: '11px' }}>Concept</span>
            </div>
          </div>

        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: '100px 20px', backgroundColor: 'rgba(12, 12, 18, 0.5)', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <span style={{ fontSize: '12px', textTransform: 'uppercase', color: '#c69cf4', fontWeight: '800', letterSpacing: '2px', display: 'block', marginBottom: '10px' }}>Services</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: '900', color: '#fff' }}>What I Deliver</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            {[
              { title: 'Website Development', desc: 'Custom, high-performing websites built using modern React frameworks.' },
              { title: 'Android App Dev', desc: 'Transforming web platforms into native Android mobile apps using Capacitor.' },
              { title: 'Responsive UI Design', desc: 'Pixel-perfect layouts that look stunning across all mobile & desktop screens.' },
              { title: 'Personal Portfolios', desc: 'Stand out with custom designed developer portfolios tailored to your brand.' },
            ].map((service, index) => (
              <div key={index} style={{ backgroundColor: '#121218', border: '1px solid rgba(255,255,255,0.06)', padding: '30px', borderRadius: '20px' }}>
                <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#fff', marginBottom: '10px' }}>{service.title}</h3>
                <p style={{ fontSize: '13px', color: '#9ca3af', lineHeight: '1.5' }}>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: '100px 20px', maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span style={{ fontSize: '12px', textTransform: 'uppercase', color: '#c69cf4', fontWeight: '800', letterSpacing: '2px', display: 'block', marginBottom: '10px' }}>Contact</span>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: '900', color: '#fff' }}>Let's Create Together</h2>
        </div>

        {/* Quick Contact Direct Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '15px', marginBottom: '30px' }}>
          <a href="mailto:kh626161717@gmail.com" style={{ backgroundColor: '#121218', border: '1px solid rgba(255,255,255,0.1)', padding: '18px 20px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
            <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: 'rgba(198, 156, 244, 0.1)', color: '#c69cf4' }}>
              <Mail size={20} />
            </div>
            <div style={{ overflow: 'hidden' }}>
              <span style={{ display: 'block', fontSize: '10px', fontWeight: '700', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '1px' }}>Email Me</span>
              <span style={{ fontSize: '13px', fontWeight: '700', color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>kh626161717@gmail.com</span>
            </div>
          </a>

          <a href="https://wa.me/923251875391" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: '#121218', border: '1px solid rgba(255,255,255,0.1)', padding: '18px 20px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
            <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#34d399' }}>
              <MessageSquare size={20} />
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '10px', fontWeight: '700', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '1px' }}>WhatsApp</span>
              <span style={{ fontSize: '13px', fontWeight: '700', color: '#fff' }}>+92 325 1875391</span>
            </div>
          </a>
        </div>

        {/* Contact Form */}
        <div style={{ backgroundColor: '#121218', border: '1px solid rgba(255,255,255,0.08)', padding: window.innerWidth < 768 ? '25px' : '40px', borderRadius: '28px' }}>
          <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {status.message && (
              <div style={{ padding: '14px', borderRadius: '12px', fontSize: '13px', backgroundColor: status.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', color: status.type === 'success' ? '#34d399' : '#f87171', border: '1px solid ' + (status.type === 'success' ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)') }}>
                {status.message}
              </div>
            )}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#9ca3af', textTransform: 'uppercase', marginBottom: '6px', letterSpacing: '1px' }}>Your Name</label>
                <input type="text" name="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="John Doe" style={{ width: '100%', padding: '14px', borderRadius: '12px', backgroundColor: '#07070a', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '14px', outline: 'none' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#9ca3af', textTransform: 'uppercase', marginBottom: '6px', letterSpacing: '1px' }}>Your Email</label>
                <input type="email" name="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="john@example.com" style={{ width: '100%', padding: '14px', borderRadius: '12px', backgroundColor: '#07070a', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '14px', outline: 'none' }} />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#9ca3af', textTransform: 'uppercase', marginBottom: '6px', letterSpacing: '1px' }}>Your Message</label>
              <textarea name="message" rows="4" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} placeholder="Tell me about your project..." style={{ width: '100%', padding: '14px', borderRadius: '12px', backgroundColor: '#07070a', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '14px', outline: 'none', resize: 'none' }}></textarea>
            </div>
            <button type="submit" disabled={isSubmitting} style={{ backgroundColor: '#ffffff', color: '#07070a', padding: '15px', borderRadius: '12px', fontWeight: '800', fontSize: '14px', border: 'none', cursor: 'pointer', boxShadow: '0 10px 25px rgba(255,255,255,0.15)' }}>
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </section>

      {/* PROJECT DETAILS MODAL POPUP */}
      {activeModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ backgroundColor: '#121218', border: '1px solid rgba(255,255,255,0.15)', maxWidth: '550px', width: '100%', borderRadius: '28px', padding: '35px', position: 'relative', boxShadow: '0 25px 60px rgba(0,0,0,0.8)' }}>
            <button onClick={() => setActiveModal(null)} style={{ position: 'absolute', top: '20px', right: '20px', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', width: '36px', height: '36px', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <X size={18} />
            </button>

            {activeModal === 'notenest' ? (
              <div>
                <span style={{ color: '#66eece', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase' }}>Web & Mobile App</span>
                <h2 style={{ color: '#fff', fontSize: '26px', fontWeight: '900', margin: '10px 0 15px 0' }}>NoteNest</h2>
                <p style={{ color: '#9ca3af', fontSize: '14px', lineHeight: '1.7', marginBottom: '20px' }}>
                  NoteNest is a smart, cross-platform productivity solution built for users who want fast note organization. It synchronizes live across web and native Android environments.
                </p>
                <div style={{ marginBottom: '25px' }}>
                  <h4 style={{ color: '#fff', fontSize: '13px', fontWeight: '700', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>Tech Stack:</h4>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {['React.js', 'Vite', 'Supabase', 'Capacitor', 'CSS3'].map((t, i) => (
                      <span key={i} style={{ backgroundColor: '#1a1829', color: '#c69cf4', padding: '5px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: '600', border: '1px solid rgba(198,156,244,0.2)' }}>{t}</span>
                    ))}
                  </div>
                </div>
                <a href="https://notenest-murtaza.netlify.app" target="_blank" rel="noopener noreferrer" style={{ background: '#fff', color: '#07070a', padding: '12px 24px', borderRadius: '12px', textDecoration: 'none', fontWeight: '700', fontSize: '14px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  Launch Live App <ExternalLink size={16} />
                </a>
              </div>
            ) : (
              <div>
                <span style={{ color: '#f4b69c', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase' }}>Frontend Concept</span>
                <h2 style={{ color: '#fff', fontSize: '26px', fontWeight: '900', margin: '10px 0 15px 0' }}>PinkCart</h2>
                <p style={{ color: '#9ca3af', fontSize: '14px', lineHeight: '1.7', marginBottom: '20px' }}>
                  PinkCart is an e-commerce concept focused on minimalist aesthetics, lightning-fast product filtering, and smooth cart transitions.
                </p>
                <div style={{ marginBottom: '25px' }}>
                  <h4 style={{ color: '#fff', fontSize: '13px', fontWeight: '700', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>Tech Stack:</h4>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {['React.js', 'JavaScript', 'CSS3 / Tailwind', 'Responsive UI'].map((t, i) => (
                      <span key={i} style={{ backgroundColor: '#1a1829', color: '#f4b69c', padding: '5px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: '600', border: '1px solid rgba(244,182,156,0.2)' }}>{t}</span>
                    ))}
                  </div>
                </div>
                <div style={{ color: '#6b7280', fontSize: '13px', fontWeight: '600' }}>Concept Build — Public URL Coming Soon</div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '45px 20px', textAlign: 'center', color: '#6b7280', fontSize: '13px', backgroundColor: '#050508' }}>
        <p>© {new Date().getFullYear()} Murtaza Khan. Web & Android App Developer. All rights reserved.</p>
      </footer>

    </div>
  );
}