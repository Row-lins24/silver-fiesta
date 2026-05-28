import React, { useState, useEffect } from 'react';
import { Menu, X, ExternalLink, Mail, Linkedin, Phone, MapPin, ArrowRight, CheckCircle } from 'lucide-react';

export default function BryanPortfolio() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-slate-950 text-slate-50 overflow-hidden">
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 bg-slate-950/95 backdrop-blur-sm border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-serif text-2xl font-bold text-blue-400">
              Bryan Omondi
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              {['About', 'Experience', 'Services', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium text-slate-300 hover:text-blue-400 transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>

            <button
              className="md:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {isOpen && (
            <div className="md:hidden pb-4 space-y-2 border-t border-slate-800">
              {['About', 'Experience', 'Services', 'Contact'].map((item) => (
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
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="mb-8">
            <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center border-2 border-blue-400">
              <span className="text-4xl">📊</span>
            </div>
          </div>
          
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-center leading-tight">
            Accounting & Digital<br/>
            <span className="text-blue-400">Growth Specialist</span>
          </h1>
          
          <p className="text-xl text-slate-300 text-center max-w-2xl mx-auto mb-12 leading-relaxed">
            Helping East African businesses scale through financial clarity, strategic accounting, and results-driven digital marketing.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <a href="#contact" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded transition-colors">
              Let's Work Together
            </a>
            <a href="#experience" className="px-8 py-3 border border-blue-400 text-blue-400 hover:bg-blue-400/10 font-semibold rounded transition-colors">
              View Experience
            </a>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 mt-16 pt-16 border-t border-slate-800">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">15%</div>
              <div className="text-sm text-slate-400">Avg Sales Growth</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">3+</div>
              <div className="text-sm text-slate-400">Languages</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">10+</div>
              <div className="text-sm text-slate-400">Clients Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-4 bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif font-bold mb-12">About</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Accountant with 3+ years driving financial operations and digital growth for East African businesses. Proven track record increasing sales by 15%, optimizing inventory systems, and building market-leading digital presence.
              </p>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Bilingual (English, Swahili) with growing Mandarin proficiency. Expert in QuickBooks, Excel, financial systems, and multi-channel digital marketing. Entrepreneurial mindset with consulting experience across finance, operations, and product strategy.
              </p>
              <p className="text-slate-300 leading-relaxed">
                DBA Accounting from KAG East University. Focused on delivering measurable results and building scalable business systems.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-800/50 p-6 rounded border border-slate-700">
                <h3 className="font-semibold text-blue-400 mb-3">Specializations</h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li className="flex gap-2"><CheckCircle size={16} className="text-blue-400 flex-shrink-0 mt-0.5" /> Financial Accounting & Bookkeeping</li>
                  <li className="flex gap-2"><CheckCircle size={16} className="text-blue-400 flex-shrink-0 mt-0.5" /> Digital Marketing & Growth</li>
                  <li className="flex gap-2"><CheckCircle size={16} className="text-blue-400 flex-shrink-0 mt-0.5" /> Operations & Inventory Management</li>
                  <li className="flex gap-2"><CheckCircle size={16} className="text-blue-400 flex-shrink-0 mt-0.5" /> Business Strategy & Analysis</li>
                </ul>
              </div>

              <div className="bg-slate-800/50 p-6 rounded border border-slate-700">
                <h3 className="font-semibold text-blue-400 mb-3">Languages</h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>English — Proficient</li>
                  <li>Swahili — Proficient</li>
                  <li>Mandarin — Beginning</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif font-bold mb-12">Professional Experience</h2>
          
          {/* Essence Kicks */}
          <div className="mb-12 pb-12 border-b border-slate-800">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-semibold mb-2">Store Manager</h3>
                <p className="text-blue-400 font-semibold mb-2">Essence Kicks, Nairobi</p>
                <p className="text-slate-400 text-sm">January 2023 – Present</p>
              </div>
            </div>
            
            <div className="bg-slate-900/50 p-6 rounded border border-slate-700 mb-4">
              <h4 className="font-semibold text-slate-200 mb-3">Key Achievements</h4>
              <ul className="space-y-2 text-slate-300 text-sm">
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">→</span>
                  <span>Drove 15% increase in average transaction value within 6 months through targeted upselling and loyalty programs</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">→</span>
                  <span>Reduced inventory shortages by 40% via streamlined tracking and reconciliation processes</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">→</span>
                  <span>Increased online engagement by 25% through strategic Facebook, Instagram, and WhatsApp campaigns</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">→</span>
                  <span>Managed team of 5+ staff with consistent performance improvements and training</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">→</span>
                  <span>Implemented digital marketing systems increasing customer reach and repeat purchases</span>
                </li>
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-800/50 p-4 rounded border border-slate-700">
                <p className="text-xs text-slate-400 mb-2">TECHNOLOGIES</p>
                <p className="text-sm text-slate-300">QuickBooks, Excel, Instagram, Facebook, WhatsApp Business</p>
              </div>
            </div>
          </div>

          {/* KPLC */}
          <div className="mb-12 pb-12 border-b border-slate-800">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-semibold mb-2">Accounting Intern</h3>
                <p className="text-blue-400 font-semibold mb-2">KPLC, Nairobi</p>
                <p className="text-slate-400 text-sm">Financial Operations</p>
              </div>
            </div>
            
            <div className="bg-slate-900/50 p-6 rounded border border-slate-700 mb-4">
              <h4 className="font-semibold text-slate-200 mb-3">Responsibilities</h4>
              <ul className="space-y-2 text-slate-300 text-sm">
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>Accurate financial recordkeeping and data entry ensuring 100% compliance</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>Bank reconciliations and accounts payable/receivable processing</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>Process optimization initiatives reducing manual work by 30%</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>Financial document organization and audit preparation</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Product Owner */}
          <div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-semibold mb-2">Product Owner</h3>
                <p className="text-slate-400 text-sm">Strategic Product Development • 2020</p>
              </div>
            </div>
            
            <div className="bg-slate-900/50 p-6 rounded border border-slate-700">
              <h4 className="font-semibold text-slate-200 mb-3">Accomplishments</h4>
              <ul className="space-y-2 text-slate-300 text-sm">
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>Conducted comprehensive competitive market analysis informing product strategy</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>Managed product development roadmap and release schedules</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>Research-backed customer insights driving feature prioritization</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-4 bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif font-bold mb-12">Services</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Accounting */}
            <div className="bg-slate-800/50 p-8 rounded border border-slate-700 hover:border-blue-400/50 transition-colors">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">Accounting & Finance</h3>
              <ul className="space-y-3 text-slate-300 text-sm">
                <li className="flex gap-2">
                  <span className="text-blue-400">✓</span> Financial Bookkeeping & Records
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-400">✓</span> Bank Reconciliation & Audit Prep
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-400">✓</span> Accounts Management
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-400">✓</span> QuickBooks & Excel Setup
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-400">✓</span> Financial Analysis & Reporting
                </li>
              </ul>
            </div>

            {/* Digital Marketing */}
            <div className="bg-slate-800/50 p-8 rounded border border-slate-700 hover:border-blue-400/50 transition-colors">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">Digital Marketing</h3>
              <ul className="space-y-3 text-slate-300 text-sm">
                <li className="flex gap-2">
                  <span className="text-blue-400">✓</span> Social Media Strategy & Execution
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-400">✓</span> Facebook & Instagram Campaigns
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-400">✓</span> WhatsApp Business Marketing
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-400">✓</span> Content Creation & Design
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-400">✓</span> Customer Engagement Strategy
                </li>
              </ul>
            </div>

            {/* Operations */}
            <div className="bg-slate-800/50 p-8 rounded border border-slate-700 hover:border-blue-400/50 transition-colors">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">Operations & Systems</h3>
              <ul className="space-y-3 text-slate-300 text-sm">
                <li className="flex gap-2">
                  <span className="text-blue-400">✓</span> Inventory Optimization
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-400">✓</span> Process Documentation & Improvement
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-400">✓</span> Systems Implementation
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-400">✓</span> Team Coordination
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-400">✓</span> Performance Tracking
                </li>
              </ul>
            </div>

            {/* Consulting */}
            <div className="bg-slate-800/50 p-8 rounded border border-slate-700 hover:border-blue-400/50 transition-colors">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">Business Consulting</h3>
              <ul className="space-y-3 text-slate-300 text-sm">
                <li className="flex gap-2">
                  <span className="text-blue-400">✓</span> Business Strategy & Planning
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-400">✓</span> Market Analysis & Research
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-400">✓</span> Growth Optimization
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-400">✓</span> Cost Reduction Strategies
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-400">✓</span> Startup Advisory
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif font-bold mb-12">Technical Proficiency</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-blue-400 mb-4">Accounting Software</h3>
              <div className="space-y-2 text-slate-300 text-sm">
                <div>QuickBooks (Expert)</div>
                <div>Microsoft Excel (Advanced)</div>
                <div>Google Sheets</div>
                <div>Accounting Systems</div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-blue-400 mb-4">Digital Marketing</h3>
              <div className="space-y-2 text-slate-300 text-sm">
                <div>Facebook Ads</div>
                <div>Instagram Marketing</div>
                <div>WhatsApp Business</div>
                <div>Content Creation</div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-blue-400 mb-4">Business Tools</h3>
              <div className="space-y-2 text-slate-300 text-sm">
                <div>Business Analysis</div>
                <div>Market Research</div>
                <div>Project Management</div>
                <div>Data Analysis</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif font-bold mb-12">References</h2>
          
          <div className="space-y-6">
            <div className="bg-slate-800/50 p-6 rounded border border-slate-700">
              <p className="text-slate-300 mb-4 italic">"Results-driven professional with exceptional accounting skills and attention to detail. Drove measurable business growth."</p>
              <div>
                <p className="font-semibold text-slate-100">General Manager, Essence Kicks</p>
                <p className="text-slate-400 text-sm">Mrsasheley Akunava • +254745574795</p>
              </div>
            </div>

            <div className="bg-slate-800/50 p-6 rounded border border-slate-700">
              <p className="text-slate-300 mb-4 italic">"Excellent financial management and process optimization. Highly reliable and detail-oriented."</p>
              <div>
                <p className="font-semibold text-slate-100">Supervisor, KPLC</p>
                <p className="text-slate-400 text-sm">Thika Dominic Muoki • +254713660882</p>
              </div>
            </div>

            <div className="bg-slate-800/50 p-6 rounded border border-slate-700">
              <p className="text-slate-300 mb-4 italic">"Outstanding academic and professional ethics. Strong foundation in business fundamentals."</p>
              <div>
                <p className="font-semibold text-slate-100">Registrar, KAG East University</p>
                <p className="text-slate-400 text-sm">+254713338406</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif font-bold mb-12">Education</h2>
          
          <div className="space-y-8">
            <div className="border-l-2 border-blue-400 pl-6">
              <h3 className="text-xl font-semibold mb-2">DBA Accounting</h3>
              <p className="text-blue-400 font-semibold mb-1">KAG East University</p>
              <p className="text-slate-400 text-sm">Completed 2024 • Second Class Upper Honours</p>
              <p className="text-slate-400 text-sm">Kitengela Campus</p>
            </div>

            <div className="border-l-2 border-blue-400 pl-6">
              <h3 className="text-xl font-semibold mb-2">General Education Diploma (GED)</h3>
              <p className="text-blue-400 font-semibold mb-1">Ramba High School</p>
              <p className="text-slate-400 text-sm">2013 – 2016</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-4 bg-slate-900/50 border-t border-slate-800">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-serif font-bold mb-4 text-center">Let's Connect</h2>
          <p className="text-slate-300 text-center mb-12">Open to opportunities, collaborations, and consulting inquiries.</p>
          
          <div className="space-y-4">
            <a href="mailto:bryanomondi27@gmail.com" className="flex items-center gap-4 p-6 bg-slate-800/50 rounded border border-slate-700 hover:border-blue-400 transition-colors group">
              <Mail className="text-blue-400 group-hover:scale-110 transition-transform" size={24} />
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-slate-400 text-sm">bryanomondi27@gmail.com</p>
              </div>
              <ArrowRight className="ml-auto text-slate-600 group-hover:text-blue-400 transition-colors" size={20} />
            </a>

            <a href="tel:+254713660583" className="flex items-center gap-4 p-6 bg-slate-800/50 rounded border border-slate-700 hover:border-blue-400 transition-colors group">
              <Phone className="text-blue-400 group-hover:scale-110 transition-transform" size={24} />
              <div>
                <p className="font-semibold">Phone</p>
                <p className="text-slate-400 text-sm">+254 713 660 583</p>
              </div>
              <ArrowRight className="ml-auto text-slate-600 group-hover:text-blue-400 transition-colors" size={20} />
            </a>

            <div className="flex items-center gap-4 p-6 bg-slate-800/50 rounded border border-slate-700">
              <MapPin className="text-blue-400" size={24} />
              <div>
                <p className="font-semibold">Location</p>
                <p className="text-slate-400 text-sm">Nairobi, Kenya</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-slate-800 text-center text-slate-400 text-sm">
        <p>© 2024 Bryan Omondi. Accountant & Digital Marketing Specialist.</p>
      </footer>
    </div>
  );
}
