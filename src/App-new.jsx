import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Contact from './pages/Contact';
import Policy from './pages/Policy';

// Particle background
const ColorfulParticleBackground = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const particles = [];
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A'];
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.opacity = Math.random() * 0.5 + 0.3;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }
      draw() {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
    for (let i = 0; i < 100; i++) particles.push(new Particle());
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      requestAnimationFrame(animate);
    };
    animate();
    const handleResize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return <canvas ref={canvasRef} style={{ position: 'fixed', top: 0, left: 0, zIndex: 0, pointerEvents: 'none' }} />;
};

// Navigation
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const menuItems = ['Services', 'Process', 'Tools', 'Work', 'Contact'];
  return (
    <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-surface/95 backdrop-blur-xl shadow-lg' : 'bg-surface/90 backdrop-blur-md'}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/"><motion.div whileHover={{ scale: 1.05 }} className="text-3xl font-black tracking-tight cursor-pointer bg-gradient-to-r from-primary via-primary-hover to-accent bg-clip-text text-transparent">TechForge</motion.div></Link>
        <div className="hidden md:flex gap-8 items-center">
          {menuItems.map((item) => {
            const href = item === 'Contact' ? '/contact' : `#${item.toLowerCase()}`;
            return item === 'Contact' ? (
              <Link key={item} to={href} className="text-lg font-bold text-text-muted hover:text-text-main transition-colors">{item}</Link>
            ) : (
              <a key={item} href={href} className="text-lg font-bold text-text-muted hover:text-text-main transition-colors">{item}</a>
            );
          })}
          <motion.a href="tel:+919142031933" whileHover={{ scale: 1.05 }} className="px-6 py-2 bg-gradient-to-r from-primary to-accent text-white font-black rounded-full shadow-lg">Book a Call</motion.a>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden w-8 h-8 flex flex-col justify-center items-center">
          <motion.span animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }} className="w-6 h-0.5 bg-primary mb-1.5 rounded-full" />
          <motion.span animate={{ opacity: isOpen ? 0 : 1 }} className="w-6 h-0.5 bg-accent mb-1.5 rounded-full" />
          <motion.span animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0 }} className="w-6 h-0.5 bg-primary-hover rounded-full" />
        </button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="md:hidden bg-surface border-t-2 border-primary overflow-hidden">
            {menuItems.map((item) => {
              const href = item === 'Contact' ? '/contact' : `#${item.toLowerCase()}`;
              return item === 'Contact' ? (
                <Link key={item} to={href} onClick={() => setIsOpen(false)} className="block px-6 py-4 text-lg font-bold text-text-muted hover:bg-card hover:text-primary">{item}</Link>
              ) : (
                <a key={item} href={href} onClick={() => setIsOpen(false)} className="block px-6 py-4 text-lg font-bold text-text-muted hover:bg-card hover:text-primary">{item}</a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

// Hero
const Hero = () => {
  return (
    <section className="relative min-h-screen pt-20 flex items-center justify-center overflow-hidden bg-gradient-to-br from-bg via-surface to-card">
      <ColorfulParticleBackground />
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-5xl md:text-7xl font-black mb-6 tracking-tight bg-gradient-to-r from-primary via-primary-hover to-accent bg-clip-text text-transparent">
          AI-Driven Application Development
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }} className="text-xl md:text-2xl text-text-main mb-12 max-w-3xl mx-auto font-medium">
          We build AI-powered apps, CRMs, and internal tools tailored to your business.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }} className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.a href="#services" whileHover={{ scale: 1.05 }} className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white text-lg font-black rounded-full shadow-lg">Get Started 🚀</motion.a>
          <motion.a href="tel:+919142031933" whileHover={{ scale: 1.05 }} className="px-8 py-4 bg-transparent border-2 border-primary text-text-main text-lg font-black rounded-full hover:bg-primary/10">Book a Call 📞</motion.a>
        </motion.div>
      </div>
    </section>
  );
};

// Services (simplified for brevity - keeping core structure)
const AdvancedServices = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const services = [
    { icon: '📊', title: 'Custom CRM', description: 'Streamline your workflow with a custom CRM tailored to your business.', features: ['Contact Management', 'Sales Pipeline', 'Analytics Dashboard'], gradient: 'from-[#0D3430] to-[#16A085]', bgGradient: 'from-[#0D3430]/5 to-[#16A085]/5', borderColor: 'border-[#16A085]' },
    { icon: '🛠️', title: 'Internal Tools', description: 'Custom AI-driven internal tools that automate workflows and boost productivity.', features: ['Workflow Automation', 'Team Collaboration', 'Custom Dashboards'], gradient: 'from-[#16A085] to-[#1ABC9C]', bgGradient: 'from-[#16A085]/5 to-[#1ABC9C]/5', borderColor: 'border-[#1ABC9C]' },
    { icon: '🛒', title: 'E-commerce Platform', description: 'Launch and scale your online store with powerful e-commerce solutions.', features: ['Product Management', 'Payment Processing', 'Inventory Tracking'], gradient: 'from-[#1ABC9C] to-[#E8A54B]', bgGradient: 'from-[#1ABC9C]/5 to-[#E8A54B]/5', borderColor: 'border-[#E8A54B]' },
    { icon: '⚙️', title: 'Automation Engineering', description: 'Automate your processes for smarter, faster operations using AI agents.', features: ['Process Automation', 'AI Agents', 'Workflow Optimization'], gradient: 'from-[#1ABC9C] to-[#0D3430]', bgGradient: 'from-[#1ABC9C]/5 to-[#0D3430]/5', borderColor: 'border-[#0D3430]' },
    { icon: '📱', title: 'Mobile App Development', description: 'Build beautiful, high-performance native mobile apps for iOS and Android.', features: ['Native Development', 'Cross-Platform', 'Push Notifications'], gradient: 'from-[#0D3430] to-[#E8A54B]', bgGradient: 'from-[#0D3430]/5 to-[#E8A54B]/5', borderColor: 'border-blue-300' },
    { icon: '🤖', title: 'AI/ML Solutions', description: 'Leverage AI and machine learning to solve complex business problems.', features: ['Custom AI Models', 'NLP', 'Computer Vision'], gradient: 'from-[#E8A54B] to-[#16A085]', bgGradient: 'from-[#E8A54B]/5 to-[#16A085]/5', borderColor: 'border-violet-300' },
  ];
  return (
    <section id="services" ref={ref} className="py-32 bg-gradient-to-br from-bg via-surface to-card">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Our Services</h2>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div key={service.title} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.1 }} whileHover={{ y: -10 }} className="relative group cursor-pointer">
              <div className={`bg-gradient-to-br ${service.bgGradient} p-8 border-4 ${service.borderColor} rounded-3xl shadow-xl h-full flex flex-col`}>
                <h3 className={`text-3xl font-black mb-4 flex items-center gap-3 bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent`}>
                  <span className="text-4xl">{service.icon}</span>
                  {service.title}
                </h3>
                <p className="text-gray-700 leading-relaxed mb-6 flex-grow">{service.description}</p>
                <div className="space-y-2 mb-8">
                  {service.features.map((f, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-700 font-semibold">
                      <span className="text-primary">•</span>{f}
                    </div>
                  ))}
                </div>
                <motion.button whileHover={{ x: 5 }} className="text-left font-black text-primary flex items-center gap-2">View Details <span>→</span></motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Process
const Process = () => {
  const steps = [
    { number: '01', emoji: '🤖', title: 'AI Driven', description: 'Applications built using AI agents with custom agents when required.', gradient: 'from-pink-500 to-rose-500', bg: 'from-pink-100 to-rose-100' },
    { number: '02', emoji: '🧩', title: 'Modular', description: 'Component-based architecture for easy customization.', gradient: 'from-purple-500 to-violet-500', bg: 'from-purple-100 to-violet-100' },
    { number: '03', emoji: '🌟', title: 'Open Source', description: 'Built on transparent foundations to avoid vendor lock-in.', gradient: 'from-amber-500 to-orange-500', bg: 'from-amber-100 to-orange-100' },
    { number: '04', emoji: '☁️', title: 'Cloud Native', description: 'Your code and data, running on your cloud.', gradient: 'from-cyan-500 to-blue-500', bg: 'from-cyan-100 to-blue-100' },
  ];
  return (
    <section id="process" className="py-32 bg-gradient-to-br from-surface via-bg to-card">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-5xl md:text-7xl font-black mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Our Process</h2>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div key={step.number} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -10 }} className={`bg-gradient-to-br ${step.bg} p-6 border-4 border-white rounded-3xl shadow-xl h-full flex flex-col`}>
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl">{step.emoji}</div>
                <div className={`text-4xl font-black bg-gradient-to-r ${step.gradient} bg-clip-text text-transparent`}>{step.number}</div>
              </div>
              <h3 className={`text-2xl font-black mb-3 bg-gradient-to-r ${step.gradient} bg-clip-text text-transparent`}>{step.title}</h3>
              <p className="text-gray-700 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Tools
const Tools = () => {
  const tools = [
    { name: 'AI Agents', desc: 'Advanced coding assistants like Cursor and custom agents.', emoji: '🤖', gradient: 'from-[#0D3430] to-[#16A085]' },
    { name: 'Crew AI', desc: 'Multi-agent collaboration and workflow automation.', emoji: '👥', gradient: 'from-[#16A085] to-[#1ABC9C]' },
    { name: 'Refine', desc: 'React framework for building internal applications.', emoji: '⚡', gradient: 'from-[#1ABC9C] to-[#E8A54B]' },
    { name: 'Retool', desc: 'Low-code platform for internal tools.', emoji: '🛠️', gradient: 'from-[#E8A54B] to-[#D4AF37]' },
    { name: 'Medusa', desc: 'Open-source commerce engine.', emoji: '🛍️', gradient: 'from-[#D4AF37] to-[#0D3430]' },
    { name: 'n8n', desc: 'Visual workflow automation tool.', emoji: '🔗', gradient: 'from-indigo-500 to-purple-500' },
  ];
  return (
    <section id="tools" className="py-32 bg-gradient-to-br from-bg via-card to-surface">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-5xl md:text-7xl font-black mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Our Toolkit</h2>
          <p className="text-xl text-text-muted">We use a modern stack to ship fast and reliably.</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((tool, i) => (
            <motion.div key={tool.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-surface p-8 border-4 border-border-subtle hover:border-primary rounded-3xl shadow-xl">
              <div className="text-6xl mb-4">{tool.emoji}</div>
              <h3 className={`text-3xl font-black mb-3 bg-gradient-to-r ${tool.gradient} bg-clip-text text-transparent`}>{tool.name}</h3>
              <p className="text-text-muted leading-relaxed">{tool.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Work
const Work = () => {
  const projects = [
    { date: 'January 2025', title: 'E-commerce Platform', description: 'Scalable marketplace with AI recommendations. +30% conversion rate.', emoji: '🛒', gradient: 'from-[#0D3430] to-[#16A085]', image: '/images/ecommerce-project.jpeg' },
    { date: 'December 2024', title: 'Sales CRM', description: 'Intelligent lead scoring system. -40% manual ops time.', emoji: '📊', gradient: 'from-[#16A085] to-[#1ABC9C]', image: '/images/crm-project.jpeg' },
    { date: 'November 2024', title: 'Operations Dashboard', description: 'Real-time team performance tracking. +25% productivity.', emoji: '📈', gradient: 'from-[#E8A54B] to-[#D4AF37]', image: '/images/dashboard-project.jpeg' },
    { date: 'October 2024', title: 'Fintech App', description: 'DeFi application with smart contracts. $2M+ processed.', emoji: '💰', gradient: 'from-[#1ABC9C] to-[#0D3430]', image: '/images/fintech-project.jpeg' },
  ];
  return (
    <section id="work" className="py-32 bg-gradient-to-br from-surface via-bg to-card">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-5xl md:text-7xl font-black mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Our Work</h2>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div key={project.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -10 }} className="bg-surface p-8 border-4 border-border-subtle rounded-3xl shadow-xl flex flex-col">
              {project.image && <img src={project.image} alt={project.title} className="w-full h-64 object-cover rounded-2xl mb-6 shadow-lg" />}
              <div className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${project.gradient} text-white rounded-full text-sm font-black mb-4 self-start`}>
                <span>{project.emoji}</span>{project.title}
              </div>
              <span className="text-sm text-text-muted mb-3 block">{project.date}</span>
              <p className="text-text-muted leading-relaxed mb-6 flex-grow">{project.description}</p>
              <motion.span whileHover={{ x: 5 }} className="inline-flex items-center text-primary font-black text-lg gap-2 mt-auto">Read case study <span>→</span></motion.span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-surface via-card to-bg text-text-main py-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex flex-col sm:flex-row gap-6 justify-center mb-10">
          <motion.a href="tel:+919142031933" whileHover={{ scale: 1.05 }} className="flex items-center gap-3 px-6 py-3 bg-surface/20 border border-border-subtle rounded-lg font-bold hover:bg-surface/30">
            <span className="text-xl">📞</span><span>+91 914 203 1933</span>
          </motion.a>
          <motion.a href="mailto:techforgeaisolution@gmail.com" whileHover={{ scale: 1.05 }} className="flex items-center gap-3 px-6 py-3 bg-surface/20 border border-border-subtle rounded-lg font-bold hover:bg-surface/30">
            <span className="text-xl">📧</span><span>techforgeaisolution@gmail.com</span>
          </motion.a>
        </motion.div>
        <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm text-text-muted">
          <Link to="/policy" className="hover:text-primary">Privacy Policy</Link>
          <span>•</span>
          <Link to="/contact" className="hover:text-primary">Contact</Link>
          <span>•</span>
          <a href="#" className="hover:text-primary">LinkedIn</a>
          <span>•</span>
          <a href="#" className="hover:text-primary">Twitter</a>
        </div>
        <p className="text-sm text-text-muted">© 2025 TechForge. Made with ❤️ in India.</p>
      </div>
    </footer>
  );
};

// Home
const HomePage = () => {
  return (
    <>
      <Hero />
      <AdvancedServices />
      <Process />
      <Tools />
      <Work />
    </>
  );
};

// Main App
export default function App() {
  return (
    <Router>
      <div className="relative">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/policy" element={<Policy />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}
