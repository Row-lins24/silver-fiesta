import React, { useState, useEffect } from 'react';
import { Menu, X, Mail, Phone, MapPin, ArrowRight, TrendingUp, BarChart3, Target, Zap, CheckCircle2, Loader } from 'lucide-react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function BryanPortfolioFull() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('');
  const [scrollY, setScrollY] = useState(0);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setContactForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus(null);

    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactForm)
      });

      const data = await response.json();

      if (response.ok) {
        setFormStatus({
          type: 'success',
          message: 'Message sent! Check your email for confirmation.'
        });
        setContactForm({
          name: '',
          email: '',
          phone: '',
          service: '',
          message: ''
        });
        setTimeout(() => setFormStatus(null), 5000);
      } else {
        setFormStatus({
          type: 'error',
          message: data.error || 'Failed to send message. Please try again.'
        });
      }
    } catch (error) {
      setFormStatus({
        type: 'error',
        message: 'Connection error. Please try again or contact directly.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const navItems = ['About', 'Experience', 'Services', 'Contact'];
  const services = [
    {
      title: 'Accounting & Finance',
      items: ['Financial Bookkeeping', 'Bank Reconciliation', 'QuickBooks Setup', 'Financial Analysis', 'Audit Preparation']
    },
    {
      title: 'Digital Marketing',
      items: ['Social Media Strategy', 'Facebook & Instagram Ads', 'WhatsApp Marketing', 'Content Creation', 'Customer Engagement']
    },
    {
      title: 'Operations & Systems',
      items: ['Inventory Optimization', 'Process Documentation', 'Systems Implementation', 'Performance Tracking', 'Team Coordination']
    },
    {
      title: 'Business Consulting',
      items: ['Strategic Planning', 'Market Research', 'Growth Optimization', 'Cost Reduction', 'Startup Advisory']
    }
  ];

  return (
    <div className="bg-slate-950 text-slate-50">
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="#home" className="group cursor-pointer">
              <div className="text-lg font-bold">
                <span className="text-slate-100">Bryan</span>
                <span className="text-blue-400"> Omondi</span>
              </div>
              <div className="h-0.5 w-0 bg-gradient-to-r from-blue-400 to-blue-600 group-hover:w-full transition-all duration-300"></div>
            </a>
            
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setActiveNav(item.toLowerCase())}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    activeNav === item.toLowerCase()
                      ? 'bg-blue-400/10 text-blue-400'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  {item}
                </a>
              ))}
            </div>

            <a href="#contact" className="hidden md:block px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors">
              Get In Touch
            </a>

            <button
              className="md:hidden text-slate-400 hover:text-slate-200"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {isOpen && (
            <div className="md:hidden pb-4 space-y-2 border-t border-slate-800">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block px-4 py-2 text-slate-300 hover:text-blue-400 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="pt-40 pb-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-20 left-1/2 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="flex justify-center mb-12">
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 p-1">
                <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center text-6xl">
                  📊
                </div>
              </div>
              <div className="absolute inset-0 rounded-full border border-blue-400/30 animate-pulse"></div>
            </div>
          </div>

          <div className="text-center mb-12">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="text-slate-100">Financial</span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">Growth Architect</span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
              Accounting expertise meets digital marketing precision. I help East African businesses scale profitably.
            </p>

            <div className="flex gap-4 justify-center flex-wrap mb-16">
              <a href="#contact" className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-blue-500/20">
                Start Project
                <ArrowRight className="inline ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </a>
              <a href="#experience" className="px-8 py-4 border-2 border-blue-400/50 text-blue-400 hover:border-blue-400 hover:bg-blue-400/5 font-bold rounded-lg transition-all">
                View Track Record
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 md:gap-8 py-12 border-t border-b border-slate-800">
              <div className="text-center group">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2 group-hover:scale-110 transition-transform">15%</div>
                <div className="text-xs md:text-sm text-slate-400">Avg Sales Growth</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2 group-hover:scale-110 transition-transform">40%</div>
                <div className="text-xs md:text-sm text-slate-400">Efficiency Gain</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2 group-hover:scale-110 transition-transform">25%</div>
                <div className="text-xs md:text-sm text-slate-400">Engagement Increase</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-32 px-4 bg-gradient-to-b from-slate-900/50 to-slate-950">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Who I Am</h2>
              <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                Certified accountant with 3+ years driving measurable financial growth for East African businesses. I bridge accounting precision with digital marketing strategy to unlock sustainable business scaling.
              </p>
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                Proven ability to optimize operations, accelerate growth, and build systems that last. Bilingual (English/Swahili), with emerging Mandarin proficiency—valuable for regional expansion.
              </p>
              
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-400/10 border border-blue-400/30 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="text-blue-400" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-100 mb-1">Revenue Growth</h3>
                    <p className="text-slate-400 text-sm">Consistent 15%+ sales increases through strategic optimization</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-400/10 border border-blue-400/30 flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="text-blue-400" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-100 mb-1">Financial Systems</h3>
                    <p className="text-slate-400 text-sm">Expert in QuickBooks, Excel, and accounting operations</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-400/10 border border-blue-400/30 flex items-center justify-center flex-shrink-0">
                    <Target className="text-blue-400" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-100 mb-1">Market Reach</h3>
                    <p className="text-slate-400 text-sm">Digital marketing mastery across all major platforms</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-8 hover:border-blue-400/50 transition-colors">
                <h3 className="text-blue-400 font-bold text-sm uppercase tracking-wide mb-4">Core Expertise</h3>
                <ul className="space-y-3">
                  <li className="flex gap-3 text-slate-300">
                    <CheckCircle2 className="text-blue-400 flex-shrink-0 mt-0.5" size={20} />
                    <span>Financial Accounting & Bookkeeping</span>
                  </li>
                  <li className="flex gap-3 text-slate-300">
                    <CheckCircle2 className="text-blue-400 flex-shrink-0 mt-0.5" size={20} />
                    <span>Digital Marketing & Growth Hacking</span>
                  </li>
                  <li className="flex gap-3 text-slate-300">
                    <CheckCircle2 className="text-blue-400 flex-shrink-0 mt-0.5" size={20} />
                    <span>Operations & Process Optimization</span>
                  </li>
                  <li className="flex gap-3 text-slate-300">
                    <CheckCircle2 className="text-blue-400 flex-shrink-0 mt-0.5" size={20} />
                    <span>Strategic Business Consulting</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-8">
                <h3 className="text-blue-400 font-bold text-sm uppercase tracking-wide mb-4">Languages</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">English</span>
                    <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full w-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Swahili</span>
                    <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full w-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Mandarin</span>
                    <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full w-32 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full opacity-50"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-32 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl font-bold mb-16">Professional Track Record</h2>

          <div className="space-y-8">
            <div className="group border border-slate-800 hover:border-blue-400/50 rounded-xl p-8 transition-all duration-300 bg-slate-900/30 hover:bg-slate-900/50">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-slate-100">Store Manager</h3>
                  <p className="text-blue-400 font-semibold mb-2">Essence Kicks • Nairobi</p>
                  <p className="text-slate-400 text-sm">January 2023 – Present</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-blue-400">+15%</div>
                  <div className="text-xs text-slate-400">sales growth</div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex gap-3">
                  <Zap className="text-blue-400 flex-shrink-0 mt-1" size={18} />
                  <p className="text-slate-300">Drove 15% increase in average transaction value through strategic upselling and customer loyalty programs</p>
                </div>
                <div className="flex gap-3">
                  <Zap className="text-blue-400 flex-shrink-0 mt-1" size={18} />
                  <p className="text-slate-300">Reduced inventory shortages by 40% via optimized tracking and reconciliation systems</p>
                </div>
                <div className="flex gap-3">
                  <Zap className="text-blue-400 flex-shrink-0 mt-1" size={18} />
                  <p className="text-slate-300">Increased online engagement by 25% through targeted Facebook, Instagram, and WhatsApp campaigns</p>
                </div>
              </div>

              <div className="flex gap-2 flex-wrap">
                {['QuickBooks', 'Excel', 'Instagram', 'Facebook', 'WhatsApp'].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-blue-400/10 border border-blue-400/30 text-blue-300 text-xs rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="group border border-slate-800 hover:border-blue-400/50 rounded-xl p-8 transition-all duration-300 bg-slate-900/30 hover:bg-slate-900/50">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-slate-100">Accounting Intern</h3>
                  <p className="text-blue-400 font-semibold mb-2">KPLC • Nairobi</p>
                  <p className="text-slate-400 text-sm">Financial Operations</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-blue-400">100%</div>
                  <div className="text-xs text-slate-400">accuracy rate</div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex gap-3">
                  <CheckCircle2 className="text-blue-400 flex-shrink-0 mt-1" size={18} />
                  <p className="text-slate-300">Accurate financial recordkeeping and data entry ensuring complete compliance</p>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 className="text-blue-400 flex-shrink-0 mt-1" size={18} />
                  <p className="text-slate-300">Bank reconciliations and accounts payable/receivable processing</p>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 className="text-blue-400 flex-shrink-0 mt-1" size={18} />
                  <p className="text-slate-300">Process optimization reducing manual work by 30%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-32 px-4 bg-slate-900/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl font-bold mb-16">Services</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="group bg-slate-800/50 border border-slate-700 hover:border-blue-400/50 rounded-xl p-8 transition-all hover:shadow-xl hover:shadow-blue-500/10">
                <h3 className="text-xl font-bold text-blue-400 mb-6 group-hover:translate-x-2 transition-transform">
                  {service.title}
                </h3>
                <ul className="space-y-3">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex gap-3 text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* References */}
      <section className="py-32 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl font-bold mb-16">Verified References</h2>

          <div className="space-y-6">
            {[
              {
                quote: 'Results-driven professional with exceptional accounting skills and attention to detail. Drove measurable business growth.',
                name: 'General Manager, Essence Kicks',
                contact: 'Mrsasheley Akunava • +254745574795'
              },
              {
                quote: 'Excellent financial management and process optimization. Highly reliable and detail-oriented professional.',
                name: 'Supervisor, KPLC',
                contact: 'Thika Dominic Muoki • +254713660882'
              },
              {
                quote: 'Outstanding academic and professional ethics. Strong foundation in business fundamentals and practical execution.',
                name: 'Registrar, KAG East University',
                contact: '+254713338406'
              }
            ].map((ref, idx) => (
              <div key={idx} className="bg-slate-900/50 border border-slate-800 rounded-xl p-8 hover:border-blue-400/50 transition-colors">
                <p className="text-slate-300 mb-6 text-lg italic leading-relaxed">"{ref.quote}"</p>
                <div>
                  <p className="font-semibold text-slate-100">{ref.name}</p>
                  <p className="text-slate-400 text-sm">{ref.contact}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 px-4 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6">Ready to Grow?</h2>
            <p className="text-xl text-slate-300">Let's discuss how I can help your business scale profitably.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <a href="mailto:bryanomondi27@gmail.com" className="group bg-slate-900/50 border border-slate-700 hover:border-blue-400 rounded-xl p-8 transition-all hover:shadow-xl hover:shadow-blue-500/10">
              <div className="flex items-start justify-between mb-4">
                <Mail className="text-blue-400 group-hover:scale-110 transition-transform" size={28} />
                <ArrowRight className="text-slate-600 group-hover:text-blue-400 transition-colors" size={24} />
              </div>
              <h3 className="font-bold text-slate-100 mb-2">Email</h3>
              <p className="text-slate-400 text-sm">bryanomondi27@gmail.com</p>
            </a>

            <a href="tel:+254713660583" className="group bg-slate-900/50 border border-slate-700 hover:border-blue-400 rounded-xl p-8 transition-all hover:shadow-xl hover:shadow-blue-500/10">
              <div className="flex items-start justify-between mb-4">
                <Phone className="text-blue-400 group-hover:scale-110 transition-transform" size={28} />
                <ArrowRight className="text-slate-600 group-hover:text-blue-400 transition-colors" size={24} />
              </div>
              <h3 className="font-bold text-slate-100 mb-2">Phone</h3>
              <p className="text-slate-400 text-sm">+254 713 660 583</p>
            </a>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="bg-slate-900/50 border border-slate-800 rounded-xl p-8 mb-12">
            <h3 className="text-2xl font-bold text-slate-100 mb-6">Send Me a Message</h3>

            {formStatus && (
              <div className={`mb-6 p-4 rounded-lg ${formStatus.type === 'success' ? 'bg-green-500/10 border border-green-500/30 text-green-400' : 'bg-red-500/10 border border-red-500/30 text-red-400'}`}>
                {formStatus.message}
              </div>
            )}

            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={contactForm.name}
                  onChange={handleInputChange}
                  required
                  className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-400 focus:outline-none focus:border-blue-400 transition-colors"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={contactForm.email}
                  onChange={handleInputChange}
                  required
                  className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-400 focus:outline-none focus:border-blue-400 transition-colors"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone (optional)"
                  value={contactForm.phone}
                  onChange={handleInputChange}
                  className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-400 focus:outline-none focus:border-blue-400 transition-colors"
                />
                <select
                  name="service"
                  value={contactForm.service}
                  onChange={handleInputChange}
                  className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-400 focus:outline-none focus:border-blue-400 transition-colors"
                >
                  <option value="">Select Service (optional)</option>
                  <option value="Accounting">Accounting & Finance</option>
                  <option value="Digital Marketing">Digital Marketing</option>
                  <option value="Operations">Operations & Systems</option>
                  <option value="Consulting">Business Consulting</option>
                </select>
              </div>

              <textarea
                name="message"
                placeholder="Your Message"
                value={contactForm.message}
                onChange={handleInputChange}
                required
                rows="6"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-400 focus:outline-none focus:border-blue-400 transition-colors resize-none"
              ></textarea>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader size={20} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <ArrowRight size={20} />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="bg-gradient-to-r from-blue-600/10 to-cyan-600/10 border border-blue-400/30 rounded-xl p-8 text-center">
            <MapPin className="text-blue-400 mx-auto mb-4" size={32} />
            <h3 className="font-bold text-slate-100 mb-2">Location</h3>
            <p className="text-slate-300">Nairobi, Kenya</p>
            <p className="text-slate-400 text-sm mt-2">Available for on-site, hybrid, and remote engagement</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-slate-800 text-center text-slate-400 text-sm">
        <p>© 2024 Bryan Omondi. Accountant & Digital Marketing Specialist.</p>
        <p className="mt-2">Helping East African businesses scale with clarity and precision.</p>
      </footer>
    </div>
  );
}
