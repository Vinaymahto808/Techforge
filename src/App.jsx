import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence } from 'framer-motion';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Contact from './pages/Contact';
import Policy from './pages/Policy';

// Colorful Particle background component
const ColorfulParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 100;
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'];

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

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return <canvas ref={canvasRef} style={{ position: 'fixed', top: 0, left: 0, zIndex: 0, pointerEvents: 'none' }} />;
};

// Navigation component
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = ['Services', 'Process', 'Tools', 'Work'];
  const isHomePage = window.location.pathname === '/';

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-surface/95 backdrop-blur-xl shadow-lg' : 'bg-surface/90 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/">
          <motion.div
            whileHover={{ scale: 1.05, rotate: [0, -5, 5, -5, 0] }}
            className="text-3xl font-black tracking-tight cursor-pointer bg-gradient-to-r from-primary via-primary-hover to-accent bg-clip-text text-transparent"
          >
            TechForge
          </motion.div>
        </Link>

        <div className="hidden md:flex gap-8">
          {isHomePage && menuItems.map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -2, scale: 1.05 }}
              className="text-lg font-bold text-text-muted hover:text-text-main relative group transition-colors"
            >
              {item}
              <motion.span 
                className="absolute -bottom-1 left-0 w-0 h-1 bg-gradient-to-r from-primary to-accent rounded-full transition-all group-hover:w-full" 
              />
            </motion.a>
          ))}
          <Link to="/contact" className="text-lg font-bold text-text-muted hover:text-text-main">Contact</Link>
          <Link to="/policy" className="text-lg font-bold text-text-muted hover:text-text-main">Policy</Link>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden relative w-8 h-8 flex flex-col justify-center items-center"
        >
          <motion.span
            animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }}
            className="w-6 h-0.5 bg-primary mb-1.5 transition-all origin-center rounded-full"
          />
          <motion.span
            animate={{ opacity: isOpen ? 0 : 1 }}
            className="w-6 h-0.5 bg-accent mb-1.5 rounded-full"
          />
          <motion.span
            animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0 }}
            className="w-6 h-0.5 bg-primary-hover transition-all origin-center rounded-full"
          />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-surface border-t-2 border-primary overflow-hidden"
          >
            {isHomePage && menuItems.map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setIsOpen(false)}
                className="block px-6 py-4 text-lg font-bold text-text-muted hover:bg-card hover:text-primary transition-colors"
              >
                {item}
              </motion.a>
            ))}
            <Link to="/contact" onClick={() => setIsOpen(false)} className="block px-6 py-4 text-lg font-bold text-text-muted hover:bg-card hover:text-primary transition-colors">Contact</Link>
            <Link to="/policy" onClick={() => setIsOpen(false)} className="block px-6 py-4 text-lg font-bold text-text-muted hover:bg-card hover:text-primary transition-colors">Policy</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

// Hero section with vibrant colors
const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const title = "Move Faster with Production-Ready Software and AI Tailored to Your Business";
  const subtitle = "We build custom CRMs, internal tools, and AI-powered applications for startups and growing businesses. Modern stack, fast delivery, measurable results.";

  return (
    <section className="relative min-h-screen pt-20 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#0f1419]">
      <ColorfulParticleBackground />
      
      {/* Animated gradient orbs */}
      <motion.div
        style={{ x: mousePosition.x, y: mousePosition.y }}
        className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        style={{ x: -mousePosition.x, y: -mousePosition.y }}
        className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-cyan-500/30 to-teal-500/30 rounded-full blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, delay: 1 }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-8"
        >
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          <span className="text-sm font-bold text-primary">Trusted by 50+ Startups & SMEs</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight text-white leading-tight"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-lg md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <motion.a
            href="/contact"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white text-lg font-black rounded-full shadow-lg relative overflow-hidden group"
          >
            <span className="relative z-10">Book a Free Strategy Call</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-accent to-primary"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>

          <motion.a
            href="#services"
            whileHover={{ scale: 1.05, borderColor: "rgba(59, 130, 246, 1)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-transparent border-2 border-primary/50 text-white text-lg font-black rounded-full hover:bg-primary/10 transition-all"
          >
            View Our Services
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="grid grid-cols-3 gap-8 max-w-2xl mx-auto"
        >
          {[
            { value: '50+', label: 'Projects Delivered' },
            { value: '3x', label: 'Faster Delivery' },
            { value: '40%', label: 'Cost Savings' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-black text-primary mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Service Detail Modal
const ServiceDetailModal = ({ isOpen, onClose, service }) => {
  if (!isOpen || !service) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          transition={{ type: 'spring', damping: 25 }}
          className="relative max-w-6xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className={`p-8 bg-gradient-to-r ${service.gradient} text-white relative`}>
            <motion.button
              onClick={onClose}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              className="absolute top-6 right-6 text-4xl font-light hover:text-gray-200"
            >
              ×
            </motion.button>
            
            <div className="text-7xl mb-4">{service.icon}</div>
            <h2 className="text-4xl font-black mb-2">{service.title}</h2>
            <p className="text-xl opacity-90">{service.description}</p>
          </div>

          <div className="p-8">
            <div className="mb-8">
              <h3 className="text-3xl font-black mb-6 text-gray-900">Key Features</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {service.detailedFeatures?.map((feature, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`p-4 bg-gradient-to-br ${service.bgGradient} border-2 ${service.borderColor} rounded-2xl`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-3xl">{feature.icon}</span>
                      <div>
                        <h4 className="font-black text-lg mb-1">{feature.title}</h4>
                        <p className="text-gray-600 text-sm">{feature.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-3xl font-black mb-6 text-gray-900">Technology Stack</h3>
              <div className="flex flex-wrap gap-3">
                {service.techStack?.map((tech, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className={`px-4 py-2 bg-gradient-to-r ${service.gradient} text-white font-bold rounded-full text-sm`}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-3xl font-black mb-6 text-gray-900">Pricing Plans</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {service.pricing?.map((plan, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ y: -10 }}
                    className={`p-6 border-2 rounded-2xl ${
                      plan.popular ? `border-transparent bg-gradient-to-br ${service.gradient} text-white` : 'border-gray-200 bg-white'
                    }`}
                  >
                    {plan.popular && (
                      <div className="text-xs font-black mb-2 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full inline-block">
                        MOST POPULAR 🔥
                      </div>
                    )}
                    <h4 className={`text-2xl font-black mb-2 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                      {plan.name}
                    </h4>
                    <div className={`text-4xl font-black mb-4 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                      {plan.price}
                      <span className="text-lg font-normal opacity-70">{plan.period}</span>
                    </div>
                    <ul className="space-y-2 mb-6">
                      {plan.features.map((feature, i) => (
                        <li key={i} className={`flex items-center gap-2 ${plan.popular ? 'text-white' : 'text-gray-700'}`}>
                          <span className="text-lg">✓</span>
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-full py-3 rounded-xl font-black ${
                        plan.popular ? 'bg-white text-gray-900' : `bg-gradient-to-r ${service.gradient} text-white`
                      }`}
                    >
                      Get Started
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-3xl font-black mb-6 text-gray-900">Perfect For</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {service.useCases?.map((useCase, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl"
                  >
                    <span className="text-2xl">{useCase.icon}</span>
                    <div>
                      <h4 className="font-black mb-1">{useCase.title}</h4>
                      <p className="text-gray-600 text-sm">{useCase.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Advanced Services section
const AdvancedServices = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedService, setSelectedService] = useState(null);
  const [filterCategory, setFilterCategory] = useState('all');

  const services = [
    {
      icon: '📊',
      title: 'Custom CRM',
      category: 'business',
      image: '/images/service-crm.jpeg',
      description: 'A tailored customer relationship management system built for your sales process and team workflow.',
      benefits: 'Centralize customer data, automate follow-ups, and close deals faster with intelligent lead scoring and pipeline management.',
      gradient: 'from-[#0D3430] via-[#16A085] to-[#1ABC9C]',
      bgGradient: 'from-[#0D3430]/5 to-[#16A085]/5',
      borderColor: 'border-[#16A085]',
      features: ['Contact Management', 'Sales Pipeline', 'Analytics Dashboard', 'Email Integration'],
      detailedFeatures: [
        { icon: '👥', title: 'Contact Management', desc: 'Centralized database with 360° customer view' },
        { icon: '📈', title: 'Sales Pipeline', desc: 'Visual pipeline with drag-and-drop stages' },
        { icon: '📊', title: 'Analytics', desc: 'Real-time dashboards and custom reports' },
        { icon: '📧', title: 'Email Integration', desc: 'Sync with Gmail, Outlook, and more' },
        { icon: '📱', title: 'Mobile App', desc: 'iOS and Android native applications' },
        { icon: '🔔', title: 'Notifications', desc: 'Smart alerts and reminders' },
      ],
      techStack: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'AWS', 'TypeScript'],
      pricing: [
        {
          name: 'Starter',
          price: '$499',
          period: '/month',
          features: ['Up to 1,000 contacts', '3 users', 'Basic analytics', 'Email support'],
        },
        {
          name: 'Professional',
          price: '$999',
          period: '/month',
          popular: true,
          features: ['Up to 10,000 contacts', '10 users', 'Advanced analytics', 'Priority support', 'Custom fields', 'API access'],
        },
        {
          name: 'Enterprise',
          price: 'Custom',
          period: '',
          features: ['Unlimited contacts', 'Unlimited users', 'White-label', 'Dedicated support', 'SLA', 'On-premise option'],
        },
      ],
      useCases: [
        { icon: '🏢', title: 'B2B Sales Teams', desc: 'Manage complex sales cycles and enterprise deals' },
        { icon: '🏪', title: 'Retail Businesses', desc: 'Track customer preferences and purchase history' },
        { icon: '💼', title: 'Consulting Firms', desc: 'Manage client relationships and projects' },
        { icon: '🏥', title: 'Healthcare', desc: 'HIPAA-compliant patient relationship management' },
      ],
    },
    {
      icon: '🛠️',
      title: 'Internal Tools',
      category: 'productivity',
      image: '/images/service-automation.jpeg',
      description: 'Custom dashboards, admin panels, and workflow automation tools designed to eliminate manual work.',
      benefits: 'Reduce operational overhead by up to 40% with tools that integrate seamlessly with your existing systems and scale with your team.',
      gradient: 'from-[#16A085] via-[#1ABC9C] to-[#E8A54B]',
      bgGradient: 'from-[#16A085]/5 to-[#1ABC9C]/5',
      borderColor: 'border-[#1ABC9C]',
      features: ['Workflow Automation', 'Team Collaboration', 'Custom Dashboards', 'API Integration'],
      detailedFeatures: [
        { icon: '⚡', title: 'Workflow Automation', desc: 'Automate repetitive tasks with AI' },
        { icon: '👥', title: 'Team Collaboration', desc: 'Real-time collaboration tools' },
        { icon: '📊', title: 'Custom Dashboards', desc: 'Build dashboards without coding' },
        { icon: '🔗', title: 'API Integration', desc: 'Connect to 1000+ apps' },
        { icon: '🤖', title: 'AI Assistant', desc: 'Built-in AI for data analysis' },
        { icon: '🔒', title: 'Security', desc: 'Enterprise-grade security' },
      ],
      techStack: ['React', 'Python', 'FastAPI', 'MongoDB', 'Docker', 'Kubernetes'],
      pricing: [
        {
          name: 'Team',
          price: '$299',
          period: '/month',
          features: ['Up to 5 tools', '10 users', 'Basic integrations', 'Email support'],
        },
        {
          name: 'Business',
          price: '$799',
          period: '/month',
          popular: true,
          features: ['Unlimited tools', '50 users', 'Advanced integrations', 'Priority support', 'Custom branding'],
        },
        {
          name: 'Enterprise',
          price: 'Custom',
          period: '',
          features: ['Unlimited everything', 'SSO', 'Dedicated support', 'SLA', 'On-premise deployment'],
        },
      ],
      useCases: [
        { icon: '📝', title: 'HR Operations', desc: 'Manage hiring, onboarding, and performance reviews' },
        { icon: '💰', title: 'Finance Teams', desc: 'Expense tracking and budget management' },
        { icon: '🎯', title: 'Marketing', desc: 'Campaign management and lead tracking' },
        { icon: '🔧', title: 'IT Operations', desc: 'Asset management and ticket systems' },
      ],
    },
    {
      icon: '🛒',
      title: 'E-commerce Platform',
      category: 'commerce',
      image: '/images/service-ecommerce.jpeg',
      description: 'Scalable online stores built on modern commerce engines with payment processing, inventory management, and analytics.',
      benefits: 'Launch faster with headless architecture, increase conversions with AI-powered recommendations, and own your customer data.',
      gradient: 'from-[#1ABC9C] via-[#E8A54B] to-[#D4AF37]',
      bgGradient: 'from-[#1ABC9C]/5 to-[#E8A54B]/5',
      borderColor: 'border-[#E8A54B]',
      features: ['Product Management', 'Payment Processing', 'Inventory Tracking', 'Order Fulfillment'],
      detailedFeatures: [
        { icon: '📦', title: 'Product Management', desc: 'Unlimited products with variants' },
        { icon: '💳', title: 'Payment Processing', desc: 'Multiple payment gateways' },
        { icon: '📊', title: 'Inventory Tracking', desc: 'Real-time stock management' },
        { icon: '🚚', title: 'Order Fulfillment', desc: 'Integrated shipping solutions' },
        { icon: '🎨', title: 'Customizable Storefront', desc: 'Drag-and-drop page builder' },
        { icon: '📱', title: 'Mobile Commerce', desc: 'Native mobile apps' },
      ],
      techStack: ['Next.js', 'Medusa', 'Stripe', 'PostgreSQL', 'Redis', 'Vercel'],
      pricing: [
        {
          name: 'Starter',
          price: '$99',
          period: '/month',
          features: ['Up to 100 products', '2% transaction fee', 'Basic themes', 'Email support'],
        },
        {
          name: 'Growth',
          price: '$299',
          period: '/month',
          popular: true,
          features: ['Unlimited products', '1% transaction fee', 'Custom themes', 'Priority support', 'Marketing tools'],
        },
        {
          name: 'Enterprise',
          price: 'Custom',
          period: '',
          features: ['Unlimited everything', '0% transaction fee', 'White-label', 'Dedicated support', 'Multi-store'],
        },
      ],
      useCases: [
        { icon: '👕', title: 'Fashion Brands', desc: 'Sell clothing with size variants and images' },
        { icon: '📚', title: 'Digital Products', desc: 'Sell ebooks, courses, and downloads' },
        { icon: '🍽️', title: 'Food & Beverage', desc: 'Restaurant and food delivery platforms' },
        { icon: '🎨', title: 'Handmade Goods', desc: 'Artisan marketplaces and craft stores' },
      ],
    },
    {
      icon: '⚙️',
      title: 'Automation Engineering & AI Agents',
      category: 'automation',
      description: 'End-to-end workflow automation and custom AI agents that handle repetitive tasks across your business operations.',
      benefits: 'Free your team from manual data entry, email triage, and routine processes—let AI handle the busywork while you focus on growth.',
      gradient: 'from-[#1ABC9C] via-[#16A085] to-[#0D3430]',
      bgGradient: 'from-[#1ABC9C]/5 to-[#0D3430]/5',
      borderColor: 'border-[#0D3430]',
      features: ['Process Automation', 'AI Agents', 'Workflow Optimization', 'Integration Hub'],
      detailedFeatures: [
        { icon: '🔄', title: 'Process Automation', desc: 'Automate end-to-end workflows' },
        { icon: '🤖', title: 'AI Agents', desc: 'Custom AI agents for any task' },
        { icon: '⚡', title: 'Workflow Optimization', desc: 'AI-powered process improvement' },
        { icon: '🔗', title: 'Integration Hub', desc: 'Connect all your tools' },
        { icon: '📊', title: 'Analytics', desc: 'Track automation performance' },
        { icon: '🛡️', title: 'Error Handling', desc: 'Automatic retry and fallback' },
      ],
      techStack: ['n8n', 'Python', 'Crew AI', 'OpenAI', 'Zapier', 'Make'],
      pricing: [
        {
          name: 'Starter',
          price: '$199',
          period: '/month',
          features: ['5 automations', '10,000 tasks/month', 'Basic integrations', 'Email support'],
        },
        {
          name: 'Professional',
          price: '$599',
          period: '/month',
          popular: true,
          features: ['Unlimited automations', '100,000 tasks/month', 'Advanced integrations', 'Priority support', 'Custom AI agents'],
        },
        {
          name: 'Enterprise',
          price: 'Custom',
          period: '',
          features: ['Unlimited everything', 'Dedicated infrastructure', 'White-label', '24/7 support', 'SLA'],
        },
      ],
      useCases: [
        { icon: '📧', title: 'Email Automation', desc: 'Automate email campaigns and responses' },
        { icon: '📊', title: 'Data Processing', desc: 'Automate data entry and analysis' },
        { icon: '🔔', title: 'Notifications', desc: 'Smart alerts and escalations' },
        { icon: '📝', title: 'Document Generation', desc: 'Auto-generate reports and contracts' },
      ],
    },
    {
      icon: '📱',
      title: 'Mobile App Development',
      category: 'development',
      description: 'Native iOS and Android applications built with React Native or Swift/Kotlin for performance-critical use cases.',
      benefits: 'Reach your customers on mobile with apps that work offline, sync in real-time, and deliver a premium user experience.',
      gradient: 'from-[#0D3430] via-[#16A085] to-[#E8A54B]',
      bgGradient: 'from-[#0D3430]/5 to-[#E8A54B]/5',
      borderColor: 'border-blue-300',
      features: ['Native Development', 'Cross-Platform', 'Push Notifications', 'Offline Support'],
      detailedFeatures: [
        { icon: '📱', title: 'Native Development', desc: 'Swift for iOS, Kotlin for Android' },
        { icon: '🔄', title: 'Cross-Platform', desc: 'React Native or Flutter' },
        { icon: '🔔', title: 'Push Notifications', desc: 'Firebase Cloud Messaging' },
        { icon: '📴', title: 'Offline Support', desc: 'Local database sync' },
        { icon: '🎨', title: 'UI/UX Design', desc: 'Custom design system' },
        { icon: '🔒', title: 'Security', desc: 'Biometric auth and encryption' },
      ],
      techStack: ['React Native', 'Swift', 'Kotlin', 'Firebase', 'Redux', 'TypeScript'],
      pricing: [
        {
          name: 'MVP',
          price: '$15k',
          period: 'one-time',
          features: ['Single platform', 'Basic features', '3 months support', 'App store submission'],
        },
        {
          name: 'Full App',
          price: '$35k',
          period: 'one-time',
          popular: true,
          features: ['iOS + Android', 'Advanced features', '6 months support', 'Backend included', 'Analytics'],
        },
        {
          name: 'Enterprise',
          price: 'Custom',
          period: '',
          features: ['Complex apps', 'Unlimited features', '12 months support', 'Dedicated team', 'White-label'],
        },
      ],
      useCases: [
        { icon: '🏃', title: 'Fitness Apps', desc: 'Workout tracking and health monitoring' },
        { icon: '🎮', title: 'Gaming', desc: 'Mobile games with social features' },
        { icon: '💬', title: 'Social Networks', desc: 'Chat and community platforms' },
        { icon: '🏦', title: 'Fintech', desc: 'Banking and payment apps' },
      ],
    },
    {
      icon: '🤖',
      title: 'AI/ML Solutions',
      category: 'ai',
      description: 'Custom machine learning models, natural language processing, and computer vision systems tailored to your business problems.',
      benefits: 'Automate decision-making, predict customer behavior, and extract insights from unstructured data to gain a competitive edge.',
      gradient: 'from-[#E8A54B] via-[#1ABC9C] to-[#16A085]',
      bgGradient: 'from-[#E8A54B]/5 to-[#16A085]/5',
      borderColor: 'border-violet-300',
      features: ['Custom AI Models', 'Natural Language Processing', 'Computer Vision', 'Predictive Analytics'],
      detailedFeatures: [
        { icon: '🧠', title: 'Custom AI Models', desc: 'Train models on your data' },
        { icon: '💬', title: 'NLP', desc: 'Chatbots and text analysis' },
        { icon: '👁️', title: 'Computer Vision', desc: 'Image and video analysis' },
        { icon: '📈', title: 'Predictive Analytics', desc: 'Forecast trends and patterns' },
        { icon: '🎯', title: 'Recommendation Systems', desc: 'Personalized recommendations' },
        { icon: '🔍', title: 'Anomaly Detection', desc: 'Identify unusual patterns' },
      ],
      techStack: ['TensorFlow', 'PyTorch', 'OpenAI', 'Hugging Face', 'Python', 'MLflow'],
      pricing: [
        {
          name: 'Starter',
          price: '$2k',
          period: '/month',
          features: ['Pre-trained models', 'API access', 'Basic customization', 'Email support'],
        },
        {
          name: 'Professional',
          price: '$5k',
          period: '/month',
          popular: true,
          features: ['Custom models', 'Model training', 'Advanced features', 'Priority support', 'Model monitoring'],
        },
        {
          name: 'Enterprise',
          price: 'Custom',
          period: '',
          features: ['Dedicated infrastructure', 'Research team', 'Unlimited training', '24/7 support', 'On-premise option'],
        },
      ],
      useCases: [
        { icon: '🛒', title: 'E-commerce', desc: 'Product recommendations and search' },
        { icon: '🏥', title: 'Healthcare', desc: 'Disease prediction and diagnosis' },
        { icon: '💰', title: 'Finance', desc: 'Fraud detection and risk analysis' },
        { icon: '🏭', title: 'Manufacturing', desc: 'Quality control and predictive maintenance' },
      ],
    },
  ];

  const categories = [
    { id: 'all', name: 'All Services', icon: '🌟' },
    { id: 'business', name: 'Business', icon: '💼' },
    { id: 'productivity', name: 'Productivity', icon: '⚡' },
    { id: 'commerce', name: 'Commerce', icon: '🛒' },
    { id: 'automation', name: 'Automation', icon: '⚙️' },
    { id: 'development', name: 'Development', icon: '💻' },
    { id: 'ai', name: 'AI/ML', icon: '🤖' },
  ];

  const filteredServices = filterCategory === 'all' 
    ? services 
    : services.filter(s => s.category === filterCategory);

  return (
    <>
      <section id="services" ref={ref} className="py-32 bg-gradient-to-br from-bg via-surface to-card relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-accent to-primary-hover" />
        
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            className="text-center mb-12"
          >
            <h2 className="text-5xl md:text-7xl font-black mb-4 tracking-tight bg-gradient-to-r from-primary via-primary-hover to-accent bg-clip-text text-transparent">
              Our Services
            </h2>
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: '400px' } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-2 bg-gradient-to-r from-primary via-accent to-primary-hover mb-8 rounded-full mx-auto"
            />

            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((cat) => (
                <motion.button
                  key={cat.id}
                  onClick={() => setFilterCategory(cat.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-3 rounded-full font-black text-sm transition-all ${
                    filterCategory === cat.id
                      ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg'
                      : 'bg-surface text-text-muted border-2 border-border-subtle hover:border-primary'
                  }`}
                >
                  {cat.icon} {cat.name}
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div 
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service, i) => (
                <motion.div
                  layout
                  key={service.title}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -15, rotate: 2 }}
                  onClick={() => setSelectedService(service)}
                  className="relative group cursor-pointer"
                >
                  <motion.div
                    className={`absolute -inset-2 bg-gradient-to-r ${service.gradient} opacity-50 group-hover:opacity-75 transition-opacity duration-500 blur-2xl rounded-3xl`}
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  />
                  
                  <div className={`relative bg-gradient-to-br ${service.bgGradient} p-8 border-4 ${service.borderColor} rounded-3xl shadow-2xl h-full flex flex-col`}>
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.6 }}
                      className="text-7xl mb-6 filter drop-shadow-lg"
                    >
                      {service.icon}
                    </motion.div>

                    {service.image && (
                      <motion.img 
                        src={service.image}
                        alt={service.title}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="w-full h-48 object-cover rounded-2xl mb-6 shadow-lg"
                      />
                    )}

                    <h3 className={`text-3xl font-black mb-4 tracking-tight bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent`}>
                      {service.title}
                    </h3>
                    <p className="text-base text-gray-700 leading-relaxed mb-4 font-medium">
                      {service.description}
                    </p>
                    <p className="text-sm text-gray-600 leading-relaxed mb-6 flex-grow">
                      {service.benefits}
                    </p>

                    <div className="space-y-2 mb-6">
                      {service.features.slice(0, 3).map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-700 font-semibold">
                          <span className="text-lg">✨</span>
                          {feature}
                        </div>
                      ))}
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-full py-3 bg-gradient-to-r ${service.gradient} text-white font-black rounded-full shadow-lg`}
                    >
                      View Details →
                    </motion.button>

                    <motion.div
                      initial={{ width: 0 }}
                      whileHover={{ width: '100%' }}
                      className={`h-2 bg-gradient-to-r ${service.gradient} mt-4 rounded-full`}
                    />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <ServiceDetailModal
        isOpen={selectedService !== null}
        onClose={() => setSelectedService(null)}
        service={selectedService}
      />
    </>
  );
};

// Colorful Process section
const Process = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  const steps = [
    {
      number: '01',
      emoji: '🔍',
      title: 'Discovery & Scoping',
      description: 'Every project begins with a deep dive into your workflows, pain points, and success metrics. We scope features based on ROI, not feature lists.',
      gradient: 'from-pink-500 to-rose-500',
      bg: 'from-pink-100 to-rose-100'
    },
    {
      number: '02',
      emoji: '⚡',
      title: 'Rapid Prototyping',
      description: 'Using AI-assisted development and low-code tools, we build functional prototypes fast so you can validate ideas before committing to full builds.',
      gradient: 'from-purple-500 to-violet-500',
      bg: 'from-purple-100 to-violet-100'
    },
    {
      number: '03',
      emoji: '🧩',
      title: 'Modular Development',
      description: 'We build in modular, testable components using open-source frameworks. Launch your MVP quickly, then iterate based on real user feedback.',
      gradient: 'from-amber-500 to-orange-500',
      bg: 'from-amber-100 to-orange-100'
    },
    {
      number: '04',
      emoji: '☁️',
      title: 'Cloud-Native Deployment',
      description: 'We deploy on your infrastructure (AWS, GCP, Azure) so you own the code and data. No vendor lock-in, full transparency, and easy handoff.',
      gradient: 'from-cyan-500 to-blue-500',
      bg: 'from-cyan-100 to-blue-100'
    },
  ];

  return (
    <motion.section
      id="process"
      ref={ref}
      style={{ scale, opacity }}
      className="py-32 bg-gradient-to-br from-surface via-bg to-card"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-4 tracking-tight bg-gradient-to-r from-primary via-accent to-primary-hover bg-clip-text text-transparent">
            Our Process
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '400px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-2 bg-gradient-to-r from-primary via-accent to-primary-hover mb-8 rounded-full mx-auto"
          />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -15, rotate: 3 }}
              className="relative group"
            >
              <div className={`bg-gradient-to-br ${step.bg} p-6 border-4 border-white group-hover:border-opacity-50 rounded-3xl shadow-xl transition-all`}>
                <div className="text-5xl mb-4 filter drop-shadow-lg">
                  {step.emoji}
                </div>

                <div className={`text-6xl font-black mb-4 bg-gradient-to-r ${step.gradient} bg-clip-text text-transparent`}>
                  {step.number}
                </div>

                <h3 className={`text-2xl font-black mb-3 tracking-tight bg-gradient-to-r ${step.gradient} bg-clip-text text-transparent`}>
                  {step.title}
                </h3>
                <p className="text-gray-700 leading-relaxed font-medium">{step.description}</p>

                <motion.div
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                  className={`h-2 bg-gradient-to-r ${step.gradient} mt-6 rounded-full origin-left`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

// Colorful Tools section
const Tools = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const tools = [
    { name: 'AI Agents', desc: 'Advanced coding assistants like Cursor, Replit Agent, Lovable, and custom in-house agents.', emoji: '🤖', gradient: 'from-[#0D3430] to-[#16A085]' },
    { name: 'Crew AI', desc: 'Orchestration platform enabling seamless multi-agent collaboration and workflow automation.', emoji: '👥', gradient: 'from-[#16A085] to-[#1ABC9C]' },
    { name: 'Refine', desc: 'React-powered framework for rapidly building sophisticated internal applications.', emoji: '⚡', gradient: 'from-[#1ABC9C] to-[#E8A54B]' },
    { name: 'Retool', desc: 'Low-code platform for assembling internal tools quickly with drag-and-drop components.', emoji: '🛠️', gradient: 'from-[#E8A54B] to-[#D4AF37]' },
    { name: 'Medusa', desc: 'Flexible, open-source commerce engine for building modern e-commerce experiences.', emoji: '🛍️', gradient: 'from-[#D4AF37] to-[#0D3430]' },
    { name: 'n8n', desc: 'Visual workflow automation tool connecting apps and services to streamline operations.', emoji: '🔗', gradient: 'from-indigo-500 to-purple-500' },
  ];

  return (
    <section id="tools" ref={ref} className="py-32 bg-gradient-to-br from-bg via-card to-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-4 tracking-tight bg-gradient-to-r from-primary via-primary-hover to-accent bg-clip-text text-transparent">
            Our Toolkit
          </h2>
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: '400px' } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-2 bg-gradient-to-r from-primary via-accent to-primary-hover mb-8 rounded-full mx-auto"
          />
          <p className="text-xl text-text-muted font-semibold max-w-4xl mx-auto">
            We use battle-tested tools like React, Next.js, Python, and AI frameworks combined with low-code platforms to ship production-ready software 3x faster than traditional agencies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((tool, i) => (
            <ColorfulToolCard key={tool.name} tool={tool} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ColorfulToolCard = ({ tool, index }) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setRotateY((x - centerX) / 10);
    setRotateX((centerY - y) / 10);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: 'transform 0.1s ease-out',
      }}
      className="bg-surface p-8 border-4 border-border-subtle hover:border-primary cursor-pointer group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl"
    >
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${tool.gradient} opacity-0 group-hover:opacity-10`}
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 0.2 }}
      />

      <div className="text-6xl mb-4 filter drop-shadow-lg">{tool.emoji}</div>

      <h3 className={`text-3xl font-black mb-3 tracking-tight bg-gradient-to-r ${tool.gradient} bg-clip-text text-transparent`}>
        {tool.name}
      </h3>
      <p className="text-text-muted leading-relaxed font-medium relative z-10">{tool.desc}</p>

      <motion.div
        className={`absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r ${tool.gradient} rounded-b-3xl`}
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

// Colorful Work section
const Work = () => {
  const projects = [
    {
      date: 'January 2025',
      title: 'E-commerce Platform',
      image: '/images/ecommerce-project.jpeg',
      description: 'Scalable online marketplace with AI-powered product recommendations and automated inventory management.',
      emoji: '🛒',
      gradient: 'from-[#0D3430] to-[#16A085]',
    },
    {
      date: 'December 2024',
      title: 'Sales CRM',
      image: '/images/crm-project.jpeg',
      description: 'Custom relationship management system with intelligent lead scoring and automated follow-up workflows.',
      emoji: '📊',
      gradient: 'from-[#16A085] to-[#1ABC9C]',
    },
    {
      date: 'November 2024',
      title: 'Operations Dashboard',
      image: '/images/dashboard-project.jpeg',
      description: 'Real-time internal tool for tracking team performance, resource allocation, and project milestones.',
      emoji: '📈',
      gradient: 'from-[#E8A54B] to-[#D4AF37]',
    },
    {
      date: 'October 2024',
      title: 'Fintech App',
      image: '/images/fintech-project.jpeg',
      description: 'Decentralized finance application with smart contract integration and automated trading strategies.',
      emoji: '💰',
      gradient: 'from-[#1ABC9C] to-[#0D3430]',
    },
  ];

  return (
    <section id="work" className="py-32 bg-gradient-to-br from-surface via-bg to-card">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-4 tracking-tight bg-gradient-to-r from-primary via-accent to-primary-hover bg-clip-text text-transparent">
            Real Projects, Real Results
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '400px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-2 bg-gradient-to-r from-primary via-accent to-primary-hover mb-6 rounded-full mx-auto"
          />
          <p className="text-xl text-text-muted font-semibold max-w-3xl mx-auto">
            From AI-powered e-commerce platforms that increased conversions by 30% to custom CRMs that cut sales cycle time in half—we build software that moves the needle.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -15, rotate: 2 }}
              className="bg-surface p-8 border-4 border-border-subtle group cursor-pointer relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl"
            >
              <motion.div
                className={`absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r ${project.gradient} rounded-b-3xl`}
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.4 }}
              />

              {project.image && (
                <motion.img 
                  src={project.image}
                  alt={project.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="w-full h-64 object-cover rounded-2xl mb-6 shadow-lg"
                />
              )}

              <div className="text-6xl mb-4 filter drop-shadow-lg">{project.emoji}</div>

              <span className={`text-sm font-black bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent mb-3 block`}>
                {project.date}
              </span>
              <h3 className={`text-4xl font-black mb-4 tracking-tight group-hover:bg-gradient-to-r ${project.gradient} group-hover:bg-clip-text group-hover:text-transparent transition-all text-text-main`}>
                {project.title}
              </h3>
              <p className="text-text-muted leading-relaxed mb-6 font-medium">{project.description}</p>

              <motion.span
                whileHover={{ x: 10 }}
                className={`inline-flex items-center text-text-main font-black group-hover:bg-gradient-to-r ${project.gradient} group-hover:bg-clip-text group-hover:text-transparent transition-all text-lg`}
              >
                Read case study
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="ml-2 text-2xl"
                >
                  →
                </motion.span>
              </motion.span>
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
    <footer className="relative bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#0f1419] text-white py-12 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          {/* Top section */}
          <div className="text-center mb-10">
            <h3 className="text-2xl font-black bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mb-3">
              TechForge
            </h3>
            <p className="text-sm text-gray-400 max-w-xl mx-auto mb-4">
              A lean product and AI engineering studio helping startups ship custom software and AI solutions.
            </p>
            <motion.a
              href="mailto:techforgeaisolution@gmail.com"
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 text-sm text-primary font-bold hover:text-accent transition-colors"
            >
              techforgeaisolution@gmail.com
            </motion.a>
          </div>
          
          {/* Links grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8 text-center md:text-left">
            <div>
              <h4 className="font-bold text-sm mb-3 text-primary">Services</h4>
              <div className="space-y-2 text-xs text-gray-400">
                <a href="#services" className="block hover:text-primary transition-colors">Custom CRM</a>
                <a href="#services" className="block hover:text-primary transition-colors">Internal Tools</a>
                <a href="#services" className="block hover:text-primary transition-colors">E-commerce</a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-3 text-primary">Company</h4>
              <div className="space-y-2 text-xs text-gray-400">
                <a href="#process" className="block hover:text-primary transition-colors">Our Process</a>
                <Link to="/contact" className="block hover:text-primary transition-colors">Contact</Link>
                <Link to="/policy" className="block hover:text-primary transition-colors">Privacy</Link>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-3 text-primary">Connect</h4>
              <div className="space-y-2 text-xs text-gray-400">
                <a href="#" className="block hover:text-primary transition-colors">LinkedIn</a>
                <a href="#" className="block hover:text-primary transition-colors">Twitter</a>
                <a href="#" className="block hover:text-primary transition-colors">GitHub</a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-3 text-primary">Location</h4>
              <p className="text-xs text-gray-400">Remote-first team based in India</p>
            </div>
          </div>
          
          {/* Bottom section */}
          <div className="border-t border-gray-800 pt-6 text-center">
            <p className="text-xs text-gray-500">© 2025 TechForge. All rights reserved.</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

// Home Page Component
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

// Main App component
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