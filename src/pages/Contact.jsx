import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    service: 'crm'
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      setTimeout(() => {
        setFormData({ name: '', email: '', phone: '', company: '', message: '', service: 'crm' });
        setSubmitted(false);
      }, 3000);
    } else {
      setErrors(newErrors);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg via-surface to-card pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-4 bg-gradient-to-r from-primary via-accent to-primary-hover bg-clip-text text-transparent">
            Get In Touch 📞
          </h1>
          <p className="text-xl text-text-muted font-semibold">Let's build something amazing together</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-surface p-8 rounded-3xl border-4 border-border-subtle shadow-xl"
          >
            <h2 className="text-3xl font-black mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Contact Information
            </h2>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="text-4xl">📧</span>
                <div>
                  <h3 className="font-black text-lg mb-1">Email</h3>
                  <a href="mailto:techforgeaisolution@gmail.com" className="text-text-muted hover:text-primary">
                    techforgeaisolution@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-4xl">📱</span>
                <div>
                  <h3 className="font-black text-lg mb-1">Phone</h3>
                  <a href="tel:+919142031933" className="text-text-muted hover:text-primary">
                    +91 914 203 1933
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-4xl">🌍</span>
                <div>
                  <h3 className="font-black text-lg mb-1">Location</h3>
                  <p className="text-text-muted">India</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-4xl">⏰</span>
                <div>
                  <h3 className="font-black text-lg mb-1">Business Hours</h3>
                  <p className="text-text-muted">Mon - Fri: 9:00 AM - 6:00 PM IST</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-surface p-8 rounded-3xl border-4 border-border-subtle shadow-xl"
          >
            <h2 className="text-3xl font-black mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Send a Message
            </h2>

            {submitted ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-center py-12"
              >
                <span className="text-6xl mb-4 block">✅</span>
                <h3 className="text-2xl font-black text-success mb-2">Message Sent!</h3>
                <p className="text-text-muted">We'll get back to you soon.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name *"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border-2 ${errors.name ? 'border-error' : 'border-border-subtle'} focus:border-primary outline-none font-semibold`}
                  />
                  {errors.name && <p className="text-error text-sm mt-1">{errors.name}</p>}
                </div>

                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email *"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border-2 ${errors.email ? 'border-error' : 'border-border-subtle'} focus:border-primary outline-none font-semibold`}
                  />
                  {errors.email && <p className="text-error text-sm mt-1">{errors.email}</p>}
                </div>

                <div>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border-subtle focus:border-primary outline-none font-semibold"
                  />
                </div>

                <div>
                  <input
                    type="text"
                    name="company"
                    placeholder="Company Name"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border-subtle focus:border-primary outline-none font-semibold"
                  />
                </div>

                <div>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border-subtle focus:border-primary outline-none font-semibold"
                  >
                    <option value="crm">Custom CRM</option>
                    <option value="tools">Internal Tools</option>
                    <option value="ecommerce">E-commerce Platform</option>
                    <option value="automation">Automation Engineering</option>
                    <option value="mobile">Mobile App Development</option>
                    <option value="ai">AI/ML Solutions</option>
                  </select>
                </div>

                <div>
                  <textarea
                    name="message"
                    placeholder="Your Message *"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className={`w-full px-4 py-3 rounded-xl border-2 ${errors.message ? 'border-error' : 'border-border-subtle'} focus:border-primary outline-none font-semibold resize-none`}
                  />
                  {errors.message && <p className="text-error text-sm mt-1">{errors.message}</p>}
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-4 bg-gradient-to-r from-primary to-accent text-white font-black rounded-xl shadow-lg"
                >
                  Send Message 🚀
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
