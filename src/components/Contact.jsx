// src/components/Contact.jsx
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import {
  FaUser,
  FaEnvelope,
  FaComment,
  FaPaperPlane,
  FaMapMarkerAlt,
  FaClock,
  FaPen,
} from 'react-icons/fa';
import { EMAILJS_CONFIG } from '../config/emailjs.config';
import SectionDivider from './SectionDivider';

// ── Animation Variants ──────────────────────────────────────────────────────
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const formFieldVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const formContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
};

const Contact = () => {
  const location = useLocation();
  const isStandalone = location.pathname === '/contact';
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState({ submitted: false, success: false, message: '' });
  const [focusedField, setFocusedField] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus({ submitted: false, success: false, message: '' });

    try {
      const result = await emailjs.sendForm(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        formRef.current,
        EMAILJS_CONFIG.PUBLIC_KEY
      );

      if (result.text === 'OK') {
        setFormStatus({
          submitted: true,
          success: true,
          message: 'Message sent successfully! 🎉',
        });
        formRef.current.reset();
      }
    } catch (error) {
      console.error('EmailJS Error:', error);
      setFormStatus({
        submitted: true,
        success: false,
        message: 'Something went wrong. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    'w-full pl-9 pr-4 py-3 bg-white dark:bg-gray-800 border rounded-xl text-xs text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none transition-all duration-300 font-inter shadow-sm';

  const getInputClass = (fieldName) =>
    `${inputBaseClass} ${
      focusedField === fieldName
        ? 'border-sage-500 ring-2 ring-sage-500/20 shadow-md shadow-sage-500/5'
        : 'border-sage-100 dark:border-sage-900 hover:border-sage-300 dark:hover:border-sage-700'
    }`;

  return (
    <section
      id="contact"
      className={`${
        isStandalone ? 'pt-20 pb-14 lg:pt-28 lg:pb-20' : 'pt-0 pb-14 lg:pt-0 lg:pb-20'
      } scroll-mt-16 lg:scroll-mt-20 bg-[#faf9f5] dark:bg-ivory-900 transition-colors duration-300 relative overflow-hidden`}
    >
      {/* Background Subtle Wave Lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <svg
          className="absolute -left-16 top-[10%] w-[400px] h-[800px] text-sage-500/5 dark:text-sage-500/3"
          viewBox="0 0 200 800"
          fill="none"
        >
          <path
            d="M-50 100 C 120 250, 40 450, 160 550 C 220 600, 120 680, 40 780"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.2"
          />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="section-header">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="section-label"
          >
            · Contact ·
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Get In <span className="section-title-accent">Touch</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="section-subtitle"
          >
            Have a question or want to work together? Feel free to reach out!
          </motion.p>
          <SectionDivider />
        </div>

        {/* Large two-column card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-ivory-900/60 border border-sage-100/70 dark:border-sage-900/60 rounded-3xl overflow-hidden shadow-[0_4px_30px_-4px_rgba(95,113,97,0.04)] hover:shadow-[0_8px_40px_-6px_rgba(95,113,97,0.08)] transition-all duration-500 flex flex-col md:flex-row relative"
        >
          {/* Top-Right Decorative Branch SVG */}
          <svg
            className="absolute -top-6 -right-6 w-28 h-28 text-sage-500/20 dark:text-sage-500/5 pointer-events-none hidden md:block"
            viewBox="0 0 120 120"
            fill="currentColor"
          >
            <path
              d="M10 110 C 30 90, 70 70, 90 30"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path d="M90 30 C 85 45, 75 50, 70 50 C 75 35, 85 30, 90 30" />
            <path d="M72 48 C 65 60, 55 65, 50 65 C 55 52, 65 48, 72 48" />
            <path d="M54 66 C 45 76, 38 80, 32 80 C 38 70, 46 66, 54 66" />
            <path d="M80 39 C 95 44, 100 52, 100 58 C 88 58, 82 50, 80 39" />
            <path d="M63 57 C 78 62, 83 70, 83 76 C 71 76, 65 68, 63 57" />
          </svg>

          {/* Left Column: Information Panel */}
          <div className="w-full md:w-[320px] bg-gradient-to-br from-ivory-50 to-sage-50/20 dark:from-sage-950/20 dark:to-sage-900/10 p-8 border-b md:border-b-0 md:border-r border-sage-100/50 dark:border-sage-900/40 shrink-0 relative flex flex-col justify-between overflow-hidden">
            {/* Bottom-Left subtle Dot Grid */}
            <div className="absolute bottom-4 left-4 opacity-[0.08] pointer-events-none">
              <svg className="w-12 h-12 text-sage-500" viewBox="0 0 48 48" fill="currentColor">
                <circle cx="6" cy="6" r="1.5" />
                <circle cx="18" cy="6" r="1.5" />
                <circle cx="30" cy="6" r="1.5" />
                <circle cx="42" cy="6" r="1.5" />
                <circle cx="6" cy="18" r="1.5" />
                <circle cx="18" cy="18" r="1.5" />
                <circle cx="30" cy="18" r="1.5" />
                <circle cx="42" cy="18" r="1.5" />
                <circle cx="6" cy="30" r="1.5" />
                <circle cx="18" cy="30" r="1.5" />
                <circle cx="30" cy="30" r="1.5" />
                <circle cx="42" cy="30" r="1.5" />
                <circle cx="6" cy="42" r="1.5" />
                <circle cx="18" cy="42" r="1.5" />
                <circle cx="30" cy="42" r="1.5" />
                <circle cx="42" cy="42" r="1.5" />
              </svg>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-6 relative z-10"
            >
              <motion.div variants={itemVariants}>
                <h3 className="text-xl font-bold font-playfair text-[#5f7161] dark:text-[#a3b899] leading-tight">
                  {"Let's Connect"}
                </h3>
                <div className="flex items-center gap-1.5 my-3 opacity-60">
                  <div className="w-3 h-[1.2px] bg-sage-400" />
                  <div className="w-1 h-1 rounded-full bg-sage-400" />
                  <div className="w-3 h-[1.2px] bg-sage-400" />
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-inter leading-relaxed mt-2">
                  {
                    "I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions."
                  }
                </p>
              </motion.div>

              {/* Info Items List */}
              <div className="space-y-4 pt-4 border-t border-sage-100/50 dark:border-sage-900/40">
                {[
                  {
                    icon: FaEnvelope,
                    label: 'Email',
                    value: 'Hammadrx8@gmail.com',
                    href: 'mailto:Hammadrx8@gmail.com',
                  },
                  { icon: FaMapMarkerAlt, label: 'Location', value: 'Islamabad, Pakistan' },
                  { icon: FaClock, label: 'Response Time', value: 'Within 24 hours' },
                  {
                    icon: FaPaperPlane,
                    label: "Let's Work Together",
                    value: 'Available for freelance & full-time',
                    iconSize: 'text-[10px]',
                  },
                ].map((item) => (
                  <motion.div
                    key={item.label}
                    variants={itemVariants}
                    className="flex items-center gap-3"
                  >
                    <div className="w-9 h-9 rounded-full bg-sage-50 dark:bg-sage-950/60 border border-sage-100/60 dark:border-sage-900/40 flex items-center justify-center shrink-0">
                      <item.icon className={`text-sage-500 ${item.iconSize || 'text-xs'}`} />
                    </div>
                    <div className="font-inter">
                      <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-[11px] font-medium text-gray-700 dark:text-gray-300 hover:text-sage-600 dark:hover:text-[#a3b899] transition-colors leading-none block mt-0.5"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-[11px] font-medium text-gray-700 dark:text-gray-300 leading-none mt-0.5">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="p-8 flex-1 relative z-10 bg-white dark:bg-ivory-900/10">
            <motion.form
              ref={formRef}
              onSubmit={handleSubmit}
              variants={formContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-5"
            >
              {/* Row: Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <motion.div variants={formFieldVariants}>
                  <label
                    htmlFor="user_name"
                    className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5 font-inter"
                  >
                    Your Name
                  </label>
                  <div className="relative">
                    <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-[11px] transition-colors duration-200" />
                    <input
                      type="text"
                      id="user_name"
                      name="user_name"
                      required
                      className={getInputClass('user_name')}
                      placeholder="John Doe"
                      onFocus={() => setFocusedField('user_name')}
                      onBlur={() => setFocusedField(null)}
                    />
                  </div>
                </motion.div>

                <motion.div variants={formFieldVariants}>
                  <label
                    htmlFor="user_email"
                    className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5 font-inter"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-[11px]" />
                    <input
                      type="email"
                      id="user_email"
                      name="user_email"
                      required
                      className={getInputClass('user_email')}
                      placeholder="john@example.com"
                      onFocus={() => setFocusedField('user_email')}
                      onBlur={() => setFocusedField(null)}
                    />
                  </div>
                </motion.div>
              </div>

              {/* Subject */}
              <motion.div variants={formFieldVariants}>
                <label
                  htmlFor="title"
                  className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5 font-inter"
                >
                  Subject
                </label>
                <div className="relative">
                  <FaComment className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-[11px]" />
                  <input
                    type="text"
                    id="title"
                    name="title"
                    required
                    className={getInputClass('title')}
                    placeholder="Project Inquiry"
                    onFocus={() => setFocusedField('title')}
                    onBlur={() => setFocusedField(null)}
                  />
                </div>
              </motion.div>

              {/* Message */}
              <motion.div variants={formFieldVariants}>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5 font-inter"
                >
                  Message
                </label>
                <div className="relative">
                  <FaPen className="absolute left-3.5 top-4 text-gray-400 text-[10px]" />
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="4"
                    className={`${inputBaseClass} resize-none ${
                      focusedField === 'message'
                        ? 'border-sage-500 ring-2 ring-sage-500/20 shadow-md shadow-sage-500/5'
                        : 'border-sage-100 dark:border-sage-900 hover:border-sage-300 dark:hover:border-sage-700'
                    }`}
                    placeholder="Your message here..."
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                  />
                </div>
              </motion.div>

              {/* Submit Button */}
              <motion.div variants={formFieldVariants}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-sage-500 hover:bg-sage-600 dark:bg-sage-600 dark:hover:bg-sage-500 text-white font-semibold rounded-xl hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-sage-500/20 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-sm font-inter text-xs group"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="text-[10px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      Send Message
                    </>
                  )}
                </button>
              </motion.div>

              {/* Security notice */}
              <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-400 mt-3 font-inter">
                <svg
                  className="w-3 h-3 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                <span>Your information is safe and will never be shared.</span>
              </div>

              {/* Status Message */}
              <AnimatePresence>
                {formStatus.submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`p-3.5 rounded-xl text-center text-xs font-semibold font-inter ${
                      formStatus.success
                        ? 'bg-green-50/50 dark:bg-green-900/20 text-green-800 dark:text-green-300 border border-green-100 dark:border-green-900/30'
                        : 'bg-red-50/50 dark:bg-red-900/20 text-red-800 dark:text-red-300 border border-red-100 dark:border-red-900/30'
                    }`}
                  >
                    {formStatus.message}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Need AnimatePresence for status message

export default Contact;
