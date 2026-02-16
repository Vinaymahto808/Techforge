import React from 'react';
import { motion } from 'framer-motion';

const Policy = () => {
  const sections = [
    {
      icon: '📋',
      title: 'Information We Collect',
      content: 'We collect information you provide directly to us, including name, email address, phone number, company name, and any other information you choose to provide when contacting us or using our services.'
    },
    {
      icon: '🔒',
      title: 'How We Use Your Information',
      content: 'We use the information we collect to provide, maintain, and improve our services, communicate with you, respond to your inquiries, send you technical notices and support messages, and monitor and analyze trends and usage.'
    },
    {
      icon: '🤝',
      title: 'Information Sharing',
      content: 'We do not sell, trade, or rent your personal information to third parties. We may share your information with service providers who assist us in operating our business, conducting our services, or servicing you, as long as those parties agree to keep this information confidential.'
    },
    {
      icon: '🛡️',
      title: 'Data Security',
      content: 'We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.'
    },
    {
      icon: '🍪',
      title: 'Cookies and Tracking',
      content: 'We may use cookies and similar tracking technologies to track activity on our website and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.'
    },
    {
      icon: '👤',
      title: 'Your Rights',
      content: 'You have the right to access, update, or delete your personal information at any time. You may also object to processing of your personal information, ask us to restrict processing, or request portability of your personal information.'
    },
    {
      icon: '👶',
      title: 'Children\'s Privacy',
      content: 'Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children under 18. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.'
    },
    {
      icon: '🔄',
      title: 'Changes to This Policy',
      content: 'We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. You are advised to review this Privacy Policy periodically for any changes.'
    },
    {
      icon: '📧',
      title: 'Contact Us',
      content: 'If you have any questions about this Privacy Policy, please contact us at techforgeaisolution@gmail.com or call us at +91 914 203 1933.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg via-surface to-card pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-4 bg-gradient-to-r from-primary via-accent to-primary-hover bg-clip-text text-transparent">
            Privacy Policy 🔒
          </h1>
          <p className="text-xl text-text-muted font-semibold">Last Updated: January 2025</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-surface p-8 rounded-3xl border-4 border-border-subtle shadow-xl mb-8"
        >
          <p className="text-lg text-text-muted leading-relaxed">
            At TechForge, we are committed to protecting your privacy and ensuring the security of your personal information. 
            This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website 
            or use our services.
          </p>
        </motion.div>

        <div className="space-y-6">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ x: 10 }}
              className="bg-surface p-6 rounded-2xl border-2 border-border-subtle shadow-lg"
            >
              <div className="flex items-start gap-4">
                <span className="text-4xl">{section.icon}</span>
                <div>
                  <h2 className="text-2xl font-black mb-3 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {section.title}
                  </h2>
                  <p className="text-text-muted leading-relaxed">{section.content}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-12 text-center"
        >
          <motion.a
            href="/"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-black rounded-full shadow-lg"
          >
            Back to Home 🏠
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
};

export default Policy;
