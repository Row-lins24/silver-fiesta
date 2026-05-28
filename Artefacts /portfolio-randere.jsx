import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Moon, Sun, Zap } from 'lucide-react';

export default function PortfolioRandere() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with real-time inventory management, payment processing, and advanced analytics dashboard. Optimized database queries for 10k+ concurrent users.',
      tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      image: '🛍️',
      link: '#',
      highlights: ['Real-time updates', 'Database optimization', 'Payment integration']
    },
    {
      id: 2,
      title: 'Amazani - Multi-Vendor Marketplace',
      description: 'Advanced marketplace platform with complex database relationships, multi-vendor support, and intelligent caching. Built with imagination for scalability and discipline in performance.',
      tags: ['Next.js', 'MongoDB', 'GraphQL', 'Redis'],
      image: '🏬',
      link: '#',
      highlights: ['Multi-vendor architecture', 'Cache optimization', 'GraphQL API']
    },
    {
      id: 3,
      title: 'Randere Operating System',
      description: 'Custom operating system demonstrating deep system-level expertise. Kernel optimization, memory management, and process scheduling. Pure craftsmanship.',
      tags: ['C', 'Assembly', 'System Design', 'Kernel Dev'],
      image: '⚙️',
      link: '#',
      highlights: ['Kernel architecture', 'Memory management', 'Process scheduling']
    },
    {
      id: 4,
      title: 'Feel Gadget - VR Body Wear',
      description: 'Innovative VR haptic feedback system for immersive real-time shopping. Combines imagination with technical instinct—real-time synchronization with IoT hardware.',
      tags: ['React', 'WebSocket', 'IoT', 'Real-time DB'],
      image: '🥽',
      link: '#',
      highlights: ['Real-time sync', 'Hardware integration', 'Low-latency comms']
    },
    {
      id: 5,
      title: 'Booth - Real-Time Shopping Simulator',
      description: 'Immersive shopping simulation platform combining VR, AR, and real-time data streaming. Where imagination meets precision. Built with discipline, powered by instinct.',
      tags: ['WebGL', 'Socket.io', 'PostgreSQL', 'React Three Fiber'],
      image: '🎪',
      link: '#',
      highlights: ['3D rendering', 'Real-time collab', 'Data streaming']
    },
    {
      id: 6,
      title: 'This Portfolio',
      description: 'Modern, high-performance portfolio built with React. Showcasing the intersection of design excellence and technical mastery. Fast, responsive, and built to impress.',
      tags: ['React', 'Tailwind CSS', 'Framer Motion'],
      image: '💎',
      link: '#',
      highlights: ['Component architecture', 'Responsive design', 'Dark mode']
    }
  ];

  const philosophy = [
    {
      pillar: 'Imagination',
      description: 'Thinking beyond the obvious. Creating solutions that don\'t just work—they innovate.',
      icon: '🧠'
    },
    {
      pillar: 'Instinct',
      description: 'Technical intuition honed by experience. Knowing what works, when it works, and why.',
      icon: '⚡'
    },
    {
      pillar: 'Discipline',
      description: 'Meticulous execution. Every line of code, every database query optimized for excellence.',
      icon: '🎯'
    }
  ];

  const expertise = {
    'React Mastery': ['Advanced Hooks', 'Performance Optimization', 'State Management', 'Component Architecture', 'React Ecosystem'],
    'Database Engineering': ['Schema Design', 'Query Optimization', 'Indexing Strategies', 'Replication & Scaling', 'Data Modeling'],
    'Full-Stack Architecture': ['Microservices', 'API Design', 'System Design', 'DevOps', 'Cloud Infrastructure'],
    'Performance & Scalability': ['Caching Strategies', 'Database Tuning', 'Load Balancing', 'Real-time Systems', 'Optimization'],
  };

  const stats = [
    { label: 'Projects Shipped', value: '50+', icon: '🚀' },
    { label: 'Databases Optimized', value: '100+', icon: '📊' },
    { label: 'Years Experience', value: '7+', icon: '📅' },
    { label: 'Happy Clients', value: '40+', icon: '😊' },
  ];

  const socialLinks = [
    { icon: Github, label: 'GitHub', url: 'https://github.com/randererowlins' },
    { icon: Linkedin, label: 'LinkedIn', url: 'https://linkedin.com/in/randererowlins' },
    { icon: Mail, label: 'Email', url: 'mailto:randere@example.com' }
  ];

  return (
    <div className={isDark ? 'bg-black text-white' : 'bg-white text-black'}>
      {/* Navigation */}
      <nav className={`fixed w-full top-0 z-50 ${isDark ? 'bg-black/80 border-gray-900' : 'bg-white/80 border-gray-200'} border-b backdrop-blur-md`}>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex justify-between items-center h-16'>
            <div className='text-2xl font-bold'>
              <span className='bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent'>
                Randere Rowlins
              </span>
            </div>

            {/* Desktop Menu */}
            <div className='hidden md:flex items-center space-x-8'>
              {['Home', 'Philosophy', 'Projects', 'Expertise', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={`text-sm font-medium transition-colors duration-300 hover:text-cyan-400 ${
                    activeSection === item.toLowerCase() ? 'text-cyan-400' : ''
                  }`}
                  onClick={() => setActiveSection(item.toLowerCase())}
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-lg transition-colors ${isDark ? 'bg-gray-900 hover:bg-gray-800' : 'bg-gray-100 hover:bg-gray-200'}`}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Mobile Menu Button */}
            <button
              className='md:hidden'
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className={`md:hidden pb-4 space-y-2 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
              {['Home', 'Philosophy', 'Projects', 'Expertise', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className='block px-4 py-2 rounded hover:bg-cyan-400/10 transition-colors'
                  onClick={() => {
                    setActiveSection(item.toLowerCase());
                    setIsOpen(false);
                  }}
                >
                  {item}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className={`min-h-screen flex items-center justify-center pt-20 px-4 ${isDark ? 'bg-gradient-to-b from-black via-black to-gray-900' : 'bg-gradient-to-b from-white via-white to-gray-50'}`}>
        <div className='max-w-5xl mx-auto text-center'>
          {/* Tagline */}
          <div className='mb-6'>
            <span className={`inline-block px-4 py-2 rounded-full ${isDark ? 'bg-gray-900 border border-cyan-400/30' : 'bg-gray-100 border border-cyan-400/30'} text-cyan-400 text-sm font-semibold`}>
              🚀 React Guru | Databases Engineer | Full-Stack Master
            </span>
          </div>

          {/* Main Heading */}
          <div className='mb-8'>
            <h1 className={`text-7xl md:text-8xl font-black leading-tight mb-6 ${isDark ? 'text-white' : 'text-black'}`}>
              Randere
              <span className='block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent'>
                Rowlins
              </span>
            </h1>
          </div>

          {/* Subheading with Philosophy */}
          <p className={`text-2xl md:text-3xl font-bold mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            Full Stack Developer
          </p>

          <p className={`text-xl max-w-3xl mx-auto mb-8 leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Building exceptional software through <span className='text-cyan-400 font-semibold'>Imagination</span>, 
            <span className='text-blue-400 font-semibold'> Instinct</span>, and 
            <span className='text-purple-400 font-semibold'> Discipline</span>. 
            I architect scalable systems, optimize databases for performance, and craft React applications that inspire.
          </p>

          {/* Philosophy Badges */}
          <div className='flex gap-4 justify-center flex-wrap mb-12'>
            {philosophy.map((item) => (
              <div key={item.pillar} className={`px-4 py-3 rounded-lg ${isDark ? 'bg-gray-900 border border-gray-800' : 'bg-gray-100 border border-gray-300'}`}>
                <span className='text-2xl mr-2'>{item.icon}</span>
                <span className='font-semibold text-cyan-400'>{item.pillar}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className='flex gap-4 justify-center flex-wrap mb-12'>
            <button className='px-8 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 transform hover:scale-105'>
              View My Work
            </button>
            <button className={`px-8 py-3 border-2 ${isDark ? 'border-gray-700 hover:border-cyan-400 hover:text-cyan-400' : 'border-gray-300 hover:border-cyan-400 hover:text-cyan-400'} font-semibold rounded-lg transition-colors`}>
              Let's Build Together
            </button>
          </div>

          {/* Stats */}
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-8'>
            {stats.map((stat) => (
              <div key={stat.label} className={`p-4 rounded-lg ${isDark ? 'bg-gray-900 border border-gray-800' : 'bg-gray-100 border border-gray-300'}`}>
                <div className='text-2xl mb-2'>{stat.icon}</div>
                <div className='text-2xl font-bold text-cyan-400'>{stat.value}</div>
                <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Scroll Indicator */}
          <div className='mt-8 animate-bounce'>
            <div className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Scroll to explore my craft</div>
            <div className={`mt-2 text-2xl ${isDark ? 'text-gray-700' : 'text-gray-300'}`}>↓</div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="philosophy" className={`py-24 px-4 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className='max-w-6xl mx-auto'>
          <h2 className='text-5xl font-bold mb-4 text-center'>My Philosophy</h2>
          <p className={`text-xl text-center max-w-2xl mx-auto mb-16 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Every great developer is defined by their principles. These three pillars guide everything I build.
          </p>

          <div className='grid md:grid-cols-3 gap-8'>
            {philosophy.map((item) => (
              <div
                key={item.pillar}
                className={`p-8 rounded-xl transition-all duration-300 ${
                  isDark
                    ? 'bg-black border border-gray-800 hover:border-cyan-400/50 hover:bg-gray-900'
                    : 'bg-white border border-gray-200 hover:border-cyan-400/50 hover:bg-gray-50'
                } transform hover:-translate-y-2 hover:shadow-xl`}
              >
                <div className='text-5xl mb-4'>{item.icon}</div>
                <h3 className='text-2xl font-bold mb-3 text-cyan-400'>{item.pillar}</h3>
                <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} leading-relaxed`}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={`py-24 px-4 ${isDark ? 'bg-black' : 'bg-white'}`}>
        <div className='max-w-6xl mx-auto'>
          <h2 className='text-5xl font-bold mb-4'>Masterworks</h2>
          <p className={`text-xl mb-16 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Projects that showcase imagination, instinct, and discipline in action.
          </p>

          <div className='grid md:grid-cols-2 gap-6'>
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={`group rounded-xl p-8 transition-all duration-300 ${
                  isDark
                    ? 'bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-cyan-400/50'
                    : 'bg-gray-50 hover:bg-gray-100 border border-gray-200 hover:border-cyan-400/50'
                } transform hover:-translate-y-2 hover:shadow-2xl`}
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <div className='text-6xl mb-4'>{project.image}</div>
                <h3 className='text-2xl font-bold mb-3'>{project.title}</h3>
                <p className={`mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'} leading-relaxed`}>
                  {project.description}
                </p>

                <div className='mb-4'>
                  <div className='flex flex-wrap gap-2 mb-4'>
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-xs px-3 py-1 rounded-full ${
                          isDark
                            ? 'bg-gray-800 text-cyan-400'
                            : 'bg-gray-200 text-cyan-600'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    {project.highlights.join(' • ')}
                  </div>
                </div>

                <a
                  href={project.link}
                  className='inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors group-hover:gap-3 font-semibold'
                >
                  View Project <ExternalLink size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className={`py-24 px-4 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className='max-w-6xl mx-auto'>
          <h2 className='text-5xl font-bold mb-4'>Core Expertise</h2>
          <p className={`text-xl mb-16 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Mastery across the full stack, with deep specialization in React and Database Engineering.
          </p>

          <div className='grid md:grid-cols-2 gap-8'>
            {Object.entries(expertise).map(([category, skills]) => (
              <div key={category} className={`p-8 rounded-xl ${isDark ? 'bg-black border border-gray-800' : 'bg-white border border-gray-200'}`}>
                <div className='flex items-center gap-3 mb-6'>
                  <Zap className='text-cyan-400' size={28} />
                  <h3 className='text-2xl font-bold'>{category}</h3>
                </div>
                <ul className='space-y-3'>
                  {skills.map((skill) => (
                    <li
                      key={skill}
                      className={`flex items-center gap-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
                    >
                      <span className='w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full'></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-24 px-4 ${isDark ? 'bg-black' : 'bg-white'}`}>
        <div className='max-w-3xl mx-auto text-center'>
          <h2 className='text-5xl font-bold mb-6'>Let's Create Something Remarkable</h2>
          <p className={`text-xl mb-12 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            I'm always interested in hearing about ambitious projects that push the boundaries of what's possible.
          </p>

          <div className='flex justify-center gap-6 mb-12 flex-wrap'>
            {socialLinks.map(({ icon: Icon, label, url }) => (
              <a
                key={label}
                href={url}
                className={`p-4 rounded-xl transition-all ${
                  isDark
                    ? 'bg-gray-900 hover:bg-cyan-400/10 hover:border-cyan-400 border border-gray-800'
                    : 'bg-gray-100 hover:bg-cyan-400/10 hover:border-cyan-400 border border-gray-200'
                } transform hover:scale-110`}
                title={label}
              >
                <Icon size={28} className='text-cyan-400' />
              </a>
            ))}
          </div>

          <button className='px-8 py-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold text-lg rounded-lg hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 transform hover:scale-105'>
            Start a Conversation
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 px-4 border-t ${isDark ? 'border-gray-900 bg-black' : 'border-gray-200 bg-white'}`}>
        <div className='max-w-6xl mx-auto'>
          <div className='text-center mb-8'>
            <p className={`text-lg font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Imagination • Instinct • Discipline
            </p>
            <p className={`${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
              © 2024 Randere Rowlins. Built with React, crafted with precision.
            </p>
          </div>
          <div className={`text-center text-sm ${isDark ? 'text-gray-600' : 'text-gray-600'}`}>
            "I'm the best in my craft because I believe I am, and I prove it every single day."
          </div>
        </div>
      </footer>
    </div>
  );
}
